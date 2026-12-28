"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, PencilLine, Play, Sparkles } from "lucide-react";
import { shortDate, shortRange } from "@/lib/assessments";
import type { NoteSet } from "@/lib/notes";
import type { Course, FlatLecture } from "@/lib/types";
import { decodeText } from "@/lib/utils";
import { AiExplain } from "./ai-explain";
import { useCompanion } from "./companion-provider";
import { noteUrl, useLastRead } from "./notes/use-last-read";
import { useQuizProgress, weekQuizTotal } from "./notes/use-quiz-progress";
import { useStudyTime } from "./notes/use-study-time";
import { TermSource } from "./page-heading";

type Cal = { held?: boolean; weeks?: string; mode?: string } | undefined;
const PILL = "relative z-10 inline-flex min-h-9 items-center rounded-full border border-line bg-surface px-3 text-xs text-ink hover:border-accent hover:text-accent";
const SOLID = "inline-flex min-h-10 items-center rounded-full bg-accent px-5 text-sm text-on-accent after:absolute after:inset-0 after:rounded-[18px] after:content-['']";

/** One of the ways to go on: the whole card opens the main link, the small links stay on top of it. */
function StepCard({ icon, label, title, children, action, links }: { icon: ReactNode; label: string; title: string; children?: ReactNode; action: ReactNode; links?: ReactNode }) {
  return (
    <section className="panel relative flex min-w-0 flex-col p-5 transition-colors hover:border-accent">
      <p className="flex items-center gap-2 text-xs text-muted"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">{icon}</span>{label}</p>
      <h2 className="mt-3 text-xl leading-snug">{title}</h2>
      {children}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">{action}{links}</div>
    </section>
  );
}

/** First sentence of a syllabus week, short enough for one row. */
function short(text = "") {
  const first = decodeText(text).split(/[;.]\s/)[0].replace(/[;.]$/, "").trim();
  return first.length > 90 ? `${first.slice(0, 88).replace(/\s+\S*$/, "")} …` : first;
}

