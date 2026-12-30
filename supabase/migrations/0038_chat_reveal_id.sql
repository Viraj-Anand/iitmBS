-- A moderator can look up the IITM student address behind a REPORTED chat
-- message, so the report can be taken to the institute straight away.
-- Chat still hides identities from everyone else. This works only for:
--   * moderators,
--   * a message that has an open (unresolved) report or is held for review,
--   * a writer who is a plain student.
-- Every look-up is written to the moderation log, which moderators can read.
-- Apply after 0037_chat_mod_rename.sql.

create or replace function public.chat_mod_reveal_id(p_id bigint)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
  v_email text;
begin
  perform public.chat_require_moderator();
  select * into v_row from public.chat_messages where id = p_id;
  if not found then
    raise exception 'This message is gone.';
  end if;
  if public.current_role_of(v_row.user_id) <> 'student' then
    raise exception 'Only a student''s ID can be shown.';
  end if;
  if v_row.status <> 'held' and not exists (
       select 1 from public.chat_reports r where r.message_id = p_id and not r.resolved) then
    raise exception 'The ID can be shown only for a message with an open report.';
  end if;
  select lower(u.email) into v_email from auth.users u where u.id = v_row.user_id;
  if v_email is null then
    raise exception 'No student ID found for this account.';
  end if;
  insert into public.chat_mod_log (actor, action, room, message_id, target, note)
  values (auth.uid(), 'reveal id', v_row.room, p_id, v_row.user_id, 'looked up the student ID for a report');
  return v_email;
end;
$$;
revoke all on function public.chat_mod_reveal_id(bigint) from public, anon, authenticated;
grant execute on function public.chat_mod_reveal_id(bigint) to authenticated;
