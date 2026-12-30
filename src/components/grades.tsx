"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { calculateGrade, coursesByCode, endTermId, neededFinal, readMark, scoreSoFar } from "@/lib/grading";
import { buildCatalog, clampPlan, EMPTY_PLAN, gradeScale, restoreDegreePlan, storeDegreePlan, TERM_PERIODS, termIndex, termLabel, type PlannerCourse } from "@/lib/planner";
import type { DegreeFile, GradeCourse, GradingFile } from "@/lib/types";
import { decodeText } from "@/lib/utils";
import { useCompanion } from "./companion-provider";
import { TermSource } from "./page-heading";
import { SyncIndicator } from "./sync-indicator";

const COURSE_KEY = "companion-calc-course";
/** Marks the older calculator kept on this device only. */
const OLD_MARKS = "companion-calc-marks";
const MOVED = "companion-calc-moved";
const field = "h-10 w-full border border-line bg-surface px-2.5 text-base aria-[invalid=true]:border-accent sm:text-sm";
const weekKey = (index: number) => `week${index + 1}`;
const round = (mark: number) => (Math.round(mark * 100) / 100).toString();

function averageBest(scores: number[], count: number) {
  return [...scores].sort((a, b) => b - a).slice(0, count).reduce((sum, score) => sum + score, 0) / count;
}

function weekCount(course: GradeCourse) {
  return Math.max(course.weekly?.n ?? 0, course.elig?.of ?? 0);
}

/** Marks from the older calculator for this course, once for each owner. Marks that are saved already win. */
function oldMarks(owner: string, course: GradeCourse, saved: Record<string, number>) {
  const found: Record<string, number> = {};
  try {
    const moved = JSON.parse(localStorage.getItem(MOVED) || "[]") as string[];
    const id = `${owner}:${course.code}`;
    const draft = (JSON.parse(localStorage.getItem(OLD_MARKS) || "{}") as Record<string, { values?: Record<string, string>; weekly?: string[] } | null>)[course.code];
    if (!draft || moved.includes(id)) return found;
    const add = (key: string, raw: unknown, max: number) => {
      const mark = typeof raw === "string" && raw.trim() ? readMark(raw, max) : null;
      if (mark !== null && saved[key] === undefined) found[key] = mark;
    };
    course.inputs.forEach((input) => add(input.id, draft.values?.[input.id], input.max ?? 100));
    for (let i = 0; i < weekCount(course); i++) add(weekKey(i), draft.weekly?.[i], 100);
    localStorage.setItem(MOVED, JSON.stringify([...moved, id]));
  } catch { /* nothing to move */ }
  return found;
}

