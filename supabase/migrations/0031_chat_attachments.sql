-- Photo sharing in chat: a message may carry one image, uploaded straight
-- from the student's device to Filebase (S3-compatible) via a presigned URL
-- the chat-upload-url Edge Function hands out. Apply in the SQL editor.
--
-- Secrets for that function (supabase secrets set ...):
--   FILEBASE_KEY, FILEBASE_SECRET, FILEBASE_BUCKET, FILEBASE_ENDPOINT
--   (FILEBASE_ENDPOINT defaults to https://s3.filebase.io if unset).
-- The bucket must allow object-level ACLs (the function uploads as
-- x-amz-acl: public-read so chat images can be shown to every reader
-- without per-view signing).
--
-- The object key is a bare random uuid (chat/<uuid>.<ext>), not the
-- uploader's own id: chat already hides who sent what behind a chosen
-- name, and an id baked into a public image URL would undo that.
-- Ownership of a freshly-issued key is instead tracked server-side in
-- chat_upload_grants, written by the Edge Function (service role) and
-- consumed once by chat_send below.

create table if not exists public.chat_upload_grants (
  key text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.chat_upload_grants enable row level security;
-- No policies: only security-definer functions (and the service role, which
-- bypasses RLS) touch this table. Nobody reads or writes it directly.

-- Presigned URLs this old are no use to anyone; let a cleanup job prune them.
create or replace function public.chat_upload_grants_cleanup()
returns void language sql security definer set search_path = public as $$
  delete from public.chat_upload_grants where created_at < now() - interval '1 day'
$$;
revoke all on function public.chat_upload_grants_cleanup() from public, anon, authenticated;

alter table public.chat_messages
  add column if not exists attachment_url text,
  add column if not exists attachment_kind text check (attachment_kind is null or attachment_kind in ('image'));

-- A photo needs no caption, so the original "body has at least 1 character,
-- unless the message is deleted" rule also needs to allow an empty body
-- when there is an attachment.
alter table public.chat_messages drop constraint if exists chat_messages_body;
alter table public.chat_messages add constraint chat_messages_body
  check (length(body) <= 1000 and (length(body) >= 1 or status = 'deleted' or attachment_url is not null));

-- Keep this prefix in step with FILEBASE_BUCKET and the key layout
-- chat-upload-url writes (chat/<uuid>.<ext>). A hardcoded bucket name here
-- is intentional: it stops a message from pointing at an arbitrary URL.
alter table public.chat_messages drop constraint if exists chat_messages_attachment_url;
alter table public.chat_messages
  add constraint chat_messages_attachment_url check (
    attachment_url is null or (
      attachment_kind is not null
      and attachment_url ~ '^https://s3\.filebase\.io/iitmbs/chat/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$'
    )
  ) not valid;

-- How many images this person has sent in the last day, for the upload
-- function to check before it even hands out a presigned URL.
create or replace function public.my_recent_uploads()
returns integer
language sql
security definer set search_path = public
stable
as $$
  select count(*)::int from public.chat_messages
  where user_id = auth.uid() and attachment_url is not null and created_at > now() - interval '24 hours'
$$;
revoke all on function public.my_recent_uploads() from public, anon, authenticated;
grant execute on function public.my_recent_uploads() to authenticated;

-- The old 3-arg overload must go, or a 2-arg call (p_reply_to defaulted)
-- becomes ambiguous between it and the new 5-arg signature below.
drop function if exists public.chat_send(text, text, bigint);

-- p_attachment_key is the bare object key (chat/<uuid>.<ext>) the upload
-- function issued and recorded in chat_upload_grants; chat_send looks up
-- and consumes that grant rather than trusting a client-supplied URL.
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
    if p_attachment_key is null or p_attachment_kind is distinct from 'image' then
      raise exception 'Only images can be attached.';
    end if;
    if p_attachment_key !~ '^chat/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$' then
      raise exception 'That is not a recognised attachment.';
    end if;
    if public.my_recent_uploads() >= 20 then
      raise exception 'You have reached 20 photos in a day. Try again later.';
    end if;
    delete from public.chat_upload_grants
      where key = p_attachment_key and user_id = auth.uid() and created_at > now() - interval '1 day';
    if not found then
      raise exception 'You can only attach your own upload.';
    end if;
    v_attachment_url := 'https://s3.filebase.io/iitmbs/' || p_attachment_key;
  end if;

  -- a photo needs no caption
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

-- chat_message_json: add the attachment to what a page gets for one message.
create or replace function public.chat_message_json(m public.chat_messages, p_mod boolean)
returns jsonb
language sql
security definer set search_path = public
stable
as $$
  select case
    when m.status = 'deleted' or (m.status <> 'visible' and not p_mod and m.user_id <> auth.uid())
      then jsonb_build_object('id', m.id, 'gone', true)
    else jsonb_strip_nulls(jsonb_build_object(
      'id', m.id,
      'name', (select n.name from public.chat_names n where n.user_id = m.user_id),
      'avatar', (select jsonb_build_object('kind', p.avatar_kind, 'key', p.avatar_key) from public.profiles p where p.id = m.user_id),
      'mod', case when (select p.role from public.profiles p where p.id = m.user_id) in ('moderator', 'admin') then true end,
      'mine', case when m.user_id = auth.uid() then true end,
      'body', m.body,
      'attachment', case when m.attachment_url is not null then jsonb_build_object('url', m.attachment_url, 'kind', m.attachment_kind) end,
      'at', m.created_at,
      'edited', case when m.edited_at is not null then true end,
      'status', nullif(m.status, 'visible'),
      'reply', case when m.reply_to is not null then coalesce((
        select jsonb_build_object('id', r.id, 'body', left(r.body, 140),
                 'name', (select n.name from public.chat_names n where n.user_id = r.user_id))
        from public.chat_messages r where r.id = m.reply_to and r.status = 'visible'
      ), jsonb_build_object('id', m.reply_to)) end
    ))
  end;
$$;
