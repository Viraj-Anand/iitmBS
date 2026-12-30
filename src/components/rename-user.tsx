"use client";

import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

/** A moderator's small form for changing one person's display name. The person is notified. */
export function RenameUser({ client, userId, current, onDone }: { client: SupabaseClient | null; userId: string; current: string; onDone?: (name: string) => void }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(current);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function save() {
    if (!client || busy) return;
    setBusy(true); setMessage("");
    const { data, error } = await client.rpc("moderate_rename_user", { p_id: userId, p_name: name });
    setBusy(false);
    if (error) { setMessage(error.message); return; }
    setMessage(`Renamed to ${data}.`); setOpen(false); onDone?.(String(data));
  }
  if (!open) return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => { setName(current); setOpen(true); setMessage(""); }} className="rounded-lg border border-line px-2 py-0.5 text-xs hover:bg-hover">Rename</button>
      {message && <span role="status" className="text-xs text-muted">{message}</span>}
    </span>
  );
  return (
    <span className="flex flex-wrap items-center gap-2">
      <input value={name} onChange={(event) => setName(event.target.value)} maxLength={40} aria-label="New display name" className="min-w-0 max-w-full rounded-lg border border-line bg-canvas px-2 py-1 text-sm" />
      <button type="button" disabled={busy || !name.trim()} onClick={() => void save()} className="rounded-lg bg-accent px-2.5 py-1 text-xs text-on-accent disabled:opacity-50">Save</button>
      <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-line px-2 py-1 text-xs hover:bg-hover">Cancel</button>
      {message && <span role="alert" className="w-full text-xs text-amber-500">{message}</span>}
    </span>
  );
}
