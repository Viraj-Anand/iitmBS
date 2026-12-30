"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { chatApi, REASONS, type ChatApi, type ChatQueue } from "@/lib/chat";
import { useCompanion } from "../companion-provider";

const button = "rounded-full border border-line bg-surface px-3 py-1 text-xs hover:bg-hover disabled:opacity-50";
type Run = (task: () => Promise<unknown>, done?: string) => Promise<boolean>;

/** What a moderator can do with one message and its writer. Used in the rooms and in the queue. */
export function ModActions({ api, message, staff, run, onDone, open }: {
  api: ChatApi; message: { id: number; status?: string }; staff?: boolean; run: Run; onDone: () => void; open?: boolean;
}) {
  const act = (task: () => Promise<unknown>, done: string, question?: string) => {
    if (question && !window.confirm(question)) return;
    void run(task, done).then((ok) => { if (ok) onDone(); });
  };
  const [revealed, setRevealed] = useState("");
  const hidden = message.status === "held" || message.status === "hidden", gone = message.status === "deleted";
  const buttons = (
    <div className="mt-2 flex flex-wrap gap-2">
      {gone && <button type="button" className={button} onClick={() => act(() => api.modMessage(message.id, "resolve"), "Reports closed.")}>Close reports</button>}
      {!gone && (hidden || open) && <button type="button" className={button} onClick={() => act(() => api.modMessage(message.id, "restore"), "The message is visible.")}>{hidden ? "Show again" : "Keep, close reports"}</button>}
      {!gone && message.status !== "hidden" && <button type="button" className={button} onClick={() => act(() => api.modMessage(message.id, "hide"), "Message hidden.")}>Hide</button>}
      {!gone && <button type="button" className={button} onClick={() => act(() => api.modMessage(message.id, "delete"), "Message deleted.", "Delete this message for good?")}>Delete</button>}
      {!staff && <>
        <button type="button" className={button} onClick={() => act(() => api.modMute(message.id, 1), "Muted for 1 day.")}>Mute 1 day</button>
        <button type="button" className={button} onClick={() => act(() => api.modMute(message.id, 7), "Muted for 7 days.")}>Mute 7 days</button>
        <button type="button" className={button} onClick={() => act(() => api.modMute(message.id, null), "Muted for good.", "Mute this student permanently?")}>Mute for good</button>
        <button type="button" className={button} onClick={() => {
          const typed = window.prompt("New chat name for this student (3 to 24 letters or digits). Leave empty for an automatic neutral name. The student is notified.", "");
          if (typed === null) return;
          const name = typed.trim();
          act(() => (name ? api.modRename(message.id, name) : api.modResetName(message.id)), name ? "Name changed." : "Name replaced.");
        }}>Replace name</button>
        <button type="button" className={button} onClick={async () => {
          if (!window.confirm("Show this student's ID so the report can be taken further? This look-up is logged. Use it only for the report and do not share it publicly.")) return;
          let id = "";
          const ok = await run(async () => { id = String(await api.modRevealId(message.id)); }, "Student ID shown below.");
          if (ok && id) setRevealed(id);
        }}>Show student ID</button>
      </>}
      {revealed && (
        <p role="status" className="flex w-full flex-wrap items-center gap-2 rounded-xl border border-line bg-canvas px-3 py-2 text-sm">
          <span className="text-xs text-muted">Student ID</span>
          <span className="mono select-all [overflow-wrap:anywhere]">{revealed}</span>
          <button type="button" className={button} onClick={() => { void navigator.clipboard?.writeText(revealed); }}>Copy</button>
          <button type="button" className={button} onClick={() => setRevealed("")}>Hide</button>
        </p>
      )}
    </div>
  );
  if (open) return buttons;
  return <details className="text-xs open:w-full"><summary className="inline-flex min-h-10 cursor-pointer items-center px-1 text-muted hover:text-ink sm:min-h-8">Moderate</summary>{buttons}</details>;
}

const ACTIONS: Record<string, string> = { hide: "hid a message", restore: "kept a message", delete: "deleted a message", resolve: "closed reports", mute: "muted", unmute: "unmuted", lock: "locked", unlock: "unlocked", "reset name": "replaced a name", rename: "renamed a student", "reveal id": "looked up a student ID" };

