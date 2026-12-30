"use client";

import { useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { RenameUser } from "./rename-user";

type Person = { id: string; display_name: string | null; role: string; is_iitm: boolean; created_at: string };

/** Find a person by name and change how their name is shown. */
export function ModeratePeople({ client }: { client: SupabaseClient | null }) {
  const [query, setQuery] = useState("");
  const [people, setPeople] = useState<Person[] | null>(null);
  const [error, setError] = useState("");
  const [names, setNames] = useState<Record<string, string>>({});
  async function search(event: React.FormEvent) {
    event.preventDefault();
    if (!client) return;
    setError("");
    const { data, error: failure } = await client.rpc("moderate_find_users", { p_query: query });
    if (failure) { setError(failure.message); setPeople(null); return; }
    setPeople(data as Person[]);
  }
  return (
    <section className="panel mt-5 min-w-0 p-5" aria-labelledby="people">
      <h2 id="people" className="text-xl">People</h2>
      <p className="mt-1 text-sm text-muted">Search by display name. Changing a name notifies the person in their account.</p>
      <form onSubmit={search} className="mt-3 flex flex-wrap gap-2">
        <input value={query} onChange={(event) => setQuery(event.target.value)} minLength={2} placeholder="Part of a name" aria-label="Search people by name" className="min-w-0 max-w-full rounded-lg border border-line bg-canvas px-2 py-1 text-sm" />
        <button type="submit" disabled={query.trim().length < 2} className="rounded-lg border border-line px-3 py-1 text-sm hover:bg-hover disabled:opacity-50">Search</button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-amber-500">{error}</p>}
      {people && (people.length === 0 ? <p className="mt-3 text-sm text-muted">No one with that name.</p> : (
        <ul className="mt-3 divide-y divide-line border-y border-line" aria-label="People found">
          {people.map((person) => (
            <li key={person.id} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
              <span className="min-w-0 [overflow-wrap:anywhere]">{names[person.id] ?? person.display_name ?? "No name"}
                <span className="ml-2 text-xs text-muted">{person.role}{person.is_iitm ? " · IITM verified" : ""} · joined {new Date(person.created_at).toLocaleDateString()}</span></span>
              <span className="flex flex-wrap items-center gap-2">
              <button type="button" className="rounded-lg border border-line px-2 py-1 text-xs hover:bg-hover" onClick={async () => {
                if (!client || !window.confirm("Put this person's avatar back to their initials?")) return;
                const { error: failure } = await client.rpc("moderate_reset_avatar", { p_id: person.id });
                setError(failure ? failure.message : "");
              }}>Reset avatar</button>
              <RenameUser client={client} userId={person.id} current={names[person.id] ?? person.display_name ?? ""} onDone={(name) => setNames((previous) => ({ ...previous, [person.id]: name }))} />
              </span>
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
