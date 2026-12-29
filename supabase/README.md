# supabase/, the optional server side

The site works fully without this: everything stays in the visitor's browser.
Signing in adds cross-device sync (watched lectures, My Term, saved marks) and
the resource-suggestion queue. One Supabase project powers all of it.

## One-time setup

1. Create a project at https://supabase.com (free tier is fine).
2. **Auth → Providers → Google**: enable it with a Google OAuth client
   (any Google account may sign in; IITM student addresses get a "verified"
   badge automatically). Add the site URL
   (`https://iitmbs.co.in/**`) and
   `http://localhost:8000/**` to **Auth → URL Configuration → Redirect URLs**.
3. Apply the schema: `supabase db push`, or paste every file in `migrations/`
   into the SQL editor in numeric order.
4. Put the project URL and the **anon public** key into `assets/config.js`.
   These are the only Supabase credentials in the static site.
5. Deploy the Edge Function and its secrets (needed for approving
   suggestions into pull requests):

   ```
   supabase functions deploy approve-suggestion
   supabase secrets set GITHUB_TOKEN=<a fine-grained token with contents+PR write on the repo>
   supabase secrets set GITHUB_REPO=vivek-k1/iitmBS
   ```

6. Make yourself admin (SQL editor, after your first sign-in):

   ```sql
   update public.profiles set role = 'admin' where id = '<your auth uid>';
   ```

   A trigger blocks role changes from the API, so in the SQL editor disable it
   for the update (`alter table public.profiles disable trigger guard_profile_update;`
   ... `enable trigger`) or the update is rejected.

Moderators are promoted the same way with `role = 'moderator'`. They use `/moderate`.

## Automated link checks in Moderation

1. Apply `0014_automated_link_checks.sql` and `0015_link_check_verdicts.sql` in order in the same project as the website.
2. Add a strong random token to Supabase Vault with the name `link_health_ingest_token`.
3. Save the same value as the GitHub Actions repository secret `LINK_HEALTH_INGEST_TOKEN`.
4. Run **Link health** from GitHub Actions, or wait for its weekly run. The **Automated checks** source in Moderation shows the latest failures.

The workflow uses the public Supabase key and the dedicated upload token. For a different project, set the Actions variables `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`.

## Direct contact email

The public contact form works for all visitors. To offer direct email to
signed-in users, set `CONTACT_EMAIL` in the Supabase project's Edge Function
Secrets and deploy `contact-email` with `supabase functions deploy contact-email`.
The function verifies the user session before reading the secret. Until both
steps are done, the site continues to offer the contact form.

## What lives where

```
migrations/0001_init.sql            tables, RLS policies, triggers
migrations/0002_degree_plans.sql    private degree-planner row (grades, track, transfers)
migrations/0003_stats.sql           view and visitor counts, course ratings
migrations/0004_visit_baseline.sql  starting totals for the counters
migrations/0005_resource_ratings.sql  one rating per person per resource link
migrations/0006_degree_terms.sql    planner: term taken and start term
migrations/0007_course_reviews.sql  written course reviews
migrations/0008_my_reviews.sql      dashboard: your own reviews
migrations/0009_lock_role_lookup.sql  nobody can look up another user's role
migrations/0010_profile_name_guard.sql  display name length cap and lock
migrations/0011_size_limits.sql     size limits on user-written fields
migrations/0017_ai_usage.sql        Ask AI daily quota per signed-in student
migrations/0018_admin_directory.sql  admin page: user directory and Ask AI usage
migrations/0019_profile_email_private.sql  email addresses only for the admin page; long names can sign in
migrations/0026_ai_quota_fixed_limit.sql  Ask AI: the daily limit cannot be bypassed
migrations/0027_chat.sql            student chat: rooms, messages, reports, mutes, moderator log
functions/approve-suggestion/       moderator "approve" → GitHub pull request
functions/contact-email/           direct contact address for signed-in users
functions/ai-explain/              signed-in "Ask AI" on course pages (Anthropic Haiku)
```

## Student chat

1. Turn on **pg_cron** under **Database → Extensions** (for the daily cleanup).
2. Apply `migrations/0027_chat.sql`. It can be run again. A warning about the
   cleanup means that step 1 is missing; chat itself works.
3. Give at least two people the `moderator` role. They work in the rooms and on `/moderate`.

Until the migration is applied, `/chat` says that chat is not switched on yet.

- Only confirmed addresses at `ds.study.iitm.ac.in`, `es.study.iitm.ac.in` and
  `study.iitm.ac.in` get in, plus moderators. `is_student()` checks this in the
  database on every call.
- Messages are deleted after 6 months, the moderator log after 12.
- People with access to this Supabase project can read every message and see who
  wrote it. Other students only see the chat name.
- A new course needs a row: `insert into public.chat_rooms (id) values ('course:XX1234');`
  The site lists its room by itself (`src/lib/chat-rooms.ts`).
- Tests: `npm run test:chat-db` runs `tests/chat.sql` on a local throwaway
  Postgres (set `PGHOST`, `PGPORT` and `PGUSER`; it creates and drops `chat_test`).

## Ask AI (course tutor)

1. Apply `migrations/0017_ai_usage.sql` (daily quota of 20 questions per signed-in student).
2. Set the Anthropic key as an Edge Function secret (never in the static site or git).
3. Deploy the function:

```
supabase secrets set ANTHROPIC_API_KEY=<your key> --project-ref fyryeekwkvropkqfshea
supabase functions deploy ai-explain --project-ref fyryeekwkvropkqfshea
```

Uses Claude Haiku with a short `max_tokens` budget. Sign-in is required.


The service-role key and the GitHub token exist only as function secrets;
they are never in this repo or in the browser.
