# IITMBS code map

Where everything lives, and which file to edit for a given change. Paths are from the repository root.

## How the site is built

- **Next.js 15 + React 19 + Tailwind**, exported as a fully static site (`npm run build` writes `out/`). There is no site server. Everything dynamic talks to Supabase from the browser.
- **GitHub Actions** (`.github/workflows/static.yml`) builds and publishes `out/` to GitHub Pages at iitmbs.co.in. Pushing to `main` redeploys.
- **Supabase** is the only backend: login, database (Postgres), and Edge Functions (small server programs).
- **Filebase** stores chat photos, PDFs and profile photos. **Cloudflare R2** stores PYQ papers.

## "I want to change…" quick table

| I want to change | Edit this |
|---|---|
| A greeting card's wish or study tip | `src/components/greeting-cards.tsx` (the three lines near the top) |
| How greeting cards look or slide | `src/app/globals.css`, search `ny-card`, `ny-tip` |
| Navbar, avatar and notification badge in the navbar | `src/components/site-chrome.tsx` |
| Footer text ("Unofficial Site", "Built and kept by") | `src/components/site-chrome.tsx` (two footer blocks near the bottom) |
| Home page text and buttons | `src/components/landing-home.tsx`, `src/components/landing-features.tsx` |
| New Year decorations (lights, fireworks, hero) | `src/components/festive-*.tsx`, `new-year-band.tsx`, `src/lib/festive-scene.ts` |
| Colours and the four themes | `src/app/globals.css` (`html[data-theme="…"]`), `tailwind.config.ts`, `src/components/theme-provider.tsx` |
| What is new / updates list | `data/updates.json` |
| Contributors | `data/contributors.json` |
| Important links page | `data/links.json` |
| Exam and important dates | `data/dates.json`, `src/lib/pyq/exam-dates.ts` |
| Scam alert page | `data/scam_alert.json` |
| A course's details (syllabus, weeks, books) | `data/courses/<code>.json` |
| Grading rules | `data/grading.json`, `src/lib/grading.ts`, `src/lib/grade-weights.ts` |
| Chat message bar, messages, photos, PDFs | `src/components/chat/chat-room.tsx` |
| Chat rooms (which rooms exist) | `src/lib/chat-rooms.ts` |
| Chat moderator buttons (hide, mute, rename, show ID) | `src/components/chat/chat-moderate.tsx` |
| Approving a PYQ answer-key report fixes the key at once (AI writes the new solution) | `supabase/functions/approve-suggestion/index.ts`, table `pyq_key_fixes` (migration 0041), applied in `src/lib/pyq/key-fixes.ts` |
| Moderator page, people search and rename | `src/components/moderate-panel.tsx`, `moderate-people.tsx`, `rename-user.tsx` |
| Avatars (picker, 2D face, 3D portraits) | `src/components/avatar-picker.tsx`, `avatar.tsx`, `human-avatar.tsx`, `src/lib/avatars.ts`, `src/lib/human-avatar.ts` |
| The 3D portrait pictures | put images in `avatars-source/`, run `npm run avatars:build` (writes `public/avatars3d/`) |
| Account page: notifications, reports, avatar | `src/components/account-panel.tsx`, `account-inbox.tsx`, `report-thread.tsx` |
| PYQ practice screens | `src/components/pyq/*` |
| Official PYQ keys that the published papers lack | `data/pyq/official-keys.json` (read from the exam PDFs), put into `public/pyq/official-keys.json` by `scripts/pyq/prepare-catalog.mjs`, applied in `src/lib/pyq/key-fixes.ts` |
| PYQ leaderboard | `src/components/pyq/leaderboard.tsx` (screen), `supabase/migrations/0040_…sql` (the ranking query) |
| Scientific calculator | `src/components/sci-calculator.tsx`, `src/lib/sci-calc.ts` |
| Notes pages (the static HTML notes) | `notes/<course code>/`, built by `notes/_engine/`. `was` in `data/notes.json` is a short name used before; its old addresses still work |
| Visitor counter | `src/components/site-chrome.tsx` (sends), `supabase/migrations/0003_stats.sql` (counts) |

