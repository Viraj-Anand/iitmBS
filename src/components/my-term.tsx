"use client";

import { SeekLink } from "./seek-link";
import Link from "next/link";
import { TermSource } from "./page-heading";
import { useMemo, useState, useSyncExternalStore } from "react";
import { SyncIndicator } from "./sync-indicator";
import { coursesByCode } from "@/lib/grading";
import { MessageCircle } from "lucide-react";
import { decodeText } from "@/lib/utils";
import { useCompanion } from "./companion-provider";
import { assessmentLabel, assessmentToday, nextAssessment, type Assessment, type TermDates } from "@/lib/assessments";
import type { CourseSummary, GradingFile } from "@/lib/types";
import { downloadCalendar, examCalendar } from "@/lib/ics";

type ExamPart = { held: boolean; weeks?: string; mode?: string };
type TermCourse = { name: string; level: string; quiz1?: ExamPart; quiz2?: ExamPart; endterm?: ExamPart };

const PROGRAM_LEVEL: Record<string, string> = {
  Foundation: "Foundation",
  "Diploma / Programming": "Diploma",
  "Diploma / Data Science": "Diploma",
  "BSc / BS": "Degree",
  "BS elective": "Degree",
  "PG Diploma": "PG Diploma",
  MTech: "MTech",
};

const LEVEL_ORDER = ["Foundation", "Diploma", "Degree", "PG Diploma", "MTech"];

const SECTION_LEVEL: Record<string, string> = {
  foundation: "Foundation",
  "diploma-p": "Diploma",
  "diploma-ds": "Diploma",
  bsc: "Degree",
  bs: "Degree",
  pgd: "PG Diploma",
  mtech: "MTech",
};

