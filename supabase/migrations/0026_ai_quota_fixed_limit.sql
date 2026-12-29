-- Ask AI daily limit: the caller could pass p_limit = 1, which reset the count to 1.
-- The limit is now fixed here and p_limit is ignored. A refused call changes nothing.
-- Apply in the SQL editor after 0025_ai_usage_per_day.sql. It can be run again.

create or replace function public.take_ai_quota(p_limit integer default 20)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  today date := (timezone('utc', now()))::date;
  current_hits integer;
  cap constant integer := 20;
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;

  insert into public.ai_usage (user_id, day, hits)
  values (auth.uid(), today, 1)
  on conflict (user_id, day) do update set hits = public.ai_usage.hits + 1
    where public.ai_usage.hits < cap
  returning hits into current_hits;

  if current_hits is null then
    return -1;
  end if;

  return cap - current_hits;
end;
$$;

revoke all on function public.take_ai_quota(integer) from public, anon;
grant execute on function public.take_ai_quota(integer) to authenticated;
