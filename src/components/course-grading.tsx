import type { CourseGrading, WeightRow } from "@/lib/grade-weights";
import { TermSource } from "./page-heading";

function Rows({ rows }: { rows: WeightRow[] }) {
  return <>{rows.map((row) => <li key={row.label} className="flex justify-between gap-3 py-1"><span>{row.label}</span><span className="shrink-0">{row.weight}%</span></li>)}</>;
}

/** Course page, Dashboard tab, beside the weeks: what counts how much. The rules are folded away. */
export function CourseGradingList({ grading }: { grading: CourseGrading }) {
  const { common, ways, bonus, rules, bands, term, url, older } = grading;
  const hints = [...common, ...ways.flat()].filter((row, i, all) => row.hint && all.findIndex((other) => other.label === row.label) === i);
  return (
    <section aria-labelledby="grading-title">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
        <h2 id="grading-title" className="text-lg">Grading</h2>
        <TermSource term={term} href={url} label="IITM grading document" />
      </div>
      <ul className="mt-2 text-sm text-ink"><Rows rows={common} /></ul>
      {ways.length > 1 && (
        <div className="mt-1 text-sm text-ink">
          <p className="text-xs text-muted">{common.length ? "Plus the higher of these" : "The higher of these counts"}</p>
          {ways.map((rows, i) => <ul key={i} aria-label={`Way ${i + 1}`} className="mt-1.5 border-l-2 border-line pl-3"><Rows rows={rows} /></ul>)}
        </div>
      )}
      {bonus.length > 0 && <p className="mt-1.5 text-xs text-muted">Bonus: {bonus.join("; ")}</p>}
      <details className="mt-2 text-sm">
        <summary className="cursor-pointer py-1 text-accent">Rules and grade marks</summary>
        <p className="mt-1 text-xs leading-5 text-ink">{bands.map((band) => `${band.grade} ${band.min}+`).join(" · ")}</p>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-5 text-ink marker:text-muted">
          {hints.map((row) => <li key={row.label}>{row.label}: {row.hint}.</li>)}
          {rules.map((rule) => <li key={rule}>{rule}</li>)}
        </ul>
      </details>
      <p className="mt-2 text-xs leading-5 text-muted">
        <strong className="font-medium text-ink">Disclaimer:</strong> {older ? `These are the ${term} rules, as the current document does not list this course. ` : ""}Student-made summary. It can have mistakes and rules can change, so check the official document.
      </p>
    </section>
  );
}
