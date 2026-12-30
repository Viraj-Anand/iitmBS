-- Account inbox: notifications, replies on reported issues, and moderators renaming people.
-- Apply in the SQL editor (never from a script against the live database).
--
--  * notifications: one row per message to one person. Read through RLS, marked read by a function.
--  * report_messages: the conversation under one report (a row in public.suggestions) between
--    the student who sent it and the moderators.
--  * A trigger tells the student whenever a moderator changes the status of their report.
--  * moderate_rename_user: moderators set another person's display name (students still cannot).

-- ------------------------------------------------------------ notifications
create table if not exists public.notifications (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles (id) on delete cascade,
  kind          text not null check (kind in ('report_status', 'report_reply', 'renamed', 'notice')),
  title         text not null check (char_length(title) between 1 and 160),
  body          text not null default '' check (char_length(body) <= 600),
  link          text check (link is null or link ~ '^/[A-Za-z0-9_./?=&#%-]*$'),
  suggestion_id uuid references public.suggestions (id) on delete cascade,
  read_at       timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists notifications_inbox on public.notifications (user_id, created_at desc);
create index if not exists notifications_unread on public.notifications (user_id) where read_at is null;

alter table public.notifications enable row level security;
revoke all on public.notifications from public, anon, authenticated;
grant select on public.notifications to authenticated;
drop policy if exists "notifications: read own" on public.notifications;
create policy "notifications: read own" on public.notifications for select using (user_id = auth.uid());

create or replace function public.my_unread_count()
returns integer language sql stable security definer set search_path = ''
as $$ select count(*)::int from public.notifications where user_id = auth.uid() and read_at is null; $$;

create or replace function public.mark_notifications_read(p_ids uuid[] default null)
returns integer language plpgsql security definer set search_path = ''
as $$
declare n integer;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  update public.notifications set read_at = now()
   where user_id = auth.uid() and read_at is null and (p_ids is null or id = any (p_ids));
  get diagnostics n = row_count;
  return n;
end $$;

-- ---------------------------------------------------------- report messages
create table if not exists public.report_messages (
  id            uuid primary key default gen_random_uuid(),
  suggestion_id uuid not null references public.suggestions (id) on delete cascade,
  author_id     uuid not null references public.profiles (id) on delete cascade,
  from_staff    boolean not null,
  body          text not null check (char_length(body) between 1 and 1000),
  created_at    timestamptz not null default now()
);
create index if not exists report_messages_thread on public.report_messages (suggestion_id, created_at);
alter table public.report_messages enable row level security;
revoke all on public.report_messages from public, anon, authenticated;

-- The conversation under one report: the person who sent it and moderators can read it.
create or replace function public.report_thread(p_id uuid)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if not (coalesce(public.is_moderator(), false)
          or exists (select 1 from public.suggestions s where s.id = p_id and s.user_id = auth.uid())) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object('id', m.id, 'from_staff', m.from_staff, 'body', m.body, 'created_at', m.created_at,
                                         'mine', m.author_id = auth.uid()) order by m.created_at)
    from public.report_messages m where m.suggestion_id = p_id), '[]'::jsonb);
end $$;

