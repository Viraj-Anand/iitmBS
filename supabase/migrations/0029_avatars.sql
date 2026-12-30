-- Avatars: a small built-in illustrated set, or initials, shown in chat, the
-- PYQ leaderboard, and the account page. Apply in the SQL editor.
-- A real uploaded photo is a later addition (needs object storage); this
-- migration only adds the two columns and the display plumbing so that a
-- 'photo' kind can be turned on later without another migration.

alter table public.profiles
  add column if not exists avatar_kind text not null default 'initials'
    check (avatar_kind in ('initials', 'builtin', 'photo')),
  add column if not exists avatar_key text,
  add column if not exists avatar_color text;

-- The built-in set. Keep this list and the one in src/lib/avatars.ts in step.
create or replace function public.valid_avatar(p_kind text, p_key text)
returns boolean language sql immutable as $$
  select case p_kind
    when 'initials' then p_key is null
    when 'builtin' then p_key in ('fox','owl','cat','panda','robot','rocket','compass','leaf','star','bolt','book','sprout')
    else false -- 'photo' is set by the app once uploads exist, not chosen directly yet
  end
$$;

alter table public.profiles drop constraint if exists profiles_avatar_valid;
alter table public.profiles
  add constraint profiles_avatar_valid check (public.valid_avatar(avatar_kind, avatar_key)) not valid;

alter table public.profiles drop constraint if exists profiles_avatar_color;
alter table public.profiles
  add constraint profiles_avatar_color check (avatar_color is null or avatar_color ~ '^[a-z]+$') not valid;

-- A student may set their own avatar (unlike display_name, which follows Google).
-- "profiles: update own" (0001_init.sql) already allows this; avatar is not one
-- of the columns guard_profile_update blocks.
create or replace function public.set_avatar(p_kind text, p_key text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if p_kind not in ('initials', 'builtin') then raise exception 'choose initials or a built-in avatar'; end if;
  if not public.valid_avatar(p_kind, p_key) then raise exception 'not a known avatar'; end if;
  update public.profiles set avatar_kind = p_kind, avatar_key = p_key where id = auth.uid();
end $$;
revoke all on function public.set_avatar(text, text) from public, anon, authenticated;
grant execute on function public.set_avatar(text, text) to authenticated;

-- -------------------------------------------------------------- chat avatar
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
