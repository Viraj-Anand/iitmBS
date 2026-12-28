"use client";

import Link from "next/link";
import { PageHeading } from "./page-heading";
import { SeekLink } from "./seek-link";
import { noteUrl } from "./notes/use-last-read";
import { useEffect, useMemo, useState } from "react";
import { indexText, matchesQuery } from "@/lib/search";
import { decodeText } from "@/lib/utils";
import type { CatalogGroup, CatalogSection, CourseSummary } from "@/lib/types";

const STORE = "companion-catalog-view";

type Level = { id: string; name: string; hashes: string[]; columns?: { id?: string; title?: string; groups: CatalogGroup[] }[]; groups?: CatalogGroup[] };

/** Foundation courses side by side: each course on the left leads to the one beside it. */
const FOUNDATION: [string[], string[]] = [["MA1002", "HS1001", "MA1001", "CS1001"], ["MA1004", "HS1002", "MA1003", "CS1002"]];
const NAMES: Record<string, string> = { foundation: "Foundation", bsc: "BSc degree", bs: "BS degree", pgd: "PG diploma", mtech: "MTech" };

/** Foundation and Diploma have two fixed columns. Every other level is a list of groups, each as wide as the page. */
function buildLevels(sections: CatalogSection[], away: Record<string, string>): Level[] {
  const levels: Level[] = [];
  const diploma = sections.filter((section) => section.id.startsWith("diploma-"));
  sections.forEach((section) => {
    const name = NAMES[section.id] || section.title;
    if (diploma.includes(section)) {
      if (section !== diploma[0]) return;
      levels.push({ id: "diploma", name: "Diploma", hashes: ["diploma", ...diploma.map((part) => part.id)], columns: diploma.map((part) => ({ id: part.id, title: part.title.replace(/^Diploma in /, ""), groups: part.groups })) });
    } else if (section.id === "foundation") {
      const all = section.groups.flatMap((group) => group.codes), known = FOUNDATION.flat(), rest = all.filter((code) => !known.includes(code));
      levels.push({ id: section.id, name, hashes: [section.id], columns: FOUNDATION.map((codes, k) => ({ groups: [{ title: null, codes: [...codes.filter((code) => all.includes(code)), ...(k ? [] : rest)] }] })) });
    } else {
      // Courses that run this term come first.
      levels.push({ id: section.id, name, hashes: [section.id], groups: section.groups.map((group) => ({ ...group, codes: [...group.codes].sort((a, b) => Number(!!away[a]) - Number(!!away[b])) })) });
    }
  });
  return levels;
}

const PILL = "inline-flex min-h-9 items-center rounded-full border border-line bg-surface px-3 text-xs text-ink hover:border-accent hover:text-accent";

