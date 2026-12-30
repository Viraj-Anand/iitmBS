"use client";

import { useCallback, useEffect, useState } from "react";
import { useCompanion } from "@/components/companion-provider";

const SEEN = "iitmbs-updates-seen";
const FRESH_DAYS = 14;

/** Dates (yyyy-mm-dd) of site updates that are still fresh and newer than the last one this browser has seen. */
export function freshUpdates(dates: string[], seen: string | null) {
  const cutoff = new Date(Date.now() - FRESH_DAYS * 864e5).toISOString().slice(0, 10);
  return dates.filter((date) => date >= cutoff && (!seen || date > seen));
}

/** Unread notifications for the signed-in person, plus site updates they have not looked at yet. */
export function useInbox(recentUpdateDates: string[] = []) {
  const { client, user } = useCompanion();
  const [unread, setUnread] = useState(0);
  const [seen, setSeen] = useState<string | null | undefined>(undefined);
  const owner = user?.id;
  const latest = recentUpdateDates.reduce((a, b) => (a > b ? a : b), "");

  useEffect(() => {
    try {
      let value = localStorage.getItem(SEEN);
      // A first visit counts everything so far as seen: the badge is for what is added after that.
      if (!value && latest) { value = latest; localStorage.setItem(SEEN, value); }
      setSeen(value);
    } catch { setSeen(null); }
    const sync = () => { try { setSeen(localStorage.getItem(SEEN)); } catch { /* keep what we have */ } };
    window.addEventListener("companion-updates-seen", sync);
    return () => window.removeEventListener("companion-updates-seen", sync);
  }, [latest]);

  const refresh = useCallback(async () => {
    if (!client || !owner) { setUnread(0); return; }
    const { data, error } = await client.rpc("my_unread_count");
    // Before the migration is applied the function is missing: show no badge instead of an error.
    setUnread(error || typeof data !== "number" ? 0 : data);
  }, [client, owner]);

  useEffect(() => {
    void refresh();
    if (!owner) return;
    const timer = window.setInterval(() => { if (document.visibilityState === "visible") void refresh(); }, 60000);
    const wake = () => { if (document.visibilityState === "visible") void refresh(); };
    window.addEventListener("companion-inbox", wake);
    document.addEventListener("visibilitychange", wake);
    return () => { window.clearInterval(timer); window.removeEventListener("companion-inbox", wake); document.removeEventListener("visibilitychange", wake); };
  }, [owner, refresh]);

  const fresh = seen === undefined ? [] : freshUpdates(recentUpdateDates, seen);
  const markUpdatesSeen = useCallback((latest: string) => {
    try { localStorage.setItem(SEEN, latest); } catch { /* seen only until the page closes */ }
    setSeen(latest);
    window.dispatchEvent(new Event("companion-updates-seen"));
  }, []);
  return { unread, newUpdates: fresh.length, total: unread + fresh.length, refresh, seen: seen ?? null, markUpdatesSeen };
}
