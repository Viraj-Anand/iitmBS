-- Leaderboard page: one ranking for all courses or for one, with people who are not signed in.
-- * leaderboard(course, visitor): the list, the courses that have people, and the caller's own place.
-- * People who are not signed in appear as "Guest" and a code. The browser sends their best scores with
--   save_guest_scores; they can take themselves off again with forget_guest_scores.
-- * A guest's marks have to fit the practice time that the site has counted for that browser.
-- * Hidden students, names and avatars work as in 0040. pyq_leaderboard stays for pages that are still open.
-- Apply after 0040. It can be run again.

create table if not exists public.guest_scores (
  visitor_id uuid primary key references public.visitors (id) on delete cascade,
  best       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.guest_scores enable row level security;
revoke all on public.guest_scores from public, anon, authenticated;

-- One row per usable score. Anything a browser could have made up in the wrong shape is skipped.
create or replace function public.leaderboard_scores(p_best jsonb)
returns table(paper text, code text, earned numeric, max numeric)
language sql immutable set search_path = public
as $$
  select s.key, upper(substring(s.key from '(?:^|-)([a-z]{2}[0-9]{4})(?:-|$)')), s.earned, s.max
  from (
    select e.key,
           case when jsonb_typeof(e.value -> 'earned') = 'number' then (e.value ->> 'earned')::numeric end as earned,
           case when jsonb_typeof(e.value -> 'max') = 'number' then (e.value ->> 'max')::numeric end as max
    from jsonb_each(case when jsonb_typeof(p_best) = 'object' then p_best else '{}'::jsonb end) e
    where e.key ~ '^[a-z0-9-]{6,60}$' and e.key ~ '(^|-)[a-z]{2}[0-9]{4}(-|$)'
  ) s
  where s.max > 0 and s.max <= 2000 and s.earned >= 0 and s.earned <= s.max;
$$;
revoke all on function public.leaderboard_scores(jsonb) from public, anon, authenticated;

create or replace function public.save_guest_scores(p_visitor uuid, p_best jsonb)
returns boolean
language plpgsql
security definer set search_path = public
as $$
declare
  v_best jsonb;
  v_marks numeric;
  v_seconds bigint;
begin
  if auth.uid() is not null or not exists (select 1 from public.visitors where id = p_visitor)
     or p_best is null or length(p_best::text) > 40000 then
    return false;
  end if;
  select jsonb_object_agg(s.paper, jsonb_build_object('earned', s.earned, 'max', s.max)), sum(s.earned)
    into v_best, v_marks from public.leaderboard_scores(p_best) s;
  if v_best is null then return false; end if;
  select coalesce(sum(seconds), 0) into v_seconds from public.pyq_time_day where visitor_id = p_visitor;
  if v_marks > 40 + v_seconds / 3.0 then return false; end if;
  insert into public.guest_scores (visitor_id, best) values (p_visitor, v_best)
  on conflict (visitor_id) do update set best = excluded.best, updated_at = now();
  return true;
end;
$$;

create or replace function public.forget_guest_scores(p_visitor uuid)
returns void
language sql
security definer set search_path = public
as $$ delete from public.guest_scores where visitor_id = p_visitor; $$;

create or replace function public.leaderboard(p_course text default null, p_visitor uuid default null)
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
declare
  v_code text := upper(nullif(btrim(p_course), ''));
  v_result jsonb;
begin
  if v_code is not null and v_code !~ '^[A-Z]{2}[0-9]{4}$' then
    raise exception 'not a course code';
  end if;
  with scores as (
    select pp.user_id, null::uuid as visitor_id, s.code, s.earned, s.max, s.paper !~ '^(week|mix|review)-' as whole
      from public.pyq_progress pp cross join lateral public.leaderboard_scores(pp.data -> 'best') s
    union all
    select n.user_id, null, upper(n.course_code), least(n.solved, n.total), n.total, false
      from public.notes_quiz_progress n where n.total > 0
    union all
    select null, g.visitor_id, s.code, s.earned, s.max, s.paper !~ '^(week|mix|review)-'
      from public.guest_scores g cross join lateral public.leaderboard_scores(g.best) s
  ), allowed as (
    select s.*, p.leaderboard_name, p.avatar_kind, p.avatar_key, p.avatar_config
      from scores s left join public.profiles p on p.id = s.user_id
     where s.visitor_id is not null or (p.id is not null and not p.leaderboard_hidden)
  ), people as (
    select a.user_id, a.visitor_id, a.leaderboard_name, a.avatar_kind, a.avatar_key, a.avatar_config,
           round(sum(a.earned))::bigint as solved,
           round(100 * sum(a.earned) / sum(a.max), 1) as accuracy,
           count(*) filter (where a.whole) as papers
      from allowed a
     where v_code is null or a.code = v_code
     group by 1, 2, 3, 4, 5, 6
    having round(sum(a.earned)) > 0
  ), ranked as (
    select p.*, rank() over (order by p.solved desc, p.accuracy desc) as place,
           lag(p.solved) over (order by p.solved desc, p.accuracy desc) as above,
           row_number() over (order by p.solved desc, p.accuracy desc, md5(coalesce(p.user_id, p.visitor_id)::text)) as n,
           case when auth.uid() is not null then coalesce(p.user_id = auth.uid(), false)
                else coalesce(p.visitor_id = p_visitor, false) end as mine
      from people p
  ), shown as (
    select r.n, r.mine, jsonb_build_object(
             'place', r.place, 'solved', r.solved, 'accuracy', r.accuracy, 'papers', r.papers, 'above', r.above,
             'name', case when r.visitor_id is not null then 'Guest ' || substr(md5('guest' || r.visitor_id::text), 1, 6)
                          else coalesce(r.leaderboard_name, 'Student ' || substr(md5(r.user_id::text), 1, 6)) end,
             'guest', r.visitor_id is not null, 'mine', r.mine,
             'avatar_kind', case when r.leaderboard_name is not null then r.avatar_kind end,
             'avatar_key', case when r.leaderboard_name is not null then r.avatar_key end,
             'avatar_config', case when r.leaderboard_name is not null then r.avatar_config end) as item
      from ranked r
  )
  select jsonb_build_object(
    'people', (select count(*) from shown),
    'rows', coalesce((select jsonb_agg(item order by n) from shown where n <= 100), '[]'::jsonb),
    'me', (select item from shown where mine limit 1),
    'courses', coalesce((select jsonb_agg(jsonb_build_object('code', c.code, 'people', c.people) order by c.people desc, c.code)
                 from (select a.code, count(distinct coalesce(a.user_id, a.visitor_id)) as people
                         from allowed a where a.earned > 0 group by a.code) c), '[]'::jsonb)
  ) into v_result;
  return v_result;
end;
$$;

revoke all on function public.save_guest_scores(uuid, jsonb) from public, anon, authenticated;
revoke all on function public.forget_guest_scores(uuid) from public, anon, authenticated;
revoke all on function public.leaderboard(text, uuid) from public, anon, authenticated;
grant execute on function public.save_guest_scores(uuid, jsonb) to anon, authenticated;
grant execute on function public.forget_guest_scores(uuid) to anon, authenticated;
grant execute on function public.leaderboard(text, uuid) to anon, authenticated;

notify pgrst, 'reload schema';