## Folder by folder

### `src/app/` (the pages)
Each folder is one URL. `page.tsx` is the page itself.
- `page.tsx` home · `dashboard/` · `courses/` and `courses/[stem]/` · `practice/` and `practice/session/` · `chat/` · `account/` · `moderate/` · `admin/` · `tools/` (calculator, planner, my-term, nptel) · `about/` (links, updates, contributors) · `scam-alert/` · `offline/`
- `layout.tsx` is the frame around every page (fonts, theme, navbar, footer).
- `globals.css` holds all shared styling and the four themes.
- `sitemap.ts`, `robots.ts`, `manifest.ts` are for search engines and install-as-app.
- `(legacy)/` redirects old addresses.

### `src/components/` (the pieces of each page)
One file per feature, named for what it does. Sub-folders: `chat/` (chat), `pyq/` (practice, leaderboard, drawing), `notes/` (reading progress), `ui/` (shared button).
`companion-provider.tsx` is the signed-in state shared by the whole site (profile, sync).

### `src/lib/` (logic with no screen)
- `chat.ts` all chat calls to Supabase, including uploads. `chat-rooms.ts` room list.
- `supabase.ts` the connection. `config.ts` the site's settings and links.
- `content.ts` reads `data/` at build time. `search.ts` site search.
- `studies.ts`, `planner*.ts`, `grading.ts` term planner and grades.
- `pyq/` practice engine: marking (`grade.ts`), drawing and handwriting, sync.
- `avatars.ts`, `human-avatar.ts`, `portraits.json` avatars.

### `data/` (the content, plain JSON)
Courses, dates, links, grading, updates, contributors, PYQ catalog. Editing these is the easiest way to change site content; no code needed.

### `notes/` and `scripts/notes/`
Each course folder holds its notes as static pages. `notes/_engine/src` is the shared look and behaviour (quiz, chapter layout). `scripts/notes/build.mjs` assembles them during the build.

### `public/`
Files served as they are: logos, icons, `avatars3d/` (portraits), `sw.js` (offline), `site-time.js`.

### `scripts/`
Helper programs. `pyq/` imports and prepares PYQ papers and answer keys, `publish-r2.mjs` uploads them to R2. `test-chat-db.mjs` runs the database tests. `avatars/build-portraits.mjs` makes the 3D avatar set.

### `workers/pyq-cdn/`
A small Cloudflare Worker that serves PYQ papers.

### `supabase/`
- `migrations/` numbered SQL files. They are **not** applied automatically: you paste them into Supabase, SQL Editor, in number order. All the recent ones are safe to run twice.
- `functions/` Edge Functions: `chat-upload` (takes chat photos, PDFs, profile photos and saves them to Filebase), `chat-media` (shows them), `ai-explain`, `approve-suggestion`, `contact-email`. `_shared/` is code they share.
- `tests/` database tests (`chat.sql`, `inbox.sql`, `files.sql`).

### `.github/workflows/`
`static.yml` builds and publishes the site. `sync-tests.yml` and `link-check.yml` are checks.

## Commands

```bash
npm run dev          # run locally at localhost:3000
npm run build        # make the static site in out/
npm run verify       # checks courses and links
npm run test:chat-db # database tests (needs Postgres)
npm run avatars:build
```

## Secrets (never put these in the repo)

- Public values (Supabase URL, anon key) are in `.env.example` and are fine to publish.
- Secrets live only in Supabase, Dashboard → Edge Functions → Secrets: `FILEBASE_KEY`, `FILEBASE_SECRET`, `FILEBASE_BUCKET`, `ANTHROPIC_API_KEY`, and so on.

## Deploying backend changes

1. Run any new SQL from `supabase/migrations/` in the SQL Editor, in number order.
2. Deploy changed functions, e.g. `supabase functions deploy chat-upload` and `supabase functions deploy chat-media --no-verify-jwt`.
3. The website itself deploys by itself when you push to `main`.
