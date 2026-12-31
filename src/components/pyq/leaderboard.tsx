"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Crown, Trophy } from "lucide-react";
import { AvatarIcon } from "@/components/avatar";
import { useCompanion } from "@/components/companion-provider";
import { PageHeading } from "@/components/page-heading";
import { guestHasScores, guestHidden, setGuestHidden, syncGuestScores } from "@/lib/pyq/guest-board";
import { syncPyq } from "@/lib/pyq/sync";
import { visitorId } from "@/lib/visitor";

type Row = {
  place: number; name: string; solved: number; accuracy: number; papers: number; above: number | null; guest: boolean; mine: boolean;
  avatar_kind?: string | null; avatar_key?: string | null; avatar_config?: unknown;
};
type Board = { people: number; rows: Row[]; me: Row | null; courses: { code: string; people: number }[] };
type Mine = { name: string; hidden: boolean };

/** The link to this page from a course. */
export function LeaderboardLink({ code }: { code: string }) {
  return (
    <Link href={`/leaderboard/?course=${code}`} className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm hover:bg-hover">
      <Trophy aria-hidden="true" className="size-4 text-accent" />{code} leaderboard
    </Link>
  );
}

const Face = ({ row, size }: { row: Row; size: number }) => (
  <AvatarIcon avatar={row.avatar_kind ? { kind: row.avatar_kind, key: row.avatar_key ?? null, config: row.avatar_config ?? null } : null} name={row.name} size={size} />
);
const marks = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "mark" : "marks"}`;

/** First, second and third: first in the middle and highest, also on a phone. */
function Podium({ rows }: { rows: Row[] }) {
  return (
    <ol aria-label="Top three" className="board-podium">
      {rows.map((row, i) => (
        <li key={row.name + i} data-place={i + 1} aria-current={row.mine ? "true" : undefined} className="board-step">
          <span className="board-face">
            {i === 0 && <Crown aria-hidden="true" className="board-crown" />}
            <Face row={row} size={i === 0 ? 72 : 56} />
          </span>
          <span className="mt-3 block w-full truncate text-sm font-medium text-ink sm:text-base" title={row.name}>{row.name}</span>
          {row.mine && <span className="text-xs text-accent">You</span>}
          <span className="board-block">
            <span className="block font-serif text-3xl leading-none text-heading sm:text-4xl">{row.place}</span>
            <span className="mt-2 block text-sm font-medium tabular-nums text-ink">{marks(row.solved)}</span>
            <span className="block text-xs tabular-nums text-muted">{row.accuracy}% right</span>
          </span>
        </li>
      ))}
    </ol>
  );
}

function List({ rows }: { rows: Row[] }) {
  return (
    <div className="panel overflow-hidden">
      <table className="w-full table-fixed text-sm">
        <thead className="border-b border-line text-left text-xs text-muted">
          <tr>
            <th scope="col" className="w-12 py-2.5 pl-4 font-normal sm:w-16 sm:pl-5"><span className="sr-only">Place</span>#</th>
            <th scope="col" className="py-2.5 font-normal">Name</th>
            <th scope="col" className="hidden w-20 py-2.5 text-right font-normal sm:table-cell">Papers</th>
            <th scope="col" className="w-20 py-2.5 text-right font-normal sm:w-24">Marks</th>
            <th scope="col" className="w-20 py-2.5 pr-4 text-right font-normal sm:w-40 sm:pr-5">Accuracy</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row, i) => (
            <tr key={row.name + i} aria-current={row.mine ? "true" : undefined} className={row.mine ? "bg-accent/10" : "hover:bg-hover"}>
              <td className="py-2.5 pl-4 font-serif text-lg tabular-nums text-muted sm:pl-5">{row.place}</td>
              <td className="py-2.5 pr-2">
                <span className="flex items-center gap-3">
                  <Face row={row} size={32} />
                  <span className="min-w-0 truncate font-medium text-ink">{row.name}{row.mine && <span className="ml-1.5 font-normal text-accent">You</span>}</span>
                </span>
              </td>
              <td className="hidden py-2.5 text-right tabular-nums text-muted sm:table-cell">{row.papers || ""}</td>
              <td className="py-2.5 text-right font-medium tabular-nums text-ink">{row.solved.toLocaleString("en-IN")}</td>
              <td className="py-2.5 pr-4 sm:pr-5">
                <span className="flex items-center justify-end gap-2.5">
                  <span aria-hidden="true" className="bar-track hidden flex-1 sm:ml-6 sm:block"><span className="bar-fill block" style={{ width: `${row.accuracy}%` }} /></span>
                  <span className="w-12 text-right tabular-nums text-muted">{row.accuracy}%</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LeaderboardPage({ names }: { names: Record<string, string> }) {
  const { user, client, signIn, ready, enabled } = useCompanion();
  const asked = (useSearchParams().get("course") || "").toUpperCase();
  const course = names[asked] ? asked : "";
  const [board, setBoard] = useState<{ course: string; data: Board } | null>(null);
  const [failed, setFailed] = useState(false);
  const [mine, setMine] = useState<Mine | null>(null);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [guest, setGuest] = useState({ scores: false, hidden: false });
  const wanted = useRef("");

  const load = useCallback(async (code: string) => {
    if (!client) return;
    wanted.current = code;
    setFailed(false);
    const { data, error } = await client.rpc("leaderboard", { p_course: code || null, p_visitor: visitorId() || null });
    if (wanted.current !== code) return;
    if (error || !data) setFailed(true);
    else setBoard({ course: code, data: data as Board });
  }, [client]);

  const userId = user?.id;
  useEffect(() => {
    if (!ready || !client) return;
    let stop = false;
    // Scores first, so that a paper finished a moment ago is already in the list.
    void (userId ? syncPyq(client, userId) : Promise.resolve(false)).then(() => syncGuestScores(client, !!userId)).then(() => {
      if (stop) return;
      setGuest({ scores: guestHasScores(), hidden: guestHidden() });
      void load(course);
    });
    return () => { stop = true; };
  }, [ready, client, userId, course, load]);

  useEffect(() => {
    if (!client || !userId) { setMine(null); return; }
    let stop = false;
    void client.from("profiles").select("leaderboard_name, leaderboard_hidden").eq("id", userId).maybeSingle().then(({ data }) => {
      if (stop || !data) return;
      setMine({ name: data.leaderboard_name || "", hidden: Boolean(data.leaderboard_hidden) });
      setName(data.leaderboard_name || "");
    });
    return () => { stop = true; };
  }, [client, userId]);

  function choose(code: string) {
    // Without the old state, so that Next reads the new address.
    window.history.replaceState(null, "", `${window.location.pathname}${code ? `?course=${code}` : ""}`);
  }

  async function save(next: Mine) {
    if (!client || !userId) return;
    setSaving(true);
    setMessage("");
    const { error } = await client.from("profiles").update({ leaderboard_name: next.name || null, leaderboard_hidden: next.hidden }).eq("id", userId);
    setSaving(false);
    if (error) { setMessage(error.code === "P0001" ? error.message : "Could not save. Try again."); return; }
    setMine(next);
    setMessage("Saved.");
    void load(course);
  }

  async function hideGuest(hidden: boolean) {
    setSaving(true);
    await setGuestHidden(client, hidden);
    setSaving(false);
    setGuest({ scores: guestHasScores(), hidden });
    void load(course);
  }

  const data = board?.course === course ? board.data : null;
  const active = useMemo(() => {
    const list = board?.data.courses || [];
    return course && !list.some((item) => item.code === course) ? [...list, { code: course, people: 0 }] : list;
  }, [board, course]);
  const typed = name.trim().replace(/\s+/g, " ");
  const me = data?.me;
  const chip = (on: boolean) => `inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm ${on ? "border-accent bg-accent text-on-accent" : "border-line bg-surface hover:bg-hover"}`;

  if (!enabled) return <><PageHeading title="Leaderboard" /><p className="text-sm text-muted">The leaderboard is not available on this copy of the site.</p></>;
  return (
    <>
      <PageHeading title="Leaderboard" description="Marks from the best attempt at each past paper you submit, and from the notes quizzes." />
      <div role="group" aria-label="Course" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" aria-pressed={course === ""} className={chip(course === "")} onClick={() => choose("")}>All courses</button>
        {active.map((item) => <button key={item.code} type="button" aria-pressed={course === item.code} title={names[item.code]} className={chip(course === item.code)} onClick={() => choose(item.code)}>{item.code}</button>)}
      </div>
      {course && <h2 className="mt-4 text-xl">{names[course]}</h2>}

      <section aria-label="Your place" className="panel mt-3 px-4 py-3.5 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          {me ? (
            <>
              <p className="font-serif text-4xl leading-none tabular-nums text-accent"><span className="sr-only">Your place: </span>{me.place}</p>
              <Face row={me} size={40} />
              <div className="min-w-0 flex-1 basis-40">
                <p className="truncate font-medium text-ink">{me.name}</p>
                <p className="text-sm text-muted">{marks(me.solved)}, {me.accuracy}% right{me.above !== null && me.above >= me.solved ? `. ${marks(me.above - me.solved + 1)} more to move up.` : me.place === 1 ? ". You are first." : "."}</p>
              </div>
            </>
          ) : (
            <p className="min-w-0 flex-1 basis-56 text-sm text-muted">
              {!data ? "Loading your place." : mine?.hidden || (!user && guest.hidden) ? "You are hidden from the leaderboard." : !user && guest.scores ? "Your marks are not in this list yet. They appear once you have practised here for a while." : "You are not in this list yet. Submit a past paper to get a place."}
            </p>
          )}
          {data && !me && !mine?.hidden && !guest.hidden && <Link href={course ? `/practice/?code=${course}` : "/practice/"} className="inline-flex min-h-10 items-center rounded-full bg-accent px-4 text-sm text-on-accent">Practise PYQs</Link>}
          {user ? mine && <button type="button" aria-expanded={editing} className="min-h-10 rounded-full border border-line px-4 text-sm hover:bg-hover" onClick={() => { setEditing(!editing); setMessage(""); }}>{editing ? "Close" : "Name and privacy"}</button>
            : ready && <button type="button" className="min-h-10 rounded-full border border-line px-4 text-sm hover:bg-hover" onClick={signIn}>Sign in to add your name</button>}
          {!user && (me || guest.hidden) && <button type="button" disabled={saving} className="min-h-10 rounded-full px-2 text-sm text-muted underline underline-offset-2 hover:text-ink disabled:opacity-50" onClick={() => void hideGuest(!guest.hidden)}>{guest.hidden ? "Show me" : "Hide me"}</button>}
        </div>
        {user && mine && editing && (
          <form className="mt-4 border-t border-line pt-4 text-sm" onSubmit={(event) => { event.preventDefault(); void save({ ...mine, name: typed }); }}>
            <label htmlFor="leaderboard-name" className="font-medium">Your name here</label>
            <p className="mt-0.5 text-muted">Anyone can see this list. Without a name you appear as &quot;Student&quot; and a code, with no avatar.</p>
            <div className="mt-2 flex max-w-sm gap-2">
              <input id="leaderboard-name" value={name} onChange={(event) => { setName(event.target.value); setMessage(""); }} maxLength={24} placeholder="Student and a code" className="min-h-10 min-w-0 flex-1 rounded-full border border-line bg-canvas px-4" />
              <button disabled={saving || typed === mine.name} className="shrink-0 rounded-full bg-accent px-4 text-on-accent disabled:opacity-50">Save</button>
            </div>
            <label className="mt-3 flex min-h-8 items-center gap-2">
              <input type="checkbox" checked={mine.hidden} disabled={saving} onChange={(event) => void save({ ...mine, hidden: event.target.checked })} />
              Hide me from every leaderboard
            </label>
            <p role="status" className="min-h-5 text-muted">{message}</p>
          </form>
        )}
      </section>

      {failed ? (
        <p role="alert" className="panel mt-5 p-5 text-sm text-muted">The leaderboard could not be loaded. <button type="button" onClick={() => void load(course)} className="text-accent underline underline-offset-2">Try again</button></p>
      ) : !data ? (
        <div role="status" className="panel mt-5 h-72 animate-pulse motion-reduce:animate-none"><span className="sr-only">Loading the leaderboard</span></div>
      ) : !data.rows.length ? (
        <p className="panel mt-5 p-5 text-sm text-muted">Nobody is here yet. Submit a past paper to be the first.</p>
      ) : (
        <>
          <Podium rows={data.rows.slice(0, 3)} />
          {data.rows.length > 3 && <List rows={data.rows.slice(3)} />}
          <p className="mt-3 text-xs text-muted">{data.people > data.rows.length ? `The first ${data.rows.length} of ${data.people} people. ` : ""}Guests practise without signing in. Students are shown by the name they choose here, or by a code.</p>
        </>
      )}
    </>
  );
}
