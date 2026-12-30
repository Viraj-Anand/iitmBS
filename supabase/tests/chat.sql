-- Tests for 0027_chat.sql. Run on a throwaway database only: npm run test:chat-db
\set ON_ERROR_STOP 1
set client_min_messages = notice;

create schema t;
grant usage on schema t to anon, authenticated;
create function t.uid(n int) returns uuid language sql immutable as $$ select ('00000000-0000-0000-0000-' || lpad(n::text, 12, '0'))::uuid $$;
create function t.login(n int) returns void language plpgsql as $$
begin perform set_config('request.jwt.sub', case when n is null then '' else t.uid(n)::text end, false); end $$;
-- runs a statement that must fail, and checks the message
create function t.fails(q text, want text) returns void language plpgsql as $$
declare got text;
begin
  begin execute q; exception when others then got := sqlerrm; end;
  if got is null then raise exception 'TEST FAILED, should be refused: %', q; end if;
  if got !~* want then raise exception 'TEST FAILED, % gave "%", wanted "%"', q, got, want; end if;
end $$;
create function t.ok(v boolean, what text) returns void language plpgsql as $$
begin if v is not true then raise exception 'TEST FAILED: %', what; end if; end $$;
-- lets a person write again without waiting 5 seconds
create function t.rest() returns void language sql security definer as $$
  update public.chat_messages set created_at = created_at - interval '10 seconds', edited_at = edited_at - interval '10 seconds' $$;
create function t.send(room text, body text, reply bigint default null) returns bigint language plpgsql as $$
begin perform t.rest(); return (public.chat_send(room, body, reply) ->> 'id')::bigint; end $$;

insert into auth.users (id, email, email_confirmed_at) values
  (t.uid(1), 'a@ds.study.iitm.ac.in', now()), (t.uid(2), 'B@ES.Study.IITM.ac.in', now()),
  (t.uid(3), 'c@study.iitm.ac.in', now()),    (t.uid(4), 'd@ds.study.iitm.ac.in', now()),
  (t.uid(5), 'e@ds.study.iitm.ac.in', now()),
  (t.uid(10), 'x@gmail.com', now()),          (t.uid(11), 'x@study.iitm.ac.in.example.com', now()),
  (t.uid(12), 'x@notstudy.iitm.ac.in', now()),(t.uid(13), 'x@iitm.ac.in', now()),
  (t.uid(14), 'x@ds.study.iitm.ac.in', null), (t.uid(15), 'x@smail.iitm.ac.in', now()),
  (t.uid(16), 'x@evil.study.iitm.ac.in', now()), (t.uid(20), 'mod@gmail.com', now());
alter table public.profiles disable trigger guard_profile_update;
update public.profiles set role = 'moderator' where id = t.uid(20);
alter table public.profiles enable trigger guard_profile_update;

-- signed out: no function and no table
set role anon;
select t.fails(q, 'permission denied') from unnest(array['select chat_me()', 'select chat_activity()', 'select chat_fetch(''general'')',
  'select chat_send(''general'',''hi'')', 'select chat_mod_queue()', 'select * from chat_messages']) q;
reset role;

set role authenticated;
-- signed in, tables and helpers stay closed
select t.login(1);
select t.fails(q, 'permission denied') from unnest(array['select * from chat_messages', 'select * from chat_names', 'select * from chat_reports',
  'select * from chat_mutes', 'select * from chat_mod_log', 'select * from chat_rooms', 'insert into chat_rooms(id) values (''general'')',
  'select is_student()', 'select chat_allowed()', 'select chat_cleanup()', 'select chat_clean(''x'')', 'select nextval(''chat_rev'')']) q;

-- a session without a user id
select t.login(null);
select t.ok(not (chat_me() ->> 'access')::boolean, 'no user id has no access');
select t.fails('select chat_fetch(''general'')', 'student accounts');

-- who gets in
do $$ declare n int; begin
  foreach n in array array[1, 2, 3, 20] loop perform t.login(n); perform t.ok((chat_me() ->> 'access')::boolean, 'access for ' || n); end loop;
  foreach n in array array[10, 11, 12, 13, 14, 15, 16] loop
    perform t.login(n);
    perform t.ok(chat_me() = '{"access": false}'::jsonb, 'no access for ' || n);
    perform t.fails(q, 'student accounts') from unnest(array['select chat_activity()', 'select chat_fetch(''general'')', 'select chat_set_name(''Someone'')',
      'select chat_send(''general'',''hi'')', 'select chat_edit(1,''hi'')', 'select chat_delete(1)', 'select chat_report(1,''spam'')']) q;
  end loop;
