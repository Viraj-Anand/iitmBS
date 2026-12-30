-- Tests for 0040_files_and_leaderboard_privacy.sql. Runs after chat.sql on the same throwaway database.
\set ON_ERROR_STOP 1
reset role;
select t.fails(q, 'permission denied') from (select set_config('role', 'authenticated', false)) r,
  unnest(array['select chat_file_visible(''x'')', 'select chat_files_due(1)', 'select chat_files_removed(array[''x''])',
  'select chat_upload_reserve(t.uid(1), ''x'', ''chat'')', 'select * from chat_file_trash', 'select * from chat_upload_log']) q;
reset role;
delete from chat_messages;
truncate chat_file_trash, chat_upload_log, chat_upload_grants, chat_reports;
create function t.key(n int, ext text default 'jpg', kind text default 'chat') returns text language sql as
  $$ select kind || '/' || t.uid(n) || '.' || ext $$;

-- every upload counts, used or not
select t.ok(bool_and(chat_upload_reserve(t.uid(1), t.key(100 + n), 'chat')), 'twenty uploads fit in a day') from generate_series(1, 20) n;
select t.ok(not chat_upload_reserve(t.uid(1), t.key(130), 'chat'), 'the twenty-first is refused');
select t.ok(chat_upload_reserve(t.uid(1), t.key(130, 'png', 'avatar'), 'avatar'), 'a profile photo has its own limit');
select t.ok(chat_upload_reserve(t.uid(2), t.key(131), 'chat'), 'the limit is per person');
select t.fails($$select chat_upload_reserve(t.uid(2), '../x.jpg', 'chat')$$, 'not an upload key');

-- a file opens only while a message uses it
set role authenticated;
select t.login(1); select t.rest();
select (chat_send('general', '', null, t.key(101), 'image') ->> 'id')::bigint as m1 \gset
select t.rest();
select (chat_send('general', '', null, t.key(102), 'image') ->> 'id')::bigint as m2 \gset
reset role;
select t.ok(chat_file_visible(t.key(101)), 'a sent photo opens');
select t.ok(not chat_file_visible(t.key(103)), 'an unsent photo does not');
set role authenticated; select chat_delete(:m1); reset role;
select t.ok(not chat_file_visible(t.key(101)), 'a deleted photo does not open');
select t.ok(t.key(101) in (select chat_files_due(10)), 'and is due for removal');
select chat_files_removed(array[t.key(101)]);
select t.ok(not exists (select 1 from chat_file_trash where key = t.key(101)), 'removed files leave the list');

-- a reported file is kept for 30 days, and only someone else's report shows the ID
set role authenticated;
select t.login(20); select chat_report(:m2, 'abuse');
select t.fails(format('select chat_mod_reveal_id(%s)', :m2), 'from someone else');
select t.login(2); select chat_report(:m2, 'abuse');
select t.login(20); select t.ok(chat_mod_reveal_id(:m2) = 'a@ds.study.iitm.ac.in', 'ID shown after a student report');
select t.login(1); select chat_delete(:m2);
reset role;
select t.ok(not chat_file_visible(t.key(102)), 'reported and deleted: hidden');
select t.ok(t.key(102) not in (select chat_files_due(50)), 'but kept for now');
select t.ok((select delete_after > now() + interval '29 days' from chat_file_trash where key = t.key(102)), 'for 30 days');

-- uploads nobody used
update chat_upload_grants set created_at = now() - interval '2 days' where key = t.key(104);
select t.ok(t.key(104) in (select chat_files_due(50)), 'an unused upload is removed after a day');

-- profile photos
set role authenticated; select t.login(1); select set_avatar_photo(t.key(130, 'png', 'avatar')); reset role;
select t.ok(chat_file_visible(t.key(130, 'png', 'avatar')), 'the current profile photo opens');
set role authenticated; select set_avatar('initials', null); reset role;
select t.ok(not chat_file_visible(t.key(130, 'png', 'avatar')) and exists (select 1 from chat_file_trash where key = t.key(130, 'png', 'avatar')), 'a replaced one is removed');

-- leaderboard
insert into pyq_progress (user_id, data) values
  (t.uid(1), '{"best": {"cs2001-2024-t1": {"earned": 9, "max": 10}}}'), (t.uid(2), '{"best": {"cs2001-2024-t1": {"earned": 30, "max": 10}}}'),
  (t.uid(3), '{"best": {"cs2001-2024-t1": {"earned": 5, "max": 10}}}'), (t.uid(13), '{"best": {"cs2001-2024-t1": {"earned": 0, "max": 10}}}')
  on conflict (user_id) do update set data = excluded.data;
update profiles set leaderboard_name = 'Asha', avatar_kind = 'builtin', avatar_key = 'fox' where id = t.uid(1);
update profiles set avatar_kind = 'builtin', avatar_key = 'owl' where id = t.uid(2);
set role authenticated; select t.login(3);
update profiles set leaderboard_hidden = true where id = t.uid(3);
select t.login(1);
select t.ok((select count(*) from pyq_leaderboard('CS2001')) = 2, 'hidden and zero scores are left out');
select t.ok((select avatar_key from pyq_leaderboard('CS2001') where name = 'Asha' and mine) = 'fox', 'a chosen name shows its avatar and is marked mine');
select t.ok((select bool_and(avatar_kind is null and avatar_key is null and not mine and accuracy = 100) from pyq_leaderboard('CS2001') where name like 'Student %'), 'no avatar without a name, at most 100%');
select t.login(null); set role anon;
select t.ok((select count(*) from pyq_leaderboard('cs2001')) = 2 and not exists (select 1 from pyq_leaderboard('.*')), 'only course codes');
reset role;
\echo ALL FILE AND LEADERBOARD TESTS PASSED
