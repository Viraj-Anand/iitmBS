// chat-media: streams a chat/avatar object from Filebase so browsers can
// render images without a public bucket (Filebase Free cannot Public-in-S3).
// Keys are opaque UUIDs, same threat model as a public random-name bucket.
// Deploy with --no-verify-jwt: <img src> cannot send Authorization.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
};

const KEY_RE = /^(?:(?:chat|avatar)\/[a-f0-9-]{36}\.(?:jpg|jpeg|png|webp|gif)|chat\/[a-f0-9-]{36}\.pdf)$/i;
const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  pdf: "application/pdf",
};

function bad(status: number, message: string) {
  return new Response(message, { status, headers: { ...CORS, "Cache-Control": "private, no-store", "Content-Type": "text/plain" } });
}

async function hmac(key: Uint8Array | string, data: string): Promise<Uint8Array> {
  const enc = new TextEncoder();
  const keyData = typeof key === "string" ? enc.encode(key) : key;
  const cryptoKey = await crypto.subtle.importKey("raw", keyData, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(data)));
}
function hex(bytes: Uint8Array): string {
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function sha256Hex(data: string): Promise<string> {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(data))));
}

/** SigV4 Authorization for a GET/HEAD of one object. */
async function signGet(opts: {
  method: "GET" | "HEAD";
  accessKey: string; secretKey: string; region: string; endpoint: string; bucket: string; key: string;
}): Promise<{ url: string; headers: Record<string, string> }> {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const host = new URL(opts.endpoint).host;
  const canonicalUri = `/${opts.bucket}/${opts.key.split("/").map(encodeURIComponent).join("/")}`;
  const payloadHash = "UNSIGNED-PAYLOAD";
  const signedHeaders = "host;x-amz-content-sha256;x-amz-date";
  const canonicalHeaders = `host:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const canonicalRequest = [opts.method, canonicalUri, "", canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const credentialScope = `${dateStamp}/${opts.region}/s3/aws4_request`;
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, credentialScope, await sha256Hex(canonicalRequest)].join("\n");
  const kDate = await hmac(`AWS4${opts.secretKey}`, dateStamp);
  const kRegion = await hmac(kDate, opts.region);
  const kService = await hmac(kRegion, "s3");
  const kSigning = await hmac(kService, "aws4_request");
  const signature = hex(await hmac(kSigning, stringToSign));
  return {
    url: `${opts.endpoint}${canonicalUri}`,
    headers: {
      Host: host,
      "x-amz-content-sha256": payloadHash,
      "x-amz-date": amzDate,
      Authorization: `AWS4-HMAC-SHA256 Credential=${opts.accessKey}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
  };
}

function objectKeyFromRequest(req: Request): string | null {
  const url = new URL(req.url);
  // /functions/v1/chat-media/chat/<uuid>.jpg  or  ?key=chat/<uuid>.jpg
  const fromQuery = url.searchParams.get("key");
  if (fromQuery) return fromQuery.replace(/^\/+/, "");
  const marker = "/chat-media/";
  const at = url.pathname.indexOf(marker);
  if (at >= 0) return decodeURIComponent(url.pathname.slice(at + marker.length).replace(/^\/+/, ""));
  return null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "GET" && req.method !== "HEAD") return bad(405, "GET only");

  const accessKey = Deno.env.get("FILEBASE_KEY");
  const secretKey = Deno.env.get("FILEBASE_SECRET");
  const bucket = Deno.env.get("FILEBASE_BUCKET");
  if (!accessKey || !secretKey || !bucket) return bad(503, "Photo sharing is not set up yet.");
  const endpoint = (Deno.env.get("FILEBASE_ENDPOINT") || "https://s3.filebase.io").replace(/\/$/, "");
  const region = Deno.env.get("FILEBASE_REGION") || "us-east-1";

  const key = objectKeyFromRequest(req);
  if (!key || !KEY_RE.test(key)) return bad(404, "Not found");

  const ext = key.split(".").pop()!.toLowerCase();
  const contentType = TYPES[ext] || "application/octet-stream";

  let signed: { url: string; headers: Record<string, string> };
  try {
    signed = await signGet({ method: req.method === "HEAD" ? "HEAD" : "GET", accessKey, secretKey, region, endpoint, bucket, key });
  } catch {
    return bad(500, "Could not fetch the photo.");
  }

  const upstream = await fetch(signed.url, { method: req.method, headers: signed.headers }).catch(() => null);
  if (!upstream) return bad(502, "Could not reach storage.");
  if (upstream.status === 404) return bad(404, "Not found");
  if (!upstream.ok) return bad(502, "Storage error.");

  const headers = new Headers(CORS);
  headers.set("Content-Type", upstream.headers.get("Content-Type") || contentType);
  headers.set("Cache-Control", "public, max-age=86400, immutable");
  const length = upstream.headers.get("Content-Length");
  if (length) headers.set("Content-Length", length);
  if (new URL(req.url).searchParams.get("download") === "1") {
    const filename = key.split("/").pop() || "chat-photo.jpg";
    headers.set("Content-Disposition", `attachment; filename="${filename}"`);
  }
  if (req.method === "HEAD") return new Response(null, { status: 200, headers });
  return new Response(upstream.body, { status: 200, headers });
});
