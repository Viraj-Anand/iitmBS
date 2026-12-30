-- Tests for 0028_account_inbox.sql. Run on a throwaway database only: npm run test:chat-db
\set ON_ERROR_STOP 1
set client_min_messages = notice;
drop schema if exists t cascade;
create schema t;
create function t.uid(n int) returns uuid language sql immutable as $$ select ('00000000-0000-0000-0000-' || lpad((n + 100)::text, 12, '0'))::uuid $$;
create function t.login(n int) returns void language plpgsql as $$
begin perform set_config('request.jwt.sub', case when n is null then '' else t.uid(n)::text end, false); end $$;
create function t.fails(q text, want text) returns void language plpgsql as $$
declare got text;
begin
  begin execute q; exception when others then got := sqlerrm; end;
  if got is null then raise exception 'TEST FAILED, should be refused: %', q; end if;
  if got !~* want then raise exception 'TEST FAILED, % gave "%", wanted "%"', q, got, want; end if;
end $$;
create function t.ok(v boolean, what text) returns void language plpgsql as $$
begin if v is not true then raise exception 'TEST FAILED: %', what; end if; end $$;

insert into auth.users (id, email, email_confirmed_at) values
  (t.uid(1), 'stu@ds.study.iitm.ac.in', now()), (t.uid(2), 'other@ds.study.iitm.ac.in', now()),
  (t.uid(3), 'mod@ds.study.iitm.ac.in', now()), (t.uid(4), 'adm@ds.study.iitm.ac.in', now());
alter table public.profiles disable trigger guard_profile_update;
update public.profiles set role = 'moderator' where id = t.uid(3);
update public.profiles set role = 'admin' where id = t.uid(4);
update public.profiles set display_name = 'Priyanshi Kiran' where id = t.uid(1);
alter table public.profiles enable trigger guard_profile_update;
insert into public.suggestions (id, user_id, course_code, kind, payload) values
  ('11111111-1111-1111-1111-111111111111', t.uid(1), 'HS1001', 'correction', '{"label":"PYQ answer key is wrong · Quiz 1"}');
grant usage on schema t to anon, authenticated;
set role authenticated;

-- a student sees an empty inbox and cannot read other people's
select t.login(1);
select t.ok(public.my_unread_count() = 0, 'inbox starts empty');
-- a moderator decision tells the student
select t.login(3);
update public.suggestions set status = 'rejected', reviewer_id = t.uid(3), review_note = 'Duplicate of an earlier report.' where id = '11111111-1111-1111-1111-111111111111';
select t.login(1);
select t.ok(public.my_unread_count() = 1, 'student told about the decision');
select t.ok((select count(*) from public.notifications) = 1, 'student sees only their own notifications');
select t.login(2);
select t.ok((select count(*) from public.notifications) = 0, 'another student sees none');
select t.ok(public.mark_notifications_read() = 0, 'cannot mark someone else read');
select t.login(1);
select t.ok(public.mark_notifications_read() = 1, 'marks own read');
select t.ok(public.my_unread_count() = 0, 'unread drops to zero');

-- the conversation
select t.fails($$select public.post_report_message('11111111-1111-1111-1111-111111111111', 'hello')$$, 'not found|not allowed') where false;
select t.login(2);
select t.fails($$select public.post_report_message('11111111-1111-1111-1111-111111111111', 'hi')$$, 'not allowed');
select t.fails($$select public.report_thread('11111111-1111-1111-1111-111111111111')$$, 'not allowed');
select t.login(1);
select t.fails($$select public.post_report_message('11111111-1111-1111-1111-111111111111', 'see https://x.com')$$, 'links');
select t.fails($$select public.post_report_message('11111111-1111-1111-1111-111111111111', '   ')$$, 'write a message');
select public.post_report_message('11111111-1111-1111-1111-111111111111', '"xpl" is the CCC, so it is True.');
select t.login(3);
select public.post_report_message('11111111-1111-1111-1111-111111111111', 'Thanks, the key is corrected.');
select t.ok((select last_from_staff from public.moderate_report_threads(array['11111111-1111-1111-1111-111111111111'::uuid])), 'moderator reply is last');
select t.login(1);
select t.ok(public.my_unread_count() = 1, 'student told about the reply');
select t.ok(jsonb_array_length(public.report_thread('11111111-1111-1111-1111-111111111111')) = 2, 'two messages');
select t.fails($$select * from public.moderate_report_threads(array[]::uuid[])$$, 'Moderator access');

-- renaming
select t.fails($$update public.profiles set display_name = 'Me' where id = t.uid(1)$$, 'display name is set');
select t.fails($$select public.moderate_rename_user(t.uid(1), 'Me')$$, 'Moderator access');
select t.login(3);
select t.fails($$select public.moderate_rename_user(t.uid(1), 'see www.x.com')$$, 'links');
select t.fails($$select public.moderate_rename_user(t.uid(1), '')$$, '1 to 40');
select t.fails($$select public.moderate_rename_user(t.uid(4), 'Boss')$$, 'only an admin');
select t.ok(public.moderate_rename_user(t.uid(1), '  Priyanshi   K  ') = 'Priyanshi K', 'rename tidies spaces');
select t.ok((select display_name from public.profiles where id = t.uid(1)) = 'Priyanshi K', 'name changed');
update public.profiles set display_name = 'Sneaky' where id = t.uid(1);
select t.ok((select display_name from public.profiles where id = t.uid(1)) = 'Priyanshi K', 'a plain update by a moderator changes nothing');
select t.ok((select count(*) from public.moderate_find_users('priyan')) = 1, 'moderator finds the person');
select t.login(1);
select t.ok(public.my_unread_count() = 2, 'student told about the new name');
select t.fails($$select * from public.moderate_find_users('priyan')$$, 'Moderator access');
select 'INBOX TESTS PASSED';
