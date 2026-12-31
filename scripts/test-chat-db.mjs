/**
 * Runs supabase/tests/chat.sql on a local Postgres with a small stand-in for Supabase's auth schema.
 * It drops and creates the database "chat_test", and refuses any server that is not on this machine.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const host = process.env.PGHOST || "/var/run/postgresql";
if (!(host.startsWith("/") || ["localhost", "127.0.0.1", "::1"].includes(host)) || process.env.PGSERVICE || process.env.PGHOSTADDR) {
  throw new Error("Only a local Postgres is allowed here.");
}

function psql(database, args, input) {
  const run = spawnSync("psql", ["-h", host, "-X", "-q", "-t", "-v", "ON_ERROR_STOP=1", "-d", database, ...args], { cwd: root, encoding: "utf8", input });
  if (run.error) throw run.error;
  if (run.status !== 0) { console.error(run.stderr); process.exit(1); }
  return run.stdout;
}

// The rooms in the migration have to match the ones the site builds from data/.
const read = (file) => JSON.parse(fs.readFileSync(`${root}${file}`, "utf8"));
const wanted = fs.readdirSync(`${root}data/courses`).filter((name) => name.endsWith(".json")).map((name) => read(`data/courses/${name}`))
  .filter((course) => course.kind !== "project" && !/not introduced/i.test(course.term || "")).map((course) => course.code).sort();
const migrations = fs.readdirSync(`${root}supabase/migrations`).sort().map((name) => fs.readFileSync(`${root}supabase/migrations/${name}`, "utf8")).join("\n");
const missing = wanted.filter((code) => !migrations.includes(`'course:${code}'`));
if (missing.length) { console.error(`No chat room in the migrations for: ${missing.join(", ")}`); process.exit(1); }

psql("postgres", ["-c", "drop database if exists chat_test", "-c", "create database chat_test"]);
psql("chat_test", [], `
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then create role anon; end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then create role authenticated; end if;
end $$;
create schema auth;
grant usage on schema auth, public to anon, authenticated;
create table auth.users (id uuid primary key, email text, email_confirmed_at timestamptz, raw_user_meta_data jsonb default '{}');
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.sub', true), '')::uuid $$;
alter default privileges in schema public grant all on tables to anon, authenticated;
alter default privileges in schema public grant all on sequences to anon, authenticated;
alter default privileges in schema public grant execute on functions to anon, authenticated;
`);
const PYQ = ["0016_pyq_progress", "0021_pyq_leaderboard", "0024_notes_quiz_leaderboard"]; // the leaderboard in 0040 reads these tables
const MIGRATIONS = ["0027_chat", "0028_account_inbox", "0029_avatars", "0031_chat_attachments", "0032_human_avatars", "0034_avatar_3d", "0035_chat_media_proxy", "0036_chat_pdf", "0037_chat_mod_rename", "0038_chat_reveal_id", "0040_files_and_leaderboard_privacy", "0042_feedback_reports", "0043_leaderboard_page", "0044_leaderboard_name_rules"];
for (const name of ["0001_init", "0009_lock_role_lookup", "0010_profile_name_guard", "0003_stats", "0020_pyq_time", "0023_site_feedback", "0024_feedback_review", ...PYQ, ...MIGRATIONS]) psql("chat_test", ["-f", `supabase/migrations/${name}.sql`]);
// People re-run these in the SQL editor after a partial run, so the whole chain must be safe to apply twice.
for (const name of MIGRATIONS) psql("chat_test", ["-f", `supabase/migrations/${name}.sql`]);
console.log(psql("chat_test", ["-f", "supabase/tests/chat.sql"]).trim().split("\n").at(-1).trim());
console.log(psql("chat_test", ["-f", "supabase/tests/files.sql"]).trim().split("\n").at(-1).trim());
console.log(psql("chat_test", ["-f", "supabase/tests/inbox.sql"]).trim().split("\n").at(-1).trim());
console.log(psql("chat_test", ["-f", "supabase/tests/feedback.sql"]).trim().split("\n").at(-1).trim());
console.log(psql("chat_test", ["-f", "supabase/tests/leaderboard.sql"]).trim().split("\n").at(-1).trim());
psql("postgres", ["-c", "drop database chat_test"]);
