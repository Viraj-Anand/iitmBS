"use client";

import { useEffect, useState } from "react";
import { useCompanion } from "@/components/companion-provider";
import { guestHidden, setGuestHidden } from "@/lib/pyq/guest-board";
import { PracticeDialog } from "./practice-dialogs";

const ASKED = "companion-board-asked";

/** Asked once, when the first paper is opened: the name to show on the leaderboard. Anyone can go on without one. */
export function LeaderboardAsk() {
  const { user, client, ready, enabled, signIn } = useCompanion();
  const [ask, setAsk] = useState<"name" | "guest" | null>(null);
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const userId = user?.id;

  useEffect(() => {
    if (!enabled || !ready || !client) return;
    let asked: string | null = null;
    try { asked = localStorage.getItem(ASKED); } catch { return; }
    if (asked === (userId || "guest")) return;
    if (!userId) { if (!guestHidden()) setAsk("guest"); return; }
    let stop = false;
    void Promise.all([
      client.from("profiles").select("leaderboard_name, leaderboard_hidden").eq("id", userId).maybeSingle(),
      client.rpc("chat_me"),
    ]).then(([profile, chat]) => {
      if (stop || !profile.data) return;
      if (profile.data.leaderboard_name || profile.data.leaderboard_hidden) { remember(userId); return; }
      setName((chat.data as { name?: string } | null)?.name || "");
      setAsk("name");
    });
    return () => { stop = true; };
  }, [enabled, ready, client, userId]);

  function remember(who: string) { try { localStorage.setItem(ASKED, who); } catch { /* asked again next time */ } }
  function close() {
    if (ask) remember(userId || "guest");
    setAsk(null);
  }

  const typed = name.trim().replace(/\s+/g, " ");
  async function save() {
    if (!client || !userId || !typed) return;
    setSaving(true);
    setError("");
    const { error: failed } = await client.from("profiles").update({ leaderboard_name: typed }).eq("id", userId);
    setSaving(false);
    if (failed) setError(failed.code === "P0001" ? failed.message : "Could not save. Try again.");
    else close();
  }

  const plain = "min-h-11 rounded-full border border-line px-4 text-sm hover:bg-hover", filled = "min-h-11 rounded-full bg-accent px-4 text-sm text-on-accent disabled:opacity-50";
  // Letters typed here must not reach the paper's keyboard shortcuts.
  return (
    <div onKeyDown={(event) => event.stopPropagation()}>
    <PracticeDialog open={ask !== null} title={ask === "guest" ? "You are practising as a guest" : "Choose your leaderboard name"} onClose={close}>
      {ask === "guest" ? (
        <>
          <p className="mt-2 text-sm text-muted">When you submit a paper, your marks appear on the leaderboard as &quot;Guest&quot; and a code. Sign in to use your own name and keep your progress on every device.</p>
          <div className="mt-5 flex flex-wrap justify-end gap-2">
            <button type="button" className={plain} onClick={close}>Continue as guest</button>
            <button type="button" className={filled} onClick={() => { close(); signIn(); }}>Sign in</button>
          </div>
          <button type="button" className="mt-3 min-h-8 text-sm text-muted underline underline-offset-2 hover:text-ink" onClick={() => { void setGuestHidden(client, true); close(); }}>Keep me off the leaderboard</button>
        </>
      ) : (
        <form onSubmit={(event) => { event.preventDefault(); void save(); }}>
          <p className="mt-2 text-sm text-muted">Everyone can see it next to your marks. If you skip this, you appear as &quot;Student&quot; and a code. You can change it later on the Leaderboard page.</p>
          <input autoFocus value={name} onChange={(event) => { setName(event.target.value); setError(""); }} maxLength={24} aria-label="Leaderboard name" aria-describedby="leaderboard-ask-error" autoComplete="off" placeholder="3 to 24 letters or digits" className="mt-4 min-h-11 w-full rounded-full border border-line bg-canvas px-4 text-base" />
          <p id="leaderboard-ask-error" role="alert" className="mt-1.5 min-h-5 text-sm text-accent">{error}</p>
          <div className="mt-2 flex flex-wrap justify-end gap-2">
            <button type="button" className={plain} onClick={close}>Skip</button>
            <button disabled={saving || typed.length < 3} className={filled}>Save name</button>
          </div>
        </form>
      )}
    </PracticeDialog>
    </div>
  );
}