export function Grades({ file, docs, rules, courses, onPlan }: {
  file: GradingFile;
  docs: { term: string; url: string; note?: string }[];
  rules: DegreeFile;
  courses: PlannerCourse[];
  onPlan: () => void;
}) {
  const { enrollments, ready, term, user, getScores, setScore, getScoreStatus, subscribeToCourseSync, getDegreePlan, setDegreePlan, degreePlanReady } = useCompanion();
  const byCode = useMemo(() => coursesByCode(file), [file]);
  const catalog = useMemo(() => buildCatalog(courses, rules), [courses, rules]);
  const levels = file.levels.filter((level) => level.courses.length > 0);
  const mine = enrollments.filter((code) => byCode[code]);
  const [picked, setPicked] = useState<string | null>(null);
  const code = picked && byCode[picked] ? picked : mine[0] || levels[0].courses[0].code;
  const course = byCode[code];
  const owner = user?.id ?? "guest";
  const key = `${owner}:${code}`;
  const [draft, setDraft] = useState<{ key: string; marks: Record<string, string> }>({ key: "", marks: {} });
  const marks = draft.key === key ? draft.marks : {};
  const [planned, setPlanned] = useState<{ key: string; text: string }>({ key: "", text: "" });
  const status = useSyncExternalStore(subscribeToCourseSync, () => getScoreStatus(code), () => "local" as const);

  useEffect(() => {
    const read = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1)).toUpperCase();
      let saved = "";
      try {
        if (byCode[hash]) localStorage.setItem(COURSE_KEY, hash);
        else saved = localStorage.getItem(COURSE_KEY) || "";
      } catch { /* no saved course */ }
      setPicked(byCode[hash] ? hash : saved);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [byCode]);

  useEffect(() => {
    if (!ready || picked === null) return;
    let cancelled = false;
    getScores(code).then((saved) => {
      if (cancelled) return;
      const old = oldMarks(owner, byCode[code], saved || {});
      Object.entries(old).forEach(([id, mark]) => setScore(code, id, mark));
      const next = Object.fromEntries(Object.entries({ ...saved, ...old }).map(([id, mark]) => [id, String(mark)]));
      setDraft((now) => ({ key, marks: { ...next, ...(now.key === key ? now.marks : {}) } }));
    }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [byCode, code, getScores, key, owner, picked, ready, setScore]);

  function pick(next: string) {
    setPicked(next);
    window.history.replaceState(null, "", `#${next.toLowerCase()}`);
    try { localStorage.setItem(COURSE_KEY, next); } catch { /* the choice still works */ }
  }
  function change(id: string, value: string, max: number) {
    setDraft((now) => ({ key, marks: { ...(now.key === key ? now.marks : {}), [id]: value } }));
    const mark = readMark(value, max);
    if (mark !== null) setScore(code, id, value.trim() ? mark : undefined);
  }
  function clear() {
    Object.keys(marks).forEach((id) => setScore(code, id, undefined));
    setDraft({ key, marks: {} });
  }

  const weeks = Array.from({ length: weekCount(course) }, (_, index) => ({ id: weekKey(index), raw: marks[weekKey(index)] || "", mark: readMark(marks[weekKey(index)] || "") }));
  const weeksInvalid = weeks.some((week) => week.mark === null);
  const average = (count: number, best: number) => {
    const part = weeks.slice(0, count);
    return part.some((week) => week.raw.trim()) && !weeksInvalid ? averageBest(part.map((week) => week.mark ?? 0), best) : null;
  };
  const assignments = course.weekly ? average(course.weekly.n, course.weekly.best ?? course.weekly.n) : null;
  const eligibility = course.elig ? average(course.elig.of, course.elig.best) : null;

  const finalId = endTermId(course);
  const fields = course.inputs.map((input) => {
    const raw = marks[input.id] || "", max = input.max ?? 100;
    const auto = input.id === course.weekly?.gaa && !raw.trim() ? assignments : null;
    return { ...input, max, raw: auto === null ? raw : round(auto), mark: auto ?? readMark(raw, max), auto: auto !== null };
  });
  // The end term comes last, whatever its place in the formula: it is the mark most students do not have yet.
  const ordered = [...fields.filter((input) => input.id !== finalId), ...fields.filter((input) => input.id === finalId)];
  const final = fields.find((input) => input.id === finalId);
  const finalName = final?.label.replace(/ \([^)]*\)$/, "") || "last mark";
  const invalid = weeksInvalid || fields.some((input) => input.mark === null);
  const values = Object.fromEntries(fields.map((input) => [input.id, input.mark ?? 0]));
  const now = invalid ? null : scoreSoFar(course, values, finalId);
  const result = !invalid && final?.raw.trim() ? calculateGrade(course, file, values) : null;
  const targets = invalid ? [] : file.bands.map((band) => ({ ...band, need: neededFinal(course, values, band.min, finalId, file.pass_mark) }));
  const hasBonus = Boolean(course.bonusFormula) || course.inputs.some((input) => input.bonus);
  const unmet = Boolean(result?.conditional) || (eligibility !== null && eligibility < file.pass_mark);
  const blank = fields.some((input) => input.id !== finalId && !input.bonus && !input.raw.trim());
  const inPlan = catalog.some((item) => item.c === code);

  async function toPlan(grade: string) {
    try {
      const scale = gradeScale(file);
      const plan = clampPlan(restoreDegreePlan(await getDegreePlan()) || EMPTY_PLAN, catalog, scale.grades, rules);
      const period = TERM_PERIODS.findIndex((label) => label.startsWith(term.slice(0, 3))), id = `${term.slice(-4)}f${period + 1}`;
      const dated = Boolean(plan.start) && period >= 0 && termIndex(id) >= termIndex(plan.start);
      const next = dated
        ? { ...plan, terms: { ...plan.terms, [id]: { ...plan.terms[id], [code]: grade } } }
        : { ...plan, grades: { ...plan.grades, [code]: grade } };
      await setDegreePlan(storeDegreePlan(next, scale, rules), storeDegreePlan(plan, scale, rules));
      setPlanned({ key, text: `${grade} saved for ${code} ${dated ? `in ${termLabel(id)}` : "under unassigned grades, as your start term is not set"}.` });
    } catch {
      setPlanned({ key, text: "The grade could not be saved. Try again." });
    }
  }

  const name = (item: string) => `${item} · ${decodeText(byCode[item].title)}`;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <label className="w-full max-w-md text-sm text-muted">Course
          <select value={code} onChange={(event) => pick(event.target.value)} className={`${field} mt-1 text-ink`}>
            {mine.length > 0 && <optgroup label="My courses">{mine.map((item) => <option key={item} value={item}>{name(item)}</option>)}</optgroup>}
            {levels.map((level) => {
              const rest = level.courses.filter((item) => !mine.includes(item.code));
              return rest.length > 0 && <optgroup key={level.title} label={level.title}>{rest.map((item) => <option key={item.code} value={item.code}>{name(item.code)}</option>)}</optgroup>;
            })}
          </select>
        </label>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <SyncIndicator status={status} label="Selected course marks sync" />
          <TermSource term={course.doc?.term || file.term} href={course.doc?.url || file.source.url} label="IITM grading document" />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
        <section id="score-needed" aria-labelledby="marks-title" className="panel min-w-0 p-4 sm:p-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="marks-title" className="text-xl">Marks</h2>
            {Object.values(marks).some((mark) => mark.trim()) && <button type="button" className="-my-1.5 py-1.5 text-sm text-accent hover:underline" onClick={clear}>Clear marks</button>}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            {ordered.map((input) => {
              const hint = input.mark === null ? `Enter a mark from 0 to ${input.max}.` : input.auto ? "From your weekly marks." : input.id === finalId ? "Leave empty until you have it, or try a mark." : input.hint;
              return (
                <div key={input.id} className={`min-w-0 ${input.id === finalId ? "col-span-2 border-t border-line pt-3" : ""}`}>
                  <label htmlFor={`mark-${input.id}`} className="block text-sm font-medium">{input.label}</label>
                  <input id={`mark-${input.id}`} value={input.raw} onChange={(event) => change(input.id, event.target.value, input.max)} inputMode="decimal" autoComplete="off" placeholder={`0 to ${input.max}`}
                    aria-invalid={input.mark === null || undefined} aria-describedby={hint ? `mark-${input.id}-hint` : undefined} className={`mt-1 ${field}`} />
                  {hint && <p id={`mark-${input.id}-hint`} className="mt-1 text-xs leading-5 text-muted">{hint}</p>}
                </div>
              );
            })}
          </div>
          {weeks.length > 0 && (
            <details className="mt-4 border-t border-line pt-2" open={weeksInvalid || undefined}>
              <summary className="cursor-pointer py-1 text-sm font-medium">Weekly assignment marks</summary>
              <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(3.75rem,1fr))] gap-2">
                {weeks.map((week, index) => (
                  <label key={week.id} className="min-w-0 text-xs text-muted">{course.weekly?.labels?.[index] || `W${index + 1}`}
                    <input value={week.raw} onChange={(event) => change(week.id, event.target.value, 100)} inputMode="decimal" autoComplete="off" aria-invalid={week.mark === null || undefined} placeholder="0–100" className={`mt-1 text-ink ${field}`} />
                  </label>
                ))}
              </div>
              {course.elig && <p className="mt-2 text-xs leading-5 text-muted">Eligibility uses the best {course.elig.best} of the {course.elig.label}.{eligibility !== null && <> With the marks entered: <strong className={eligibility >= file.pass_mark ? "text-good" : "text-ink"}>{round(eligibility)}</strong>, {eligibility >= file.pass_mark ? "enough" : `below ${file.pass_mark}`}.</>}</p>}
            </details>
          )}
        </section>

        <section aria-labelledby="result-title" className="panel min-w-0 p-4 sm:p-5">
          <h2 id="result-title" className="text-xl">Result</h2>
          {invalid ? <p className="mt-3 text-sm text-muted">Correct the highlighted marks to see your result.</p> : (
            <>
              <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm" aria-live="polite">
                {now && <div><dt className="text-muted">Current score, without {finalName}</dt><dd><span className="mono text-xl text-heading">{round(now.score)}</span> <span className="text-muted">/ 100</span></dd></div>}
                {hasBonus && now && <div><dt className="text-muted">Bonus</dt><dd className="mono text-xl text-heading">+{round(now.bonus)}</dd></div>}
                {result && <div><dt className="text-muted">Total with {finalName}</dt><dd><span className="mono text-xl text-heading">{round(result.score)}</span> <span className="text-muted">/ 100</span></dd></div>}
                {result && <div><dt className="text-muted">Grade</dt><dd><span className="font-serif text-xl text-heading">{result.grade.grade}</span> <span className="text-muted">{result.grade.gp} points</span></dd></div>}
              </dl>
              {unmet && <p className="mt-3 text-sm text-ink">Some course requirements are not met yet. Check the rules below.</p>}
              {result && !result.conditional && inPlan && degreePlanReady && (
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <button type="button" onClick={() => void toPlan(result.grade.grade)} className="min-h-10 rounded-full border border-line px-4 hover:border-accent hover:text-accent">Use this grade in my degree plan</button>
                  <span role="status" className="text-muted">{planned.key === key && planned.text}</span>
                  {planned.key === key && planned.text && <button type="button" onClick={onPlan} className="py-1.5 text-accent hover:underline">Open degree plan</button>}
                </div>
              )}
              <h3 className="mt-5 text-base">{finalName} score you need</h3>
              {blank && <p className="mt-1 text-xs text-muted">Blank marks count as 0.</p>}
              <ul className="mt-1 text-sm">
                {targets.map((band) => (
                  <li key={band.grade} className={`flex justify-between gap-4 border-b border-line py-1.5 ${result?.grade.grade === band.grade ? "font-medium text-accent" : ""}`}>
                    <span>{band.grade} <span className="text-muted">· {band.min}+</span></span>
                    <span className={band.need === null ? "text-muted" : "mono"}>{band.need === null ? "Not reachable" : `${band.need} or more`}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-5 text-muted">{hasBonus ? `Bonus marks count only if you reach ${file.pass_mark} without them. ` : ""}An estimate, not an official result. It assumes you meet attendance and the other rules.</p>
            </>
          )}
          <details className="mt-3 border-t border-line pt-2 text-sm">
            <summary className="cursor-pointer py-1 font-medium">Formula and course rules</summary>
            {result && result.gates.length > 0 && <ul className="mt-2 space-y-1">{result.gates.map((gate) => <li key={gate.label}><strong className={gate.ok ? "text-good" : "text-ink"}>{gate.ok ? "Met" : "Not met"}</strong> · {gate.label}</li>)}</ul>}
            <code className="mono mt-2 block break-words text-xs">T = {course.formula}{course.bonusFormula && ` + ${course.bonusFormula} (bonus)`}</code>
            {course.notes?.length ? <ul className="mt-2 list-disc space-y-1 pl-4 text-muted">{course.notes.map((note) => <li key={note}>{note}</li>)}</ul> : null}
          </details>
        </section>
      </div>

      {docs.length > 0 && (
        <details className="panel px-4 py-3 sm:px-5">
          <summary className="cursor-pointer text-sm font-medium">Grading documents of older terms</summary>
          <p className="mt-2 text-sm text-muted">This page uses the {file.term} rules. Repeating or improving a course from an older term? Check that term&apos;s document.</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {docs.map((doc) => <li key={doc.term}><a href={doc.url} target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-3 text-sm hover:border-accent hover:text-accent">{doc.term}{doc.note && <span className="text-xs text-muted">{doc.note}</span>}</a></li>)}
          </ul>
        </details>
      )}
    </div>
  );
}
