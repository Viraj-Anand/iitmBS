import type { SupabaseClient } from "@supabase/supabase-js";
import { config } from "./config";

export type ChatRoom = { id: string; name: string; code?: string };
export type ChatGroup = { title: string; rooms: ChatRoom[] };
export type ChatMe = { access: boolean; name?: string | null; moderator?: boolean; muted?: boolean; muted_until?: string | null };
export type ChatMessage = {
  id: number; name?: string; avatar?: { kind: string; key: string | null; config?: Record<string, number | string> | null } | null; mod?: boolean; mine?: boolean; body: string; at: string; edited?: boolean;
  status?: "held" | "hidden"; reply?: { id: number; name?: string; body?: string };
  attachment?: { url: string; kind: "image" | "pdf" };
};
type Gone = { id: number; gone: true };
type Page = { epoch: number; locked: boolean; messages?: (ChatMessage | Gone)[]; rev?: number; more?: boolean };

export const MAX_LENGTH = 1000;
export const EDIT_MINUTES = 15;
export const REASONS = { spam: "Spam or selling", abuse: "Rude or abusive", exam: "Exam or assignment answers", personal: "Personal details", other: "Something else" };

/** no-access: not a student account. off: the migration is not applied. offline: no answer. Otherwise the server's own words. */
export class ChatError extends Error {
  constructor(public kind: "no-access" | "off" | "offline" | "refused", message: string) { super(message); }
}

async function call<T>(client: SupabaseClient, name: string, args: Record<string, unknown> = {}): Promise<T> {
  const { data, error } = await client.rpc(name, args).then((result) => result, (reason) => ({ data: null, error: { code: "", message: String(reason) } }));
  if (!error) return data as T;
  if (error.code === "42501" || error.code === "PGRST301" || error.code === "PGRST303") throw new ChatError("no-access", error.message);
  if (error.code === "PGRST202" || error.code === "42883") throw new ChatError("off", "Chat is not switched on yet.");
  // P0001 is a message written for the reader in 0027_chat.sql.
  if (error.code === "P0001") throw new ChatError("refused", error.message);
  throw new ChatError("offline", "Could not reach chat. Check your connection and try again.");
}

export const chatApi = (client: SupabaseClient) => ({
  me: () => call<ChatMe>(client, "chat_me"),
  activity: () => call<Record<string, number>>(client, "chat_activity"),
  setName: (name: string) => call<string>(client, "chat_set_name", { p_name: name }),
  send: (room: string, body: string, reply: number | null, attachment?: { key: string; kind: "image" | "pdf" } | null) =>
    call<ChatMessage>(client, "chat_send", { p_room: room, p_body: body, p_reply_to: reply, ...(attachment ? { p_attachment_key: attachment.key, p_attachment_kind: attachment.kind } : {}) }),
  edit: (id: number, body: string) => call<ChatMessage>(client, "chat_edit", { p_id: id, p_body: body }),
  remove: (id: number) => call<void>(client, "chat_delete", { p_id: id }),
  report: (id: number, reason: string) => call<void>(client, "chat_report", { p_id: id, p_reason: reason }),
  modMessage: (id: number, action: "hide" | "restore" | "delete" | "resolve") => call<void>(client, "chat_mod_message", { p_id: id, p_action: action }),
  modMute: (id: number, days: number | null) => call<void>(client, "chat_mod_mute", { p_id: id, p_days: days }),
  modUnmute: (mute: string) => call<void>(client, "chat_mod_unmute", { p_mute: mute }),
  modLock: (room: string, locked: boolean) => call<void>(client, "chat_mod_lock", { p_room: room, p_locked: locked }),
  modResetName: (id: number) => call<void>(client, "chat_mod_reset_name", { p_id: id }),
  modRevealId: (id: number) => call<string>(client, "chat_mod_reveal_id", { p_id: id }),
  modRename: (id: number, name: string) => call<string>(client, "chat_mod_rename", { p_id: id, p_name: name }),
  modQueue: () => call<ChatQueue>(client, "chat_mod_queue"),
});
export type ChatApi = ReturnType<typeof chatApi>;
export type ChatQueue = {
  messages: { id: number; room: string; status: string; at: string; name?: string; body: string; reports: Record<string, number> }[];
  mutes: { id: string; name?: string; until: string | null }[];
  locked: string[];
  log: { id: number; action: string; room?: string; note?: string; at: string; by?: string; name?: string }[];
};

