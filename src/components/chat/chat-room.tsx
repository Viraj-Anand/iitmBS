"use client";

import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { ArrowDown, ArrowLeft, FileText, Lock, Plus, SendHorizontal, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { chatApi, ChatError, chatLinks, chatMediaUrl, EDIT_MINUTES, MAX_ATTACHMENT_BYTES, MAX_LENGTH, openRoom, REASONS, uploadChatPhoto, type ChatMe, type ChatMessage, type ChatRoom, type RoomState, CHAT_FILE_TYPES } from "@/lib/chat";
import { useCompanion } from "../companion-provider";
import { AvatarIcon } from "../avatar";
import { ModActions } from "./chat-moderate";

/** Save a chat photo to the student's machine without leaving the page. */
async function downloadChatPhoto(src: string) {
  const name = src.split("/").pop()?.split("?")[0] || "chat-photo.jpg";
  const downloadUrl = src.includes("?") ? `${src}&download=1` : `${src}?download=1`;
  try {
    const response = await fetch(downloadUrl);
    if (!response.ok) throw new Error("fetch failed");
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = name;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
}

const small = "min-h-10 rounded px-1 text-xs text-muted hover:text-ink hover:underline sm:min-h-8";
const main = "min-h-10 rounded-full bg-accent px-4 text-sm text-on-accent disabled:opacity-50";
const quiet = "min-h-10 rounded-full border border-line px-4 text-sm hover:bg-hover disabled:opacity-50";
const field = "w-full rounded-[20px] border border-line bg-surface/80 px-3 py-2 text-base outline-none focus:border-accent sm:text-sm";

const time = (iso: string) => new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
const day = (iso: string) => new Date(iso).toDateString();
function dayLabel(iso: string) {
  const today = new Date(), yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (day(iso) === today.toDateString()) return "Today";
  if (day(iso) === yesterday.toDateString()) return "Yesterday";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function escapeRe(text: string) { return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

/** Splits a run of plain text (no links) around @mentions of a known chat name or "@everyone". */
function splitMentions(text: string, names: string[]): { text: string; mention?: boolean }[] {
  if (!names.length) return [{ text }];
  const re = new RegExp(`@(${[...names].sort((a, b) => b.length - a.length).map(escapeRe).join("|")})(?![A-Za-z0-9])`, "gi");
  const parts: { text: string; mention?: boolean }[] = [];
  let at = 0;
  for (const match of text.matchAll(re)) {
    if (match.index > at) parts.push({ text: text.slice(at, match.index) });
    parts.push({ text: match[0], mention: true });
    at = match.index + match[0].length;
  }
  if (at < text.length || !parts.length) parts.push({ text: text.slice(at) });
  return parts;
}

/** True when the message names this person, or @everyone, as a mention. */
function isMentioned(text: string, names: string[], me?: string | null) {
  if (!me) return false;
  const target = me.toLowerCase();
  return splitMentions(text, names).some((part) => part.mention && ["everyone", target].includes(part.text.slice(1).toLowerCase()));
}

function Body({ text, names }: { text: string; names: string[] }) {
  return (
    <p className="whitespace-pre-wrap text-sm leading-6 text-ink [overflow-wrap:anywhere]">
      {chatLinks(text).map((part, i) => part.href
        ? <a key={i} href={part.href} target="_blank" rel="nofollow ugc noopener noreferrer" className="text-accent underline underline-offset-2">{part.text}</a>
        : <span key={i}>{splitMentions(part.text, names).map((seg, j) => seg.mention
            ? <strong key={j} className="chat-mention">{seg.text}</strong>
            : seg.text)}</span>)}
    </p>
  );
}

/** The choices open at the foot of a message, which can be behind the message box. */
const intoView = (panel: HTMLElement | null) => panel?.scrollIntoView({ block: "nearest" });

export function ChatRoomView({ room, me, recheck, userId, onRead }: {
  room: ChatRoom; me: ChatMe; recheck: () => Promise<void>; userId: string; onRead: (room: string, message: number) => void;
}) {
  const { client } = useCompanion();
  const api = useMemo(() => (client ? chatApi(client) : null), [client]);
  const [state, setState] = useState<RoomState | null>(null);
  /** Known chat names seen in this room's loaded history, most recent first, plus "everyone". */
  const names = useMemo(() => {
    const seen = new Set<string>(), found: string[] = [];
    for (let i = (state?.messages.length ?? 0) - 1; i >= 0; i--) {
      const sender = state?.messages[i].name;
      if (sender && !seen.has(sender.toLowerCase())) { seen.add(sender.toLowerCase()); found.push(sender); }
    }
    return ["everyone", ...found];
  }, [state?.messages]);
  const [error, setError] = useState("");
  const [older, setOlder] = useState(false);
  const [reply, setReply] = useState<ChatMessage | null>(null);
  const [edit, setEdit] = useState<{ id: number; body: string } | null>(null);
  const [reporting, setReporting] = useState<number | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [below, setBelow] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const previewDialog = useRef<HTMLDialogElement>(null);
  const live = useRef<ReturnType<typeof openRoom> | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const atEnd = useRef(true);
  const lastId = useRef(0);
  const keep = useRef<number | null>(null);
  const top = useRef<HTMLElement>(null);
  const bottom = useRef<HTMLElement>(null);
  const [space, setSpace] = useState({ top: 80, bottom: 120 });
  /** Newest message of the first load: only later ones rise into place. */
  const firstLoad = useRef<number | null>(null);
  if (firstLoad.current === null && state?.loaded) firstLoad.current = state.messages.at(-1)?.id ?? 0;

  useEffect(() => {
    if (!client) return;
    const open = openRoom(client, room.id, setState, (problem) => {
      if (problem.kind === "refused") setError(problem.message);
      else void recheck();
    });
    live.current = open;
    return () => { live.current = null; open.close(); };
  }, [client, room.id, recheck]);
  // "Edit" goes away once the 15 minutes are over.
  useEffect(() => { const id = window.setInterval(() => setNow(Date.now()), 30_000); return () => window.clearInterval(id); }, []);
  useEffect(() => {
    const dialog = previewDialog.current;
    if (!dialog) return;
    if (preview && !dialog.open) dialog.showModal();
    if (!preview && dialog.open) dialog.close();
  }, [preview]);

  // The header and the message box float over the list, so it keeps room for both, whatever they hold.
  useLayoutEffect(() => {
    const watch = new ResizeObserver(() => setSpace({ top: (top.current?.offsetHeight || 0) + 12, bottom: (bottom.current?.offsetHeight || 0) + 12 }));
    if (top.current) watch.observe(top.current);
    if (bottom.current) watch.observe(bottom.current);
    if (log.current) watch.observe(log.current);
    return () => watch.disconnect();
  }, []);
  useLayoutEffect(() => { if (atEnd.current && log.current) log.current.scrollTop = log.current.scrollHeight; }, [space]);

  const messages = useMemo(() => state?.messages || [], [state]);
  useLayoutEffect(() => {
    const view = log.current;
    if (!view) return;
    const last = messages.at(-1);
    if (keep.current !== null) { view.scrollTop = view.scrollHeight - keep.current; keep.current = null; }
    else if (atEnd.current || (last?.mine && last.id > lastId.current)) { view.scrollTop = view.scrollHeight; atEnd.current = true; }
    else if (last && last.id > lastId.current) setBelow(true);
    if (last) { lastId.current = last.id; onRead(room.id, last.id); }
  }, [messages, onRead, room.id]);

  async function run(task: () => Promise<unknown>, done?: string) {
    setNote("");
    try {
      await task();
      if (done) setNote(done);
      return true;
    } catch (problem) {
      const { kind, message } = problem as ChatError;
      setNote(message);
      if (kind === "no-access" || /muted/.test(message)) void recheck();
      return false;
    }
  }
  async function loadOlder() {
    setOlder(true);
    if (log.current) keep.current = log.current.scrollHeight - log.current.scrollTop;
    if (!(await run(async () => live.current?.older()))) keep.current = null;
    setOlder(false);
  }

  const locked = Boolean(state?.locked);
  return (
    <section aria-label={room.name} className="relative min-h-0 min-w-0">
      <header ref={top} className="chat-panel chat-float absolute inset-x-0 top-0 z-10 flex min-h-14 items-center gap-2 px-3 py-2 sm:px-5">
        <Link href="/chat/" scroll={false} aria-label="All rooms" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-hover lg:hidden"><ArrowLeft aria-hidden="true" className="size-5" /></Link>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-tight">{room.name}</h2>
          <p className="truncate text-xs text-muted">{room.code ? <><span className="mono">{room.code}</span> · <Link href={`/courses/${room.code.toLowerCase()}/`} className="text-accent hover:underline">Course page</Link></> : "Visible to all verified IITM BS students"}</p>
        </div>
        {me.moderator && state?.loaded && <button type="button" className={quiet} onClick={() => {
          if (locked || window.confirm(`Lock ${room.name}? Students can read but not write.`)) void run(async () => { await api?.modLock(room.id, !locked); await live.current?.refresh(); });
        }}>{locked ? "Unlock" : "Lock"}</button>}
      </header>

      <div className="h-full">
        <div ref={log} role="log" aria-label={`Messages in ${room.name}`} aria-busy={!state?.loaded || older} tabIndex={0}
          onScroll={(event) => { const view = event.currentTarget; atEnd.current = view.scrollHeight - view.scrollTop - view.clientHeight < 80; if (atEnd.current) setBelow(false); }}
          style={{ "--top": `${space.top}px`, "--bottom": `${space.bottom}px`, paddingTop: space.top, paddingBottom: space.bottom, scrollPaddingTop: space.top, scrollPaddingBottom: space.bottom } as CSSProperties}
          className="chat-log h-full overflow-y-auto overscroll-contain rounded-[24px] px-1 focus-visible:-outline-offset-2 sm:px-3">
          {state?.more && <div className="pb-3 text-center"><button type="button" className={quiet} disabled={older} onClick={() => void loadOlder()}>{older ? "Loading…" : "Load older"}</button></div>}
          {error ? <p role="alert" className="text-sm text-accent">{error}</p>
            : !state?.loaded ? <p className="text-sm text-muted">{state?.offline ? "Could not load the messages. Trying again…" : "Loading messages…"}</p>
            : !messages.length && <p className="py-10 text-center text-sm text-muted">No messages yet. Ask the first question.</p>}
          {messages.map((message, i) => {
            const before = messages[i - 1];
            const newDay = !before || day(before.at) !== day(message.at);
            const joins = (a?: ChatMessage, b?: ChatMessage) => Boolean(a && b && a.name && a.name === b.name && day(a.at) === day(b.at) && Date.parse(b.at) - Date.parse(a.at) < 5 * 60_000);
            const first = !joins(before, message) || Boolean(message.status), last = !joins(message, messages[i + 1]);
            const editable = message.mine && !message.status && now - Date.parse(message.at) < EDIT_MINUTES * 60_000;
            const mentioned = !message.mine && !message.status && isMentioned(message.body, names, me.name);
            return (
              <div key={message.id}>
                {newDay && <p className="py-3 text-center text-xs text-muted">{dayLabel(message.at)}</p>}
                <article id={`m${message.id}`} aria-label={`${message.name || "A student"}, ${time(message.at)}`} data-mine={message.mine || undefined} data-tail={last || undefined} data-wide={edit?.id === message.id || undefined} data-mentioned={mentioned || undefined}
                  className={`chat-bubble px-3.5 py-2 ${last ? "mb-3" : "mb-1"} ${message.id > (firstLoad.current ?? Infinity) ? "chat-rise" : ""} ${message.status ? "border-dashed" : ""}`}>
                  {(first || message.edited) && <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-muted">
                    {first && <><AvatarIcon avatar={message.avatar} name={message.name || "?"} size={18} className="text-[8px]" /><span className="text-sm font-medium text-heading">{message.name || "A student"}</span>
                    {message.mod && <span className="rounded-full border border-accent px-1.5 text-accent">Moderator</span>}
                    {message.mine && <span>You</span>}
                    <time dateTime={message.at}>{time(message.at)}</time></>}
                    {message.edited && <span>Edited</span>}
                    {message.status && <span className="text-accent">{message.status === "held" ? "Hidden after reports, waiting for a moderator" : "Hidden by a moderator"}</span>}
                  </p>}
                  {message.reply && (
                    <button type="button" onClick={() => document.getElementById(`m${message.reply!.id}`)?.scrollIntoView({ block: "center" })}
                      className="my-1 block w-full rounded-lg border-l-2 border-accent/60 chat-quote px-2 py-1 text-left text-xs text-muted">
                      {message.reply.body ? <><span className="font-medium">{message.reply.name || "A student"}</span><span className="line-clamp-2 [overflow-wrap:anywhere]">{message.reply.body}</span></> : "The message is gone"}
                    </button>
                  )}
                  {edit?.id === message.id ? (
                    <form className="mt-2" onSubmit={(event) => {
                      event.preventDefault();
                      void run(async () => { const next = await api?.edit(edit.id, edit.body); if (next) live.current?.put(next); setEdit(null); });
                    }}>
                      <textarea autoFocus aria-label="Edit your message" rows={3} maxLength={MAX_LENGTH} value={edit.body} onChange={(event) => setEdit({ ...edit, body: event.target.value })} className={field} />
                      <div className="mt-2 flex gap-2"><button className={main} disabled={!edit.body.trim()}>Save</button><button type="button" className={quiet} onClick={() => setEdit(null)}>Cancel</button></div>
                    </form>
                  ) : <>
                    {message.attachment?.kind === "image" && (
                      <div className="relative mb-1 inline-block max-w-full">
                        <button type="button" className="block max-w-full text-left" onClick={() => setPreview(chatMediaUrl(message.attachment!.url))} aria-label="Open photo">
                          <img src={chatMediaUrl(message.attachment.url)} alt="Shared in chat" loading="lazy" className="max-h-64 max-w-full rounded-[14px] border border-line object-contain" />
                        </button>
                        <button
                          type="button"
                          aria-label="Save photo"
                          className="absolute right-1.5 top-1.5 grid size-8 place-items-center rounded-full bg-black/55 text-white hover:bg-black/75"
                          onClick={(event) => { event.stopPropagation(); void downloadChatPhoto(chatMediaUrl(message.attachment!.url)); }}
                        >
                          <ArrowDown aria-hidden="true" className="size-4" strokeWidth={2.5} />
                        </button>
                      </div>
                    )}
                    {message.attachment?.kind === "pdf" && (
                      <div className="mb-1 flex max-w-xs items-center gap-1 rounded-[14px] border border-line bg-surface/80 p-1.5">
                        <a href={chatMediaUrl(message.attachment.url)} target="_blank" rel="noopener noreferrer" className="flex min-w-0 flex-1 items-center gap-3 rounded-[10px] p-1 hover:bg-hover">
                          <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-accent/15 text-accent"><FileText aria-hidden="true" className="size-5" /></span>
                          <span className="min-w-0"><span className="block text-sm font-medium">PDF document</span><span className="block text-xs text-muted">Tap to open</span></span>
                        </a>
                        <a href={`${chatMediaUrl(message.attachment.url)}?download=1`} aria-label="Download PDF" className="grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-hover hover:text-accent">
                          <ArrowDown aria-hidden="true" className="size-5" strokeWidth={2.5} />
                        </a>
                      </div>
                    )}
                    {message.body && <Body text={message.body} names={names} />}
                  </>}
                  {edit?.id !== message.id && (
                    <div className="mt-0.5 flex flex-wrap gap-x-2">
                      {!message.status && !locked && !me.muted && me.name && <button type="button" className={small} onClick={() => { setReply(message); box.current?.focus(); }}>Reply</button>}
                      {editable && !locked && !me.muted && <button type="button" className={small} onClick={() => setEdit({ id: message.id, body: message.body })}>Edit</button>}
                      {message.mine && <button type="button" className={small} onClick={() => { if (window.confirm("Delete this message?")) void run(async () => { await api?.remove(message.id); live.current?.drop(message.id); }); }}>Delete</button>}
                      {!message.mine && !message.status && <button type="button" className={small} aria-expanded={reporting === message.id} onClick={() => setReporting(reporting === message.id ? null : message.id)}>Report</button>}
                      {me.moderator && !message.mine && api && <ModActions api={api} message={message} staff={message.mod} run={run} onDone={() => void live.current?.refresh()} />}
                    </div>
                  )}
                  {reporting === message.id && (
                    <fieldset ref={intoView} className="mt-2 border-t border-line pt-2">
                      <legend className="sr-only">Report this message</legend>
                      <p className="mb-2 text-xs text-muted">What is wrong with it? Moderators see your report, the writer does not.</p>
                      <div className="flex flex-wrap gap-2">
                        {Object.entries(REASONS).map(([id, label]) => (
                          <button key={id} type="button" className="min-h-10 rounded-full border border-line bg-surface px-3 text-xs hover:bg-hover"
                            onClick={() => { setReporting(null); void run(async () => { await api?.report(message.id, id); await live.current?.refresh(); }, "Thank you. A moderator will look at it."); }}>{label}</button>
                        ))}
                      </div>
                    </fieldset>
                  )}
                </article>
              </div>
            );
          })}
        </div>
        {below && <button type="button" className={`${main} absolute left-1/2 z-10 -translate-x-1/2 shadow-lg`} style={{ bottom: space.bottom }} onClick={() => { const view = log.current; if (view) view.scrollTop = view.scrollHeight; setBelow(false); }}>New messages</button>}
      </div>

      <footer ref={bottom} className="chat-panel chat-float absolute inset-x-0 bottom-0 z-10 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-4">
        <p role="status" className="empty:hidden mb-2 text-sm text-accent">{note || (state?.loaded && state.offline ? "You are offline. New messages will show when you are back." : "")}</p>
        {locked && !me.moderator ? <p className="flex items-center gap-2 text-sm text-muted"><Lock aria-hidden="true" className="size-4" />A moderator has locked this room. You can still read it.</p>
          : me.muted ? <p className="text-sm text-muted">A moderator has muted you{me.muted_until ? ` until ${new Date(me.muted_until).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}` : ""}. You can still read.</p>
          : !me.name ? (me.moderator
              ? <NameForm onSave={(name) => run(async () => { await api?.setName(name); await recheck(); })} />
              : <p className="text-sm text-muted">Choose a chat name in the welcome dialog to start writing.</p>)
          : state?.loaded && <Composer room={room} userId={userId} client={client} boxRef={box} reply={reply} names={names} onReply={setReply} onSend={(body, attachment) => run(async () => {
              const sent = await api?.send(room.id, body, reply?.id ?? null, attachment);
              if (sent) live.current?.put(sent);
              setReply(null);
            })} />}
      </footer>

      <dialog
        ref={previewDialog}
        aria-label="Shared photo"
        className="fixed inset-0 z-50 m-0 hidden h-dvh max-h-none w-screen max-w-none flex-col border-0 open:flex bg-transparent p-0 text-ink backdrop:bg-black/70"
        onClose={() => setPreview(null)}
        onClick={(event) => { if (event.target === event.currentTarget) setPreview(null); }}
      >
        {preview && (
          <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 sm:p-5" onClick={(event) => { if (event.target === event.currentTarget) setPreview(null); }}>
            <div className="relative mx-auto flex min-h-0 max-w-full flex-1 items-center justify-center">
              <img src={preview} alt="Shared in chat" className="max-h-[min(85dvh,900px)] max-w-full object-contain" />
              <button
                type="button"
                aria-label="Save photo"
                className="absolute right-1.5 top-1.5 grid size-10 place-items-center rounded-full bg-black/55 text-white hover:bg-black/75 sm:right-2 sm:top-2"
                onClick={() => void downloadChatPhoto(preview)}
              >
                <ArrowDown aria-hidden="true" className="size-5" strokeWidth={2.5} />
              </button>
              <button type="button" aria-label="Close photo" className="absolute left-1.5 top-1.5 grid size-10 place-items-center rounded-full bg-black/55 text-white hover:bg-black/75 sm:left-2 sm:top-2" onClick={() => setPreview(null)}>
                <X aria-hidden="true" className="size-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

export function NameForm({ onSave }: { onSave: (name: string) => Promise<boolean> }) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form onSubmit={async (event) => { event.preventDefault(); setBusy(true); await onSave(name); setBusy(false); }}>
      <label htmlFor="chat-name" className="text-sm font-medium text-heading">Choose a chat name to start writing</label>
      <p id="chat-name-help" className="mb-2 text-xs leading-5 text-muted">Your messages and this name are visible to all verified IITM BS students. Your email and Google name are not shown. The name cannot be changed later.</p>
      <div className="flex gap-2">
        <input id="chat-name" aria-describedby="chat-name-help" value={name} onChange={(event) => setName(event.target.value)} minLength={3} maxLength={24} required autoComplete="off" placeholder="3 to 24 letters or digits" className={field} />
        <button className={main} disabled={busy || name.trim().length < 3}>Save</button>
      </div>
    </form>
  );
}

/** The @mention being typed around the caret, if any: where it starts and the text typed after the "@" so far. */
function mentionQuery(body: string, caret: number): { start: number; text: string } | null {
  const before = body.slice(0, caret);
  const at = before.lastIndexOf("@");
  if (at === -1) return null;
  if (at > 0 && /[A-Za-z0-9]/.test(before[at - 1])) return null; // mid-word, like an email address
  const text = before.slice(at + 1);
  if (/\n/.test(text) || /  /.test(text)) return null; // a new line or a run-on ends the mention
  return { start: at, text };
}

function Composer({ room, userId, client, boxRef, reply, names, onReply, onSend }: {
  room: ChatRoom; userId: string; client: SupabaseClient | null; boxRef: React.RefObject<HTMLTextAreaElement | null>; reply: ChatMessage | null; names: string[]; onReply: (message: ChatMessage | null) => void;
  onSend: (body: string, attachment?: { key: string; kind: "image" | "pdf" } | null) => Promise<boolean>;
}) {
  const key = `companion-chat-draft-${userId}-${room.id}`;
  const [body, setBody] = useState(() => { try { return localStorage.getItem(key) || ""; } catch { return ""; } });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(0);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);
  function pickPhoto(file: File | null) {
    setPhotoError("");
    setPhotoPreview((old) => { if (old) URL.revokeObjectURL(old); return file ? URL.createObjectURL(file) : null; });
    setPhoto(file);
  }
  /** Attach a photo from the file picker or a paste; returns false when rejected. */
  function takePhoto(file: File | null) {
    if (!file) return false;
    if (!CHAT_FILE_TYPES.includes(file.type)) {
      setPhotoError("Only photos (JPEG, PNG, WEBP, GIF) and PDFs can be attached.");
      return false;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setPhotoError("Keep files under 8 MB.");
      return false;
    }
    const named = file.name && file.name !== "image.png" && file.name !== "image.jpg"
      ? file
      : new File([file], `pasted.${file.type.split("/")[1] === "jpeg" ? "jpg" : file.type.split("/")[1] || "png"}`, { type: file.type });
    pickPhoto(named);
    return true;
  }
  const [caret, setCaret] = useState(0);
  const [pick, setPick] = useState(0);
  const [closedAt, setClosedAt] = useState<number | null>(null);
  const restoreCaret = useRef<number | null>(null);
  function change(next: string) {
    setBody(next);
    try { if (next) localStorage.setItem(key, next); else localStorage.removeItem(key); } catch { /* private window */ }
  }
  const mention = useMemo(() => mentionQuery(body, caret), [body, caret]);
  const matches = useMemo(() => (mention && mention.start !== closedAt ? names.filter((n) => n.toLowerCase().startsWith(mention.text.toLowerCase())).slice(0, 6) : []), [mention, names, closedAt]);
  useEffect(() => { setPick(0); }, [mention?.start, mention?.text]);
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.style.height = "auto";
    box.style.height = `${Math.min(box.scrollHeight + 2, 160)}px`;
    if (restoreCaret.current !== null) { box.setSelectionRange(restoreCaret.current, restoreCaret.current); restoreCaret.current = null; }
  }, [body, boxRef]);
  async function send() {
    if (busy || (!body.trim() && !photo)) return;
    setBusy(true);
    setPhotoError("");
    let attachment: { key: string; kind: "image" | "pdf" } | null = null;
    if (photo) {
      if (!client) { setPhotoError("Could not reach chat."); setBusy(false); return; }
      try {
        attachment = await uploadChatPhoto(client, photo);
      } catch (error) {
        setPhotoError(error instanceof ChatError ? error.message : "The photo could not be uploaded. Try again.");
        setBusy(false);
        return;
      }
    }
    // The draft stays when sending fails.
    if (await onSend(body, attachment)) { change(""); pickPhoto(null); setSent((count) => count + 1); }
    setBusy(false);
    boxRef.current?.focus();
  }
  /** Replaces the @query being typed with the chosen name. */
  function pickMention(name: string) {
    if (!mention) return;
    const at = mention.start, upto = at + 1 + mention.text.length;
    const next = `${body.slice(0, at)}@${name} ${body.slice(Math.max(upto, caret))}`;
    restoreCaret.current = at + name.length + 2;
    change(next);
    setCaret(restoreCaret.current);
  }
  const menuOpen = matches.length > 0;
  return (
    <form onSubmit={(event) => { event.preventDefault(); void send(); }} className="group relative">
      {menuOpen && (
        <ul role="listbox" aria-label="Mention someone" className="chat-panel absolute inset-x-0 bottom-full z-20 mb-2 max-h-48 overflow-y-auto rounded-[16px] p-1">
          {matches.map((name, i) => (
            <li key={name}>
              <button type="button" role="option" aria-selected={i === pick} onMouseDown={(event) => { event.preventDefault(); pickMention(name); }}
                className={`block min-h-10 w-full rounded-[10px] px-3 py-1.5 text-left text-sm ${i === pick ? "bg-accent/15" : "hover:bg-hover"}`}>
                <span className="font-medium">@{name}</span>
                {name === "everyone" && <span className="ml-2 text-xs text-muted">Notifies everyone in this room</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      {reply && (
        <div className="mb-2 flex items-center gap-2 rounded-[14px] bg-surface/80 px-3 py-1 text-xs text-muted">
          <span className="min-w-0 flex-1 truncate">Reply to {reply.name || "a student"}: {reply.body}</span>
          <button type="button" aria-label="Cancel reply" onClick={() => onReply(null)} className="grid size-10 place-items-center rounded-full hover:bg-hover"><X aria-hidden="true" className="size-4" /></button>
        </div>
      )}
      {photoPreview && (
        <div className="mb-2 flex items-center gap-2 rounded-[14px] bg-surface/80 p-1.5 text-xs text-muted">
          {photo?.type === "application/pdf"
            ? <span className="grid size-12 shrink-0 place-items-center rounded-[10px] bg-accent/15 text-accent"><FileText aria-hidden="true" className="size-6" /></span>
            : <img src={photoPreview} alt="" className="size-12 rounded-[10px] object-cover" />}
          <span className="min-w-0 flex-1">
            <span className="block truncate">{photo?.name}</span>
            {photo?.type === "application/pdf" && <span className="block">A PDF can carry its author&apos;s name. Check it before you send.</span>}
          </span>
          <button type="button" aria-label="Remove photo" disabled={busy} onClick={() => { pickPhoto(null); if (fileRef.current) fileRef.current.value = ""; }} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-hover disabled:opacity-50"><X aria-hidden="true" className="size-4" /></button>
        </div>
      )}
      {photoError && <p role="alert" className="mb-2 text-xs text-amber-500">{photoError}</p>}
      <div className="flex items-end gap-1.5">
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" className="sr-only" disabled={busy}
          onChange={(event) => {
            const file = event.target.files?.[0] || null;
            if (!takePhoto(file) && file) event.target.value = "";
          }} />
        <button type="button" aria-label="Attach a photo or PDF" disabled={busy} onClick={() => fileRef.current?.click()}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface/80 text-muted hover:bg-hover hover:text-accent disabled:opacity-50">
          <Plus aria-hidden="true" className="size-5" />
        </button>
        <textarea ref={boxRef} rows={1} value={body} maxLength={MAX_LENGTH} readOnly={busy} aria-label={`Message to ${room.name}`} aria-describedby="chat-rules" placeholder="Message"
          onChange={(event) => { change(event.target.value); setCaret(event.target.selectionStart); }}
          onClick={(event) => setCaret(event.currentTarget.selectionStart)}
          onPaste={(event) => {
            if (busy) return;
            const items = event.clipboardData?.items;
            if (!items) return;
            for (const item of items) {
              if (item.kind !== "file" || !item.type.startsWith("image/")) continue;
              const file = item.getAsFile();
              if (!file) continue;
              event.preventDefault();
              takePhoto(file);
              return;
            }
          }}
          onKeyUp={(event) => { if (!["ArrowUp", "ArrowDown", "Enter", "Tab", "Escape"].includes(event.key)) setCaret(event.currentTarget.selectionStart); }}
          onKeyDown={(event) => {
            if (menuOpen) {
              if (event.key === "ArrowDown") { event.preventDefault(); setPick((i) => (i + 1) % matches.length); return; }
              if (event.key === "ArrowUp") { event.preventDefault(); setPick((i) => (i - 1 + matches.length) % matches.length); return; }
              if (event.key === "Enter" || event.key === "Tab") { event.preventDefault(); pickMention(matches[pick]); return; }
              if (event.key === "Escape") { event.preventDefault(); setClosedAt(mention?.start ?? null); return; }
            }
            // Enter sends; Shift+Enter starts a new line.
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
            event.preventDefault();
            void send();
          }}
          className={`${field} min-h-9 resize-none py-1.5`} />
        <button aria-label="Send" disabled={busy || (!body.trim() && !photo)} className="chat-send grid size-9 shrink-0 place-items-center text-on-accent disabled:opacity-60">{sent > 0 && <span key={sent} aria-hidden="true" className="chat-ripple" />}<SendHorizontal aria-hidden="true" className="size-5" /></button>
      </div>
      <p id="chat-rules" className="sr-only text-xs leading-5 text-muted group-focus-within:not-sr-only group-focus-within:mt-1.5 group-focus-within:block">
        Enter to send · Shift+Enter for a new line. Be kind. No answers to live exams or graded assignments, no selling, no personal details.
        {body.length > MAX_LENGTH - 200 && <span className="mono ml-2">{body.length} / {MAX_LENGTH}</span>}
      </p>
    </form>
  );
}
