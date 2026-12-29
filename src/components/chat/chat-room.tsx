"use client";

import Link from "next/link";
import { ArrowLeft, Lock, SendHorizontal, X } from "lucide-react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { chatApi, ChatError, chatLinks, EDIT_MINUTES, MAX_LENGTH, openRoom, REASONS, type ChatMe, type ChatMessage, type ChatRoom, type RoomState } from "@/lib/chat";
import { useCompanion } from "../companion-provider";
import { ModActions } from "./chat-moderate";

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

function Body({ text }: { text: string }) {
  return (
    <p className="whitespace-pre-wrap text-sm leading-6 text-ink [overflow-wrap:anywhere]">
      {chatLinks(text).map((part, i) => part.href
        ? <a key={i} href={part.href} target="_blank" rel="nofollow ugc noopener noreferrer" className="text-accent underline underline-offset-2">{part.text}</a>
        : part.text)}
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
  const [error, setError] = useState("");
  const [older, setOlder] = useState(false);
  const [reply, setReply] = useState<ChatMessage | null>(null);
  const [edit, setEdit] = useState<{ id: number; body: string } | null>(null);
  const [reporting, setReporting] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [below, setBelow] = useState(false);
  const [now, setNow] = useState(() => Date.now());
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
            return (
              <div key={message.id}>
                {newDay && <p className="py-3 text-center text-xs text-muted">{dayLabel(message.at)}</p>}
                <article id={`m${message.id}`} aria-label={`${message.name || "A student"}, ${time(message.at)}`} data-mine={message.mine || undefined} data-tail={last || undefined} data-wide={edit?.id === message.id || undefined}
                  className={`chat-bubble px-3.5 py-2 ${last ? "mb-3" : "mb-1"} ${message.id > (firstLoad.current ?? Infinity) ? "chat-rise" : ""} ${message.status ? "border-dashed" : ""}`}>
                  {(first || message.edited) && <p className="flex flex-wrap items-baseline gap-x-2 text-xs text-muted">
                    {first && <><span className="text-sm font-medium text-heading">{message.name || "A student"}</span>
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
                  ) : <Body text={message.body} />}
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
          : !me.name ? <NameForm onSave={(name) => run(async () => { await api?.setName(name); await recheck(); })} />
          : state?.loaded && <Composer room={room} userId={userId} boxRef={box} reply={reply} onReply={setReply} onSend={(body) => run(async () => {
              const sent = await api?.send(room.id, body, reply?.id ?? null);
              if (sent) live.current?.put(sent);
              setReply(null);
            })} />}
      </footer>
    </section>
  );
}

function NameForm({ onSave }: { onSave: (name: string) => Promise<boolean> }) {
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

function Composer({ room, userId, boxRef, reply, onReply, onSend }: {
  room: ChatRoom; userId: string; boxRef: React.RefObject<HTMLTextAreaElement | null>; reply: ChatMessage | null; onReply: (message: ChatMessage | null) => void; onSend: (body: string) => Promise<boolean>;
}) {
  const key = `companion-chat-draft-${userId}-${room.id}`;
  const [body, setBody] = useState(() => { try { return localStorage.getItem(key) || ""; } catch { return ""; } });
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(0);
  function change(next: string) {
    setBody(next);
    try { if (next) localStorage.setItem(key, next); else localStorage.removeItem(key); } catch { /* private window */ }
  }
  useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.style.height = "auto";
    box.style.height = `${Math.min(box.scrollHeight + 2, 160)}px`;
  }, [body, boxRef]);
  async function send() {
    if (busy || !body.trim()) return;
    setBusy(true);
    // The draft stays when sending fails.
    if (await onSend(body)) { change(""); setSent((count) => count + 1); }
    setBusy(false);
    boxRef.current?.focus();
  }
  return (
    <form onSubmit={(event) => { event.preventDefault(); void send(); }}>
      {reply && (
        <div className="mb-2 flex items-center gap-2 rounded-[14px] bg-surface/80 px-3 py-1 text-xs text-muted">
          <span className="min-w-0 flex-1 truncate">Reply to {reply.name || "a student"}: {reply.body}</span>
          <button type="button" aria-label="Cancel reply" onClick={() => onReply(null)} className="grid size-10 place-items-center rounded-full hover:bg-hover"><X aria-hidden="true" className="size-4" /></button>
        </div>
      )}
      <div className="flex items-end gap-2">
        <textarea ref={boxRef} rows={1} value={body} maxLength={MAX_LENGTH} readOnly={busy} aria-label={`Message to ${room.name}`} aria-describedby="chat-rules" placeholder="Write a message"
          onChange={(event) => change(event.target.value)}
          onKeyDown={(event) => {
            // Enter sends with a real keyboard; on a phone it starts a new line.
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || window.matchMedia("(pointer: coarse)").matches) return;
            event.preventDefault();
            void send();
          }}
          className={`${field} min-h-11 resize-none`} />
        <button aria-label="Send" disabled={busy || !body.trim()} className="chat-send grid size-11 shrink-0 place-items-center text-on-accent disabled:opacity-60">{sent > 0 && <span key={sent} aria-hidden="true" className="chat-ripple" />}<SendHorizontal aria-hidden="true" className="size-5" /></button>
      </div>
      <p id="chat-rules" className="mt-2 text-xs leading-5 text-muted">
        Be kind. No answers to live exams or graded assignments, no selling, no personal details.
        {body.length > MAX_LENGTH - 200 && <span className="mono ml-2">{body.length} / {MAX_LENGTH}</span>}
      </p>
    </form>
  );
}
