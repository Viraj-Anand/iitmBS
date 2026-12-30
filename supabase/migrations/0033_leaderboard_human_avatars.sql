-- Avatar config on the PYQ leaderboard. Apply after 0032. Not covered by
-- scripts/test-chat-db.mjs (needs pyq_progress, like 0021 and 0030).

drop function if exists public.pyq_leaderboard(text);
create or replace function public.pyq_leaderboard(course_code text)
returns table(name text, solved bigint, accuracy numeric, avatar_kind text, avatar_key text, avatar_config jsonb)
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
    p.avatar_kind, p.avatar_key, p.avatar_config
  from public.pyq_progress pp
  join public.profiles p on p.id = pp.user_id
  cross join lateral jsonb_each(coalesce(pp.data -> 'best', '{}'::jsonb)) as entry(key, value)
  where p.leaderboard_name is not null
    and entry.key ~ ('^week-' || lower(course_code) || '-[0-9]+$')
  group by pp.user_id, p.leaderboard_name, p.avatar_kind, p.avatar_key, p.avatar_config
  having sum((entry.value ->> 'max')::numeric) > 0
  order by solved desc, accuracy desc
  limit 200;
$$;
revoke all on function public.pyq_leaderboard(text) from public, anon, authenticated;
grant execute on function public.pyq_leaderboard(text) to authenticated;
