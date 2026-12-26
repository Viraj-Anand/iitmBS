-- Ask AI usage: one row per person and day. Until now only the last day was
-- kept, so the 30-day total on the admin page was too low.
-- The daily limit works as before. Earlier days cannot be recovered.
-- Apply in the SQL editor. It can be run again.

alter table public.ai_usage drop constraint if exists ai_usage_pkey;
alter table public.ai_usage add primary key (user_id, day);

create or replace function public.take_ai_quota(p_limit integer default 20)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  today date := (timezone('utc', now()))::date;
  current_hits integer;
  cap integer := greatest(1, least(coalesce(p_limit, 20), 50));
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;

  insert into public.ai_usage (user_id, day, hits)
  values (auth.uid(), today, 1)
  on conflict (user_id, day) do update set hits = public.ai_usage.hits + 1
  returning hits into current_hits;

  if current_hits > cap then
    update public.ai_usage set hits = cap where user_id = auth.uid() and day = today;
    return -1;
  end if;

  return cap - current_hits;
end;
$$;

revoke all on function public.take_ai_quota(integer) from public, anon;
grant execute on function public.take_ai_quota(integer) to authenticated;