create or replace function public.post_report_message(p_id uuid, p_body text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_body text := btrim(coalesce(p_body, ''));
  v_staff boolean := coalesce(public.is_moderator(), false);
  v_owner uuid;
  v_title text;
  v_id uuid;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  select s.user_id, coalesce(nullif(s.payload->>'label', ''), replace(s.kind::text, '_', ' '))
    into v_owner, v_title from public.suggestions s where s.id = p_id;
  if v_owner is null then raise exception 'report not found'; end if;
  if not (v_staff or v_owner = auth.uid()) then raise exception 'not allowed' using errcode = '42501'; end if;
  if char_length(v_body) = 0 then raise exception 'write a message first'; end if;
  if char_length(v_body) > 1000 then raise exception 'keep it under 1000 characters'; end if;
  if not v_staff then
    if v_body ~* '(https?://|www\.)' then raise exception 'links are not allowed in replies'; end if;
    if (select count(*) from public.report_messages where author_id = auth.uid() and created_at > now() - interval '1 day') >= 20 then
      raise exception 'You have sent 20 replies today. Try again tomorrow.';
    end if;
    if (select count(*) from public.report_messages where suggestion_id = p_id) >= 100 then
      raise exception 'This conversation is full.';
    end if;
  end if;
  insert into public.report_messages (suggestion_id, author_id, from_staff, body)
  values (p_id, auth.uid(), v_staff and v_owner <> auth.uid(), v_body) returning id into v_id;
  -- Tell the student when a moderator answers (not when they answer themselves).
  if v_staff and v_owner <> auth.uid() then
    insert into public.notifications (user_id, kind, title, body, link, suggestion_id)
    values (v_owner, 'report_reply', 'A moderator replied to your report', left(v_body, 300), '/account#report-' || p_id, p_id);
  end if;
  return jsonb_build_object('id', v_id);
end $$;

-- For the moderation queue: which reports have a conversation, and who spoke last.
create or replace function public.moderate_report_threads(p_ids uuid[])
returns table (suggestion_id uuid, messages integer, last_from_staff boolean, last_at timestamptz)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not coalesce(public.is_moderator(), false) then
    raise exception 'Moderator access required' using errcode = '42501';
  end if;
  return query
    select m.suggestion_id, count(*)::int, (array_agg(m.from_staff order by m.created_at desc))[1], max(m.created_at)
    from public.report_messages m where m.suggestion_id = any (p_ids) group by m.suggestion_id;
end $$;

-- ------------------------------------------------- tell the student about a decision
create or replace function public.notify_report_status()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare v_title text; v_head text;
begin
  if new.status is not distinct from old.status or new.user_id is null then return new; end if;
  v_title := coalesce(nullif(new.payload->>'label', ''), replace(new.kind::text, '_', ' '));
  v_head := case new.status::text
    when 'approved' then 'Your report was approved'
    when 'rejected' then 'Your report was closed without a change'
    when 'merged'   then 'Your report was resolved'
    else null end;
  if v_head is null then return new; end if;
  insert into public.notifications (user_id, kind, title, body, link, suggestion_id)
  values (new.user_id, 'report_status', v_head, left(v_title || coalesce(' · ' || nullif(new.review_note, ''), ''), 600),
          '/account#report-' || new.id, new.id);
  return new;
end $$;
revoke all on function public.notify_report_status() from public, anon, authenticated;
drop trigger if exists notify_report_status on public.suggestions;
create trigger notify_report_status after update of status on public.suggestions
  for each row execute function public.notify_report_status();

-- ------------------------------------------------------ moderators rename people
-- Only an admin could change a display name (0010). The rename function below sets a
-- flag for its own transaction, and the guard lets exactly that through.
create or replace function public.guard_profile_update()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_admin() then
    if new.role is distinct from old.role then
      raise exception 'only an admin can change roles';
    end if;
    if new.is_iitm is distinct from old.is_iitm then
      raise exception 'is_iitm is set from the verified email only';
    end if;
    if new.display_name is distinct from old.display_name
       and coalesce(current_setting('app.moderator_rename', true), '') <> 'on' then
      raise exception 'display name is set from your Google account';
    end if;
  end if;
  return new;
end $$;

create or replace function public.moderate_find_users(p_query text)
returns table (id uuid, display_name text, role text, is_iitm boolean, created_at timestamptz)
language plpgsql stable security definer set search_path = ''
as $$
declare q text := btrim(coalesce(p_query, ''));
begin
  if auth.uid() is null or not coalesce(public.is_moderator(), false) then
    raise exception 'Moderator access required' using errcode = '42501';
  end if;
  if char_length(q) < 2 then raise exception 'type at least 2 letters'; end if;
  return query
    select p.id, p.display_name, p.role::text, p.is_iitm, p.created_at from public.profiles p
    where p.display_name ilike '%' || replace(replace(q, '%', ''), '_', '') || '%'
    order by p.display_name limit 20;
end $$;

create or replace function public.moderate_rename_user(p_id uuid, p_name text)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  v_name text := btrim(regexp_replace(coalesce(p_name, ''), '\s+', ' ', 'g'));
  v_target text;
  v_old text;
begin
  if auth.uid() is null or not coalesce(public.is_moderator(), false) then
    raise exception 'Moderator access required' using errcode = '42501';
  end if;
  if char_length(v_name) < 1 or char_length(v_name) > 40 then raise exception 'use 1 to 40 characters'; end if;
  if v_name ~* '(https?://|www\.|@)' then raise exception 'no links or @ in names'; end if;
  select role::text, display_name into v_target, v_old from public.profiles where id = p_id;
  if v_target is null then raise exception 'person not found'; end if;
  if v_target <> 'student' and not coalesce(public.is_admin(), false) then
    raise exception 'only an admin can rename a moderator or admin';
  end if;
  perform set_config('app.moderator_rename', 'on', true);
  update public.profiles set display_name = v_name where id = p_id;
  perform set_config('app.moderator_rename', 'off', true);
  if p_id <> auth.uid() then
    insert into public.notifications (user_id, kind, title, body, link)
    values (p_id, 'renamed', 'A moderator changed your display name', 'It now reads "' || v_name || '".', '/account');
  end if;
  return v_name;
end $$;

-- --------------------------------------------------------------------- grants
revoke all on function public.my_unread_count() from public, anon, authenticated;
revoke all on function public.mark_notifications_read(uuid[]) from public, anon, authenticated;
revoke all on function public.report_thread(uuid) from public, anon, authenticated;
revoke all on function public.post_report_message(uuid, text) from public, anon, authenticated;
revoke all on function public.moderate_report_threads(uuid[]) from public, anon, authenticated;
revoke all on function public.moderate_find_users(text) from public, anon, authenticated;
revoke all on function public.moderate_rename_user(uuid, text) from public, anon, authenticated;
grant execute on function public.my_unread_count() to authenticated;
grant execute on function public.mark_notifications_read(uuid[]) to authenticated;
grant execute on function public.report_thread(uuid) to authenticated;
grant execute on function public.post_report_message(uuid, text) to authenticated;
grant execute on function public.moderate_report_threads(uuid[]) to authenticated;
grant execute on function public.moderate_find_users(text) to authenticated;
grant execute on function public.moderate_rename_user(uuid, text) to authenticated;
