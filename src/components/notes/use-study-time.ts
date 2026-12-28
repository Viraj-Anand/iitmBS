"use client";

import { useEffect, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Seconds of reading per chapter slug: this device's total, or the account's if that is higher.
 * The notes pages write `${key}-time-<slug>` here and send the same total to the account. */
export function useStudyTime(key: string, course: string, chapters: { slug: string }[], client: SupabaseClient | null, userId: string | undefined) {
  const [times, setTimes] = useState<Record<string, number>>({});
  const slugs = chapters.map((c) => c.slug).join(",");
  useEffect(() => {
    let stop = false;
    const read = async () => {
      const found: Record<string, number> = {};
      for (const slug of slugs ? slugs.split(",") : []) {
        try {
          found[slug] = Number(localStorage.getItem(`${key}-time-${slug}`)) || 0;
        } catch { /* storage is off; the account total still counts */ }
      }
      if (client && userId && course) {
        const { data } = await client.rpc("get_notes_study_time", { p_course_code: course });
        for (const row of (data as { chapter_key: string; seconds: number }[] | null) ?? []) {
          const slug = row.chapter_key.slice(course.length + 1);
          found[slug] = Math.max(found[slug] || 0, row.seconds || 0);
        }
      }
      if (!stop) setTimes(found);
    };
    void read();
    window.addEventListener("pageshow", read);
    return () => {
      stop = true;
      window.removeEventListener("pageshow", read);
    };
  }, [key, course, slugs, client, userId]);
  return times;
}
