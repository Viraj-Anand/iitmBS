-- PDFs in chat: a message may now carry one PDF as well as one photo.
-- Same flow as photos (presigned upload, one-time grant, opaque uuid key,
-- served through the chat-media function); PDFs are for chat only, never avatars.
-- Apply after 0035_chat_media_proxy.sql.

alter table public.chat_messages drop constraint if exists chat_messages_attachment_kind_check;
alter table public.chat_messages add constraint chat_messages_attachment_kind_check
  check (attachment_kind is null or attachment_kind in ('image', 'pdf'));

alter table public.chat_messages drop constraint if exists chat_messages_attachment_url;
alter table public.chat_messages add constraint chat_messages_attachment_url check (
  attachment_url is null or (
    attachment_kind is not null
    and attachment_url ~ '^https://(s3\.filebase\.io/iitmbs|fyryeekwkvropkqfshea\.supabase\.co/functions/v1/chat-media)/chat/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif|pdf)$'
    and (attachment_kind = 'pdf') = (attachment_url ~ '\.pdf$')
  )
);

create or replace function public.chat_send(
  p_room text, p_body text, p_reply_to bigint default null,
  p_attachment_key text default null, p_attachment_kind text default null
)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  v_body text;
  v_last public.chat_messages;
  v_new public.chat_messages;
  v_attachment_url text;
begin
  perform public.chat_require_access();
  -- one send at a time per person, so that two at once cannot both pass the limits
  perform pg_advisory_xact_lock(28, hashtext(auth.uid()::text));
  perform public.chat_require_unmuted();
  perform public.chat_require_unlocked(p_room);
  if not exists (select 1 from public.chat_names where user_id = auth.uid()) then
    raise exception 'Choose a chat name first.';
  end if;

  if p_attachment_key is not null or p_attachment_kind is not null then
    if p_attachment_key is null or p_attachment_kind is null or p_attachment_kind not in ('image', 'pdf') then
      raise exception 'Only photos and PDFs can be attached.';
    end if;
    if p_attachment_kind = 'image' and p_attachment_key !~ '^chat/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$' then
      raise exception 'That is not a recognised attachment.';
    end if;
    if p_attachment_kind = 'pdf' and p_attachment_key !~ '^chat/[a-f0-9-]{36}\.pdf$' then
      raise exception 'That is not a recognised attachment.';
    end if;
    if public.my_recent_uploads() >= 20 then
      raise exception 'You have reached 20 files in a day. Try again later.';
    end if;
    delete from public.chat_upload_grants
      where key = p_attachment_key and user_id = auth.uid() and created_at > now() - interval '1 day';
    if not found then
      raise exception 'You can only attach your own upload.';
    end if;
    v_attachment_url := 'https://fyryeekwkvropkqfshea.supabase.co/functions/v1/chat-media/' || p_attachment_key;
  end if;

  -- a photo or PDF needs no caption
  if v_attachment_url is not null and coalesce(btrim(p_body), '') = '' then
    v_body := '';
  else
    v_body := public.chat_clean(p_body);
  end if;

  select * into v_last from public.chat_messages where user_id = auth.uid() order by id desc limit 1;
  if v_last.created_at > clock_timestamp() - interval '5 seconds' then
    raise exception 'Wait a few seconds before the next message.';
  end if;
  if v_attachment_url is null and lower(v_last.body) = lower(v_body) then
    raise exception 'You have just sent this message.';
  end if;
  if (select count(*) from public.chat_messages
      where user_id = auth.uid() and created_at > now() - interval '24 hours') >= 100 then
    raise exception 'You have reached 100 messages in a day. Try again later.';
  end if;
  if p_reply_to is not null and not exists (
    select 1 from public.chat_messages where id = p_reply_to and room = p_room and status = 'visible') then
    raise exception 'The message you are replying to is gone.';
  end if;

  insert into public.chat_messages (room, user_id, body, reply_to, created_at, attachment_url, attachment_kind)
  values (p_room, auth.uid(), v_body, p_reply_to, clock_timestamp(), v_attachment_url, p_attachment_kind)
  returning * into v_new;
  return public.chat_message_json(v_new, coalesce(public.is_moderator(), false));
end;
$$;
revoke all on function public.chat_send(text, text, bigint, text, text) from public, anon, authenticated;
grant execute on function public.chat_send(text, text, bigint, text, text) to authenticated;
