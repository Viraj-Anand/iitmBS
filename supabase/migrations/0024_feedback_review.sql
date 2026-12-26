-- Site feedback: approve first.
-- * A note is praise, a problem or a suggestion (one of each per person).
-- * Only praise that a moderator approved is shown on the home page.
-- * Problems and suggestions stay with the moderators until marked done.
-- * Moderators can also change the name on a note.
-- Notes that are already on the home page stay there.
-- Apply in the SQL editor before the site is deployed. It can be run again.

alter table public.site_feedback
  add column if not exists kind   text not null default 'praise',
  add column if not exists page   text,
  add column if not exists status text;

update public.site_feedback set status = 'approved' where status is null;

alter table public.site_feedback
  alter column status set default 'new',
  alter column status set not null,
  drop constraint if exists site_feedback_kind,
  drop constraint if exists site_feedback_status,
  drop constraint if exists site_feedback_page,
  drop constraint if exists site_feedback_user_id_key,
  drop constraint if exists site_feedback_user_kind;

alter table public.site_feedback
  add constraint site_feedback_kind check (kind in ('praise', 'problem', 'suggestion')),
  add constraint site_feedback_status check (status in ('new', 'approved', 'done')),
  add constraint site_feedback_page check (page is null or length(page) <= 200),
  add constraint site_feedback_user_kind unique (user_id, kind);

-- -------------------------------------------------------------- read (public)
create or replace function public.site_feedback_list()
returns jsonb
language sql
security definer set search_path = public
stable
as $$
  select coalesce(jsonb_agg(jsonb_build_object(
           'id', id, 'name', coalesce(nullif(name, ''), 'A student'), 'body', body
         ) order by created_at desc), '[]'::jsonb)
  from (
    select * from public.site_feedback
    where kind = 'praise' and status = 'approved'
    order by created_at desc limit 40
  ) t;
$$;

-- -------------------------------------------------------------- write (self)
-- The old version is dropped so that a call with a name and a body still finds one function.
drop function if exists public.submit_site_feedback(text, text);

create or replace function public.submit_site_feedback(
  p_name text, p_body text, p_kind text default 'praise', p_page text default null
)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_body text := nullif(btrim(coalesce(p_body, '')), '');
  v_name text := left(nullif(btrim(coalesce(p_name, '')), ''), 60);
  v_page text := left(nullif(btrim(coalesce(p_page, '')), ''), 200);
begin
  if auth.uid() is null then
    raise exception 'sign in to share feedback';
  end if;
  if p_kind is null or p_kind not in ('praise', 'problem', 'suggestion') then
    raise exception 'choose praise, a problem or a suggestion';
  end if;
  if v_body is null or length(v_body) > 300 then
    raise exception 'keep feedback under 300 characters';
  end if;
  if v_body ~* '(https?://|www\.)' then
    raise exception 'links are not allowed in feedback';
  end if;
  -- a changed note has to be looked at again
  insert into public.site_feedback (user_id, name, body, kind, page)
  values (auth.uid(), v_name, v_body, p_kind, v_page)
  on conflict (user_id, kind) do update
    set name = excluded.name, body = excluded.body, page = excluded.page,
        status = 'new', created_at = now(), updated_at = now();
end;
$$;

-- ---------------------------------------------------------- moderator tools
create or replace function public.moderate_site_feedback_list()
returns jsonb
language plpgsql
security definer set search_path = public
stable
as $$
begin
  if not coalesce(public.is_moderator(), false) then
    raise exception 'moderators only';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
             'id', id, 'name', coalesce(nullif(name, ''), 'A student'),
             'body', body, 'kind', kind, 'page', page, 'status', status, 'created_at', created_at
           ) order by created_at desc)
    from public.site_feedback
  ), '[]'::jsonb);
end;
$$;

drop function if exists public.moderate_edit_site_feedback(uuid, text);

-- p_name: null keeps the name, an empty text shows the note as "A student"
create or replace function public.moderate_edit_site_feedback(p_id uuid, p_body text, p_name text default null)
returns void
language plpgsql
security definer set search_path = public
as $$
declare
  v_body text := nullif(btrim(coalesce(p_body, '')), '');
begin
  if not coalesce(public.is_moderator(), false) then
    raise exception 'moderators only';
  end if;
  if v_body is null or length(v_body) > 300 then
    raise exception 'keep feedback under 300 characters';
  end if;
  update public.site_feedback
  set body = v_body,
      name = case when p_name is null then name else left(nullif(btrim(p_name), ''), 60) end,
      updated_at = now()
  where id = p_id;
end;
$$;

create or replace function public.moderate_set_site_feedback_status(p_id uuid, p_status text)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if not coalesce(public.is_moderator(), false) then
    raise exception 'moderators only';
  end if;
  update public.site_feedback
  set status = p_status, updated_at = now()
  where id = p_id
    and (p_status = 'new'
      or (p_status = 'approved' and kind = 'praise')
      or (p_status = 'done' and kind <> 'praise'));
  if not found then
    raise exception 'this note cannot be set to that status';
  end if;
end;
$$;

revoke all on function public.site_feedback_list() from public, anon, authenticated;
revoke all on function public.submit_site_feedback(text, text, text, text) from public, anon, authenticated;
revoke all on function public.moderate_site_feedback_list() from public, anon, authenticated;
revoke all on function public.moderate_edit_site_feedback(uuid, text, text) from public, anon, authenticated;
revoke all on function public.moderate_set_site_feedback_status(uuid, text) from public, anon, authenticated;

grant execute on function public.site_feedback_list() to anon, authenticated;
grant execute on function public.submit_site_feedback(text, text, text, text) to authenticated;
grant execute on function public.moderate_site_feedback_list() to authenticated;
grant execute on function public.moderate_edit_site_feedback(uuid, text, text) to authenticated;
grant execute on function public.moderate_set_site_feedback_status(uuid, text) to authenticated;

notify pgrst, 'reload schema';
