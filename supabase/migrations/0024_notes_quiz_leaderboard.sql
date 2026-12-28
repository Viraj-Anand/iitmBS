-- Count notes (learning-mode) quiz solves toward the PYQ leaderboard too.
-- One row per signed-in person per notes chapter; solved/total come from the
-- chapter's own self-check, synced from the static notes pages.

create table public.notes_quiz_progress (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  chapter_key text not null,
  course_code text not null,
  solved      int not null default 0,
  total       int not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (user_id, chapter_key)
);

create index notes_quiz_progress_course on public.notes_quiz_progress (course_code);

alter table public.notes_quiz_progress enable row level security;
revoke all on public.notes_quiz_progress from public, anon, authenticated;

create or replace function public.submit_notes_quiz_progress(p_chapter_key text, p_course_code text, p_solved int, p_total int)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'sign in to save progress';
  end if;
  if p_chapter_key is null or p_course_code is null then
    raise exception 'missing chapter or course';
  end if;
  insert into public.notes_quiz_progress (user_id, chapter_key, course_code, solved, total)
  values (auth.uid(), p_chapter_key, p_course_code, greatest(coalesce(p_solved, 0), 0), greatest(coalesce(p_total, 0), 0))
  on conflict (user_id, chapter_key) do update
    set solved = excluded.solved, total = excluded.total, course_code = excluded.course_code, updated_at = now()
    where excluded.solved >= public.notes_quiz_progress.solved or excluded.total <> public.notes_quiz_progress.total;
end;
$$;

revoke all on function public.submit_notes_quiz_progress(text, text, int, int) from public, anon, authenticated;
grant execute on function public.submit_notes_quiz_progress(text, text, int, int) to authenticated;

-- Replaces 0022's version: adds notes-quiz solves (worth one point each,
-- same as a PYQ mark) into the same ranking. A CTE captures the course_code
-- parameter by itself first, so it is never read back as the identically
-- named notes_quiz_progress.course_code column.
create or replace function public.pyq_leaderboard(course_code text)
returns table(name text, solved bigint, accuracy numeric)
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
  select p.leaderboard_name as name,
         round(c.solved)::bigint as solved,
         round(100 * c.solved / c.max, 1) as accuracy
    from combined c
    join public.profiles p on p.id = c.user_id
   where p.leaderboard_name is not null and c.max > 0
   order by solved desc, accuracy desc
   limit 200;
$$;