/** Course page, Dashboard tab: where to go on, every week with its lectures, notes and past questions, and the facts beside it. */
export function CourseOverview({ course, flat, notes, topics, questionWeeks, hasPapers, calendar, examDates, oppes, termName, examSource, gradingDoc, today, next, started, actions, rating, onLecture, onSection }: {
  course: Course;
  flat: FlatLecture[];
  notes: NoteSet | null;
  topics: Record<string, string>;
  questionWeeks: string[];
  hasPapers: boolean;
  calendar: { quiz1?: Cal; quiz2?: Cal; endterm?: Cal } | null;
  examDates?: Record<string, string>;
  oppes: { date: string; end?: string; label: string }[];
  termName: string;
  examSource: string;
  gradingDoc: string;
  today: string;
  next?: FlatLecture;
  started: boolean;
  actions: ReactNode;
  rating: ReactNode;
  onLecture: (index: number) => void;
  onSection: (id: string) => void;
}) {
  const { isDone, watchedCount, client, user } = useCompanion();
  const [asking, setAsking] = useState(false);
  const at = useLastRead(useMemo(() => (notes ? [notes] : []), [notes]))[notes?.slug || ""];
  const quizSolved = useQuizProgress(notes?.key || "", notes?.chapters || []);
  const readSeconds = useStudyTime(notes?.key || "", course.code, notes?.chapters || [], client, user?.id);
  const done = watchedCount(course.code, flat.map((row) => row.key));
  const percent = flat.length ? Math.round((done / flat.length) * 100) : 0;
  const code = course.code.toLowerCase();

  const exams = [
    ...([["quiz1", "Quiz 1"], ["quiz2", "Quiz 2"], ["endterm", "End term exam"]] as const).map(([key, label]) => {
      const part = calendar?.[key], date = examDates?.[key] || "";
      return { key: key as string, label, date, last: part?.held ? date : "", weeks: part?.held ? part.weeks : "", when: part?.held ? (date ? shortDate(date) : part.mode) : "Not held" };
    }),
    ...oppes.map((item) => ({ key: `oppe-${item.date}`, label: item.label, date: item.date, last: item.end || item.date, weeks: "", when: shortRange(item) })),
  ].sort((a, b) => a.date.localeCompare(b.date));
  const nextExam = calendar && today ? exams.find((row) => row.last && row.last >= today) : undefined;
  const days = nextExam ? Math.round((Date.parse(nextExam.date) - Date.parse(today)) / 86400000) : 0;

  const facts = [
    /announced/i.test(course.instructor || "") ? "" : decodeText(course.instructor || ""), course.program, `${course.credits} ${Number(course.credits) === 1 ? "credit" : "credits"}`,
  ].filter(Boolean);
  const weeks = course.weeks_data.map((week, wi) => ({ week, wi, rows: flat.filter((row) => row.wi === wi), num: /^week\s*(\d+)/i.exec(week.w)?.[1] || "" })).filter((row) => row.rows.length);
  const syllabus = new Map((course.syllabus?.weeks_text || []).map((item) => [/\d+/.exec(item.label)?.[0] || "", item.text]));
  const cheats = notes?.pages?.find((page) => page.slug === "cheat-all");

  return (
    <div>
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div className="min-w-0 max-w-3xl">
          <p className="mono text-sm text-accent">{course.code}</p>
          <h1 className="mt-1 text-3xl leading-tight sm:text-4xl">{decodeText(course.title)}</h1>
          <p className="mt-2 text-sm text-muted">{facts.join(" · ")}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>
        </div>
        {nextExam && (
          <div className="min-w-[13rem] border-l-2 border-accent pl-4">
            <p className="text-xs text-muted">Next exam</p>
            <p className="font-serif text-xl text-heading">{nextExam.label}</p>
            <p className="text-sm text-ink">{nextExam.when}{days > 0 ? `, in ${days} ${days === 1 ? "day" : "days"}` : days === 0 ? ", today" : ", running now"}</p>
            {nextExam.key.startsWith("oppe-") && <p className="text-xs text-muted">Check your slot.</p>}
          </div>
        )}
      </header>

      <div className={`mt-7 grid gap-4 ${notes || hasPapers ? "md:grid-cols-2" : ""} ${notes && hasPapers ? "xl:grid-cols-3" : ""}`}>
        <StepCard
          icon={<Play aria-hidden="true" className="size-4" />}
          label={!flat.length ? "Lectures" : next ? (started ? "Next lecture" : "Start here") : "Lectures"}
          title={!flat.length ? "No lecture videos are listed yet" : next ? decodeText(next.t) : "You have watched every lecture"}
          action={next ? <button type="button" className={SOLID} onClick={() => onLecture(flat.indexOf(next))}>{started ? "Resume" : "Start lectures"}</button> : flat.length ? <button type="button" className={SOLID} onClick={() => onLecture(0)}>Watch again</button> : null}
        >
          {next && <p className="mt-1 text-sm text-muted">{next.week}</p>}
          {done > 0 && (
            <div className="mt-3 flex items-center gap-3">
              <div className="bar-track flex-1"><div className="bar-fill" style={{ width: `${percent}%` }} /></div>
              <span className="mono text-xs text-muted">{percent}%</span>
            </div>
          )}
        </StepCard>
        {notes && (
          <StepCard
            icon={<BookOpen aria-hidden="true" className="size-4" />}
            label={at ? "Continue reading" : "Notes"}
            title={at ? at.title : "Interactive notes"}
            action={<a href={at ? noteUrl(notes.slug, at.page, at.place) : noteUrl(notes.slug)} className={SOLID}>{at ? "Resume" : "Start"}</a>}
            links={<>
              {at && <a href={noteUrl(notes.slug, at.page)} className={PILL}>Start</a>}
              {notes.pages?.length
                ? notes.pages.map((page) => <a key={page.slug} href={noteUrl(notes.slug, page.slug)} className={PILL}>{page.title}</a>)
                : notes.chapters.some((c) => c.cheat) && <a href={noteUrl(notes.slug, "cheat-all")} className={PILL}>Cheat sheets</a>}
            </>}
          >
            {!at && <p className="mt-1 text-sm leading-6 text-muted">{notes.line}</p>}
          </StepCard>
        )}
        {hasPapers && (
          <StepCard
            icon={<PencilLine aria-hidden="true" className="size-4" />}
            label="Past questions"
            title={questionWeeks.length ? "Practise week by week" : "Practise with past papers"}
            action={questionWeeks.length
              ? <Link href={`/practice/?code=${course.code}&exam=weekwise`} className={SOLID}>Practise</Link>
              : <button type="button" className={SOLID} onClick={() => onSection("pyq")}>Open papers</button>}
            links={questionWeeks.length ? <button type="button" className={PILL} onClick={() => onSection("pyq")}>Full papers</button> : null}
          >
            <p className="mt-1 text-sm leading-6 text-muted">{questionWeeks.length ? "Questions from past quizzes and end terms, sorted by topic." : "Past quiz, end term and OPPE papers of this course."}</p>
          </StepCard>
        )}
      </div>

      <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_19rem] xl:items-start">
        {weeks.length > 0 && <section aria-labelledby="weeks-title" className="min-w-0">
          <h2 id="weeks-title" className="text-2xl">{weeks.some((row) => row.num) ? "Week by week" : "Lectures"}</h2>
          <ol className="mt-3 border-t border-line">
            {weeks.map(({ week, wi, rows, num }) => {
              const target = rows.find((row) => !isDone(course.code, row.key)) || rows[0];
              const here = next?.wi === wi && started;
              const chapters = (num && notes?.weeks?.[num]) || [];
              const quiz = weekQuizTotal(chapters, quizSolved);
              // Half the week's bar is reading time (10 minutes fills it), half is questions solved; with no questions, time alone.
              const readMinutes = Math.min(10, Math.round(chapters.reduce((sum, c) => sum + (readSeconds[c.slug] || 0), 0) / 60));
              const timeShare = readMinutes / 10;
              const score = quiz.total > 0 ? 0.5 * timeShare + 0.5 * (quiz.done / quiz.total) : timeShare;
              const topic = num ? topics[num] || short(syllabus.get(num)) || decodeText(rows[0].t) : decodeText(week.w);
              const cheat = chapters.length === 1 && chapters[0].cheat && !cheats ? chapters[0] : null;
              return (
                <li key={week.w + wi} className={`group relative grid gap-x-5 gap-y-3 border-b border-line py-4 pl-3 pr-2 hover:bg-hover sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] sm:items-center ${here ? "bg-accent/5" : ""}`}>
                  {here && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-accent" />}
                  <p className="flex items-baseline gap-2 text-xs text-muted sm:block">{num ? <>Week <span className="font-serif text-2xl leading-none text-heading sm:mt-0.5 sm:block sm:text-3xl">{num}</span></> : null}</p>
                  <div className="min-w-0">
                    <button type="button" onClick={() => onLecture(flat.indexOf(target))} className="text-left text-base font-medium leading-snug text-ink after:absolute after:inset-0 after:content-[''] group-hover:text-accent">
                      <span className="sr-only">Lectures: </span>{topic}
                    </button>
                    {chapters.length > 0 && notes && chapters[0].slug !== `week-${num}` && (
                      <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        <span className="text-muted">Notes</span>
                        {chapters.map((chapter) => <a key={chapter.slug + (chapter.place || "")} href={noteUrl(notes.slug, chapter.slug, chapter.place)} className="relative z-10 text-accent underline-offset-4 hover:underline">{chapter.title}</a>)}
                      </p>
                    )}
                    <span role="img" aria-label={`${Math.round(score * 100)}% of this week`} className="mt-2.5 flex max-w-xs gap-1">
                      {Array.from({ length: 10 }, (_, i) => {
                        const fill = Math.min(1, Math.max(0, score * 10 - i));
                        return <span key={i} className="relative h-1.5 max-w-6 flex-1 overflow-hidden rounded-full bg-line"><span className="absolute inset-y-0 left-0 bg-accent" style={{ width: `${fill * 100}%` }} /></span>;
                      })}
                    </span>
                    {chapters.length > 0 && notes && (
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                        {quiz.total > 0 && (
                          <span className="flex items-center gap-2">
                            <span className="bar-track inline-block h-1.5 w-16 shrink-0 align-middle"><span className="bar-fill block" style={{ width: `${Math.round((quiz.done / quiz.total) * 100)}%` }} /></span>
                            {quiz.done} of {quiz.total} questions solved
                          </span>
                        )}
                        <span>{readMinutes} of 10 min read</span>
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:justify-end">
                    {chapters.length > 0 && notes && chapters[0].slug === `week-${num}` && <a href={noteUrl(notes.slug, chapters[0].slug)} className={PILL}>Notes</a>}
                    {cheat && notes && <a href={noteUrl(notes.slug, `${cheat.slug}-cheat`)} className={PILL}>Cheat sheet</a>}
                    {num && questionWeeks.includes(num) && <Link href={`/practice/session/?paper=week-${code}-${num}`} className={PILL}>Past questions</Link>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>}

        <aside className={`grid gap-8 sm:grid-cols-2 ${weeks.length ? "xl:sticky xl:top-[4rem] xl:grid-cols-1" : "xl:col-span-2"}`}>
          <section>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
              <h2 className="text-lg">Exams</h2>
              <TermSource term={termName} href={examSource} label="IITM academic calendar" />
            </div>
            {calendar ? (
              <ol className="mt-3 border-l border-line text-sm">
                {exams.map((row) => {
                  const past = today && row.last && row.last < today;
                  return (
                    <li key={row.key} className={`relative pb-4 pl-5 last:pb-0 ${past || !row.last ? "text-muted" : "text-ink"}`}>
                      <span aria-hidden="true" className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full ${nextExam?.key === row.key ? "bg-accent ring-4 ring-accent/20" : past ? "bg-muted" : "border border-muted bg-canvas"}`} />
                      <span className="flex justify-between gap-3"><span className={nextExam?.key === row.key ? "font-medium" : ""}>{row.label}</span><span className="shrink-0">{row.when}</span></span>
                      {row.weeks && <span className="block text-xs text-muted">{row.weeks}</span>}
                    </li>
                  );
                })}
              </ol>
            ) : <p className="mt-2 text-sm text-muted">This course is not in the {termName} exam circular.</p>}
            {gradingDoc && calendar && <p className="mt-3 text-xs"><a href={gradingDoc} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">Grading rules, {termName}</a></p>}
          </section>
          <section>
            <h2 className="text-lg">About this course</h2>
            <dl className="mt-2 grid grid-cols-[6.5rem_1fr] gap-y-2 text-sm">
              <dt className="text-muted">Instructor</dt><dd>{decodeText(course.instructor) || "-"}</dd>
              <dt className="text-muted">Prerequisite</dt><dd>{course.prereq ? decodeText(course.prereq) : "None listed"}</dd>
            </dl>
            <div className="mt-3">{rating}</div>
            <button type="button" className="mt-2 min-h-9 text-sm text-accent hover:underline" onClick={() => onSection("syllabus")}>Read the syllabus</button>
          </section>
        </aside>
      </div>

      <div className="mt-8">
        {asking ? <AiExplain course={{ code: course.code, title: course.title, program: course.program }} /> : (
          <button type="button" onClick={() => setAsking(true)} className="flex min-h-12 w-full items-center gap-3 rounded-full border border-line bg-surface px-5 text-left text-sm text-muted hover:border-accent hover:text-ink">
            <Sparkles aria-hidden="true" className="size-4 shrink-0 text-accent" />Ask AI about a concept from this course
          </button>
        )}
      </div>
    </div>
  );
}