export function MyTerm({
  summaries,
  grading,
  dates,
  assessments,
  termCourses,
  lectureKeys,
  catalog,
  chatRooms,
  onMarks,
}: {
  summaries: CourseSummary[];
  grading: GradingFile;
  dates: TermDates;
  assessments: Assessment[];
  termCourses: Record<string, TermCourse>;
  lectureKeys: Record<string, string[]>;
  catalog: { id: string; codes: string[] }[];
  chatRooms: Record<string, string>;
  onMarks: (code: string) => void;
}) {
  const {
    enrollments, setEnrollments, term, watchedCount, ready, getEnrollmentStatus, subscribeToCourseSync,
  } = useCompanion();
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("All");
  const [adding, setAdding] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const byCode = useMemo(() => {
    const map: Record<string, CourseSummary> = {};
    summaries.forEach((s) => { map[s.code] = s; });
    return map;
  }, [summaries]);
  const formulas = useMemo(() => coursesByCode(grading), [grading]);
  const today = assessmentToday();

  // Levels come from the course catalog, so a course can sit in more than one (e.g. MLOps is a BS elective and PG Diploma core).
  const levelsByCode = useMemo(() => {
    const map: Record<string, string[]> = {};
    catalog.forEach((section) => {
      const name = SECTION_LEVEL[section.id];
      if (!name) return;
      section.codes.forEach((code) => { map[code] = map[code] || []; if (!map[code].includes(name)) map[code].push(name); });
    });
    // The term circular also says which BS level a course runs under (e.g. MLOps is a Degree course there).
    Object.entries(termCourses).forEach(([code, info]) => {
      const name = ["Foundation", "Diploma", "Degree"].find((lv) => info.level?.endsWith(lv));
      if (!name || !map[code] || map[code].includes(name)) return;
      map[code].push(name);
      map[code].sort((x, y) => LEVEL_ORDER.indexOf(x) - LEVEL_ORDER.indexOf(y));
    });
    return map;
  }, [catalog, termCourses]);
  const levelsOf = (code: string) => levelsByCode[code] || [PROGRAM_LEVEL[byCode[code].program] || "Degree"];
  const levelOf = (code: string) => levelsOf(code)[0];
  // Only the courses running this term (from the term circular) unless "Show all courses" is ticked.
  const inTerm = Object.keys(termCourses).length > 0;
  const pickable = summaries.map((s) => s.code)
    .filter((code, i, arr) => arr.indexOf(code) === i)
    .filter((code) => showAll || !inTerm || termCourses[code] || enrollments.includes(code))
    .sort((x, y) => LEVEL_ORDER.indexOf(levelOf(x)) - LEVEL_ORDER.indexOf(levelOf(y)) || x.localeCompare(y));
  const levels = ["All", ...LEVEL_ORDER.filter((name) => pickable.some((code) => levelsOf(code).includes(name)))];
  const filtered = pickable.filter((code) => {
    const name = `${code} ${decodeText(byCode[code].title)}`.toLowerCase();
    if (level !== "All" && !levelsOf(code).includes(level)) return false;
    return !q || name.includes(q.toLowerCase());
  });

  const enrollmentStatus = useSyncExternalStore(subscribeToCourseSync, getEnrollmentStatus, () => "local" as const);
  if (!ready) return <p className="text-sm text-muted">Loading your term…</p>;

  const chip = (on: boolean) => `rounded-full border px-3 py-1 text-sm ${on ? "border-accent bg-accent/15 text-accent" : "border-line bg-surface text-muted hover:bg-hover hover:text-ink"}`;
  const field = "rounded-lg border border-line bg-canvas px-3 text-sm text-ink";

  return (
    <div className="space-y-5">
      <section id="your-courses" className="scroll-mt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h2 className="text-2xl">Your courses</h2>
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <SyncIndicator status={enrollmentStatus} label="Course picks sync" />
            <TermSource term={dates.term} href={dates.source} label="IITM academic calendar" />
          </div>
        </div>
        {enrollments.length > 0 && term === dates.term && examCalendar(assessments, enrollments, term, today) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <button type="button" className="rounded-full border border-line px-3 py-1 text-sm hover:bg-hover" onClick={() => downloadCalendar(examCalendar(assessments, enrollments, term, today), `IITM exams ${term}.ics`)}>Add exams to my calendar</button>
            <span className="text-xs text-muted">An .ics file for Google Calendar, Outlook or Apple Calendar, with your courses&apos; remaining exam days.</span>
          </div>
        )}
        {enrollments.length === 0 ? (
          <div className="panel mt-3 p-5 text-sm text-muted">No courses picked yet. Choose the courses you are taking this term from the list below.</div>
        ) : (
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {enrollments.map((code) => {
              const course = byCode[code];
              const info = termCourses[code];
              const next = nextAssessment(assessments, [code], today);
              const weeks = next?.part ? info?.[next.part]?.weeks : undefined;
              const done = course ? watchedCount(code, lectureKeys[code] || []) : 0;
              const total = course?.lectureCount || 0;
              const pct = total ? Math.round((done / total) * 100) : 0;
              return (
                <article key={code} className="panel flex flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="mono text-xs text-accent">{code}</p>
                      <Link href={course ? `/courses/${course.stem}` : "/courses"} className="font-medium text-ink hover:text-accent">{course ? decodeText(course.title) : info?.name || code}</Link>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {chatRooms[code] && (
                        <Link href={`/chat/?room=${chatRooms[code]}`} title={`Chat about ${code}`} aria-label={`Chat about ${code}`} className="grid size-7 place-items-center rounded-full text-muted hover:bg-hover hover:text-accent">
                          <MessageCircle className="size-4" aria-hidden />
                        </Link>
                      )}
                      <button type="button" className="rounded-full px-2 py-0.5 text-xs text-muted hover:bg-hover hover:text-ink" onClick={() => setEnrollments(enrollments.filter((c) => c !== code))} aria-label={`Remove ${code}`}>Remove</button>
                      {course && <SeekLink href={course.seek} code={code} />}
                    </div>
                  </div>
                  {course && total > 0 && (
                    <div className="mt-3">
                      <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%` }} /></div>
                      <p className="mono mt-1 text-xs text-muted">{done} / {total} lectures watched</p>
                    </div>
                  )}
                  <p className="mt-2 mb-3 text-sm text-muted">{next ? `${assessmentLabel(next)}${weeks ? ` · ${weeks}` : ""}` : info && term !== dates.term ? "Check the academic calendar for dates." : info ? "No exams left this term." : "Not in this term's exam circular."}</p>
                  {formulas[code] && <button type="button" onClick={() => onMarks(code)} aria-label={`Marks and grade for ${code}`} className="mt-auto self-start py-1 text-sm text-accent hover:underline">Marks and grade</button>}
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section id="add-course" className="scroll-mt-24">
        {enrollments.length > 0 && (
          <button type="button" aria-expanded={adding} onClick={() => setAdding(!adding)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm hover:border-accent hover:text-accent">
            {adding ? "Close the list" : "Add a course"}
          </button>
        )}
        {(adding || enrollments.length === 0) && <div className={enrollments.length ? "mt-4" : ""}>
        <h2 className="text-2xl">Choose courses</h2>
        {inTerm && <p className="mt-1 text-sm text-muted">{showAll ? "All courses in the programme." : `Courses running in ${term}.`}</p>}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Code or name" aria-label="Find a course" className={`h-9 w-full sm:w-64 ${field} rounded-full`} />
          {levels.map((name) => <button key={name} type="button" aria-pressed={level === name} onClick={() => setLevel(name)} className={chip(level === name)}>{name}</button>)}
          {inTerm && (
            <label className="ml-auto flex cursor-pointer items-center gap-2 text-sm text-muted"><input type="checkbox" checked={showAll} onChange={(e) => { setShowAll(e.target.checked); if (!e.target.checked) setLevel("All"); }} className="accent-[var(--accent)]" /> Show all courses</label>
          )}
        </div>
        <ul className="panel mt-3 grid max-h-[28rem] overflow-auto md:grid-cols-2 md:gap-x-6 md:px-2">
          {filtered.length === 0 && <li className="px-4 py-3 text-sm text-muted md:col-span-2">No course matches.</li>}
          {filtered.map((code) => {
            const on = enrollments.includes(code);
            return (
              <li key={code} className="border-b border-line">
                <button type="button" onClick={() => { setAdding(true); setEnrollments(on ? enrollments.filter((c) => c !== code) : [...enrollments, code]); }} aria-pressed={on} className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-hover">
                  <span className="mono w-16 shrink-0 text-xs text-accent">{code}</span>
                  <span className="min-w-0 flex-1">{decodeText(byCode[code].title)}</span>
                  <span className="hidden text-xs text-muted sm:inline">{levelsOf(code).join(" · ")}</span>
                  <span className={`w-16 shrink-0 rounded-full border px-2 py-0.5 text-center text-xs ${on ? "border-accent text-accent" : "border-line text-muted"}`}>{on ? "Added ✓" : "Add"}</span>
                </button>
              </li>
            );
          })}
        </ul>
        </div>}
      </section>
    </div>
  );
}
