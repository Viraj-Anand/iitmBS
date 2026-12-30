// chat-media: streams a chat file or a profile photo from Filebase, so that the
// bucket can stay private. A file opens only while a message or an avatar still
// uses it (chat_file_visible in migration 0040): deleting a message closes its link.
// Deploy with --no-verify-jwt: <img src> cannot send Authorization.

import { createClient } from "jsr:@supabase/supabase-js@2";
import { openStorage } from "../_shared/storage.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
};

const KEY_RE = /^(?:(?:chat|avatar)\/[a-f0-9-]{36}\.(?:jpg|jpeg|png|webp|gif)|chat\/[a-f0-9-]{36}\.pdf)$/;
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

function objectKeyFromRequest(req: Request): string | null {
  const url = new URL(req.url);
  // /functions/v1/chat-media/chat/<uuid>.jpg  or  ?key=chat/<uuid>.jpg
  const fromQuery = url.searchParams.get("key");
  if (fromQuery) return fromQuery.replace(/^\/+/, "");
  const marker = "/chat-media/";
  const at = url.pathname.indexOf(marker);
  if (at < 0) return null;
  try { return decodeURIComponent(url.pathname.slice(at + marker.length).replace(/^\/+/, "")); } catch { return null; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "GET" && req.method !== "HEAD") return bad(405, "GET only");

  const storage = openStorage();
  if (!storage) return bad(503, "Photo sharing is not set up yet.");

  const key = objectKeyFromRequest(req);
  if (!key || !KEY_RE.test(key)) return bad(404, "Not found");

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
  const { data: visible, error } = await admin.rpc("chat_file_visible", { p_key: key });
  if (error) return bad(503, "Try again in a moment.");
  if (!visible) return bad(404, "Not found");

  const upstream = await storage(req.method, key).catch(() => null);
  if (!upstream) return bad(502, "Could not reach storage.");
  if (upstream.status === 404) return bad(404, "Not found");
  if (!upstream.ok) return bad(502, "Storage error.");

  const headers = new Headers(CORS);
  // From the key, never from storage: old uploads could be saved under any type.
  headers.set("Content-Type", TYPES[key.split(".").pop()!]);
  headers.set("X-Content-Type-Options", "nosniff");
  // Short for chat, so that a deleted photo is soon gone everywhere.
  headers.set("Cache-Control", key.startsWith("avatar/") ? "public, max-age=86400" : "private, max-age=300");
  const length = upstream.headers.get("Content-Length");
  if (length) headers.set("Content-Length", length);
  if (new URL(req.url).searchParams.get("download") === "1") {
    headers.set("Content-Disposition", `attachment; filename="${key.split("/").pop()}"`);
  }
  return new Response(req.method === "HEAD" ? null : upstream.body, { status: 200, headers });
});
