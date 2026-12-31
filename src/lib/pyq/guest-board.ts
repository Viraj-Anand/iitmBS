import type { SupabaseClient } from "@supabase/supabase-js";
import { visitorId } from "@/lib/visitor";
import { OWNER, readLocal } from "./sync";

const SHARED = "companion-guest-shared";
const HIDDEN = "companion-guest-hidden";

export function guestHidden() {
  try { return localStorage.getItem(HIDDEN) === "1"; } catch { return false; }
}

/** Marks that this browser holds for the leaderboard, when nobody is signed in. */
export function guestHasScores() {
  try { return !localStorage.getItem(OWNER) && Object.values(readLocal().best).some((best) => best.earned > 0); } catch { return false; }
}

/**
 * Keeps this browser's guest entry on the leaderboard right: sends new best scores while nobody is signed in,
 * and removes the entry after signing in, because the same marks then count for the account.
 */
export async function syncGuestScores(client: SupabaseClient | null, signedIn: boolean) {
  const visitor = visitorId();
  if (!client || !visitor) return;
  try {
    const shared = localStorage.getItem(SHARED);
    if (signedIn || guestHidden() || localStorage.getItem(OWNER)) {
      if (shared === null) return;
      const { error } = await client.rpc("forget_guest_scores", { p_visitor: visitor });
      if (!error) localStorage.removeItem(SHARED);
      return;
    }
    if (!guestHasScores()) return;
    const best = JSON.stringify(readLocal().best);
    if (best === shared) return;
    const { data, error } = await client.rpc("save_guest_scores", { p_visitor: visitor, p_best: JSON.parse(best) });
    if (!error && data) localStorage.setItem(SHARED, best);
  } catch { /* the next visit tries again */ }
}

export function setGuestHidden(client: SupabaseClient | null, hidden: boolean) {
  try { if (hidden) localStorage.setItem(HIDDEN, "1"); else localStorage.removeItem(HIDDEN); } catch { /* ignore */ }
  return syncGuestScores(client, false);
}
