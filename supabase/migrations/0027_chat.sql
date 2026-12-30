-- Student chat: one general room, one per level and one per course.
-- * Only verified IITM BS student addresses can read or write. Moderators can use any address.
-- * The browser never touches the tables. Every function below checks access itself.
-- * A message goes out with the chat name only, never with an account id, an email or a Google name.
-- * Messages are kept for 6 months and the moderator log for 12 (chat_cleanup, daily).
-- Apply in the SQL editor before the site is deployed. It can be run again.

-- ----------------------------------------------------------------- tables
create table if not exists public.chat_rooms (
  id     text primary key,
  locked boolean not null default false,
  -- goes up when rows are really deleted, so that open pages load the room again
  epoch  integer not null default 0,
  constraint chat_rooms_id check (id ~ '^(general|level:(foundation|diploma|degree)|course:[A-Z]{2,3}[0-9]{4})$')
);

-- Same list as src/lib/chat-rooms.ts, which builds it from data/. A new course needs its row here.
insert into public.chat_rooms (id) values
  ('general'), ('level:foundation'), ('level:diploma'), ('level:degree'), ('course:BT4001'),
  ('course:BT4002'), ('course:CS1001'), ('course:CS1002'), ('course:CS2001'), ('course:CS2002'),
  ('course:CS2003'), ('course:CS2004'), ('course:CS2005'), ('course:CS2006'), ('course:CS2007'),
  ('course:CS2008'), ('course:CS3001'), ('course:CS3002'), ('course:CS3003'), ('course:CS3004'),
  ('course:CS3005'), ('course:CS3021'), ('course:CS3031'), ('course:CS4001'), ('course:CS4003'),
  ('course:CS4010'), ('course:CS4021'), ('course:CS4022'), ('course:CS4024'), ('course:CS4032'),
  ('course:DA2001'), ('course:DA4001'), ('course:DA5001'), ('course:DA5002'), ('course:DA5003'),
  ('course:DA5004'), ('course:DA5005'), ('course:DA5006'), ('course:DA5007'), ('course:DA5013'),
  ('course:DA5014'), ('course:DA6004'), ('course:EE2103'), ('course:EE2105'), ('course:EE2106'),
  ('course:EE4001'), ('course:EE4103'), ('course:EE5102'), ('course:GN3001'), ('course:HS1001'),
  ('course:HS1002'), ('course:MA1001'), ('course:MA1002'), ('course:MA1003'), ('course:MA1004'),
  ('course:MA2001'), ('course:MA3001'), ('course:MA3012'), ('course:MA3014'), ('course:MA3015'),
  ('course:MS2001'), ('course:MS2002'), ('course:MS3002'), ('course:MS3033'), ('course:MS3034'),
  ('course:MS4001'), ('course:MS4002'), ('course:MS4003'), ('course:MS4023'), ('course:SE2001'),
  ('course:SE2002')
on conflict (id) do nothing;

create table if not exists public.chat_names (
  user_id    uuid primary key references public.profiles (id) on delete cascade,
  name       text not null,
  -- letters and digits only, in lower case: "Ravi K" and "ravi_k" are the same name
  name_key   text not null unique,
  created_at timestamptz not null default now(),
  constraint chat_names_length check (length(name) between 3 and 24)
);

create sequence if not exists public.chat_rev;

create table if not exists public.chat_messages (
  id         bigint generated always as identity primary key,
  room       text not null references public.chat_rooms (id),
  user_id    uuid not null references public.profiles (id) on delete cascade,
  body       text not null,
  reply_to   bigint references public.chat_messages (id) on delete set null,
  -- held: hidden by reports until a moderator looks. hidden: by a moderator.
  status     text not null default 'visible',
  -- changes with every edit, so a page can ask for "everything since"
  rev        bigint not null default 0,
  created_at timestamptz not null default now(),
  edited_at  timestamptz,
  constraint chat_messages_status check (status in ('visible', 'held', 'hidden', 'deleted')),
  constraint chat_messages_body check (length(body) <= 1000 and (length(body) >= 1 or status = 'deleted'))
);

