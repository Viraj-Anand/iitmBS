-- Tests for 0043_leaderboard_page.sql. Runs after chat.sql on the same throwaway database.
\set ON_ERROR_STOP 1
reset role; select t.login(null);
truncate pyq_progress, notes_quiz_progress, guest_scores;
update profiles set leaderboard_name = null, leaderboard_hidden = false;
create function t.v(n int) returns uuid language sql immutable as $$ select ('00000000-0000-4000-8000-' || lpad(n::text, 12, '0'))::uuid $$;
insert into visitors (id) select t.v(n) from generate_series(1, 4) n on conflict do nothing;
insert into pyq_time_day (visitor_id, day, seconds) values (t.v(1), current_date, 600) on conflict (visitor_id, day) do update set seconds = 600;
insert into pyq_progress (user_id, data) values
  (t.uid(1), '{"best": {"cs2001-2024-t1-quiz1-na": {"earned": 40, "max": 50}, "week-ma1001-3": {"earned": 10, "max": 10}}}'),
  (t.uid(2), '{"best": {"cs2001-2024-t1-quiz1-na": {"earned": 30, "max": 50}, "cs2001-x": {"earned": "lots", "max": 10}, "cs2001-y": {"earned": 9e9, "max": 9e9}, "cs2001-z": 5}}'),
  (t.uid(3), '{"best": {"cs2001-2024-t1-quiz1-na": {"earned": 45, "max": 50}}}');
update profiles set leaderboard_name = 'Asha', avatar_kind = 'builtin', avatar_key = 'fox' where id = t.uid(1);
update profiles set leaderboard_hidden = true where id = t.uid(3);

set role anon;
select t.fails($$select * from guest_scores$$, 'permission denied');
select t.fails($$select * from leaderboard_scores('{}')$$, 'permission denied');
select t.fails($$select leaderboard('.*')$$, 'not a course code');
select t.ok(save_guest_scores(t.v(1), '{"cs2001-2023-t3-quiz1-na": {"earned": 35, "max": 50}, "bad key!": {"earned": 1, "max": 1}, "ma1001-2023-t3-quiz1-na": {"earned": 60, "max": 50}}'), 'a guest is saved');
select t.ok(not save_guest_scores(t.v(2), '{"cs2001-2023-t3-quiz1-na": {"earned": 50, "max": 50}}'), 'marks that do not fit the practice time are refused');
select t.ok(not save_guest_scores(t.v(9), '{"cs2001-2023-t3-quiz1-na": {"earned": 5, "max": 50}}'), 'an unknown browser is refused');
select t.ok(not save_guest_scores(t.v(1), '[1,2]'), 'the wrong shape is refused');

select leaderboard('cs2001', t.v(1)) as b \gset
select t.ok((:'b'::jsonb ->> 'people')::int = 3, 'two students and a guest, the hidden one is out');
select t.ok(:'b'::jsonb #>> '{rows,0,name}' = 'Asha' and :'b'::jsonb #>> '{rows,0,avatar_key}' = 'fox' and (:'b'::jsonb #>> '{rows,0,solved}')::int = 40, 'first by marks, one course only');
select t.ok(:'b'::jsonb #>> '{rows,1,name}' like 'Guest ______' and (:'b'::jsonb #>> '{rows,1,mine}')::boolean and (:'b'::jsonb #>> '{me,place}')::int = 2 and (:'b'::jsonb #>> '{me,above}')::int = 40, 'the guest sees their own place');
select t.ok((:'b'::jsonb #>> '{rows,2,solved}')::int = 30 and :'b'::jsonb #>> '{rows,2,name}' like 'Student ______', 'made-up scores are skipped, no name is shown');
select t.ok(:'b' not like '%' || t.v(1) || '%' and :'b' not like '%' || t.uid(1) || '%', 'no ids in the answer');
select t.ok((leaderboard() #>> '{rows,0,solved}')::int = 50 and leaderboard() -> 'me' = 'null'::jsonb, 'all courses add up');
select t.ok(leaderboard() -> 'courses' = '[{"code": "CS2001", "people": 3}, {"code": "MA1001", "people": 1}]'::jsonb, 'courses with people');

reset role; set role authenticated; select t.login(1);
select t.ok((leaderboard('CS2001', t.v(1)) #>> '{me,name}') = 'Asha', 'signed in: my own row, not the guest one');
select t.ok(not save_guest_scores(t.v(1), '{"cs2001-2023-t3-quiz1-na": {"earned": 1, "max": 50}}'), 'signed-in people are not saved as guests');
select forget_guest_scores(t.v(1));
select t.ok((leaderboard('CS2001') ->> 'people')::int = 2, 'a guest can be taken off');

-- names (0044)
select t.login(2);
update profiles set leaderboard_name = '  Ravi   K ' where id = t.uid(2);
select t.ok((select leaderboard_name from profiles where id = t.uid(2)) = 'Ravi K', 'spaces are tidied');
select t.fails(format('update profiles set leaderboard_name = %L where id = t.uid(2)', x), m) from (values
  ('asha', 'taken'), ('Guest 9b03de', 'taken'), ('4dm1n', 'starting with a letter'), ('IITM team', 'site team'), ('Ravi 98765', 'roll number'), ('ab', '3 to 24')) v(x, m);
update profiles set leaderboard_name = '' where id = t.uid(2);
select t.ok((select leaderboard_name from profiles where id = t.uid(2)) is null, 'an empty name means none');
reset role; select t.login(null);
select 'LEADERBOARD PAGE TESTS PASSED';