/** By course code. away: why a course cannot be taken this term. notes: folder of its interactive notes. pyqs: courses with past papers. */
export function CourseCatalog({ sections, summaries, away, notes, pyqs }: { sections: CatalogSection[]; summaries: CourseSummary[]; away: Record<string, string>; notes: Record<string, string>; pyqs: string[] }) {
  const levels = useMemo(() => buildLevels(sections, away), [sections, away]);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(levels[0].id);
  const [restoreY, setRestoreY] = useState<number | null>(null);

  // Coming back from a course: the same level, the same search, the same spot.
  useEffect(() => {
    if (window.location.hash) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) || "null") as { open: string | null; q: string; y: number } | null;
      const level = levels.find((item) => item.hashes.includes(saved?.open || ""));
      if (!saved || !level) return;
      setOpen(level.id);
      setQ(saved.q || "");
      setRestoreY(saved.y || 0);
    } catch { /* ignore */ }
  }, [levels]);
  useEffect(() => {
    if (restoreY == null) return;
    requestAnimationFrame(() => window.scrollTo(0, restoreY));
    setRestoreY(null);
  }, [restoreY]);
  function remember() {
    try { sessionStorage.setItem(STORE, JSON.stringify({ open, q, y: window.scrollY })); } catch { /* ignore */ }
  }

  useEffect(() => {
    function openFromHash() {
      const id = window.location.hash.slice(1);
      const level = levels.find((item) => item.hashes.includes(id));
      if (!level) return;
      setQ("");
      setOpen(level.id);
      if (level.id !== id) requestAnimationFrame(() => { if (window.innerWidth < 768) document.getElementById(id)?.scrollIntoView({ block: "start" }); });
    }

    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [levels]);

  function choose(id: string) {
    setOpen(id);
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  const byCode = useMemo(() => Object.fromEntries(summaries.map((course) => [course.code, course])) as Record<string, CourseSummary>, [summaries]);

  const searching = !!q.trim();
  const hits = searching ? levels.map((level) => ({
    name: level.name,
    codes: (level.columns || [{ title: "", groups: level.groups || [] }]).flatMap((column) => column.groups.flatMap((group) => group.codes.filter((code) => {
      const course = byCode[code];
      return course && matchesQuery(q, indexText(`${course.code} ${decodeText(course.title)} ${course.program}`, `${level.name} ${column.title || ""} ${group.title || ""}`));
    }))),
  })).filter((level) => level.codes.length) : [];
  const current = levels.find((level) => level.id === open) || levels[0];

  const rows = (codes: string[], wide = false) => (
    <ul className={`-mb-px grid ${wide ? "md:grid-cols-2" : ""}`}>
      {codes.filter((code) => byCode[code]).map((code) => {
        const course = byCode[code];
        return (
          <li key={code} className={`border-b border-line hover:bg-hover xl:flex xl:items-center xl:gap-3 xl:pr-4 ${wide ? "md:odd:border-r md:last:odd:col-span-2 md:last:odd:border-r-0" : ""}`}>
            <Link href={`/courses/${course.stem}`} onClick={remember} className="group flex min-h-14 min-w-0 flex-1 items-center gap-4 px-5 py-3 xl:pr-0">
              <span className="mono w-[4.25rem] shrink-0 text-xs text-accent">{course.code}<span className="mt-0.5 block text-muted">{course.credits} cr</span></span>
              <span className="min-w-0 flex-1 leading-snug">
                <span className={`group-hover:text-accent ${away[code] ? "text-muted" : "text-ink"}`}>{decodeText(course.title)}</span>
                {away[code] && <span className="block text-xs text-muted">{away[code]}</span>}
              </span>
            </Link>
            {(notes[code] || pyqs.includes(code) || course.seek) && (
              <span className="flex shrink-0 gap-2 pb-3 pl-[6.5rem] xl:grid xl:grid-cols-[3.75rem_3.5rem_4.5rem] xl:justify-items-end xl:pb-0 xl:pl-0">
                {notes[code] && <a href={noteUrl(notes[code])} onClick={remember} aria-label={`${code} notes`} className={`${PILL} xl:col-start-1`}>Notes</a>}
                {pyqs.includes(code) && <Link href={`/courses/${course.stem}#pyq`} onClick={remember} aria-label={`${code} past papers`} className={`${PILL} xl:col-start-2`}>PYQs</Link>}
                <SeekLink href={course.seek} code={course.code} className="xl:col-start-3" />
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div>
      <PageHeading title="Courses" description="Choose a level, then a course." actions={
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search courses" placeholder="Search a course, try maths, MLT, databases" className="h-11 w-full max-w-md border border-line bg-surface px-4 text-sm shadow-sm" />
      } />

      {searching ? (
        <div className="space-y-4" role="status">
          {!hits.length && <p className="panel px-5 py-4 text-sm text-muted">No courses match your search.</p>}
          {hits.map((level) => (
            <section key={level.name} className="panel overflow-hidden">
              <h2 className="border-b border-line px-5 py-3 text-lg">{level.name}</h2>
              {rows(level.codes, true)}
            </section>
          ))}
        </div>
      ) : (
        <>
          <nav aria-label="Levels" className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <div className="flex w-max gap-2">
              {levels.map((level) => (
                <button key={level.id} type="button" aria-pressed={level.id === current.id} onClick={() => choose(level.id)}
                  className={`min-h-11 whitespace-nowrap rounded-full border px-4 text-sm ${level.id === current.id ? "border-accent bg-accent text-on-accent" : "border-line bg-surface text-ink hover:border-accent hover:text-accent"}`}>
                  {level.name}
                </button>
              ))}
            </div>
          </nav>
          {current.groups ? (
            <div className="mt-5 grid gap-6">
              {current.groups.map((group) => (
                <section key={group.title || current.id}>
                  {group.title && <h2 className="mb-2.5 text-xl">{group.title}</h2>}
                  <div className="panel overflow-hidden">{rows(group.codes, true)}</div>
                </section>
              ))}
            </div>
          ) : (
            <div className="mt-5 grid items-start gap-4 md:grid-cols-2">
              {current.columns?.map((column, k) => (
                <div key={`${current.id}-${k}`} id={column.id} className="grid min-w-0 scroll-mt-24 gap-4">
                  {column.title && <h2 className="text-xl">{column.title}</h2>}
                  {column.groups.map((group) => (
                    <section key={group.title || group.codes[0]} className="panel overflow-hidden">
                      {group.title && <h3 className="border-b border-line px-5 py-3 text-sm text-muted">{group.title}</h3>}
                      {rows(group.codes)}
                    </section>
                  ))}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