create index if not exists chat_messages_room on public.chat_messages (room, id desc);
create index if not exists chat_messages_rev on public.chat_messages (room, rev);
create index if not exists chat_messages_user on public.chat_messages (user_id, id desc);
create index if not exists chat_messages_reply on public.chat_messages (reply_to) where reply_to is not null;
create index if not exists chat_messages_age on public.chat_messages (created_at);

create table if not exists public.chat_reports (
  message_id bigint not null references public.chat_messages (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  reason     text not null,
  -- the text at the time of the report: the author may edit or delete it
  body       text not null,
  resolved   boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (message_id, user_id),
  constraint chat_reports_reason check (reason in ('spam', 'abuse', 'exam', 'personal', 'other'))
);
create index if not exists chat_reports_open on public.chat_reports (message_id) where not resolved;
create index if not exists chat_reports_user on public.chat_reports (user_id, created_at desc);

create table if not exists public.chat_mutes (
  id         uuid not null unique default gen_random_uuid(),
  user_id    uuid primary key references public.profiles (id) on delete cascade,
  until      timestamptz not null, -- 'infinity' for a permanent mute
  created_at timestamptz not null default now()
);

create table if not exists public.chat_mod_log (
  id         bigint generated always as identity primary key,
  actor      uuid references public.profiles (id) on delete set null,
  action     text not null,
  room       text,
  message_id bigint,
  target     uuid references public.profiles (id) on delete set null,
  note       text,
  created_at timestamptz not null default now()
);
create index if not exists chat_mod_log_age on public.chat_mod_log (created_at desc);

alter table public.chat_rooms    enable row level security;
alter table public.chat_names    enable row level security;
alter table public.chat_messages enable row level security;
alter table public.chat_reports  enable row level security;
alter table public.chat_mutes    enable row level security;
alter table public.chat_mod_log  enable row level security;
revoke all on public.chat_rooms, public.chat_names, public.chat_messages, public.chat_reports,
  public.chat_mutes, public.chat_mod_log from public, anon, authenticated;
revoke all on sequence public.chat_rev from public, anon, authenticated;

-- --------------------------------------------------------------- triggers
-- Changes in one room get their number one after the other. Without the lock a slow
-- write could appear with a lower number than one that pages have already seen.
create or replace function public.chat_stamp()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  perform pg_advisory_xact_lock(27, hashtext(new.room));
  new.rev := nextval('public.chat_rev');
  return new;
end;
$$;

drop trigger if exists chat_stamp on public.chat_messages;
create trigger chat_stamp before insert or update on public.chat_messages
  for each row execute function public.chat_stamp();

create or replace function public.chat_rows_deleted()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  update public.chat_rooms set epoch = epoch + 1 where id in (select room from gone);
  return null;
end;
$$;

drop trigger if exists chat_rows_deleted on public.chat_messages;
create trigger chat_rows_deleted after delete on public.chat_messages
  referencing old table as gone
  for each statement execute function public.chat_rows_deleted();

-- ----------------------------------------------------------------- access
-- Read from auth.users each time: profiles.is_iitm is set only at the first sign-in.
create or replace function public.is_student()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (
    select 1 from auth.users
    where id = auth.uid()
      and email_confirmed_at is not null
      and lower(email) ~ '@((ds|es)\.)?study\.iitm\.ac\.in$'
  );
$$;

create or replace function public.chat_allowed()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select auth.uid() is not null
    and (coalesce(public.is_moderator(), false) or coalesce(public.is_student(), false));
$$;

create or replace function public.chat_require_access()
returns void
language plpgsql
security definer set search_path = public
stable
as $$
begin
  if not public.chat_allowed() then
    raise exception 'chat is only for IITM BS student accounts' using errcode = '42501';
  end if;
end;
$$;

create or replace function public.chat_require_moderator()
returns void
language plpgsql
security definer set search_path = public
stable
as $$
begin
  if auth.uid() is null or not coalesce(public.is_moderator(), false) then
    raise exception 'moderators only' using errcode = '42501';
  end if;
end;
$$;

create or replace function public.chat_require_unmuted()
returns void
language plpgsql
security definer set search_path = public
stable
as $$
declare
  v_until timestamptz;
begin
  select until into v_until from public.chat_mutes where user_id = auth.uid() and until > now();
  if v_until = 'infinity' then
    raise exception 'A moderator has muted you in chat.';
  elsif v_until is not null then
    raise exception 'A moderator has muted you until %.', to_char(v_until at time zone 'Asia/Kolkata', 'FMDD Mon, HH24:MI');
  end if;
end;
$$;

create or replace function public.chat_require_unlocked(p_room text)
returns void
language plpgsql
security definer set search_path = public
stable
as $$
declare
  v_locked boolean;
begin
  select locked into v_locked from public.chat_rooms where id = p_room;
  if v_locked is null then
    raise exception 'This room does not exist.';
  end if;
  if v_locked and not coalesce(public.is_moderator(), false) then
    raise exception 'A moderator has locked this room.';
  end if;
end;
$$;

-- ------------------------------------------------------------------- text
-- Whole host only: "github.com.evil.com", "me@github.com" and "github.com:80" all fail.
create or replace function public.chat_host_ok(p_host text)
returns boolean
language sql
immutable
set search_path = public
as $$
  select regexp_replace(lower(p_host), '[^a-z0-9]+$', '')
    ~ '^([a-z0-9-]+\.)*(nptel\.ac\.in|youtube\.com|youtu\.be|github\.com|iitm\.ac\.in)$';
$$;

-- Tidies a message and refuses what is not allowed in one. Same link rule as chatLinks() in src/lib/chat.ts.
create or replace function public.chat_clean(p_body text)
returns text
language plpgsql
immutable
set search_path = public
as $$
declare
  v text := coalesce(p_body, '');
  v_rest text;
  v_host text;
begin
  if length(v) > 5000 then
    raise exception 'Keep the message under 1000 characters.';
  end if;
  v := replace(replace(v, E'\r\n', E'\n'), E'\r', E'\n');
  v := regexp_replace(v, E'[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x7f]', '', 'g');
  -- invisible and direction-changing characters; joiners stay, Hindi and emoji need them
  v := regexp_replace(v, '[\u200b\u200e\u200f\u2060\ufeff\u202a-\u202e\u2066-\u2069]', '', 'g');
  v := regexp_replace(v, E'\n[ \t]*\n([ \t]*\n)+', E'\n\n', 'g');
  v := regexp_replace(v, '^\s+|\s+$', '', 'g');
  if regexp_replace(v, '[\s\u200c\u200d\u2800\u3164\u00ad]', '', 'g') = '' then
    raise exception 'Write a message first.';
  end if;
  if length(v) > 1000 then
    raise exception 'Keep the message under 1000 characters.';
  end if;

  if v ~* '[a-z0-9._%+-]+@([a-z0-9-]+\.)+[a-z]{2,}' then
    raise exception 'Do not share email addresses in chat.';
  end if;

  for v_host in select m[2] from regexp_matches(v, '([a-z][a-z0-9+.-]*)://([^\s/?#]*)', 'gi') as m loop
    if not public.chat_host_ok(v_host) then
      raise exception 'Links are allowed only to NPTEL, YouTube, GitHub and iitm.ac.in.';
    end if;
  end loop;
  if exists (select 1 from regexp_matches(v, '([a-z][a-z0-9+.-]*)://', 'gi') as m where lower(m[1]) not in ('http', 'https')) then
    raise exception 'Links are allowed only to NPTEL, YouTube, GitHub and iitm.ac.in.';
  end if;
  -- addresses without https://. Endings that are also common in code, such as df.info, need a "/" after them.
  v_rest := regexp_replace(v, 'https?://\S*', ' ', 'gi');
  for v_host in
    select m[1] from regexp_matches(v_rest, '((?:[a-z0-9-]+\.)+[a-z]{2,})/', 'gi') as m
    union all
    select m[1] from regexp_matches(v_rest, '((?:[a-z0-9-]+\.)+(?:com|org|net|in|gg|ly|xyz|shop|site|club|online|me))(?![a-z0-9_(-])', 'gi') as m
    union all
    select m[1] from regexp_matches(v_rest, '\y(www\.[^\s/?#]+)', 'gi') as m
  loop
    if not public.chat_host_ok(v_host) then
      raise exception 'Links are allowed only to NPTEL, YouTube, GitHub and iitm.ac.in.';
    end if;
  end loop;

  -- phone numbers: 98765 43210, 987-654-3210, +91 9876543210, +44 7911 123456
  if v_rest ~ '(^|[^0-9.])(\+?91[ -]?|0)?[6-9][0-9]{4}[ -]?[0-9]{5}([^0-9]|$)'
     or v_rest ~ '(^|[^0-9.])[6-9][0-9]{2}[ -][0-9]{3}[ -][0-9]{4}([^0-9]|$)'
     or v_rest ~ '\+[0-9]([ -]?[0-9]){9,}' then
    raise exception 'Do not share phone numbers in chat.';
  end if;
  return v;
end;
$$;

-- What a page gets for one message.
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

-- ---------------------------------------------------------------- reading
create or replace function public.chat_me()
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
declare
  v_mute timestamptz;
begin
  if not public.chat_allowed() then
    return jsonb_build_object('access', false);
  end if;
  select until into v_mute from public.chat_mutes where user_id = auth.uid() and until > now();
  return jsonb_build_object(
    'access', true,
    'name', (select name from public.chat_names where user_id = auth.uid()),
    'moderator', coalesce(public.is_moderator(), false),
    'muted', v_mute is not null,
    'muted_until', case when v_mute <> 'infinity' then v_mute end
  );
end;
$$;

-- newest message of each room, for the unread dots
create or replace function public.chat_activity()
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
begin
  perform public.chat_require_access();
  return coalesce((
    select jsonb_object_agg(r.id, m.id)
    from public.chat_rooms r
    cross join lateral (
      select id from public.chat_messages
      where room = r.id and status = 'visible' order by id desc limit 1
    ) m
  ), '{}'::jsonb);
end;
$$;

-- p_since null: the newest 50, or the 50 before p_before.
-- p_since set:  only what changed after that number, without a list when nothing did.
create or replace function public.chat_fetch(p_room text, p_since bigint default null, p_before bigint default null)
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
declare
  v_mod boolean := coalesce(public.is_moderator(), false);
  v_room public.chat_rooms;
  v_list jsonb;
  v_count int;
  v_rev bigint;
begin
  perform public.chat_require_access();
  select * into v_room from public.chat_rooms where id = p_room;
  if not found then
    raise exception 'This room does not exist.';
  end if;

  if p_since is not null then
    select jsonb_agg(public.chat_message_json(t, v_mod) order by t.id), max(t.rev), count(*)
      into v_list, v_rev, v_count
      from (select * from public.chat_messages where room = p_room and rev > p_since order by rev limit 200) t;
    return jsonb_strip_nulls(jsonb_build_object(
      'epoch', v_room.epoch, 'locked', v_room.locked, 'messages', v_list, 'rev', v_rev,
      'more', case when v_count = 200 then true end));
  end if;

  select jsonb_agg(public.chat_message_json(t.m, v_mod) order by (t.m).id) filter (where t.n <= 50), count(*)
    into v_list, v_count
    from (
      select m, row_number() over (order by m.id desc) as n
      from public.chat_messages m
      where m.room = p_room and (p_before is null or m.id < p_before)
        and (m.status = 'visible' or (m.status <> 'deleted' and (v_mod or m.user_id = auth.uid())))
      order by m.id desc limit 51
    ) t;
  return jsonb_build_object(
    'epoch', v_room.epoch, 'locked', v_room.locked,
    'messages', coalesce(v_list, '[]'::jsonb), 'more', v_count > 50,
    'rev', coalesce((select max(rev) from public.chat_messages where room = p_room), 0));
end;
$$;

-- ---------------------------------------------------------------- writing
create or replace function public.chat_set_name(p_name text)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), ' +', ' ', 'g');
  v_key text;
  v_plain text;
