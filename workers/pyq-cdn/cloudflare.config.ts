import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// Prefer `npm run deploy` (wrangler) from this folder. After the zone is Active,
// add domains: ["data.iitmbs.co.in"] here or uncomment the wrangler custom domain.
export default defineConfig({
  worker: {
    name: "iitmbs-pyq-cdn",
    entrypoint,
    compatibilityDate: "2026-12-28",
    env: {
      PYQ: bindings.r2({ name: "companion-pyq" }),
    },
  },
});
