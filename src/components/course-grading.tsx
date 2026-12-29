import type { CourseGrading, WeightRow } from "@/lib/grade-weights";

function Rows({ rows }: { rows: WeightRow[] }) {
  return (
    <ul className="space-y-3 text-sm">
      {rows.map((row) => (
        <li key={row.label}>
          <span className="flex items-baseline justify-between gap-4"><span className="text-ink">{row.label}</span><span className="mono shrink-0 text-heading">{row.weight}%</span></span>
          <span aria-hidden="true" className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line"><span className="block h-full rounded-full bg-accent" style={{ width: `${Math.min(100, row.weight)}%` }} /></span>
          {row.hint && <span className="mt-1 block text-xs leading-5 text-muted">{row.hint}</span>}
        </li>
      ))}
    </ul>
  );
}

/** Course page, Dashboard tab: what counts how much, the rules to pass, and where the rules come from. */
export function CourseGradingPanel({ grading, code }: { grading: CourseGrading; code: string }) {
  const { common, ways, bonus, rules, bands, term, url, older } = grading;
  return (
    <section id="grading" aria-labelledby="grading-title" className="panel mt-4 min-w-0 p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="grading-title" className="text-2xl">Grading</h2>
        <a href={`/tools/calculator/#${code.toLowerCase()}`} className="-my-1.5 py-1.5 text-sm text-accent underline-offset-4 hover:underline">Calculate your grade</a>
      </div>
      <div className={`mt-4 grid gap-x-10 gap-y-6 ${rules.length ? "lg:grid-cols-2" : ""}`}>
        <div className="min-w-0">
          {common.length > 0 && <Rows rows={common} />}
          {ways.length > 1 && (
            <div className={common.length ? "mt-5" : ""}>
              <p className="text-sm text-muted">{common.length ? "The rest is" : "The score is"} counted in both ways and the higher one is used:</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ways.map((rows, i) => <div key={i} className="rounded-xl border border-line p-3"><Rows rows={rows} /></div>)}
              </div>
            </div>
          )}
          {bonus.length > 0 && <p className="mt-4 text-sm text-muted">Bonus: {bonus.join("; ")}.</p>}
        </div>
        {rules.length > 0 && (
          <div className="min-w-0">
            <h3 className="text-base">Rules</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-6 text-ink marker:text-muted">{rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
          </div>
        )}
      </div>
      <dl aria-label="Score needed for each grade" className="mt-5 flex flex-wrap gap-2 text-sm">
        {bands.map((band) => <div key={band.grade} className="flex items-baseline gap-1.5 rounded-full border border-line px-3 py-1"><dt className="font-medium text-heading">{band.grade}</dt><dd className="text-muted">{band.min}+</dd></div>)}
      </dl>
      <p className="mt-5 border-t border-line pt-4 text-xs leading-5 text-muted">
        <strong className="font-medium text-ink">Disclaimer:</strong> This is a student-made summary, not an official IITM page. {older
          ? `The current grading document does not list this course, so these are the ${term} rules and they may have changed.`
          : `It follows the ${term} rules, which can change during the term or in the next one.`} It may contain mistakes. Always check the <a href={url} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">official grading document, {term}</a> and the announcements of your course.
      </p>
    </section>
  );
}
