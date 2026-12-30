-- A moderator can give a student a chosen chat name straight from a chat message
-- (before, "Replace name" could only set a neutral random one). The student is
-- told in their account notifications. Apply after 0036_chat_pdf.sql.

create or replace function public.chat_mod_rename(p_id bigint, p_name text)
returns text
language plpgsql
security definer set search_path = public
as $$
declare
  v_row public.chat_messages;
  v_name text := regexp_replace(btrim(coalesce(p_name, '')), ' +', ' ', 'g');
  v_key text;
  v_plain text;
  v_old text;
begin
  perform public.chat_require_moderator();
  select * into v_row from public.chat_messages where id = p_id;
  if not found then
    raise exception 'This message is gone.';
  end if;
  if public.current_role_of(v_row.user_id) <> 'student' then
    raise exception 'A moderator''s name cannot be changed here.';
  end if;
  if v_name !~ '^[A-Za-z][A-Za-z0-9 _.-]{1,22}[A-Za-z0-9]$' then
    raise exception 'Use 3 to 24 English letters, digits, spaces, dots or dashes, starting with a letter.';
  end if;
  if v_name ~ '[0-9]{5}' then
    raise exception 'Do not put a phone or roll number in a chat name.';
  end if;
  v_key := regexp_replace(lower(v_name), '[^a-z0-9]', '', 'g');
  if length(v_key) < 3 then
    raise exception 'Use at least 3 letters or digits.';
  end if;
  v_plain := translate(v_key, '013457', 'oieast');
  if v_plain ~ '(admin|moderator|iitm|official|staff|professor|instructor|support)'
     or lower(v_name) ~ '(^|[^a-z])(mod|mods|prof|faculty|deleted|system)([^a-z]|$)' then
    raise exception 'That name looks like the course or site team. Choose another one.';
  end if;
  select name into v_old from public.chat_names where user_id = v_row.user_id;
  begin
    update public.chat_names set name = v_name, name_key = v_key where user_id = v_row.user_id;
  exception when unique_violation then
    raise exception 'That name is taken. Choose another one.';
  end;
  update public.chat_rooms set epoch = epoch + 1
  where id in (select room from public.chat_messages where user_id = v_row.user_id);
  insert into public.chat_mod_log (actor, action, room, message_id, target, note)
  values (auth.uid(), 'rename', v_row.room, p_id, v_row.user_id, v_old || ' -> ' || v_name);
  if v_row.user_id <> auth.uid() then
    insert into public.notifications (user_id, kind, title, body, link)
    values (v_row.user_id, 'renamed', 'A moderator changed your chat name', 'It now reads "' || v_name || '".', '/chat/');
  end if;
  return v_name;
end;
$$;
revoke all on function public.chat_mod_rename(bigint, text) from public, anon, authenticated;
grant execute on function public.chat_mod_rename(bigint, text) to authenticated;
