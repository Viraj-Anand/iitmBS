-- Site feedback: more than one problem or suggestion per person.
-- * Before, a second problem from the same person replaced the first.
-- * Praise stays one per person; sending it again changes it.
-- * Problems and suggestions are each kept, up to 10 a day together.
-- * The same text sent again while the first is still open is not added twice.
-- Notes already sent stay as they are. It can be run again.

alter table public.site_feedback drop constraint if exists site_feedback_user_kind;
create unique index if not exists site_feedback_one_praise on public.site_feedback (user_id) where kind = 'praise';
create index if not exists site_feedback_by_user on public.site_feedback (user_id, created_at desc);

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

  if p_kind = 'praise' then
    -- a changed note has to be looked at again
    insert into public.site_feedback (user_id, name, body, kind, page)
    values (auth.uid(), v_name, v_body, p_kind, v_page)
    on conflict (user_id) where kind = 'praise' do update
      set name = excluded.name, body = excluded.body, page = excluded.page,
          status = 'new', created_at = now(), updated_at = now();
    return;
  end if;

  -- one at a time per person, so the checks below hold for two sends at once
  perform pg_advisory_xact_lock(hashtextextended('site_feedback:' || auth.uid()::text, 0));
  if exists (
    select 1 from public.site_feedback
    where user_id = auth.uid() and kind = p_kind and status = 'new'
      and body = v_body and page is not distinct from v_page
  ) then
    return;
  end if;
  if (
    select count(*) from public.site_feedback
    where user_id = auth.uid() and kind <> 'praise' and created_at > now() - interval '1 day'
  ) >= 10 then
    raise exception 'you have sent 10 reports today, please try again tomorrow';
  end if;
  insert into public.site_feedback (user_id, name, body, kind, page)
  values (auth.uid(), v_name, v_body, p_kind, v_page);
end;
$$;

revoke all on function public.submit_site_feedback(text, text, text, text) from public, anon, authenticated;
grant execute on function public.submit_site_feedback(text, text, text, text) to authenticated;

notify pgrst, 'reload schema';
