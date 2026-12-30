// chat-upload-url: hands a signed student a short-lived, presigned S3 PUT
// URL so their browser can upload a chat photo straight to Filebase, without
// the object ever passing through this function or any Anthropic/Vercel
// server, and without the Filebase secret key ever reaching the browser.
//
// Filebase does not support object-level ACLs — public vs private is a
// bucket setting. On Free the bucket stays private; browsers load images
// through the chat-media Edge Function (SigV4 GET proxy) instead.
// The key is a bare random uuid (chat/<uuid>.<ext>) — never the uploader's
// own account id, which chat already keeps hidden behind a chosen name.
// Ownership is instead recorded here, in chat_upload_grants, and consumed
// once by public.chat_send (see supabase/migrations/0031_chat_attachments.sql)
// when the message that uses it is actually sent.
//
// Secrets (supabase secrets set ...):
//   FILEBASE_KEY, FILEBASE_SECRET, FILEBASE_BUCKET
//   FILEBASE_ENDPOINT   (optional; defaults to https://s3.filebase.io)
//   FILEBASE_REGION     (optional; defaults to us-east-1 — Filebase's docs
//                        say this still works for existing setups even
//                        though new setups are told to use "auto")

import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "private, no-store",
};

function reply(status: number, body: Record<string, unknown>) {
  return Response.json(body, { status, headers: CORS });
}

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "application/pdf": "pdf",
};
const MAX_BYTES = 8 * 1024 * 1024; // 8 MB — advisory only; a presigned PUT can't enforce size server-side
const DAILY_LIMIT = 20; // keep in step with my_recent_uploads()/chat_send's own check in 0031_chat_attachments.sql
const AVATAR_DAILY_LIMIT = 10;
const URL_TTL_SECONDS = 300;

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

/** A SigV4 presigned PUT URL for one S3 object, valid for ttlSeconds. */
async function presignPut(opts: {
  accessKey: string; secretKey: string; region: string; endpoint: string; bucket: string; key: string;
  ttlSeconds: number;
}): Promise<string> {
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
  const dateStamp = amzDate.slice(0, 8);
  const host = new URL(opts.endpoint).host;
  const canonicalUri = `/${opts.bucket}/${opts.key.split("/").map(encodeURIComponent).join("/")}`;
  const credentialScope = `${dateStamp}/${opts.region}/s3/aws4_request`;
  const signedHeaders = "host";
  const query = [
    ["X-Amz-Algorithm", "AWS4-HMAC-SHA256"],
    ["X-Amz-Credential", `${opts.accessKey}/${credentialScope}`],
    ["X-Amz-Date", amzDate],
    ["X-Amz-Expires", String(opts.ttlSeconds)],
    ["X-Amz-SignedHeaders", signedHeaders],
  ].sort((a, b) => a[0].localeCompare(b[0]));
  const canonicalQuery = query.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join("&");
  const canonicalHeaders = `host:${host}\n`;
  const canonicalRequest = ["PUT", canonicalUri, canonicalQuery, canonicalHeaders, signedHeaders, "UNSIGNED-PAYLOAD"].join("\n");
  const stringToSign = ["AWS4-HMAC-SHA256", amzDate, credentialScope, await sha256Hex(canonicalRequest)].join("\n");
  const kDate = await hmac(`AWS4${opts.secretKey}`, dateStamp);
  const kRegion = await hmac(kDate, opts.region);
  const kService = await hmac(kRegion, "s3");
  const kSigning = await hmac(kService, "aws4_request");
  const signature = hex(await hmac(kSigning, stringToSign));
  return `${opts.endpoint}${canonicalUri}?${canonicalQuery}&X-Amz-Signature=${signature}`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "POST only" });

  const accessKey = Deno.env.get("FILEBASE_KEY");
  const secretKey = Deno.env.get("FILEBASE_SECRET");
  const bucket = Deno.env.get("FILEBASE_BUCKET");
  if (!accessKey || !secretKey || !bucket) return reply(503, { error: "Photo sharing is not set up yet." });
  const endpoint = (Deno.env.get("FILEBASE_ENDPOINT") || "https://s3.filebase.io").replace(/\/$/, "");
  const region = Deno.env.get("FILEBASE_REGION") || "us-east-1";

  const token = req.headers.get("Authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return reply(401, { error: "Sign in required" });
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  });
  const { data: userData, error: userError } = await client.auth.getUser(token);
  if (userError || !userData.user) return reply(401, { error: "Sign in required" });
  const user = userData.user;

  let body: { contentType?: string; bytes?: number; purpose?: string };
  try { body = await req.json(); } catch { return reply(400, { error: "Bad request" }); }
  const purpose = body.purpose === "avatar" ? "avatar" : "chat";

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  if (purpose === "chat") {
    // Re-uses the same access rule and daily cap chat_send itself enforces,
    // so a quota-exhausted student is told before uploading, not after.
    const { data: me, error: meError } = await client.rpc("chat_me");
    if (meError || !me?.access) return reply(403, { error: "Chat is only for IITM BS student accounts." });
    const { data: recent, error: recentError } = await client.rpc("my_recent_uploads");
    if (recentError) return reply(500, { error: "Could not check your upload limit." });
    if ((recent as number) >= DAILY_LIMIT) return reply(429, { error: `You have reached ${DAILY_LIMIT} photos in a day. Try again later.` });
  } else {
    // A profile photo: any signed-in student, a few tries a day.
    const { count } = await admin.from("chat_upload_grants").select("key", { count: "exact", head: true })
      .eq("user_id", user.id).like("key", "avatar/%").gt("created_at", new Date(Date.now() - 86_400_000).toISOString());
    if ((count ?? 0) >= AVATAR_DAILY_LIMIT) return reply(429, { error: "Too many profile photo uploads today. Try again tomorrow." });
  }

  const ext = ALLOWED_TYPES[body.contentType || ""];
  // PDFs are for chat only; a profile photo must be an image.
  if (!ext || (ext === "pdf" && purpose === "avatar")) return reply(400, { error: purpose === "avatar" ? "Only JPEG, PNG, WEBP or GIF images can be used." : "Only photos (JPEG, PNG, WEBP, GIF) and PDFs can be attached." });
  if (typeof body.bytes === "number" && body.bytes > MAX_BYTES) return reply(400, { error: "Keep files under 8 MB." });

  const objectKey = `${purpose === "avatar" ? "avatar" : "chat"}/${crypto.randomUUID()}.${ext}`;
  let url: string;
  try {
    url = await presignPut({ accessKey, secretKey, region, endpoint, bucket, key: objectKey, ttlSeconds: URL_TTL_SECONDS });
  } catch {
    return reply(500, { error: "Could not prepare the upload." });
  }

  // Service role: chat_upload_grants has no policies (see the migration), and
  // the real user id is recorded here though it never appears in the key.
  const { error: grantError } = await admin.from("chat_upload_grants").insert({ key: objectKey, user_id: user.id });
  if (grantError) return reply(500, { error: "Could not prepare the upload." });

  return reply(200, { url, key: objectKey, headers: {}, expiresIn: URL_TTL_SECONDS });
});
