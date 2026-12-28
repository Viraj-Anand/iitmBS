# PYQ edge CDN

Serves `papers/` and `assets/` from the `companion-pyq` R2 bucket through a Cloudflare Worker with edge cache.

Live now: `https://iitmbs-pyq-cdn.iitmbs.workers.dev`

## Why

The free `*.r2.dev` URL is not a production CDN. Under load, PYQ practice slows down because every paper fetch hits R2 without edge caching. This Worker caches responses at Cloudflare so thousands of concurrent students can open papers.

## Deploy

```bash
cd workers/pyq-cdn
npm install
npm run deploy
```

## Custom domain `data.iitmbs.co.in`

1. At GoDaddy, set nameservers for `iitmbs.co.in` to:
   - `may.ns.cloudflare.com`
   - `seth.ns.cloudflare.com`
2. Wait until the Cloudflare zone status is **Active**.
3. Uncomment the `[[routes]]` block in `wrangler.toml` and redeploy, **or** attach an R2 custom domain in the dashboard.
4. Change `NEXT_PUBLIC_PYQ_DATA_URL` in `.github/workflows/static.yml` to `https://data.iitmbs.co.in`.
