"use client";

import { useEffect, useState } from "react";

/** A week's chapters, each solved count out of its own nq, read from the same
 * `${key}-solved-<slug>` keys the notes pages themselves write. */
export function useQuizProgress(key: string, chapters: { slug: string; nq?: number }[]) {
  const [solved, setSolved] = useState<Record<string, number>>({});
  const slugs = chapters.map((c) => c.slug).join(",");
  useEffect(() => {
    const read = () => {
      const found: Record<string, number> = {};
      for (const slug of slugs ? slugs.split(",") : []) {
        try {
          const saved = JSON.parse(localStorage.getItem(`${key}-solved-${slug}`) || "[]");
          if (Array.isArray(saved)) found[slug] = saved.length;
        } catch { /* nothing saved, or storage is off */ }
      }
      setSolved(found);
    };
    read();
    window.addEventListener("pageshow", read);
    return () => window.removeEventListener("pageshow", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, slugs]);
  return solved;
}

/** Done/total questions for one week's chapters, from a `useQuizProgress` map. */
export function weekQuizTotal(chapters: { slug: string; nq?: number }[], solved: Record<string, number>) {
  let done = 0, total = 0;
  for (const chapter of chapters) {
    const n = chapter.nq || 0;
    if (!n) continue;
    total += n;
    done += Math.min(solved[chapter.slug] || 0, n);
  }
  return { done, total };
}
