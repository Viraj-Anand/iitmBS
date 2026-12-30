-- Shared files and leaderboard privacy. Apply after 0039, then deploy the
-- chat-upload and chat-media functions. Safe to run twice.
--
--  * chat_upload_log: every upload is counted, whether or not it is sent.
--  * chat_file_visible: chat-media serves a file only while a message or an avatar still uses it.
--  * chat_file_trash: files to remove from storage. chat-upload empties it as it runs.
--    A deleted message that has an open report keeps its file for 30 days as evidence.
--  * chat_mod_reveal_id: a moderator's own report no longer unlocks the student ID.
--  * pyq_leaderboard: no avatar for students without a chosen name, a way to hide,
--    and only real course codes are accepted.

-- ---------------------------------------------------------------- uploads
create table if not exists public.chat_upload_log (
  key        text primary key,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  purpose    text not null check (purpose in ('chat', 'avatar')),
  created_at timestamptz not null default now()
);
create index if not exists chat_upload_log_recent on public.chat_upload_log (user_id, purpose, created_at);
alter table public.chat_upload_log enable row level security;
revoke all on public.chat_upload_log from public, anon, authenticated;

-- Counts and records an upload in one step. False when the day's limit is used up.
create or replace function public.chat_upload_reserve(p_user uuid, p_key text, p_purpose text)
returns boolean language plpgsql security definer set search_path = ''
as $$
begin
  if p_purpose not in ('chat', 'avatar') or p_key !~ ('^' || p_purpose || '/[a-f0-9-]{36}\.(jpg|png|webp|gif|pdf)$') then
    raise exception 'not an upload key';
  end if;
  perform pg_advisory_xact_lock(40, hashtext(p_user::text));
  if (select count(*) from public.chat_upload_log
      where user_id = p_user and purpose = p_purpose and created_at > now() - interval '24 hours')
     >= (case p_purpose when 'chat' then 20 else 10 end) then
    return false;
  end if;
  insert into public.chat_upload_log (key, user_id, purpose) values (p_key, p_user, p_purpose);
  insert into public.chat_upload_grants (key, user_id) values (p_key, p_user);
  return true;
end $$;

-- ------------------------------------------------------- who can open a file
create index if not exists chat_messages_file on public.chat_messages ((substring(attachment_url from 'chat/[^/]+$')))
  where attachment_url is not null;
create index if not exists profiles_avatar_photo on public.profiles (avatar_key) where avatar_kind = 'photo';

-- Held messages stay open because moderators have to look at them.
create or replace function public.chat_file_visible(p_key text)
returns boolean language sql stable security definer set search_path = ''
as $$
  select case when p_key like 'avatar/%'
    then exists (select 1 from public.profiles where avatar_kind = 'photo' and avatar_key = p_key)
    else exists (select 1 from public.chat_messages
                 where attachment_url is not null and substring(attachment_url from 'chat/[^/]+$') = p_key
                   and status in ('visible', 'held'))
  end;
$$;

-- ------------------------------------------------------------ removing files
create table if not exists public.chat_file_trash (
  key          text primary key,
  delete_after timestamptz not null default now()
);
alter table public.chat_file_trash enable row level security;
revoke all on public.chat_file_trash from public, anon, authenticated;

create or replace function public.chat_trash_message_file()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  v_key text := substring(old.attachment_url from 'chat/[^/]+$');
  v_after timestamptz := now();
begin
  if v_key is null then return null; end if;
  if tg_op = 'UPDATE' then
    if new.status is not distinct from old.status or new.status <> 'deleted' then return null; end if;
    if exists (select 1 from public.chat_reports r where r.message_id = old.id and not r.resolved) then
      v_after := now() + interval '30 days';
    end if;
  end if;
  insert into public.chat_file_trash (key, delete_after) values (v_key, v_after) on conflict (key) do nothing;
  return null;
end $$;
drop trigger if exists chat_trash_message_file on public.chat_messages;
create trigger chat_trash_message_file after update of status or delete on public.chat_messages
  for each row execute function public.chat_trash_message_file();

create or replace function public.chat_trash_avatar_file()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if old.avatar_kind = 'photo' and old.avatar_key is not null
     and not exists (select 1 from public.profiles where avatar_kind = 'photo' and avatar_key = old.avatar_key) then
    insert into public.chat_file_trash (key) values (old.avatar_key) on conflict (key) do nothing;
  end if;
  return null;
end $$;
drop trigger if exists chat_trash_avatar_file on public.profiles;
create trigger chat_trash_avatar_file after update of avatar_kind, avatar_key or delete on public.profiles
  for each row execute function public.chat_trash_avatar_file();

-- Files of messages that were deleted before this migration.
insert into public.chat_file_trash (key, delete_after)
select substring(m.attachment_url from 'chat/[^/]+$'),
       case when exists (select 1 from public.chat_reports r where r.message_id = m.id and not r.resolved)
            then now() + interval '30 days' else now() end
  from public.chat_messages m
 where m.status = 'deleted' and m.attachment_url is not null
on conflict (key) do nothing;

