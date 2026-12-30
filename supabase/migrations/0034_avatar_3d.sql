-- 3D portrait avatars shipped with the site as public/avatars3d/portrait-NN.webp
-- (built by npm run avatars:build). Apply after 0032. The key is portrait-01 to portrait-99.
create or replace function public.valid_avatar(p_kind text, p_key text)
returns boolean language sql immutable as $$
  select case p_kind
    when 'initials' then p_key is null
    when 'custom' then p_key is null
    when 'builtin' then p_key in ('fox','owl','cat','panda','robot','rocket','compass','leaf','star','bolt','book','sprout')
    when 'photo' then p_key ~ '^avatar/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$'
    when 'avatar3d' then p_key ~ '^portrait-[0-9]{2}$'
    else false
  end
$$;

alter table public.profiles drop constraint if exists profiles_avatar_kind_check;
alter table public.profiles add constraint profiles_avatar_kind_check
  check (avatar_kind in ('initials', 'builtin', 'custom', 'photo', 'avatar3d')) not valid;

create or replace function public.set_avatar(p_kind text, p_key text)
returns void language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  if p_kind not in ('initials', 'builtin', 'avatar3d') then raise exception 'choose initials or a ready-made avatar'; end if;
  if not public.valid_avatar(p_kind, p_key) then raise exception 'not a known avatar'; end if;
  update public.profiles set avatar_kind = p_kind, avatar_key = p_key, avatar_config = null where id = auth.uid();
end $$;
revoke all on function public.set_avatar(text, text) from public, anon, authenticated;
grant execute on function public.set_avatar(text, text) to authenticated;
