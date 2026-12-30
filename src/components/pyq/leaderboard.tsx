"use client";

import { useState } from "react";
import type { User } from "@supabase/supabase-js";
import { browserClient } from "@/lib/supabase";
import { AvatarIcon } from "@/components/avatar";

type Row = { name: string; solved: number; accuracy: number; avatar_kind?: string | null; avatar_key?: string | null; avatar_config?: unknown; mine?: boolean };
type Mine = { name: string; hidden: boolean };
type Kind = "builtin" | "initials" | "custom" | "photo" | "avatar3d";

/** Course-wide PYQ leaderboard: marks earned and accuracy, ranked. Students are shown by a
 * name they choose just for this, or by a code; their sign-in name is never shown. */
export function PyqLeaderboard({ code, user }: { code: string; user: User | null | undefined }) {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [mine, setMine] = useState<Mine | null>(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function load() {
    const client = browserClient();
    if (!client) return;
    setFailed(false);
    const { data, error } = await client.rpc("pyq_leaderboard", { course_code: code });
    if (error) { setFailed(true); return; }
    setRows((data as Row[] | null) || []);
  }

  async function toggle() {
    if (open) { setOpen(false); return; }
    setOpen(true);
    if (!rows) void load();
    const client = browserClient();
    if (!client || !user || mine) return;
    const { data, error } = await client.from("profiles").select("leaderboard_name, leaderboard_hidden").eq("id", user.id).maybeSingle();
    if (error || !data) return;
    setMine({ name: data.leaderboard_name || "", hidden: Boolean(data.leaderboard_hidden) });
    setName(data.leaderboard_name || "");
  }

  async function save(next: Mine) {
    const client = browserClient();
    if (!client || !user) return;
    setSaving(true);
    setMessage("");
    const { error } = await client.from("profiles").update({ leaderboard_name: next.name || null, leaderboard_hidden: next.hidden }).eq("id", user.id);
    setSaving(false);
    if (error) { setMessage("Could not save. Try again."); return; }
    setMine(next);
    setMessage("Saved.");
    void load();
  }

  const typed = name.trim().replace(/\s+/g, " ");
  return (
    <div className="mt-4">
      <button type="button" aria-expanded={open} onClick={() => void toggle()} className="rounded-full border border-line bg-surface px-4 py-2 text-sm hover:bg-hover">
        {open ? "Hide leaderboard" : "Leaderboard"}
      </button>
      {open && (
        <section aria-label={`${code} leaderboard`} className="panel mt-3 max-w-2xl p-4">
          <h3 className="font-sans text-base font-medium text-heading">{code} leaderboard</h3>
          <p className="mt-0.5 text-sm text-muted">Marks from your best attempt at each paper and from the notes quizzes.</p>
          {failed ? (
            <p role="alert" className="mt-3 text-sm text-muted">The leaderboard could not be loaded. <button type="button" onClick={() => void load()} className="text-accent">Try again</button></p>
          ) : !rows ? (
            <p className="mt-3 text-sm text-muted">Loading...</p>
          ) : rows.length === 0 ? (
            <p className="mt-3 text-sm text-muted">Nobody is here yet. Finish a paper to be the first.</p>
          ) : (
            <ol className="mt-3 max-h-96 divide-y divide-line overflow-y-auto border-y border-line text-sm">
              {rows.map((row, i) => (
                <li key={row.name + i} aria-current={row.mine ? "true" : undefined} className={`flex items-center gap-3 px-2 py-2 ${row.mine ? "bg-accent/10" : ""}`}>
                  <span className={`w-6 shrink-0 text-right tabular-nums ${i < 3 ? "font-medium text-accent" : "text-muted"}`}>{i + 1}</span>
                  <AvatarIcon avatar={row.avatar_kind ? { kind: row.avatar_kind as Kind, key: row.avatar_key ?? null, config: row.avatar_config ?? null } : null} name={row.name} size={28} />
                  <span className="min-w-0 flex-1 truncate font-medium">{row.name}{row.mine && <span className="ml-1.5 font-normal text-accent">You</span>}</span>
                  <span className="shrink-0 text-right tabular-nums">{Number(row.solved)} <span className="text-muted max-sm:sr-only">marks</span></span>
                  <span className="w-14 shrink-0 text-right tabular-nums text-muted">{Number(row.accuracy)}%</span>
                </li>
              ))}
            </ol>
          )}
          {mine ? (
            <form className="mt-4 text-sm" onSubmit={(event) => { event.preventDefault(); void save({ ...mine, name: typed }); }}>
              <label htmlFor={`leaderboard-name-${code}`} className="font-medium">Your name here</label>
              <p className="mt-0.5 text-muted">Anyone can see this list. Without a name you appear as &quot;Student&quot; and a code, with no avatar.</p>
              <div className="mt-2 flex max-w-sm gap-2">
                <input id={`leaderboard-name-${code}`} value={name} onChange={(event) => { setName(event.target.value); setMessage(""); }} maxLength={40} placeholder="Student and a code" className="min-w-0 flex-1 rounded-full border border-line bg-canvas px-3 py-1.5" />
                <button disabled={saving || typed === mine.name} className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-on-accent disabled:opacity-50">Save</button>
              </div>
              <label className="mt-3 flex min-h-8 items-center gap-2">
                <input type="checkbox" checked={mine.hidden} disabled={saving} onChange={(event) => void save({ ...mine, hidden: event.target.checked })} />
                Hide me from every leaderboard
              </label>
              <p role="status" className="mt-1 min-h-5 text-muted">{message}</p>
            </form>
          ) : !user && <p className="mt-3 text-sm text-muted">Sign in to add your name or hide yourself.</p>}
        </section>
      )}
    </div>
  );
}
