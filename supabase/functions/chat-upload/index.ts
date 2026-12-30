// chat-upload: takes a chat photo, a chat PDF or a profile photo from a signed-in
// student and stores it in Filebase.
//
// The file passes through here (not straight from the browser to storage) so that
// the size, the real file type and the daily limit are checked, and so that a file
// cannot be replaced after it was posted. The key is a random uuid; the uploader is
// recorded only in chat_upload_grants, which chat_send and set_avatar_photo use up.
//
// Each call also removes a few files that nothing uses any more (chat_files_due).
//
//   POST /functions/v1/chat-upload?purpose=chat|avatar   body: the file itself
//
// Needs migration 0040. Secrets: see ../_shared/storage.ts.

import { createClient } from "jsr:@supabase/supabase-js@2";
import { openStorage, type Storage } from "../_shared/storage.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Cache-Control": "private, no-store",
};
const reply = (status: number, body: Record<string, unknown>) => Response.json(body, { status, headers: CORS });

const MAX_BYTES = 8 * 1024 * 1024;
const TYPES: Record<string, string> = { jpg: "image/jpeg", png: "image/png", webp: "image/webp", gif: "image/gif", pdf: "application/pdf" };

/** The file type from its first bytes. What the browser says is not trusted. */
function sniff(b: Uint8Array): string | null {
  const text = (from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b[0] === 0x89 && text(1, 8) === "PNG\r\n\x1a\n") return "png";
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return "webp";
  if (text(0, 6) === "GIF87a" || text(0, 6) === "GIF89a") return "gif";
  if (text(0, 5) === "%PDF-") return "pdf";
  return null;
}

/** Reads the body, but stops as soon as it is larger than allowed. */
async function readBody(req: Request): Promise<Uint8Array | null> {
  if (Number(req.headers.get("Content-Length") || 0) > MAX_BYTES) return null;
  const parts: Uint8Array[] = [];
  let size = 0;
  if (req.body) {
    for await (const part of req.body as unknown as AsyncIterable<Uint8Array>) {
      size += part.length;
      if (size > MAX_BYTES) return null;
      parts.push(part);
    }
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const part of parts) { all.set(part, at); at += part.length; }
  return all;
}

// deno-lint-ignore no-explicit-any
async function removeUnused(admin: any, storage: Storage) {
  const { data } = await admin.rpc("chat_files_due", { p_limit: 10 });
  const gone: string[] = [];
  for (const key of (data as string[] | null) ?? []) {
    const res = await storage("DELETE", key).catch(() => null);
    if (res && (res.ok || res.status === 404)) gone.push(key);
  }
  if (gone.length) await admin.rpc("chat_files_removed", { p_keys: gone });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "POST only" });

  const storage = openStorage();
  if (!storage) return reply(503, { error: "Photo sharing is not set up yet." });

  const token = req.headers.get("Authorization")?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return reply(401, { error: "Sign in required" });
  const url = Deno.env.get("SUPABASE_URL")!;
  const client = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: `Bearer ${token}` } },
    auth: { persistSession: false },
  });
  const { data: who, error: whoError } = await client.auth.getUser(token);
  if (whoError || !who.user) return reply(401, { error: "Sign in required" });

  const purpose = new URL(req.url).searchParams.get("purpose") === "avatar" ? "avatar" : "chat";
  if (purpose === "chat") {
    const { data: me, error } = await client.rpc("chat_me");
    if (error || !me?.access) return reply(403, { error: "Chat is only for IITM BS student accounts." });
  }

  const file = await readBody(req).catch(() => null);
  if (!file) return reply(413, { error: "Keep files under 8 MB." });
  const ext = sniff(file);
  if (!ext || (ext === "pdf" && purpose === "avatar")) {
    return reply(400, { error: purpose === "avatar" ? "Only JPEG, PNG, WEBP or GIF images can be used." : "Only photos (JPEG, PNG, WEBP, GIF) and PDFs can be attached." });
  }

  const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const key = `${purpose}/${crypto.randomUUID()}.${ext}`;
  const { data: allowed, error: limitError } = await admin.rpc("chat_upload_reserve", { p_user: who.user.id, p_key: key, p_purpose: purpose });
  if (limitError) return reply(500, { error: "Could not check your upload limit." });
  if (!allowed) return reply(429, { error: purpose === "avatar" ? "Too many profile photo uploads today. Try again tomorrow." : "You have reached 20 files in a day. Try again later." });

  const stored = await storage("PUT", key, file, TYPES[ext]).catch(() => null);
  if (!stored?.ok) return reply(502, { error: "The upload did not go through. Try again." });

  const cleaning = removeUnused(admin, storage).catch(() => undefined);
  // deno-lint-ignore no-explicit-any
  const runtime = (globalThis as any).EdgeRuntime;
  if (runtime?.waitUntil) runtime.waitUntil(cleaning); else await cleaning;

  return reply(200, { key, kind: ext === "pdf" ? "pdf" : "image" });
});
