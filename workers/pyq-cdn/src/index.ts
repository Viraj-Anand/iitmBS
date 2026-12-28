type Env = {
  PYQ: R2Bucket;
};

const ALLOW_ORIGIN = "*";
const LONG_CACHE = "public, max-age=86400, stale-while-revalidate=604800";
const SHORT_CACHE = "public, max-age=300, stale-while-revalidate=3600";

function corsHeaders(extra: Record<string, string> = {}) {
  return {
    "Access-Control-Allow-Origin": ALLOW_ORIGIN,
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Expose-Headers": "ETag, Content-Length, Content-Type, Content-Encoding",
    "Access-Control-Max-Age": "86400",
    ...extra,
  };
}

function contentType(key: string) {
  if (key.endsWith(".json")) return "application/json; charset=utf-8";
  if (key.endsWith(".png")) return "image/png";
  if (key.endsWith(".jpg") || key.endsWith(".jpeg")) return "image/jpeg";
  if (key.endsWith(".webp")) return "image/webp";
  if (key.endsWith(".gif")) return "image/gif";
  if (key.endsWith(".svg")) return "image/svg+xml";
  return "application/octet-stream";
}

function cacheControl(key: string) {
  return key === "catalog.json" || key.endsWith("/catalog.json") ? SHORT_CACHE : LONG_CACHE;
}

/** Edge CDN for PYQ papers and assets. Reads from R2 and caches at Cloudflare. */
export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: corsHeaders() });
    }

    const url = new URL(request.url);
    const key = decodeURIComponent(url.pathname.replace(/^\/+/, ""));
    if (!key || key.includes("..") || key.startsWith(".")) {
      return new Response("Not found", { status: 404, headers: corsHeaders() });
    }

    const cache = caches.default;
    const cacheKey = new Request(url.toString(), { method: "GET" });
    if (request.method === "GET") {
      const hit = await cache.match(cacheKey);
      if (hit) {
        const headers = new Headers(hit.headers);
        headers.set("Access-Control-Allow-Origin", ALLOW_ORIGIN);
        headers.set("X-Cache", "HIT");
        return new Response(hit.body, { status: hit.status, headers });
      }
    }

    const object = await env.PYQ.get(key);
    if (!object) {
      return new Response("Not found", { status: 404, headers: corsHeaders({ "Cache-Control": "public, max-age=60" }) });
    }

    const headers = corsHeaders({
      "Content-Type": object.httpMetadata?.contentType || contentType(key),
      "Cache-Control": cacheControl(key),
      ETag: object.httpEtag,
      "X-Cache": "MISS",
    });
    if (object.size != null) headers["Content-Length"] = String(object.size);

    if (request.method === "HEAD") {
      return new Response(null, { status: 200, headers });
    }

    const response = new Response(object.body, { status: 200, headers });
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  },
};
