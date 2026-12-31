-- Tests for 0042_feedback_reports.sql. Runs after chat.sql on the same throwaway database.
\set ON_ERROR_STOP 1
reset role;
truncate site_feedback;
create function t.notes(n int, k text) returns bigint language sql security definer as
  $$ select count(*) from public.site_feedback where user_id = t.uid(n) and kind = k $$;

set role authenticated; select t.login(1);
select submit_site_feedback('A', 'Broken link', 'problem', '/courses/');
select submit_site_feedback('A', 'Wrong answer', 'problem', '/pyq/');
select t.ok(t.notes(1, 'problem') = 2, 'a second problem does not replace the first');
select submit_site_feedback('A', ' Broken link ', 'problem', '/courses/');
select t.ok(t.notes(1, 'problem') = 2, 'the same open problem is not added twice');
select submit_site_feedback('A', 'Broken link', 'problem', '/links/');
select t.ok(t.notes(1, 'problem') = 3, 'the same text about another page is kept');
select submit_site_feedback('A', 'Nice', 'praise', '/');
select submit_site_feedback('A', 'Very nice', 'praise', '/');
select t.ok(t.notes(1, 'praise') = 1, 'praise stays one per person');

reset role;
select t.ok((select body = 'Very nice' and status = 'new' from site_feedback where kind = 'praise'), 'and the newer praise is kept');
update site_feedback set status = 'done' where body = 'Broken link' and page = '/courses/';
set role authenticated;
select submit_site_feedback('A', 'Broken link', 'problem', '/courses/');
select t.ok(t.notes(1, 'problem') = 4, 'a problem that came back after it was done is added');

select submit_site_feedback('A', 'Idea ' || n, 'suggestion', '/') from generate_series(1, 6) n;
select t.fails($$select submit_site_feedback('A', 'One more', 'problem', '/')$$, '10 reports today');
select submit_site_feedback('A', 'Still nice', 'praise', '/');
select t.login(2); select submit_site_feedback('B', 'Broken link', 'problem', '/courses/');
select t.ok(t.notes(2, 'problem') = 1, 'the limit is per person');
reset role;
update site_feedback set created_at = now() - interval '2 days' where user_id = t.uid(1);
set role authenticated; select t.login(1); select submit_site_feedback('A', 'One more', 'problem', '/');
select t.ok(t.notes(1, 'problem') = 5, 'the limit is for one day');
reset role;
select 'feedback: all passed';