end $$;

-- names
select t.login(1);
select t.fails('select chat_send(''general'',''hi'')', 'chat name first');
select t.fails(format('select chat_set_name(%L)', n), 'team|letters') from unnest(array['admin', '4dm1n x', 'M.o.d.e.r.a.t.o.r', 'IITM Help', 'mod', 'Prof Rao', 'ab', '1abc',
  repeat('a', 25), 'राहुल', 'a--', '<b>x</b>']) n;
select t.fails('select chat_set_name(''Ravi 98765'')', 'phone or roll');
select t.ok(chat_set_name('  Ravi  K ') = 'Ravi K', 'name is tidied');
select t.fails('select chat_set_name(''Other'')', 'already have');
select t.login(2);
select t.fails('select chat_set_name(''ravi_k'')', 'taken');
select chat_set_name('Modi fan') is not null as ok \gset
select t.login(3); select chat_set_name('Chandra') \g /dev/null
select t.login(4); select chat_set_name('Divya') \g /dev/null
select t.login(5); select chat_set_name('Esha') \g /dev/null
select t.login(20); select chat_set_name('Vikash') \g /dev/null

-- text rules
select t.login(1);
select t.fails(format('select t.send(''general'', %L)', b), 'allowed only|email') from unnest(array[
  'https://evil.com', 'see http://github.com.evil.com/x', 'https://github.com@evil.com', 'https://evil.com/github.com', 'https://evil.com\github.com',
  'https://notgithub.com', 'https://github.com:8080/x', 'wa.me/123', 'chat.whatsapp.com/abc', 'join t.me/xyz now', 'www.evil.io', 'buy at evil.com', 'evil.com.',
  'ftp://github.com/x', 'HTTPS://EVIL.COM', 'bit.ly/abc', 'javascript://github.com/%0aalert(1)', 'https://', 'https://github.com)evil.com']) b;
select t.fails(format('select t.send(''general'', %L)', b), 'phone numbers') from unnest(array['call 9876543210', '98765 43210', '+91-9876543210', '987-654-3210', '+44 7911 123456', '09876543210']) b;
select t.fails('select t.send(''general'', ''mail me at a.b@gmail.com'')', 'email');
select t.fails(format('select t.send(''general'', %L)', b), 'Write a message') from unnest(array['', '   ', E'\n\n', U&'\200b', U&'\200d', null]) b;
select t.fails('select t.send(''general'', repeat(''a'', 1001))', 'under 1000');
select t.fails('select t.send(''course:XX9999'', ''hi'')', 'does not exist');
select t.fails('select t.send(''course:DA6001'', ''hi'')', 'does not exist');
select t.fails('select chat_fetch(''nope'')', 'does not exist');
do $$ declare b text; begin
  foreach b in array array['https://github.com/a/b, nice', 'https://youtu.be/abc?t=1', '(https://onlinecourses.nptel.ac.in/x)', 'youtube.com/watch?v=1', 'study.iitm.ac.in',
    'df.info() then df.head()', 'np.array([1,2]) and main.py', 'marks 85 90 78 92 88 76', 'x = 0.9876543210', 'e.g. this', 'पहला सवाल कैसे हल करें? 👨‍👩‍👧', '<script>alert(1)</script>', 'roll 21f3001234', repeat('a', 1000)]
  loop perform t.send('general', b); end loop;
end $$;
select t.ok(position('👨‍👩‍👧' in chat_fetch('general')::text) > 0, 'joined emoji survive');

-- limits
select t.send('general', 'one') \g /dev/null
select t.fails('select chat_send(''general'', ''two'')', 'Wait a few');
select t.fails('select t.send(''course:CS2001'', '' ONE '')', 'just sent');
reset role;
insert into chat_messages (room, user_id, body, created_at) select 'level:degree', t.uid(4), 'm' || g, now() - interval '1 hour' from generate_series(1, 100) g;
set role authenticated;
select t.login(4);
select t.fails('select t.send(''general'', ''x'')', '100 messages');

