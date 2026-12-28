-- Minutes spent reading each notes chapter, counted on the static notes pages while the tab is visible.
-- One row per signed-in person per chapter; seconds is the device total, kept at the highest value seen
-- so a stale device never lowers it. The week a chapter belongs to is worked out in the app, not here.

create table public.notes_study_time (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  chapter_key text not null,
  course_code text not null,
  seconds     int not null default 0,
  updated_at  timestamptz not null default now(),
  primary key (user_id, chapter_key)
);

create index notes_study_time_course on public.notes_study_time (course_code);

alter table public.notes_study_time enable row level security;
revoke all on public.notes_study_time from public, anon, authenticated;

create or replace function public.submit_notes_study_time(p_chapter_key text, p_course_code text, p_seconds int)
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
  insert into public.notes_study_time (user_id, chapter_key, course_code, seconds)
  values (auth.uid(), p_chapter_key, p_course_code, least(greatest(coalesce(p_seconds, 0), 0), 86400))
  on conflict (user_id, chapter_key) do update
    set seconds = greatest(excluded.seconds, public.notes_study_time.seconds),
        course_code = excluded.course_code,
        updated_at = now();
end;
$$;

revoke all on function public.submit_notes_study_time(text, text, int) from public, anon, authenticated;
grant execute on function public.submit_notes_study_time(text, text, int) to authenticated;

create or replace function public.get_notes_study_time(p_course_code text)
returns table(chapter_key text, seconds int)
language sql
security definer set search_path = public
stable
as $$
  select t.chapter_key, t.seconds
    from public.notes_study_time t
   where t.user_id = auth.uid()
     and t.course_code = p_course_code;
$$;

revoke all on function public.get_notes_study_time(text) from public, anon;
grant execute on function public.get_notes_study_time(text) to authenticated;
