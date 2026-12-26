"use client";

import { useEffect, useMemo, useState } from "react";
import { useCompanion } from "./companion-provider";
import { PageHeading } from "./page-heading";
import { pyqCatalogUrl } from "@/lib/pyq/assets";

type DirectoryRow = {
  id: string;
  name: string | null;
  email: string | null;
  role: "student" | "moderator" | "admin";
  is_iitm: boolean;
  created_at: string;
  enrollment_count: number;
};
type AiUsageRow = { user_id: string; name: string | null; email: string | null; day: string; hits: number };
type Suggestion = { id: string; kind: string; status: string; course_code: string; created_at: string };
type Finding = { id: string; location: string; label: string; checked_at: string; reviewed: boolean };
type FeedbackRow = { status?: string };
type CatalogPaper = { code: string; parseStatus: string };

const field = "min-w-0 max-w-full rounded-lg border border-line bg-canvas px-2.5 py-1.5 text-sm";
const button = "rounded-lg border border-line px-3 py-1.5 text-sm hover:bg-hover disabled:opacity-50";
const PAGE_SIZE = 6;
const FIRST_COURSES = 12;
const FIRST_PEOPLE = 5;

function fmtDate(iso: string) {
  try { return new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }); }
  catch { return iso; }
}

export function AdminPanel() {
  const { enabled, user, profile, signIn, ready, client } = useCompanion();
  const isAdmin = profile?.id === user?.id && profile?.role === "admin";

  const [directory, setDirectory] = useState<DirectoryRow[] | null>(null);
  const [aiUsage, setAiUsage] = useState<AiUsageRow[] | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[] | null>(null);
  const [findings, setFindings] = useState<Finding[] | null>(null);
  const [catalog, setCatalog] = useState<CatalogPaper[] | null>(null);
  const [feedback, setFeedback] = useState<FeedbackRow[] | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(0);
  const [allPeople, setAllPeople] = useState(false);
  const [allCourses, setAllCourses] = useState(false);
  const [working, setWorking] = useState<string | null>(null);

  useEffect(() => {
    if (!client || !isAdmin) return;
    let live = true;
    async function load() {
      const [dir, ai, sugg, find, feed] = await Promise.all([
        client!.rpc("admin_user_directory"),
        client!.rpc("admin_ai_usage_summary"),
        client!.from("suggestions").select("id, kind, status, course_code, created_at").eq("status", "pending").order("created_at").limit(200),
        client!.from("link_check_findings").select("id, location, label, checked_at, reviewed").eq("active", true).eq("reviewed", false).order("checked_at", { ascending: false }).limit(200),
        client!.rpc("moderate_site_feedback_list"),
      ]);
      if (!live) return;
      const failed: Record<string, string> = {};
      if (dir.error) failed.users = dir.error.message; else setDirectory((dir.data as DirectoryRow[]) || []);
      if (ai.error) failed.ai = ai.error.message; else setAiUsage((ai.data as AiUsageRow[]) || []);
      if (sugg.error) failed.reports = sugg.error.message; else setSuggestions((sugg.data as Suggestion[]) || []);
      if (find.error) failed.links = find.error.message; else setFindings((find.data as Finding[]) || []);
      if (feed.error) failed.feedback = feed.error.message; else setFeedback((feed.data as FeedbackRow[]) || []);
      setErrors((old) => ({ ...(old.pyq ? { pyq: old.pyq } : {}), ...failed }));
    }
    void load();
    return () => { live = false; };
  }, [client, isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    let live = true;
    fetch(`${pyqCatalogUrl()}?v=${Date.now()}`)
      .then((res) => { if (!res.ok) throw new Error("status " + res.status); return res.json(); })
      .then((data) => { if (live) setCatalog(Array.isArray(data.papers) ? data.papers : []); })
      .catch(() => { if (live) setErrors((old) => ({ ...old, pyq: "The list of papers could not be loaded." })); });
    return () => { live = false; };
  }, [isAdmin]);

  const filteredDirectory = useMemo(() => {
    if (!directory) return [];
    const q = search.trim().toLowerCase();
    return directory.filter((row) => (!roleFilter || row.role === roleFilter)
      && (!q || (row.name || "").toLowerCase().includes(q) || (row.email || "").toLowerCase().includes(q)));
  }, [directory, search, roleFilter]);
  const lastPage = Math.max(0, Math.ceil(filteredDirectory.length / PAGE_SIZE) - 1);
  const firstRow = Math.min(page, lastPage) * PAGE_SIZE;
  const shownUsers = filteredDirectory.slice(firstRow, firstRow + PAGE_SIZE);

  const pyqCoverage = useMemo(() => {
    if (!catalog) return [];
    const byCode = new Map<string, { ready: number; pdfOnly: number }>();
    for (const paper of catalog) {
      const row = byCode.get(paper.code) || { ready: 0, pdfOnly: 0 };
      if (paper.parseStatus === "ok") row.ready += 1;
      else row.pdfOnly += 1;
      byCode.set(paper.code, row);
    }
    return [...byCode.entries()]
      .map(([code, row]) => ({ code, ...row, total: row.ready + row.pdfOnly }))
      .sort((a, b) => b.pdfOnly - a.pdfOnly || (a.code < b.code ? -1 : 1));
  }, [catalog]);

  const aiUsageByUser = useMemo(() => {
    if (!aiUsage) return [];
    const today = new Date().toISOString().slice(0, 10);
    const byUser = new Map<string, { id: string; name: string | null; email: string | null; today: number; total: number }>();
    for (const row of aiUsage) {
      const entry = byUser.get(row.user_id) || { id: row.user_id, name: row.name, email: row.email, today: 0, total: 0 };
      entry.total += row.hits;
      if (row.day === today) entry.today += row.hits;
      byUser.set(row.user_id, entry);
    }
    return [...byUser.values()].sort((a, b) => b.total - a.total);
  }, [aiUsage]);

  async function setRole(row: DirectoryRow, role: DirectoryRow["role"]) {
    if (!client) return;
    const rights = {
      admin: "Admins can see every email address and change roles.",
      moderator: "Moderators can review reports and site feedback.",
      student: "This account will lose its extra rights.",
    }[role];
    if (!confirm(`Change ${row.name || row.email || "this account"} from ${row.role} to ${role}?\n\n${rights}`)) return;
    setWorking(row.id);
    const { data, error } = await client.from("profiles").update({ role }).eq("id", row.id).select("id");
    setWorking(null);
    const failed = error?.message || (data?.length ? "" : "The role was not changed.");
    setErrors((old) => ({ ...old, users: failed }));
    if (failed) return;
    setDirectory((rows) => rows && rows.map((r) => (r.id === row.id ? { ...r, role } : r)));
  }

  if (!ready) return <p className="text-sm text-muted">Loading…</p>;
  if (!enabled) return <p>No server is configured for this copy of the site.</p>;
  if (!user) return (
    <div>
      <PageHeading title="Admin" />
      <div className="panel mt-6 max-w-xl p-5">
        <p className="text-sm text-muted">Sign in with the admin account to view this page.</p>
        <button type="button" className="mt-4 rounded-full bg-accent px-5 py-2 text-sm text-on-accent" onClick={signIn}>Sign in</button>
      </div>
    </div>
  );
  if (!profile) return <p className="text-sm text-muted">Loading…</p>;
  if (!isAdmin) return <p>Your account does not have admin access.</p>;

  const h2 = "text-xl";
  const th = "py-1.5 pr-3 font-medium";
  const td = "py-1.5 pr-3";
  const failed = (key: string) => errors[key] ? <p className="mt-2 text-sm text-red-500" role="alert">Could not load: {errors[key]}</p> : null;
  const waiting = (key: string, value: unknown) => value === null && !errors[key] ? <p className="mt-2 text-sm text-muted">Loading…</p> : null;
  const backlog = [
    { key: "reports", label: "Student reports to check", count: suggestions?.length },
    { key: "links", label: "Broken links to check", count: findings?.length },
    { key: "feedback", label: "Site feedback to check", count: feedback?.filter((row) => row.status === "new").length },
    { key: "feedback", label: "Site feedback on the home page", count: feedback?.filter((row) => row.status === "approved").length },
  ];

  return (
    <div>
      <PageHeading title="Admin" />
      <div className="grid items-start gap-5 md:grid-cols-2">
      <div className="grid min-w-0 gap-5">
      <section className="panel min-w-0 p-5" aria-labelledby="admin-mod">
        <h2 id="admin-mod" className={h2}>Moderation</h2>
        <ul className="mt-2 divide-y divide-line border-y border-line text-sm">
          {backlog.map((item) => (
            <li key={item.label} className="flex justify-between gap-3 py-2">
              <span>{item.label}</span>
              <span className={errors[item.key] ? "text-red-500" : item.count ? "font-semibold text-heading" : "text-muted"}>
                {errors[item.key] ? "Could not load" : item.count === undefined ? "Loading…" : item.count || "None"}
              </span>
            </li>
          ))}
        </ul>
        {suggestions && suggestions[0] && (
          <p className="mt-1 text-xs text-muted">Oldest report: {fmtDate(suggestions[0].created_at)} · {suggestions[0].course_code} · {suggestions[0].kind.replaceAll("_", " ")}</p>
        )}
        <a href="/moderate/" className="mt-2 inline-block text-sm text-accent hover:underline">Open the moderator page</a>
      </section>

      <section className="panel min-w-0 p-5" aria-labelledby="admin-pyq">
        <h2 id="admin-pyq" className={h2}>Past papers by course</h2>
        <p className="mt-1 text-sm text-muted">Courses with the most papers that open only as a PDF come first.</p>
        {failed("pyq")}{waiting("pyq", catalog)}
        {catalog && (
          <>
            <table className="mt-2 w-full text-left text-sm">
              <thead><tr className="border-b border-line text-muted"><th className={th}>Course</th><th className={th}>Practice ready</th><th className={th}>PDF only</th><th className={th}>All papers</th></tr></thead>
              <tbody>
                {(allCourses ? pyqCoverage : pyqCoverage.slice(0, FIRST_COURSES)).map((row) => (
                  <tr key={row.code} className="border-b border-line">
                    <td className={td}>{row.code}</td><td className={td}>{row.ready}</td><td className={td}>{row.pdfOnly}</td><td className={td}>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {pyqCoverage.length > FIRST_COURSES && (
              <button type="button" aria-expanded={allCourses} className={`${button} mt-3`} onClick={() => setAllCourses(!allCourses)}>
                {allCourses ? "Show fewer courses" : "Show all courses"}
              </button>
            )}
          </>
        )}
      </section>
      </div>

      <div className="grid min-w-0 gap-5">
      <section className="panel min-w-0 p-5" aria-labelledby="admin-ai">
        <h2 id="admin-ai" className={h2}>Ask AI, last 30 days</h2>
        <p className="mt-1 text-sm text-muted">Questions per person. A new day starts at 5:30 am India time.</p>
        {failed("ai")}{waiting("ai", aiUsage)}
        {aiUsage && (aiUsageByUser.length ? (
          <>
          <table className="mt-2 w-full text-left text-sm">
            <thead><tr className="border-b border-line text-muted"><th className={th}>Name</th><th className={th}>Today</th><th className={th}>30 days</th></tr></thead>
            <tbody>
              {(allPeople ? aiUsageByUser : aiUsageByUser.slice(0, FIRST_PEOPLE)).map((row) => (
                <tr key={row.id} className="border-b border-line">
                  <td className={td}>{row.name || "—"}<span className="block text-xs text-muted [overflow-wrap:anywhere]">{row.email}</span></td>
                  <td className={td}>{row.today}</td>
                  <td className={td}>{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {aiUsageByUser.length > FIRST_PEOPLE && (
            <button type="button" aria-expanded={allPeople} className={`${button} mt-3`} onClick={() => setAllPeople(!allPeople)}>
              {allPeople ? "Show fewer people" : "Show everyone"}
            </button>
          )}
          </>
        ) : <p className="mt-2 text-sm text-muted">No questions in the last 30 days.</p>)}
      </section>

      <section className="panel min-w-0 p-5" aria-labelledby="admin-users">
        <h2 id="admin-users" className={h2}>Users</h2>
        <div className="mt-2 flex flex-wrap gap-2">
          <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(0); }} placeholder="Search by name or email" aria-label="Search users" className={`${field} w-full lg:w-64`} />
          <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setPage(0); }} aria-label="Role" className={field}>
            <option value="">All roles</option>
            <option value="student">Students</option>
            <option value="moderator">Moderators</option>
            <option value="admin">Admins</option>
          </select>
        </div>
        {errors.users && <p className="mt-2 text-sm text-red-500" role="alert">{errors.users}</p>}
        {waiting("users", directory)}
        {directory && (shownUsers.length ? (
          <>
            <table className="mt-2 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className={th}>Name</th><th className={th}>Role</th>
                </tr>
              </thead>
              <tbody>
                {shownUsers.map((row) => (
                  <tr key={row.id} className="border-b border-line">
                    <td className={td}>
                      {row.name || "—"}
                      <span className="block text-xs text-muted [overflow-wrap:anywhere]">{row.email || "—"}</span>
                      <span className="block text-xs text-muted">
                        {row.is_iitm && "IITM · "}{row.enrollment_count} {row.enrollment_count === 1 ? "course" : "courses"} · {fmtDate(row.created_at)}
                      </span>
                    </td>
                    <td className={td}>
                      <select value={row.role} disabled={working === row.id || row.id === user.id} aria-label={`Role of ${row.name || row.email}`}
                        onChange={(e) => void setRole(row, e.target.value as DirectoryRow["role"])} className={field}>
                        <option value="student">student</option>
                        <option value="moderator">moderator</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <button type="button" className={button} disabled={firstRow === 0} onClick={() => setPage(firstRow / PAGE_SIZE - 1)}>Previous</button>
              <span className="text-muted" role="status">{firstRow + 1} to {firstRow + shownUsers.length} of {filteredDirectory.length}</span>
              <button type="button" className={button} disabled={firstRow / PAGE_SIZE >= lastPage} onClick={() => setPage(firstRow / PAGE_SIZE + 1)}>Next</button>
            </div>
          </>
        ) : <p className="mt-2 text-sm text-muted">No users match.</p>)}
      </section>
      </div>
      </div>
    </div>
  );
}
