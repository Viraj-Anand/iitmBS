# Contributing to IITMBS

Thanks for helping improve IITMBS, the open-source study companion for IIT Madras BS in Data Science and Applications students (live at https://iitmbs.co.in). Contributions of all sizes are welcome: bug fixes, accessibility improvements, documentation, course material corrections, and new study tools.

## Run the site locally

This repository is a Next.js app (static export). From the README:

```bash
git clone https://github.com/vivek-k1/iitmBS.git
cd iitmBS
cp .env.example .env
npm install
npm run dev
```

Then open http://localhost:3000.

Notes:

- Public Supabase values go in `.env` (see `.env.example`). Never commit `.env` or any secret.
- Course data lives in `data/`, and Supabase SQL is in `supabase/migrations/`.
- Production build: `npm run build` (the static site is written to `out/`).
- Verification: `npm run verify`.

## Pick an issue

- Browse the [open issues](https://github.com/vivek-k1/iitmBS/issues). Issues labelled `good first issue` are a good place to start; `help wanted` marks work where extra hands are especially welcome.
- Comment on the issue you want to take so others know it is being worked on, and ask questions there if anything is unclear.
- If you find a new bug or have an idea, open an issue first for anything larger than a small fix, so the approach can be agreed before you spend time on it.

## Make a change

1. Fork this repository and clone your fork.
2. Create a branch from `main` with a short, descriptive name, for example `fix/carousel-pause-on-hover`.
3. Make your change, keeping it focused on one issue or improvement.
4. Run the site locally (`npm run dev`) and check your change in the browser. Run `npm run build` and, where relevant, `npm run verify` before opening a pull request.
5. Commit with a clear message that explains what changed and why.
6. Push your branch to your fork and open a pull request against `main`. Link the issue it addresses (for example, `Closes #12`) and describe how you tested the change. Screenshots help for any visible UI change.

## Code style

- Match the style of the code around your change: same naming, formatting, and component patterns.
- Keep changes small and readable; avoid unrelated reformatting in the same pull request.
- Prefer accessible markup: meaningful alt text, labels for interactive elements, keyboard focus that stays visible, and respect for `prefers-reduced-motion`.
- Do not commit secrets, `.env` files, or generated build output.

## Licence

IITMBS is released under the [MIT License](LICENSE). By contributing, you agree that your contributions will be licensed under the same MIT License.