export type RoomState = { messages: ChatMessage[]; more: boolean; locked: boolean; loaded: boolean; offline: boolean };
const EMPTY: RoomState = { messages: [], more: false, locked: false, loaded: false, offline: false };

function merge(old: ChatMessage[], news: (ChatMessage | Gone)[], add: (id: number) => boolean) {
  const byId = new Map(old.map((message) => [message.id, message]));
  for (const item of news) {
    if ("gone" in item) byId.delete(item.id);
    else if (byId.has(item.id) || add(item.id)) byId.set(item.id, item);
  }
  // A quote shows the text of another message, so it follows edits and removals of that message.
  const changed = new Map(news.map((item) => [item.id, item]));
  return [...byId.values()].sort((a, b) => a.id - b.id).map((message) => {
    const source = message.reply && changed.get(message.reply.id);
    if (!message.reply || !source) return message;
    return { ...message, reply: "gone" in source || source.status ? { id: source.id } : { id: source.id, name: source.name, body: source.body.slice(0, 140) } };
  });
}

const FAST = 10_000, SLOW = 30_000, QUIET = 120_000;

/**
 * One open room. It asks for changes every 10 seconds, every 30 after two quiet minutes, and never while the tab is hidden.
 * All fetching of messages is here, so that it can later be swapped for a live connection.
 */
export function openRoom(client: SupabaseClient, room: string, onState: (state: RoomState) => void, onError: (error: ChatError) => void) {
  let state = EMPTY, rev = 0, epoch = 0, closed = false, timer = 0, busy = false, lastNews = Date.now();
  const set = (next: Partial<RoomState>) => { state = { ...state, ...next }; if (!closed) onState(state); };
  const fetchPage = (since: number | null, before: number | null) => call<Page>(client, "chat_fetch", { p_room: room, p_since: since, p_before: before });

  async function reload() {
    const page = await fetchPage(null, null);
    rev = page.rev || 0;
    epoch = page.epoch;
    set({ messages: merge([], page.messages || [], () => true), more: Boolean(page.more), locked: page.locked, loaded: true, offline: false });
  }
  async function changes() {
    for (let round = 0; round < 5; round++) {
      const page = await fetchPage(rev, null);
      if (page.epoch !== epoch) return reload();
      if (page.messages?.length) {
        lastNews = Date.now();
        rev = page.rev || rev;
        // A change to a message above the loaded ones comes along with "Load older".
        const first = state.more ? state.messages[0]?.id ?? 0 : 0;
        set({ messages: merge(state.messages, page.messages, (id) => id > first) });
      }
      if (page.locked !== state.locked || state.offline) set({ locked: page.locked, offline: false });
      if (!page.more) return;
    }
    // Far behind, for example after a night in the background: the newest page is quicker.
    return reload();
  }
  async function tick() {
    window.clearTimeout(timer);
    if (closed || busy || document.visibilityState === "hidden") return;
    busy = true;
    try { await (state.loaded ? changes() : reload()); } catch (error) {
      if (closed) return;
      const chatError = error as ChatError;
      if (chatError.kind === "offline") set({ offline: true });
      else { onError(chatError); return; }
    } finally { busy = false; }
    if (!closed) timer = window.setTimeout(tick, state.offline || Date.now() - lastNews > QUIET ? SLOW : FAST);
  }
  const wake = () => { if (document.visibilityState === "visible") { lastNews = Date.now(); void tick(); } };
  document.addEventListener("visibilitychange", wake);
  window.addEventListener("online", wake);
  void tick();

  return {
    refresh: () => { lastNews = Date.now(); return tick(); },
    /** Shows an own message at once; the next check brings it again under the same id. */
    put: (message: ChatMessage) => { lastNews = Date.now(); set({ messages: merge(state.messages, [message], () => true) }); },
    drop: (id: number) => set({ messages: merge(state.messages, [{ id, gone: true }], () => false) }),
    async older() {
      const page = await fetchPage(null, state.messages[0]?.id ?? null);
      set({ messages: merge(state.messages, page.messages || [], () => true), more: Boolean(page.more) });
    },
    close() {
      closed = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", wake);
      window.removeEventListener("online", wake);
    },
  };
}

const HOSTS = ["nptel.ac.in", "youtube.com", "youtu.be", "github.com", "iitm.ac.in"];