-- paging: 100 messages in two pages, nothing twice, nothing missing
do $$ declare a jsonb; b jsonb; begin
  a := chat_fetch('level:degree');
  b := chat_fetch('level:degree', null, (a #>> '{messages,0,id}')::bigint);
  perform t.ok(jsonb_array_length(a -> 'messages') = 50 and (a ->> 'more')::boolean, 'first page');
  perform t.ok(jsonb_array_length(b -> 'messages') = 50 and not (b ->> 'more')::boolean, 'second page');
  perform t.ok(a #>> '{messages,49,body}' = 'm100' and b #>> '{messages,0,body}' = 'm1' and b #>> '{messages,49,body}' = 'm50', 'order');
end $$;

-- what a page gets, and never gets
select t.login(2);
select t.ok(chat_fetch('general')::text !~* '(user_id|email|@|00000000-)', 'no ids or emails');
select chat_fetch('general') ->> 'rev' as rev \gset
select t.ok(not chat_fetch('general', :rev) ? 'messages', 'nothing new, no list');
select t.send('general', 'hello Ravi') as m \gset
select t.login(1);
select t.send('general', 'hi back', :m) as r \gset
select t.ok(chat_fetch('general') #>> '{messages,-1,reply,body}' = 'hello Ravi', 'reply quote');
select t.fails(format('select t.send(''course:CS2001'', ''x'', %s)', :m), 'replying to');
select t.ok(chat_fetch('general') #> '{messages,-1,mine}' = 'true' and not chat_fetch('general') #> '{messages,-2}' ? 'mine', 'mine');

-- edit and delete
select t.fails(format('select chat_edit(%s, ''x'')', :m), 'cannot be edited');
select t.fails(format('select chat_delete(%s)', :m), 'cannot be deleted');
select t.fails(format('select chat_edit(%s, ''https://evil.com'')', :r), 'allowed only');
select t.ok((chat_edit(:r, 'hi back!') ->> 'edited')::boolean, 'edited');
select t.fails(format('select chat_edit(%s, ''again'')', :r), 'Wait a few');
reset role; update chat_messages set created_at = now() - interval '16 minutes' where id = :r; set role authenticated;
select t.fails(format('select chat_edit(%s, ''late'')', :r), '15 minutes');
select t.login(2);
select chat_fetch('general') ->> 'rev' as rev \gset
select chat_delete(:m);
select t.login(1);
select t.ok(chat_fetch('general', :rev) -> 'messages' = jsonb_build_array(jsonb_build_object('id', :m, 'gone', true)), 'open pages hear of a delete');
select t.ok(chat_fetch('general') #>> '{messages,-1,reply}' !~ 'hello', 'the quote goes too');
reset role; select t.ok((select body from chat_messages where id = :m) = '', 'deleted text is erased'); set role authenticated;

-- reports: three people hide it, the author and moderators still see it
select t.login(3); select t.send('general', 'buy my notes') as s \gset
select t.fails(format('select chat_report(%s, ''spam'')', :s), 'your own');
select t.login(1); select t.fails(format('select chat_report(%s, ''x'')', :s), 'reason'); select chat_report(:s, 'spam');
select t.fails(format('select chat_report(%s, ''spam'')', :s), 'already reported');
select t.login(2); select chat_report(:s, 'spam');
select t.ok(chat_fetch('general')::text like '%buy my notes%', 'two reports do not hide');
select t.login(4); select chat_report(:s, 'abuse');
select t.ok(chat_fetch('general')::text not like '%buy my notes%', 'three reports hide');
select t.login(3); select t.ok(chat_fetch('general') #>> '{messages,-1,status}' = 'held', 'author sees it held');
select t.fails(format('select chat_edit(%s, ''ok'')', :s), 'cannot be edited');

-- a moderator can see the student ID behind a reported message (0038_chat_reveal_id.sql)
select t.login(20); select chat_mod_reveal_id(:s) as rid \gset
select t.ok(:'rid' = 'c@study.iitm.ac.in', 'moderator sees the ID of a reported message');
select t.login(3); select t.send('general', 'a quiet unreported message') as q \gset
select t.login(20); select t.fails(format('select chat_mod_reveal_id(%s)', :q), 'open report');
select t.login(1); select t.fails(format('select chat_mod_reveal_id(%s)', :s), 'moderators only');
select t.login(20);
select t.ok(chat_mod_queue()::text like '%reveal id%', 'the look-up is logged');

-- students cannot moderate
select t.login(1);
select t.fails(q, 'moderators only') from unnest(array['select chat_mod_queue()', format('select chat_mod_message(%s, ''hide'')', :s), format('select chat_mod_mute(%s, 1)', :s),
  'select chat_mod_unmute(gen_random_uuid())', 'select chat_mod_lock(''general'', true)', format('select chat_mod_reset_name(%s)', :s), format('select chat_mod_rename(%s, ''Whatever'')', :s)]) q;

-- moderator
select t.login(20);
select t.ok(chat_mod_queue() #> '{messages,0,reports}' = '{"spam": 2, "abuse": 1}', 'queue');
select t.ok(chat_mod_queue()::text !~* '(user_id|gmail|@)', 'queue has no ids or emails');
select chat_mod_message(:s, 'restore');
select t.ok(jsonb_array_length(chat_mod_queue() -> 'messages') = 0, 'queue is empty');
select t.login(5); select t.ok(chat_fetch('general')::text like '%buy my notes%', 'restored');
select chat_report(:s, 'spam'); select t.ok(chat_fetch('general')::text like '%buy my notes%', 'old reports do not count again');
select t.login(20); select chat_mod_message(:s, 'hide');
select t.login(5); select t.ok(chat_fetch('general')::text not like '%buy my notes%', 'hidden');

-- mute
select t.login(20);
select t.fails(format('select chat_mod_mute(%s, 30)', :s), 'choose 1 day');
select chat_mod_mute(:s, 1);
select t.login(3);
select t.ok((chat_me() ->> 'muted')::boolean and chat_me() ->> 'muted_until' is not null, 'muted');
select t.fails('select t.send(''general'', ''hey'')', 'muted you until');
select t.ok(chat_fetch('general') is not null, 'a muted student can read');
select t.login(20); select chat_mod_mute(:s, null);
select t.login(3); select t.fails('select t.send(''general'', ''hey'')', 'muted you in chat');
select t.login(20); select chat_mod_unmute((chat_mod_queue() #>> '{mutes,0,id}')::uuid);
select t.login(3); select t.send('general', 'back again') \g /dev/null

-- lock
select t.login(20); select chat_mod_lock('general', true);
select t.login(1); select t.fails('select t.send(''general'', ''x'')', 'locked'); select t.ok((chat_fetch('general', 0) ->> 'locked')::boolean, 'page hears of the lock');
select t.login(20); select t.send('general', 'moderators can still write') as mm \gset
select t.fails(format('select chat_mod_mute(%s, 1)', :mm), 'cannot be muted');
select chat_mod_lock('general', false);

-- names can be reset
select chat_mod_reset_name(:s);
select t.ok(chat_fetch('general')::text not like '%Chandra%', 'name reset');
select t.ok(chat_mod_queue()::text like '%"note": "Chandra"%', 'log keeps the old name');

-- a moderator can pick the new name (0037_chat_mod_rename.sql)
select chat_mod_rename(:s, 'Brightstar') as renamed \gset
select t.ok(:'renamed' = 'Brightstar' and chat_fetch('general')::text like '%Brightstar%', 'moderator sets a chosen name');
select t.fails(format('select chat_mod_rename(%s, ''ab'')', :s), 'Use 3 to 24');
select t.fails(format('select chat_mod_rename(%s, ''Site Admin'')', :s), 'course or site team');
reset role;
select t.ok(exists (select 1 from notifications where kind = 'renamed' and body like '%Brightstar%'), 'the student is told');
select t.login(20);

-- account deletion takes the messages along, and open pages start over
select chat_fetch('level:degree') ->> 'epoch' as e \gset
select t.login(4); select delete_my_account();
select t.login(1);
select t.ok(jsonb_array_length(chat_fetch('level:degree') -> 'messages') = 0 and (chat_fetch('level:degree') ->> 'epoch')::int > :e, 'account deletion');

-- photo attachments (0031_chat_attachments.sql)
select t.login(1);
reset role;
insert into chat_upload_grants (key, user_id) values ('chat/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg', t.uid(1));
select t.login(1);
select public.chat_send('general', '', null, 'chat/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg', 'image') ->> 'id' as pic_id \gset
select t.ok(:pic_id is not null, 'a bare photo with no caption sends');
select t.ok(chat_fetch('general') #>> '{messages,-1,attachment,url}' = 'https://fyryeekwkvropkqfshea.supabase.co/functions/v1/chat-media/chat/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg'
  and chat_fetch('general') #>> '{messages,-1,attachment,kind}' = 'image', 'attachment appears in the fetched message, with no id baked into it');
select t.ok(not exists (select 1 from chat_upload_grants where key = 'chat/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg'), 'the grant is consumed once used');
select t.rest();
reset role;
insert into chat_upload_grants (key, user_id) values ('chat/cccccccc-cccc-cccc-cccc-cccccccccccc.jpg', t.uid(2));
select t.login(1);
select t.fails($$select public.chat_send('general', '', null, 'chat/cccccccc-cccc-cccc-cccc-cccccccccccc.jpg', 'image')$$,
  'own upload');
select t.rest();
select t.fails($$select public.chat_send('general', '', null, 'not-a-real-key.jpg', 'image')$$, 'recognised attachment');
select t.rest();
select t.fails($$select public.chat_send('general', 'ok', null, null, 'image')$$, 'Only photos and PDFs can be attached');

-- PDFs (0036_chat_pdf.sql)
reset role;
insert into chat_upload_grants (key, user_id) values ('chat/dddddddd-dddd-dddd-dddd-dddddddddddd.pdf', t.uid(1));
select t.login(1);
select t.rest();
select t.fails($$select public.chat_send('general', '', null, 'chat/dddddddd-dddd-dddd-dddd-dddddddddddd.pdf', 'image')$$, 'recognised attachment');
select t.rest();
select t.fails($$select public.chat_send('general', '', null, 'chat/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.jpg', 'pdf')$$, 'recognised attachment');
select t.rest();
select public.chat_send('general', 'notes', null, 'chat/dddddddd-dddd-dddd-dddd-dddddddddddd.pdf', 'pdf') ->> 'id' as pdf_id \gset
select t.ok(:pdf_id is not null and chat_fetch('general') #>> '{messages,-1,attachment,kind}' = 'pdf', 'a PDF sends and shows as kind pdf');
select t.rest();

-- a 21st photo in a day is refused
reset role;
insert into chat_messages (room, user_id, body, created_at, attachment_url, attachment_kind)
select 'general', t.uid(1), '', now(), 'https://s3.filebase.io/iitmbs/chat/' || gen_random_uuid() || '.jpg', 'image'
from generate_series(1, 19);
insert into chat_upload_grants (key, user_id) values ('chat/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb.jpg', t.uid(1));
select t.login(1);
select t.rest();
select t.fails($$select public.chat_send('general', '', null, 'chat/bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb.jpg', 'image')$$,
  'reached 20 files');

-- human and photo avatars (0032_human_avatars.sql)
select t.login(1);
select set_avatar_custom('{"skin": 2, "hair": 3, "hairColor": "#3a2a1a", "glasses": 1}'::jsonb);
select t.ok((select avatar_kind from profiles where id = t.uid(1)) = 'custom', 'a built face is saved');
select t.ok(chat_message_json((select m from chat_messages m order by id desc limit 1), false) #>> '{avatar,config,hair}' = '3', 'config travels with messages');
select t.fails($$select set_avatar_custom('{"skin": 99}'::jsonb)$$, 'not valid');
select t.fails($$select set_avatar_custom('{"hack": 1}'::jsonb)$$, 'not valid');
select t.fails($$select set_avatar_custom('{"bg": "red; drop"}'::jsonb)$$, 'not valid');
select t.fails($$select set_avatar_photo('avatar/dddddddd-dddd-dddd-dddd-dddddddddddd.jpg')$$, 'own upload');
reset role;
insert into chat_upload_grants (key, user_id) values ('avatar/dddddddd-dddd-dddd-dddd-dddddddddddd.jpg', t.uid(1));
select t.login(1);
select set_avatar_photo('avatar/dddddddd-dddd-dddd-dddd-dddddddddddd.jpg');
select t.ok((select avatar_kind || avatar_key from profiles where id = t.uid(1)) = 'photoavatar/dddddddd-dddd-dddd-dddd-dddddddddddd.jpg', 'a photo avatar is saved');
select t.fails($$select moderate_reset_avatar(t.uid(1))$$, 'Moderators only');

select set_avatar('avatar3d', 'portrait-07');
select t.ok((select avatar_kind from profiles where id = t.uid(1)) = 'avatar3d', '3d avatar saved');
select t.fails($$select set_avatar('avatar3d', '../../x')$$, 'not a known avatar');

-- retention
reset role;
update chat_messages set created_at = now() - interval '7 months' where body = 'one';
select chat_cleanup();
select t.ok(not exists (select 1 from chat_messages where body = 'one') and exists (select 1 from chat_messages), 'cleanup');
\echo ALL CHAT DATABASE TESTS PASSED
