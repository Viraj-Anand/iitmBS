"use client";

import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AvatarIcon } from "./avatar";
import { BUILTIN_AVATARS, type Avatar } from "@/lib/avatars";

/** Pick a built-in avatar, or fall back to initials. Saves straight away. */
export function AvatarPicker({ client, name, avatar, onChange }: { client: SupabaseClient | null; name: string; avatar: Avatar | null; onChange: (avatar: Avatar) => void }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function choose(kind: "initials" | "builtin", key: string | null) {
    if (!client || busy) return;
    setBusy(key ?? "initials"); setError("");
    const { error: failure } = await client.rpc("set_avatar", { p_kind: kind, p_key: key });
    setBusy(null);
    if (failure) { setError(failure.message); return; }
    onChange({ kind, key });
  }

  const current = avatar?.kind === "builtin" ? avatar.key : null;
  return (
    <div>
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Choose an avatar">
        <button type="button" role="radio" aria-checked={!current} disabled={busy === "initials"} onClick={() => void choose("initials", null)}
          className={`rounded-xl border p-1.5 ${!current ? "border-accent ring-1 ring-accent" : "border-line hover:bg-hover"}`} title="Your initials">
          <AvatarIcon name={name} size={40} />
        </button>
        {BUILTIN_AVATARS.map((key) => (
          <button key={key} type="button" role="radio" aria-checked={current === key} disabled={busy === key} onClick={() => void choose("builtin", key)}
            className={`rounded-xl border p-1.5 ${current === key ? "border-accent ring-1 ring-accent" : "border-line hover:bg-hover"}`} title={key}>
            <AvatarIcon avatar={{ kind: "builtin", key }} name={key} size={40} />
          </button>
        ))}
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-amber-500">{error}</p>}
      <p className="mt-2 text-xs text-muted">Shown on the PYQ leaderboard, in student chat, and here. A photo you upload yourself is coming soon.</p>
    </div>
  );
}
