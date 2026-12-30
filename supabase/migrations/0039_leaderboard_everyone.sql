-- PYQ leaderboard, final version. Apply last. It replaces 0021, 0022, 0024,
-- 0030 and 0033 (do not run 0030 or 0033: they are built on the old 0021
-- definition and would drop the notes-quiz scores).
--
--  * Everyone with a scored attempt appears, with no sign-up step.
--  * A student who chose a leaderboard name is shown by it. Everyone else is
--    shown as "Student" plus six letters or digits derived from their id, so a
--    real name, email or Google name is never shown.
--  * Counts PYQ papers and notes-quiz answers together, as 0024 did.
--  * Returns the avatar so the leaderboard can draw it.
--  * Open to signed-out visitors again (0030 and 0033 had narrowed it).

drop function if exists public.pyq_leaderboard(text);
create or replace function public.pyq_leaderboard(course_code text)
returns table(name text, solved bigint, accuracy numeric, avatar_kind text, avatar_key text, avatar_config jsonb)
language sql
security definer set search_path = public
stable
as $$
  with wanted as (select course_code as code),
  pyq as (
    select pp.user_id,
           sum(coalesce((entry.value ->> 'earned')::numeric, 0)) as earned,
           sum((entry.value ->> 'max')::numeric) as max
      from public.pyq_progress pp
      cross join lateral jsonb_each(coalesce(pp.data -> 'best', '{}'::jsonb)) as entry(key, value)
     where entry.key ~ ('(^|-)' || lower(course_code) || '(-|$)')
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
         round(100 * c.solved / c.max, 1) as accuracy,
         p.avatar_kind, p.avatar_key, p.avatar_config
    from combined c
    join public.profiles p on p.id = c.user_id
   where c.max > 0
   order by solved desc, accuracy desc
   limit 200;
$$;
revoke all on function public.pyq_leaderboard(text) from public, anon, authenticated;
grant execute on function public.pyq_leaderboard(text) to anon, authenticated;
