import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// Prefer `npm run deploy` (wrangler) from this folder.
export default defineConfig({
  worker: {
    name: "iitmbs-pyq-cdn",
    entrypoint,
    compatibilityDate: "2026-12-28",
    domains: ["data.iitmbs.co.in"],
    env: {
      PYQ: bindings.r2({ name: "companion-pyq" }),
    },
  },
});
