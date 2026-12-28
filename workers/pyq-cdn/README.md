# PYQ edge CDN

Serves `papers/` and `assets/` from the `companion-pyq` R2 bucket through a Cloudflare Worker with edge cache.

- Custom domain: `https://data.iitmbs.co.in`
- Fallback: `https://iitmbs-pyq-cdn.iitmbs.workers.dev`

## Why

The free `*.r2.dev` URL is not a production CDN. Under load, PYQ practice slows down because every paper fetch hits R2 without edge caching. This Worker caches responses at Cloudflare so thousands of concurrent students can open papers.

## Deploy

```bash
cd workers/pyq-cdn
npm install
npm run deploy
```

Custom domain `data.iitmbs.co.in` is set in `wrangler.toml` (`[[routes]]` + `custom_domain = true`) and requires the `iitmbs.co.in` zone to be Active on Cloudflare.
