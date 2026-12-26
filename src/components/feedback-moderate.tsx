"use client";

import { useCallback, useEffect, useState } from "react";
import { useCompanion } from "./companion-provider";
import { clampPage, Pager } from "./pager";

type Kind = "praise" | "problem" | "suggestion";
type Status = "new" | "approved" | "done";
type Row = { id: string; name: string; body: string; kind: Kind; page: string | null; status: Status; created_at: string };
type View = "all" | "todo" | "home" | "done";

const KIND: Record<Kind, string> = { praise: "Praise", problem: "Problem", suggestion: "Suggestion" };
const STATE: Record<Status, string> = { new: "To check", approved: "On the home page", done: "Done" };
const ORDER: Record<Status, number> = { new: 0, approved: 1, done: 2 };
const VIEWS: { id: View; label: string; status?: Status; empty: string }[] = [
  { id: "all", label: "All", empty: "No feedback yet." },
  { id: "todo", label: "To check", status: "new", empty: "Nothing to check." },
  { id: "home", label: "On the home page", status: "approved", empty: "No feedback is on the home page." },
  { id: "done", label: "Done", status: "done", empty: "Nothing here yet." },
];
const PAGE_SIZE = 5;
const button = "rounded-full border border-line px-3 py-1 text-xs hover:bg-hover disabled:opacity-50";
const main = "rounded-full bg-accent px-3 py-1 text-xs disabled:opacity-50";
const field = "w-full rounded-lg border border-line bg-canvas px-2 py-1 text-sm";

/** Praise goes to the home page only after a moderator approves it.
 * Problems and suggestions stay here until they are marked done. */
export function FeedbackModerate() {
  const { client, user, profile } = useCompanion();
  const canModerate = profile?.id === user?.id && (profile?.role === "moderator" || profile?.role === "admin");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [view, setView] = useState<View>("all");
  const [page, setPage] = useState(0);
  const [edit, setEdit] = useState<{ id: string; name: string; body: string } | null>(null);
  const [working, setWorking] = useState(false);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    if (!client) return;
    const res = await client.rpc("moderate_site_feedback_list");
    if (res.error) { setError(res.error.message); setRows([]); return; }
    setRows(Array.isArray(res.data) ? (res.data as Row[]) : []);
  }, [client]);
  useEffect(() => { if (canModerate) void reload(); }, [canModerate, reload]);

  async function call(name: string, args: Record<string, string>) {
    if (!client) return;
    setWorking(true);
    setError("");
    const res = await client.rpc(name, args);
    if (res.error) setError(res.error.message);
    else { setEdit(null); await reload(); }
    setWorking(false);
  }
  const setStatus = (id: string, status: Status) => call("moderate_set_site_feedback_status", { p_id: id, p_status: status });

  if (!canModerate) return null;
  const current = VIEWS.find((v) => v.id === view)!;
  const shown = (rows ?? []).filter((row) => !current.status || row.status === current.status)
    .sort((a, b) => ORDER[a.status] - ORDER[b.status]);
  const shownPage = clampPage(page, PAGE_SIZE, shown.length);

  return (
    <section className="panel min-w-0 p-5" aria-labelledby="site-feedback">
      <h2 id="site-feedback" className="text-xl">Site feedback</h2>
      <div role="group" aria-label="Show feedback" className="mt-3 flex flex-wrap gap-2">
        {VIEWS.map((v) => (
          <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => { setView(v.id); setPage(0); setEdit(null); }}
            className={`rounded-full border px-3 py-1 text-sm ${view === v.id ? "border-accent text-accent" : "border-line hover:bg-hover"}`}>
            {v.label}
          </button>
        ))}
      </div>
      {error && <p className="mt-3 text-sm text-red-500" role="alert">{error}</p>}
      {rows === null ? <p className="mt-3 text-sm text-muted">Loading feedback…</p>
        : !shown.length && !error && <p className="mt-3 text-sm text-muted">{current.empty}</p>}
      <ul className="mt-3 space-y-2">
        {shown.slice(shownPage * PAGE_SIZE, (shownPage + 1) * PAGE_SIZE).map((row) => (
          <li key={row.id} className="rounded-xl border border-line p-3">
            {view === "all" && <p className={`mb-1 text-xs font-medium ${row.status === "new" ? "text-accent" : "text-muted"}`}>{STATE[row.status]}</p>}
            <p className="text-xs text-muted">
              {KIND[row.kind]} · {row.name} · {new Date(row.created_at).toLocaleDateString()}
              {row.page && row.kind !== "praise" && <> · <a href={row.page} className="text-accent hover:underline [overflow-wrap:anywhere]">{row.page}</a></>}
            </p>
            {edit?.id === row.id ? (
              <div className="mt-2 space-y-2">
                <input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} maxLength={60}
                  aria-label="Name" placeholder="A student" className={field} />
                <textarea value={edit.body} onChange={(e) => setEdit({ ...edit, body: e.target.value })} maxLength={300} rows={2}
                  aria-label="Feedback" className={field} />
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={working || !edit.body.trim()} style={{ color: "var(--on-accent)" }} className={main}
                    onClick={() => void call("moderate_edit_site_feedback", { p_id: row.id, p_body: edit.body, p_name: edit.name })}>Save</button>
                  <button type="button" disabled={working} className={button} onClick={() => setEdit(null)}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <p className="mt-1 text-sm text-ink [overflow-wrap:anywhere]">{row.body}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {row.status === "new" && (row.kind === "praise"
                    ? <button type="button" disabled={working} style={{ color: "var(--on-accent)" }} className={main} onClick={() => void setStatus(row.id, "approved")}>Show on home page</button>
                    : <button type="button" disabled={working} style={{ color: "var(--on-accent)" }} className={main} onClick={() => void setStatus(row.id, "done")}>Mark done</button>)}
                  {row.status === "approved" && <button type="button" disabled={working} className={button} onClick={() => void setStatus(row.id, "new")}>Take off home page</button>}
                  {row.status === "done" && <button type="button" disabled={working} className={button} onClick={() => void setStatus(row.id, "new")}>Reopen</button>}
                  <button type="button" disabled={working} className={button} onClick={() => setEdit({ id: row.id, name: row.name, body: row.body })}>Edit</button>
                  <button type="button" disabled={working} className={`${button} text-red-500`}
                    onClick={() => { if (confirm("Delete this feedback?")) void call("moderate_delete_site_feedback", { p_id: row.id }); }}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
      <Pager page={shownPage} size={PAGE_SIZE} total={shown.length} onPage={(next) => { setPage(next); setEdit(null); }} />
    </section>
  );
}