-- The files due for removal, including uploads that nobody used within a day.
create or replace function public.chat_files_due(p_limit integer default 10)
returns setof text language plpgsql security definer set search_path = ''
as $$
begin
  with unused as (
    delete from public.chat_upload_grants where created_at < now() - interval '1 day' returning key
  )
  insert into public.chat_file_trash (key) select key from unused on conflict (key) do nothing;
  delete from public.chat_upload_log where created_at < now() - interval '2 days';
  return query select t.key from public.chat_file_trash t where t.delete_after <= now()
               order by t.delete_after limit least(greatest(p_limit, 1), 50);
end $$;

create or replace function public.chat_files_removed(p_keys text[])
returns void language sql security definer set search_path = ''
as $$ delete from public.chat_file_trash where key = any (p_keys); $$;

revoke all on function public.chat_upload_reserve(uuid, text, text) from public, anon, authenticated;
revoke all on function public.chat_file_visible(text) from public, anon, authenticated;
revoke all on function public.chat_trash_message_file() from public, anon, authenticated;
revoke all on function public.chat_trash_avatar_file() from public, anon, authenticated;
revoke all on function public.chat_files_due(integer) from public, anon, authenticated;
revoke all on function public.chat_files_removed(text[]) from public, anon, authenticated;
do $$ begin
  if exists (select 1 from pg_roles where rolname = 'service_role') then -- not there in the local tests
    grant execute on function public.chat_upload_reserve(uuid, text, text) to service_role;
    grant execute on function public.chat_file_visible(text) to service_role;
    grant execute on function public.chat_files_due(integer) to service_role;
    grant execute on function public.chat_files_removed(text[]) to service_role;
  end if;
end $$;

-- ------------------------------------------------- student ID behind a report
create or replace function public.chat_mod_reveal_id(p_id bigint)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
  v_email text;
begin
  perform public.chat_require_moderator();
  select * into v_row from public.chat_messages where id = p_id;
  if not found then
    raise exception 'This message is gone.';
  end if;
  if public.current_role_of(v_row.user_id) <> 'student' then
    raise exception 'Only a student''s ID can be shown.';
  end if;
  if not exists (
       select 1 from public.chat_reports r
       where r.message_id = p_id and not r.resolved and r.user_id <> auth.uid()) then
    raise exception 'The ID can be shown only for a message with an open report from someone else.';
  end if;
  select lower(u.email) into v_email from auth.users u where u.id = v_row.user_id;
  if v_email is null then
    raise exception 'No student ID found for this account.';
  end if;
  insert into public.chat_mod_log (actor, action, room, message_id, target, note)
  values (auth.uid(), 'reveal id', v_row.room, p_id, v_row.user_id, 'looked up the student ID for a report');
  return v_email;
end;
$$;
revoke all on function public.chat_mod_reveal_id(bigint) from public, anon, authenticated;
grant execute on function public.chat_mod_reveal_id(bigint) to authenticated;

-- -------------------------------------------------------------- leaderboard
-- Students change this on their own row, as they do with leaderboard_name.
alter table public.profiles add column if not exists leaderboard_hidden boolean not null default false;

drop function if exists public.pyq_leaderboard(text);
create or replace function public.pyq_leaderboard(course_code text)
returns table(name text, solved bigint, accuracy numeric, avatar_kind text, avatar_key text, avatar_config jsonb, mine boolean)
language sql
security definer set search_path = public
stable
as $$
  with wanted as (
    select upper(course_code) as code where course_code ~ '^[A-Za-z]{2,4}[0-9]{4}[A-Za-z]?$'
  ), pyq as (
    select pp.user_id,
           sum(coalesce((entry.value ->> 'earned')::numeric, 0)) as earned,
           sum((entry.value ->> 'max')::numeric) as max
      from wanted
      cross join public.pyq_progress pp
      cross join lateral jsonb_each(coalesce(pp.data -> 'best', '{}'::jsonb)) as entry(key, value)
     where entry.key ~ ('(^|-)' || lower(wanted.code) || '(-|$)')
     group by pp.user_id
  ), notes as (
    select n.user_id, sum(n.solved)::numeric as earned, sum(n.total)::numeric as max
      from public.notes_quiz_progress n, wanted
     where n.course_code = wanted.code
     group by n.user_id
  ), combined as (
    select user_id, sum(earned) as solved, sum(max) as max
      from (select * from pyq union all select * from notes) all_rows
     group by user_id
  )
  select coalesce(p.leaderboard_name, 'Student ' || substr(md5(p.id::text), 1, 6)) as name,
         round(c.solved)::bigint as solved,
         round(100 * least(c.solved / c.max, 1), 1) as accuracy,
         case when p.leaderboard_name is not null then p.avatar_kind end,
         case when p.leaderboard_name is not null then p.avatar_key end,
         case when p.leaderboard_name is not null then p.avatar_config end,
         coalesce(p.id = auth.uid(), false) as mine
    from combined c
    join public.profiles p on p.id = c.user_id
   where c.max > 0 and c.solved > 0 and not p.leaderboard_hidden
   order by solved desc, accuracy desc
   limit 200;
$$;
revoke all on function public.pyq_leaderboard(text) from public, anon, authenticated;
grant execute on function public.pyq_leaderboard(text) to anon, authenticated;
