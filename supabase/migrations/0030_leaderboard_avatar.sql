-- Avatar fields on the PYQ leaderboard. Not covered by scripts/test-chat-db.mjs
-- (same as 0021_pyq_leaderboard.sql, which this recreates): pyq_progress isn't
-- part of that harness's migration chain. Apply in the SQL editor.

-- ------------------------------------------------------- leaderboard avatar
drop function if exists public.pyq_leaderboard(text);
create or replace function public.pyq_leaderboard(course_code text)
returns table(name text, solved bigint, accuracy numeric, avatar_kind text, avatar_key text)
language sql
security definer set search_path = public
stable
as $$
  select
    p.leaderboard_name as name,
    sum(coalesce((entry.value ->> 'earned')::numeric, 0))::bigint as solved,
    round(
      100 * sum(coalesce((entry.value ->> 'earned')::numeric, 0))
      / sum((entry.value ->> 'max')::numeric),
      1
    ) as accuracy,
    p.avatar_kind, p.avatar_key
  from public.pyq_progress pp
  join public.profiles p on p.id = pp.user_id
  cross join lateral jsonb_each(coalesce(pp.data -> 'best', '{}'::jsonb)) as entry(key, value)
  where p.leaderboard_name is not null
    and entry.key ~ ('^week-' || lower(course_code) || '-[0-9]+$')
  group by pp.user_id, p.leaderboard_name, p.avatar_kind, p.avatar_key
  having sum((entry.value ->> 'max')::numeric) > 0
  order by solved desc, accuracy desc
  limit 200;
$$;
revoke all on function public.pyq_leaderboard(text) from public, anon, authenticated;
grant execute on function public.pyq_leaderboard(text) to authenticated;