/** Anything but a queue is an error here, so that it cannot take the rest of the moderation page down. */
async function readQueue(api: ChatApi) {
  const queue = await api.modQueue();
  if (!Array.isArray(queue?.messages)) throw new Error("Could not load the chat reports.");
  return queue;
}

/** The chat part of the moderation page: reported messages, mutes, locked rooms and what moderators did. */
export function ChatModerate({ rooms }: { rooms: Record<string, string> }) {
  const { client, user, profile } = useCompanion();
  const canModerate = profile?.id === user?.id && (profile?.role === "moderator" || profile?.role === "admin");
  const api = useMemo(() => (client ? chatApi(client) : null), [client]);
  const [queue, setQueue] = useState<ChatQueue | null>(null);
  const [note, setNote] = useState("");

  const run: Run = useCallback(async (task, done) => {
    setNote("");
    try { await task(); if (done) setNote(done); return true; } catch (error) { setNote((error as Error).message); return false; }
  }, []);
  const load = useCallback(() => { if (api) void run(async () => setQueue(await readQueue(api))); }, [api, run]);
  useEffect(() => { if (canModerate) load(); }, [canModerate, load]);
  const reload = () => { if (api) void readQueue(api).then(setQueue, () => undefined); };

  if (!canModerate || !api) return null;
  const when = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
  const act = (task: () => Promise<unknown>, done: string) => void run(task, done).then((ok) => { if (ok) reload(); });

  return (
    <section className="panel min-w-0 p-5" aria-labelledby="chat-reports">
      <div className="flex items-center justify-between gap-2"><h2 id="chat-reports" className="text-xl">Chat</h2><button type="button" className={button} onClick={load}>Refresh</button></div>
      <p role="status" className="mt-2 text-sm text-accent empty:hidden">{note}</p>
      {queue && <>
        {!queue.messages.length && <p className="mt-3 text-sm text-muted">No reported messages.</p>}
        <ul className="mt-3 space-y-2">
          {queue.messages.map((message) => (
            <li key={message.id} className="rounded-xl border border-line p-3">
              <p className="text-xs text-muted">{message.name || "A student"} · {rooms[message.room] || message.room} · {when(message.at)}{message.status === "held" ? " · Hidden after reports" : message.status === "deleted" ? " · Deleted by the writer" : ""}</p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-ink [overflow-wrap:anywhere]">{message.body}</p>
              <p className="mt-1 text-xs text-muted">Reported: {Object.entries(message.reports).map(([reason, count]) => `${REASONS[reason as keyof typeof REASONS]} (${count})`).join(", ")}</p>
              <ModActions api={api} message={message} run={run} onDone={reload} open />
            </li>
          ))}
        </ul>
        {queue.mutes.length > 0 && <><h3 className="mt-5 text-base">Muted students</h3><ul className="mt-2 space-y-2 text-sm">
          {queue.mutes.map((mute) => <li key={mute.id} className="flex flex-wrap items-center justify-between gap-2"><span>{mute.name || "A student"} · {mute.until ? `until ${when(mute.until)}` : "for good"}</span><button type="button" className={button} onClick={() => act(() => api.modUnmute(mute.id), "Mute ended.")}>End mute</button></li>)}
        </ul></>}
        {queue.locked.length > 0 && <><h3 className="mt-5 text-base">Locked rooms</h3><ul className="mt-2 space-y-2 text-sm">
          {queue.locked.map((id) => <li key={id} className="flex flex-wrap items-center justify-between gap-2"><span>{rooms[id] || id}</span><button type="button" className={button} onClick={() => act(() => api.modLock(id, false), "Room unlocked.")}>Unlock</button></li>)}
        </ul></>}
        {queue.log.length > 0 && <details className="mt-5 text-sm"><summary className="cursor-pointer text-muted">What moderators did</summary><ul className="mt-2 space-y-1 text-xs text-muted">
          {queue.log.map((entry) => <li key={entry.id}>{when(entry.at)}: {entry.by || "A moderator"} {ACTIONS[entry.action] || entry.action}{entry.name ? ` (${entry.name})` : ""}{entry.room ? ` in ${rooms[entry.room] || entry.room}` : ""}{entry.note ? `, ${entry.note}` : ""}</li>)}
        </ul></details>}
      </>}
    </section>
  );
}