begin
  perform public.chat_require_access();
  if exists (select 1 from public.chat_names where user_id = auth.uid()) then
    raise exception 'You already have a chat name.';
  end if;
  if v_name !~ '^[A-Za-z][A-Za-z0-9 _.-]{1,22}[A-Za-z0-9]$' then
    raise exception 'Use 3 to 24 English letters, digits, spaces, dots or dashes, starting with a letter.';
  end if;
  if v_name ~ '[0-9]{5}' then
    raise exception 'Do not put a phone or roll number in your chat name.';
  end if;
  v_key := regexp_replace(lower(v_name), '[^a-z0-9]', '', 'g');
  if length(v_key) < 3 then
    raise exception 'Use at least 3 letters or digits.';
  end if;
  -- "4dm1n" reads as "admin"
  v_plain := translate(v_key, '013457', 'oieast');
  if v_plain ~ '(admin|moderator|iitm|official|staff|professor|instructor|support)'
     or lower(v_name) ~ '(^|[^a-z])(mod|mods|prof|faculty|deleted|system)([^a-z]|$)' then
    raise exception 'That name looks like the course or site team. Choose another one.';
  end if;
  begin
    insert into public.chat_names (user_id, name, name_key) values (auth.uid(), v_name, v_key);
  exception when unique_violation then
    raise exception 'That name is taken. Choose another one.';
  end;
  return v_name;
