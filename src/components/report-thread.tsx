"use client";

import { useCallback, useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

type Message = { id: string; from_staff: boolean; body: string; created_at: string; mine: boolean };
const stamp = (value: string) => new Date(value).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

/** The conversation under one report. Students see moderators' replies; moderators see the student's. */
export function ReportThread({ client, id, staff = false, onSent }: { client: SupabaseClient | null; id: string; staff?: boolean; onSent?: () => void }) {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!client) return;
    const { data, error: failure } = await client.rpc("report_thread", { p_id: id });
    if (failure) { setError(failure.message); setMessages([]); return; }
    setMessages(data as Message[]);
  }, [client, id]);
  useEffect(() => { void load(); }, [load]);

  async function send() {
    if (!client || !text.trim() || busy) return;
    setBusy(true); setError("");
    const { error: failure } = await client.rpc("post_report_message", { p_id: id, p_body: text });
    setBusy(false);
    if (failure) { setError(failure.message); return; }
    setText("");
    await load();
    onSent?.();
  }

  return (
    <div className="mt-3 rounded-xl border border-line bg-canvas p-3">
      {messages === null ? <p className="text-sm text-muted">Loading the conversation…</p> : messages.length === 0 ? (
        <p className="text-sm text-muted">{staff ? "No replies yet. Write one and the student is notified." : "No replies yet. You can add details for the moderators below."}</p>
      ) : (
        <ol className="space-y-2" aria-label="Conversation">
          {messages.map((message) => (
            <li key={message.id} className={`max-w-[92%] rounded-xl px-3 py-2 text-sm ${message.from_staff ? "bg-accent/10" : "ml-auto bg-hover"}`}>
              <p className="text-xs text-muted">{message.from_staff ? "Moderator" : staff ? "Student" : "You"} · {stamp(message.created_at)}</p>
              <p className="mt-0.5 whitespace-pre-wrap [overflow-wrap:anywhere]">{message.body}</p>
            </li>
          ))}
        </ol>
      )}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end">
        <label className="min-w-0 flex-1 text-xs text-muted">{staff ? "Reply to the student" : "Add a reply"}
          <textarea value={text} onChange={(event) => setText(event.target.value)} maxLength={1000} rows={2}
            className="mt-1 block w-full resize-y rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink" />
        </label>
        <button type="button" disabled={busy || !text.trim()} onClick={() => void send()} className="min-h-10 rounded-full bg-accent px-4 text-sm text-on-accent disabled:opacity-50">Send</button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-amber-500">{error}</p>}
    </div>
  );
}
