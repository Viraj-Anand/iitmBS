-- Editable human avatars and uploaded photo avatars. Apply in the SQL editor,
-- after 0029, 0030 and 0031.
--
--   avatar_kind 'custom': avatar_config holds the face the student built
--                         (skin, hair, eyes, outfit ... small numbers and
--                         #rrggbb colours only; see valid_avatar_config).
--   avatar_kind 'photo' : avatar_key is the Filebase object key
--                         (avatar/<uuid>.<ext>) issued by chat-upload-url
--                         with purpose "avatar" and recorded in
--                         chat_upload_grants, consumed once here.

alter table public.profiles add column if not exists avatar_config jsonb;

create or replace function public.valid_avatar(p_kind text, p_key text)
returns boolean language sql immutable as $$
  select case p_kind
    when 'initials' then p_key is null
    when 'custom' then p_key is null
    when 'builtin' then p_key in ('fox','owl','cat','panda','robot','rocket','compass','leaf','star','bolt','book','sprout')
    when 'photo' then p_key ~ '^avatar/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$'
    else false
  end
$$;

alter table public.profiles drop constraint if exists profiles_avatar_kind_check;
alter table public.profiles add constraint profiles_avatar_kind_check
  check (avatar_kind in ('initials', 'builtin', 'custom', 'photo')) not valid;

create or replace function public.valid_avatar_config(c jsonb)
returns boolean language sql immutable as $$
  select c is not null
    and jsonb_typeof(c) = 'object'
    and length(c::text) < 600
    and (select count(*) from jsonb_object_keys(c)) between 1 and 24
    and not exists (
      select 1 from jsonb_each(c) e(k, v)
      where e.k not in ('skin','shape','size','hair','hairColor','eyes','eyeColor','brows','mouth','beard','mustache','glasses','outfit','outfitColor','bg')
         or not (
           (jsonb_typeof(e.v) = 'number' and (e.v #>> '{}')::numeric between 0 and 40)
           or (jsonb_typeof(e.v) = 'string' and (e.v #>> '{}') ~ '^#[0-9a-fA-F]{6}$')
         )
    )
$$;

alter table public.profiles drop constraint if exists profiles_avatar_config_valid;
alter table public.profiles add constraint profiles_avatar_config_valid
  check (avatar_config is null or public.valid_avatar_config(avatar_config)) not valid;

create or replace function public.set_avatar(p_kind text, p_key text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if p_kind not in ('initials', 'builtin') then raise exception 'choose initials or a built-in avatar'; end if;
  if not public.valid_avatar(p_kind, p_key) then raise exception 'not a known avatar'; end if;
  update public.profiles set avatar_kind = p_kind, avatar_key = p_key, avatar_config = null where id = auth.uid();
end $$;

create or replace function public.set_avatar_custom(p_config jsonb)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if not public.valid_avatar_config(p_config) then raise exception 'That avatar is not valid.'; end if;
  update public.profiles set avatar_kind = 'custom', avatar_key = null, avatar_config = p_config where id = auth.uid();
end $$;

create or replace function public.set_avatar_photo(p_key text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if not public.valid_avatar('photo', p_key) then raise exception 'That is not a recognised photo.'; end if;
  delete from public.chat_upload_grants
    where key = p_key and user_id = auth.uid() and created_at > now() - interval '1 day';
  if not found then raise exception 'You can only use your own upload.'; end if;
  update public.profiles set avatar_kind = 'photo', avatar_key = p_key, avatar_config = null where id = auth.uid();
end $$;

-- A moderator can put a person back on plain initials (for example after a
-- photo that should not be there). The person is told in their inbox.
create or replace function public.moderate_reset_avatar(p_id uuid)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if not coalesce(public.is_moderator(), false) then raise exception 'Moderators only.'; end if;
  update public.profiles set avatar_kind = 'initials', avatar_key = null, avatar_config = null where id = p_id;
  if found and p_id <> auth.uid() then
    insert into public.notifications (user_id, kind, title, body, link)
    values (p_id, 'notice', 'Your avatar was reset', 'A moderator set your avatar back to your initials. You can choose a new one on your account page.', '/account');
  end if;
end $$;

revoke all on function public.set_avatar(text, text) from public, anon, authenticated;
revoke all on function public.set_avatar_custom(jsonb) from public, anon, authenticated;
revoke all on function public.set_avatar_photo(text) from public, anon, authenticated;
revoke all on function public.moderate_reset_avatar(uuid) from public, anon, authenticated;
grant execute on function public.set_avatar(text, text) to authenticated;
grant execute on function public.set_avatar_custom(jsonb) to authenticated;
grant execute on function public.set_avatar_photo(text) to authenticated;
grant execute on function public.moderate_reset_avatar(uuid) to authenticated;

-- ------------------------------------------------------------ chat + leaderboard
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
      'avatar', (select jsonb_build_object('kind', p.avatar_kind, 'key', p.avatar_key, 'config', p.avatar_config) from public.profiles p where p.id = m.user_id),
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