end;
$$;

create or replace function public.chat_send(p_room text, p_body text, p_reply_to bigint default null)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  v_body text;
  v_last public.chat_messages;
  v_new public.chat_messages;
begin
  perform public.chat_require_access();
  -- one send at a time per person, so that two at once cannot both pass the limits
  perform pg_advisory_xact_lock(28, hashtext(auth.uid()::text));
  perform public.chat_require_unmuted();
  perform public.chat_require_unlocked(p_room);
  if not exists (select 1 from public.chat_names where user_id = auth.uid()) then
    raise exception 'Choose a chat name first.';
  end if;
  v_body := public.chat_clean(p_body);

  select * into v_last from public.chat_messages where user_id = auth.uid() order by id desc limit 1;
  if v_last.created_at > clock_timestamp() - interval '5 seconds' then
    raise exception 'Wait a few seconds before the next message.';
  end if;
  if lower(v_last.body) = lower(v_body) then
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

  insert into public.chat_messages (room, user_id, body, reply_to, created_at)
  values (p_room, auth.uid(), v_body, p_reply_to, clock_timestamp())
  returning * into v_new;
  return public.chat_message_json(v_new, coalesce(public.is_moderator(), false));
end;
$$;

create or replace function public.chat_edit(p_id bigint, p_body text)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  v_body text;
  v_row public.chat_messages;
