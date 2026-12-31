-- 0041: answer-key fixes approved by moderators.
-- A moderator approving a "PYQ answer key is wrong" report writes a row here (through the
-- approve-suggestion Edge Function, which uses the service role). Practice pages read the rows and
-- use them in place of the key and solution that ship with the paper. Nobody can write from the browser.
create table if not exists public.pyq_key_fixes (
  question_id   text primary key,
  paper_id      text not null,
  option_ids    text[],
  value         text,
  steps         jsonb not null default '[]'::jsonb,
  suggestion_id uuid references public.suggestions (id) on delete set null,
  approved_by   uuid references public.profiles (id) on delete set null,
  ai_agrees     boolean,
  updated_at    timestamptz not null default now()
);

create index if not exists pyq_key_fixes_paper on public.pyq_key_fixes (paper_id);

alter table public.pyq_key_fixes enable row level security;

drop policy if exists "pyq_key_fixes: read all" on public.pyq_key_fixes;
create policy "pyq_key_fixes: read all" on public.pyq_key_fixes for select using (true);

revoke insert, update, delete on public.pyq_key_fixes from anon, authenticated;
grant select on public.pyq_key_fixes to anon, authenticated;
