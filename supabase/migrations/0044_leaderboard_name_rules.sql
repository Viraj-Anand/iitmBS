-- Leaderboard names follow the same rules as chat names, now that the list has its own page:
-- 3 to 24 English letters, digits, spaces, dots or dashes; no phone or roll number; nothing that looks
-- like the course or site team; and not a name that someone else has here.
-- Names chosen before this stay until they are changed. Apply after 0043. It can be run again.

create or replace function public.guard_leaderboard_name()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  v_key text;
begin
  if new.leaderboard_name is null or new.leaderboard_name is not distinct from old.leaderboard_name then
    return new;
  end if;
  new.leaderboard_name := regexp_replace(btrim(new.leaderboard_name), ' +', ' ', 'g');
  if new.leaderboard_name = '' then
    new.leaderboard_name := null;
    return new;
  end if;
  if new.leaderboard_name !~ '^[A-Za-z][A-Za-z0-9 _.-]{1,22}[A-Za-z0-9]$' then
    raise exception 'Use 3 to 24 English letters, digits, spaces, dots or dashes, starting with a letter.';
  end if;
  if new.leaderboard_name ~ '[0-9]{5}' then
    raise exception 'Do not put a phone or roll number in your name.';
  end if;
  v_key := regexp_replace(lower(new.leaderboard_name), '[^a-z0-9]', '', 'g');
  if length(v_key) < 3 then
    raise exception 'Use at least 3 letters or digits.';
  end if;
  if translate(v_key, '013457', 'oieast') ~ '(admin|moderator|iitm|official|staff|professor|instructor|support)'
     or lower(new.leaderboard_name) ~ '(^|[^a-z])(mod|mods|prof|faculty|deleted|system)([^a-z]|$)' then
    raise exception 'That name looks like the course or site team. Choose another one.';
  end if;
  -- "Student 5f60de" and "Guest 9b03de" are what people without a name look like.
  if v_key ~ '^(student|guest)[0-9a-f]{6}$' or exists (
       select 1 from public.profiles p where p.id <> new.id
         and regexp_replace(lower(p.leaderboard_name), '[^a-z0-9]', '', 'g') = v_key) then
    raise exception 'That name is taken. Choose another one.';
  end if;
  return new;
end;
$$;
revoke all on function public.guard_leaderboard_name() from public, anon, authenticated;

drop trigger if exists guard_leaderboard_name on public.profiles;
create trigger guard_leaderboard_name before update of leaderboard_name on public.profiles
  for each row execute function public.guard_leaderboard_name();
