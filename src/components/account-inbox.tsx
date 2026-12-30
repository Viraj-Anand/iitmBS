"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useCompanion } from "./companion-provider";
import { ReportThread } from "./report-thread";
import { freshUpdates, useInbox } from "@/lib/use-inbox";
import { longDate } from "@/lib/utils";

export type SiteUpdate = { date: string; title: string; summary: string; kind: string };
type Notice = { id: string; kind: string; title: string; body: string; link: string | null; read_at: string | null; created_at: string };
type Report = { id: string; course_code: string; kind: string; status: string; payload: { label?: string; url?: string; desc?: string; group?: string }; review_note: string | null; created_at: string };

const STATUS: Record<string, string> = { pending: "Waiting for a moderator", approved: "Approved", rejected: "Closed", merged: "Resolved" };
const when = (value: string) => new Date(value).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
const sectionTitle = "text-xl";

/** Everything the site has to tell this person: notices, replies on their reports, and what changed on the site. */
export function AccountInbox({ updates }: { updates: SiteUpdate[] }) {
  const { client, user } = useCompanion();
  const inbox = useInbox(updates.map((update) => update.date));
  const [notices, setNotices] = useState<Notice[] | null>(null);
  const [reports, setReports] = useState<Report[] | null>(null);
  const [problem, setProblem] = useState("");
  const [open, setOpen] = useState("");
  const owner = user?.id;

  const load = useCallback(async () => {
    if (!client || !owner) return;
    const [mine, sent] = await Promise.all([
      client.from("notifications").select("id, kind, title, body, link, read_at, created_at").order("created_at", { ascending: false }).limit(40),
      client.from("suggestions").select("id, course_code, kind, status, payload, review_note, created_at").eq("user_id", owner).order("created_at", { ascending: false }).limit(50),
    ]);
    // Until the inbox migration is applied the notifications table does not exist: say nothing instead of an error.
    setNotices(mine.error ? [] : (mine.data as Notice[]));
    setReports(sent.error ? [] : (sent.data as Report[]));
    setProblem(sent.error ? "Your reports could not be loaded right now." : "");
  }, [client, owner]);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => { // a link from a notification, /account#report-<id>, opens that report
    const open = () => { const match = /^#report-(.+)$/.exec(window.location.hash); if (match) setOpen(match[1]); };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  useEffect(() => {
    if (!open || !reports) return;
    document.getElementById(`report-${open}`)?.scrollIntoView({ block: "center", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [open, reports]);

  async function markRead(ids?: string[]) {
    if (!client) return;
    await client.rpc("mark_notifications_read", { p_ids: ids ?? null });
    setNotices((previous) => previous?.map((item) => (!ids || ids.includes(item.id) ? { ...item, read_at: item.read_at ?? new Date().toISOString() } : item)) ?? previous);
    window.dispatchEvent(new Event("companion-inbox"));
  }
  const unread = notices?.filter((item) => !item.read_at).length ?? 0;
  const newDates = new Set(freshUpdates(updates.map((update) => update.date), inbox.seen));

  return (
    <div className="space-y-6">
      <section className="panel p-5" aria-labelledby="inbox-notices">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="inbox-notices" className={sectionTitle}>Notifications{unread > 0 && <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-xs text-accent">{unread} new</span>}</h2>
          {unread > 0 && <button type="button" onClick={() => void markRead()} className="rounded-full border border-line px-3 py-1 text-sm hover:bg-hover">Mark all read</button>}
        </div>
        {notices === null ? <p className="mt-3 text-sm text-muted">Loading…</p> : notices.length === 0 ? (
          <p className="mt-3 text-sm text-muted">Nothing yet. You will be told here when a moderator answers a report you sent, or changes something on your account.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {notices.map((item) => (
              <li key={item.id} className="py-3 text-sm">
                <div className="flex items-start gap-2">
                  <span aria-hidden="true" className={`mt-1.5 size-2 shrink-0 rounded-full ${item.read_at ? "bg-transparent" : "bg-accent"}`} />
                  <div className="min-w-0 flex-1">
                    <p className={item.read_at ? "text-ink" : "font-medium text-heading"}>{item.title}{!item.read_at && <span className="sr-only"> (new)</span>}</p>
                    {item.body && <p className="mt-0.5 text-muted [overflow-wrap:anywhere]">{item.body}</p>}
                    <p className="mt-1 text-xs text-muted">{when(item.created_at)}
                      {item.link && <> · <a href={item.link} className="text-accent" onClick={() => { void markRead([item.id]); if (item.link?.startsWith("/account#report-")) setOpen(item.link.slice(item.link.indexOf("#report-") + 8)); }}>Open</a></>}
                      {!item.read_at && <> · <button type="button" className="text-accent" onClick={() => void markRead([item.id])}>Mark read</button></>}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel p-5" aria-labelledby="inbox-reports">
        <h2 id="inbox-reports" className={sectionTitle}>Your reports</h2>
        <p className="mt-1 text-sm text-muted">Issues you reported on the site. Open one to read what moderators said or to add details.</p>
        {problem && <p role="alert" className="mt-2 text-sm text-amber-500">{problem}</p>}
        {reports === null ? <p className="mt-3 text-sm text-muted">Loading…</p> : reports.length === 0 && !problem ? (
          <p className="mt-3 text-sm text-muted">You have not reported anything. Use the report button on a question or a link if something looks wrong.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {reports.map((report) => (
              <li key={report.id} id={`report-${report.id}`} className="scroll-mt-24 py-3 text-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium [overflow-wrap:anywhere]">{report.payload.label || report.kind.replaceAll("_", " ")}</p>
                    <p className="text-xs text-muted">{report.course_code}{report.payload.group && ` · ${report.payload.group}`} · {new Date(report.created_at).toLocaleDateString()}</p>
                    {report.payload.desc && <p className="mt-1 text-muted [overflow-wrap:anywhere]">{report.payload.desc}</p>}
                    {report.review_note && <p className="mt-1 text-muted">Moderator note: {report.review_note}</p>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs ${report.status === "pending" ? "border-line text-muted" : "border-accent/40 text-accent"}`}>{STATUS[report.status] ?? report.status}</span>
                    <button type="button" aria-expanded={open === report.id} onClick={() => setOpen(open === report.id ? "" : report.id)} className="rounded-full border border-line px-3 py-1 text-xs hover:bg-hover">{open === report.id ? "Close" : "Conversation"}</button>
                  </div>
                </div>
                {open === report.id && <ReportThread client={client} id={report.id} onSent={() => window.dispatchEvent(new Event("companion-inbox"))} />}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel p-5" aria-labelledby="inbox-updates">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="inbox-updates" className={sectionTitle}>What is new on the site{newDates.size > 0 && <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-xs text-accent">{newDates.size} new</span>}</h2>
          {newDates.size > 0 && updates[0] && <button type="button" onClick={() => inbox.markUpdatesSeen(updates[0].date)} className="rounded-full border border-line px-3 py-1 text-sm hover:bg-hover">Mark all seen</button>}
        </div>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {updates.map((update) => (
            <li key={update.date + update.title} className="py-3 text-sm">
              <p className="font-medium">{update.title}{newDates.has(update.date) && <span className="ml-2 rounded-full bg-accent/15 px-2 py-0.5 text-xs font-normal text-accent">New</span>}</p>
              <p className="text-xs text-muted">{longDate(update.date)}</p>
              {update.summary && <p className="mt-1 text-muted">{update.summary}</p>}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link href="/about/updates" className="text-accent">All updates</Link></p>
      </section>
    </div>
  );
}