/** Splits a message into text and links. The host is read by the browser itself, so what is shown is where it goes. */
export function chatLinks(body: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  let at = 0;
  for (const match of body.matchAll(/https?:\/\/[^\s<>"']+/gi)) {
    const text = match[0].replace(/[).,;:!?\]]+$/, "");
    let url: URL;
    try { url = new URL(text); } catch { continue; }
    if (url.username || url.password || url.port || !HOSTS.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`))) continue;
    if (match.index > at) parts.push({ text: body.slice(at, match.index) });
    parts.push({ text, href: url.href });
    at = match.index + text.length;
  }
  if (at < body.length) parts.push({ text: body.slice(at) });
  return parts;
}

const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);
export const CHAT_FILE_TYPES = [...ALLOWED_IMAGE_TYPES, "application/pdf"];
export const MAX_ATTACHMENT_BYTES = 8 * 1024 * 1024;

const FILEBASE_OBJECT = /^https:\/\/s3\.filebase\.io\/iitmbs\/((?:chat|avatar)\/[a-f0-9-]{36}\.(?:jpg|jpeg|png|webp|gif|pdf))$/i;

/** Rewrite stored Filebase URLs through the chat-media proxy (private Free bucket). */
export function chatMediaUrl(url: string): string {
  if (!config.supabaseUrl) return url;
  const match = url.match(FILEBASE_OBJECT);
  return match ? `${config.supabaseUrl}/functions/v1/chat-media/${match[1]}` : url;
}

/** Public URL for a chat/avatar object key via the media proxy. */
export function chatObjectUrl(key: string): string | null {
  if (!config.supabaseUrl || !/^(chat|avatar)\/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$/i.test(key)) return null;
  return `${config.supabaseUrl}/functions/v1/chat-media/${key}`;
}

/** Draws a photo again in the browser, so that the location, date and camera
 * details a phone stores in it never leave the device. GIFs hold none of these. */
async function cleanPhoto(file: File, purpose: "chat" | "avatar"): Promise<Blob> {
  if (file.type === "image/gif" || file.type === "application/pdf") return file;
  const unreadable = new ChatError("refused", "This photo could not be read. Try another one.");
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => { throw unreadable; });
  const longest = purpose === "avatar" ? 512 : 2048;
  const scale = Math.min(1, longest / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const pen = canvas.getContext("2d");
  if (!pen) throw unreadable;
  const save = (type: string) => new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(unreadable)), type, 0.86));
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  if (file.type === "image/png") { // sharp text in screenshots, unless the PNG is really a photo
    const png = await save("image/png");
    if (png.size <= 2 * 1024 * 1024) { picture.close(); return png; }
  }
  pen.fillStyle = "#fff"; // JPEG has no transparency
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return save("image/jpeg");
}

/** Uploads one photo or PDF and returns the key chat_send or set_avatar_photo needs.
 * Throws a ChatError("refused", ...) with a message fit to show the student. */
export async function uploadChatPhoto(client: SupabaseClient, file: File, purpose: "chat" | "avatar" = "chat"): Promise<{ key: string; kind: "image" | "pdf" }> {
  const isPdf = file.type === "application/pdf" && purpose === "chat";
  if (!isPdf && !ALLOWED_IMAGE_TYPES.has(file.type)) throw new ChatError("refused", purpose === "chat" ? "Only photos (JPEG, PNG, WEBP, GIF) and PDFs can be attached." : "Only JPEG, PNG, WEBP or GIF images can be used.");
  if (file.size > MAX_ATTACHMENT_BYTES) throw new ChatError("refused", "Keep files under 8 MB.");
  const { data: session } = await client.auth.getSession();
  const token = session.session?.access_token;
  if (!token) throw new ChatError("no-access", "Sign in to share a photo.");

  const body = await cleanPhoto(file, purpose);
  const response = await fetch(`${config.supabaseUrl}/functions/v1/chat-upload?purpose=${purpose}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": body.type || file.type },
    body,
  }).catch(() => null);
  if (!response) throw new ChatError("offline", "Could not reach the upload service. Check your connection and try again.");
  const payload = await response.json().catch(() => ({}));
  if (!response.ok || !payload.key) throw new ChatError("refused", payload.error || "The upload did not go through. Try again.");
  return { key: payload.key as string, kind: payload.kind === "pdf" ? "pdf" : "image" };
}