begin
  perform public.chat_require_access();
  perform public.chat_require_unmuted();
  select * into v_row from public.chat_messages where id = p_id and user_id = auth.uid() for update;
  if not found or v_row.status <> 'visible' then
    raise exception 'This message cannot be edited.';
  end if;
  perform public.chat_require_unlocked(v_row.room);
  if v_row.created_at < now() - interval '15 minutes' then
    raise exception 'A message can be edited for 15 minutes only.';
  end if;
  if v_row.edited_at > clock_timestamp() - interval '5 seconds' then
    raise exception 'Wait a few seconds before the next edit.';
  end if;
  v_body := public.chat_clean(p_body);
  update public.chat_messages set body = v_body, edited_at = clock_timestamp() where id = p_id returning * into v_row;
  return public.chat_message_json(v_row, coalesce(public.is_moderator(), false));
end;
$$;

-- The row stays without its text, so that open pages notice and the daily limit still counts it.
create or replace function public.chat_delete(p_id bigint)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  perform public.chat_require_access();
  update public.chat_messages set body = '', status = 'deleted'
  where id = p_id and user_id = auth.uid() and status <> 'deleted';
  if not found then
    raise exception 'This message cannot be deleted.';
  end if;
end;
$$;

create or replace function public.chat_report(p_id bigint, p_reason text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
begin
  perform public.chat_require_access();
  if p_reason is null or p_reason not in ('spam', 'abuse', 'exam', 'personal', 'other') then
    raise exception 'Choose a reason.';
  end if;
  select * into v_row from public.chat_messages where id = p_id for update;
  if not found or v_row.status <> 'visible' then
    raise exception 'This message is already gone.';
  end if;
  if v_row.user_id = auth.uid() then
    raise exception 'You cannot report your own message.';
  end if;
  if (select count(*) from public.chat_reports
      where user_id = auth.uid() and created_at > now() - interval '24 hours') >= 20 then
    raise exception 'You have reported 20 messages today. Try again tomorrow.';
  end if;
  insert into public.chat_reports (message_id, user_id, reason, body)
  values (p_id, auth.uid(), p_reason, v_row.body)
  on conflict do nothing;
  if not found then
    raise exception 'You have already reported this message.';
  end if;
  if (select count(*) from public.chat_reports where message_id = p_id and not resolved) >= 3 then
    update public.chat_messages set status = 'held' where id = p_id;
  end if;
end;
$$;

-- ------------------------------------------------------------- moderators
create or replace function public.chat_mod_message(p_id bigint, p_action text)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
begin
  perform public.chat_require_moderator();
  select * into v_row from public.chat_messages where id = p_id for update;
  if not found then
    raise exception 'This message is gone.';
  end if;
  -- "resolve" closes the reports on a message that its author has already deleted
  if p_action is null or p_action not in ('hide', 'restore', 'delete', 'resolve') then
    raise exception 'unknown action';
  end if;
  if v_row.status = 'deleted' and p_action <> 'resolve' then
    raise exception 'This message is already deleted.';
  end if;
  if p_action = 'hide' then
    update public.chat_messages set status = 'hidden' where id = p_id;
  elsif p_action = 'restore' and v_row.status <> 'visible' then
    update public.chat_messages set status = 'visible' where id = p_id;
  elsif p_action = 'delete' then
    update public.chat_messages set status = 'deleted', body = '' where id = p_id;
  end if;
  update public.chat_reports set resolved = true where message_id = p_id and not resolved;
  insert into public.chat_mod_log (actor, action, room, message_id, target)
  values (auth.uid(), p_action, v_row.room, p_id, v_row.user_id);
end;
$$;

-- p_days: 1, 7 or null for good
create or replace function public.chat_mod_mute(p_id bigint, p_days integer default null)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
begin
  perform public.chat_require_moderator();
  if p_days is not null and p_days not in (1, 7) then
    raise exception 'choose 1 day, 7 days or permanent';
  end if;
  select * into v_row from public.chat_messages where id = p_id;
  if not found then
    raise exception 'This message is gone.';
  end if;
  if public.current_role_of(v_row.user_id) <> 'student' then
    raise exception 'A moderator cannot be muted.';
  end if;
  insert into public.chat_mutes (user_id, until)
  values (v_row.user_id, case when p_days is null then 'infinity'::timestamptz else now() + make_interval(days => p_days) end)
  on conflict (user_id) do update set until = excluded.until, created_at = now();
  insert into public.chat_mod_log (actor, action, room, message_id, target, note)
  values (auth.uid(), 'mute', v_row.room, p_id, v_row.user_id, coalesce(p_days || ' days', 'permanent'));
end;
$$;

create or replace function public.chat_mod_unmute(p_mute uuid)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_user uuid;
begin
  perform public.chat_require_moderator();
  delete from public.chat_mutes where id = p_mute returning user_id into v_user;
  if v_user is null then
    raise exception 'This mute has already ended.';
  end if;
  insert into public.chat_mod_log (actor, action, target) values (auth.uid(), 'unmute', v_user);
end;
$$;

create or replace function public.chat_mod_lock(p_room text, p_locked boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  perform public.chat_require_moderator();
  update public.chat_rooms set locked = coalesce(p_locked, true) where id = p_room;
  if not found then
    raise exception 'This room does not exist.';
  end if;
  insert into public.chat_mod_log (actor, action, room)
  values (auth.uid(), case when coalesce(p_locked, true) then 'lock' else 'unlock' end, p_room);
end;
$$;

-- For an offensive chat name: a neutral one takes its place.
create or replace function public.chat_mod_reset_name(p_id bigint)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
  v_name text := 'Student ' || substr(replace(gen_random_uuid()::text, '-', ''), 1, 8);
  v_old text;
begin
  perform public.chat_require_moderator();
  select * into v_row from public.chat_messages where id = p_id;
  if not found then
    raise exception 'This message is gone.';
  end if;
  if public.current_role_of(v_row.user_id) <> 'student' then
    raise exception 'A moderator''s name cannot be reset.';
  end if;
  select name into v_old from public.chat_names where user_id = v_row.user_id;
  update public.chat_names set name = v_name, name_key = lower(replace(v_name, ' ', '')) where user_id = v_row.user_id;
  update public.chat_rooms set epoch = epoch + 1
  where id in (select room from public.chat_messages where user_id = v_row.user_id);
  insert into public.chat_mod_log (actor, action, room, message_id, target, note)
  values (auth.uid(), 'reset name', v_row.room, p_id, v_row.user_id, v_old);
end;
$$;

create or replace function public.chat_mod_queue()
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
begin
  perform public.chat_require_moderator();
  return jsonb_build_object(
    'messages', coalesce((
      select jsonb_agg(x order by x_held desc, x_id desc) from (
        select m.id as x_id, m.status = 'held' as x_held, jsonb_build_object(
          'id', m.id, 'room', m.room, 'status', m.status, 'at', m.created_at,
          'name', (select n.name from public.chat_names n where n.user_id = m.user_id),
          'body', case when m.status = 'deleted' then (select r.body from public.chat_reports r where r.message_id = m.id order by r.created_at desc limit 1) else m.body end,
          'reports', coalesce((select jsonb_object_agg(q.reason, q.n) from (
            select reason, count(*) as n from public.chat_reports r where r.message_id = m.id and not r.resolved group by reason) q), '{}'::jsonb)
        ) as x
        from public.chat_messages m
        where m.status = 'held' or exists (select 1 from public.chat_reports r where r.message_id = m.id and not r.resolved)
        order by 2 desc, 1 desc limit 100
      ) t), '[]'::jsonb),
    'mutes', coalesce((
      select jsonb_agg(jsonb_build_object('id', u.id,
               'name', (select n.name from public.chat_names n where n.user_id = u.user_id),
               'until', case when u.until <> 'infinity' then u.until end) order by u.created_at desc)
      from public.chat_mutes u where u.until > now()), '[]'::jsonb),
    'locked', coalesce((select jsonb_agg(id order by id) from public.chat_rooms where locked), '[]'::jsonb),
    'log', coalesce((
      select jsonb_agg(jsonb_build_object('id', l.id, 'action', l.action, 'room', l.room, 'note', l.note, 'at', l.created_at,
               'by', (select coalesce(n.name, p.display_name) from public.profiles p left join public.chat_names n on n.user_id = p.id where p.id = l.actor),
               'name', (select n.name from public.chat_names n where n.user_id = l.target)) order by l.id desc)
      from (select * from public.chat_mod_log order by id desc limit 30) l), '[]'::jsonb)
  );
end;
$$;

-- -------------------------------------------------------------- retention
create or replace function public.chat_cleanup()
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  delete from public.chat_messages where created_at < now() - interval '6 months';
  delete from public.chat_mod_log where created_at < now() - interval '12 months';
  delete from public.chat_mutes where until < now();
end;
$$;

do $$
begin
  create extension if not exists pg_cron;
  perform cron.schedule('chat-cleanup', '30 21 * * *', 'select public.chat_cleanup()'); -- 03:00 in India
exception when others then
  raise warning 'Chat works, but the daily cleanup is not scheduled: %. Turn on pg_cron under Database > Extensions and run this file again.', sqlerrm;
end;
$$;

-- ----------------------------------------------------------------- grants
-- helpers: nobody calls these from outside
revoke all on function public.chat_stamp() from public, anon, authenticated;
revoke all on function public.chat_rows_deleted() from public, anon, authenticated;
revoke all on function public.is_student() from public, anon, authenticated;
revoke all on function public.chat_allowed() from public, anon, authenticated;
revoke all on function public.chat_require_access() from public, anon, authenticated;
revoke all on function public.chat_require_moderator() from public, anon, authenticated;
revoke all on function public.chat_require_unmuted() from public, anon, authenticated;
revoke all on function public.chat_require_unlocked(text) from public, anon, authenticated;
revoke all on function public.chat_host_ok(text) from public, anon, authenticated;
revoke all on function public.chat_clean(text) from public, anon, authenticated;
revoke all on function public.chat_message_json(public.chat_messages, boolean) from public, anon, authenticated;
revoke all on function public.chat_cleanup() from public, anon, authenticated;

-- the site: signed-in people only
revoke all on function public.chat_me() from public, anon, authenticated;
revoke all on function public.chat_activity() from public, anon, authenticated;
revoke all on function public.chat_fetch(text, bigint, bigint) from public, anon, authenticated;
revoke all on function public.chat_set_name(text) from public, anon, authenticated;
revoke all on function public.chat_send(text, text, bigint) from public, anon, authenticated;
revoke all on function public.chat_edit(bigint, text) from public, anon, authenticated;
revoke all on function public.chat_delete(bigint) from public, anon, authenticated;
revoke all on function public.chat_report(bigint, text) from public, anon, authenticated;
revoke all on function public.chat_mod_message(bigint, text) from public, anon, authenticated;
revoke all on function public.chat_mod_mute(bigint, integer) from public, anon, authenticated;
revoke all on function public.chat_mod_unmute(uuid) from public, anon, authenticated;
revoke all on function public.chat_mod_lock(text, boolean) from public, anon, authenticated;
revoke all on function public.chat_mod_reset_name(bigint) from public, anon, authenticated;
revoke all on function public.chat_mod_queue() from public, anon, authenticated;

grant execute on function public.chat_me() to authenticated;
grant execute on function public.chat_activity() to authenticated;
grant execute on function public.chat_fetch(text, bigint, bigint) to authenticated;
grant execute on function public.chat_set_name(text) to authenticated;
grant execute on function public.chat_send(text, text, bigint) to authenticated;
grant execute on function public.chat_edit(bigint, text) to authenticated;
grant execute on function public.chat_delete(bigint) to authenticated;
grant execute on function public.chat_report(bigint, text) to authenticated;
grant execute on function public.chat_mod_message(bigint, text) to authenticated;
grant execute on function public.chat_mod_mute(bigint, integer) to authenticated;
grant execute on function public.chat_mod_unmute(uuid) to authenticated;
grant execute on function public.chat_mod_lock(text, boolean) to authenticated;
grant execute on function public.chat_mod_reset_name(bigint) to authenticated;
grant execute on function public.chat_mod_queue() to authenticated;

notify pgrst, 'reload schema';
