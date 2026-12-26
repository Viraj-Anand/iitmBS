"use client";

const button = "rounded-lg border border-line px-3 py-1.5 text-sm hover:bg-hover disabled:opacity-50";

/** Previous and Next under a list that is shown a few rows at a time. Hidden when everything fits. */
export function Pager({ page, size, total, onPage }: { page: number; size: number; total: number; onPage: (page: number) => void }) {
  if (total <= size) return null;
  const first = page * size;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
      <button type="button" className={button} disabled={page === 0} onClick={() => onPage(page - 1)}>Previous</button>
      <span className="text-muted" role="status">{first + 1} to {Math.min(first + size, total)} of {total}</span>
      <button type="button" className={button} disabled={first + size >= total} onClick={() => onPage(page + 1)}>Next</button>
    </div>
  );
}

/** The page to show when the list may have become shorter. */
export function clampPage(page: number, size: number, total: number) {
  return Math.min(page, Math.max(0, Math.ceil(total / size) - 1));
}
