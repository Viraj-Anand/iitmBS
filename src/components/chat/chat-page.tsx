"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { chatApi, ChatError, type ChatGroup, type ChatMe } from "@/lib/chat";
import { useCompanion } from "../companion-provider";
import { PageHeading } from "../page-heading";
import { ChatRoomView } from "./chat-room";

const readKey = (user: string) => `companion-chat-read-${user}`;
const main = "min-h-11 rounded-full bg-accent px-5 py-2 text-sm text-on-accent";

export function ChatPage({ groups }: { groups: ChatGroup[] }) {
  const { client, enabled, ready, user, signInAs } = useCompanion();
  const [me, setMe] = useState<ChatMe | null>(null);
  const [problem, setProblem] = useState<"off" | "offline" | null>(null);
  const userId = user?.id;

  const check = useCallback(async () => {
    if (!client || !userId) return;
    try {
      setMe(await chatApi(client).me());
      setProblem(null);
    } catch (error) {
      const { kind } = error as ChatError;
      if (kind === "no-access") setMe({ access: false });
      else setProblem(kind === "off" ? "off" : "offline");
    }
  }, [client, userId]);
  useEffect(() => { setMe(null); setProblem(null); void check(); }, [check]);

  if (!enabled || problem === "off") return <Notice title="Chat is not switched on yet">Please come back later.</Notice>;
  if (!ready) return <Notice title="Loading chat…" />;
  if (!user) return (
    <Notice title="Talk with other IITM BS students"
      action={<button type="button" className={main} onClick={signInAs}>Sign in with your student ID</button>}>
      One room for everyone, one for each level and one for each course. Only verified IITM BS students can read and write here,
      so sign in with your address at ds.study.iitm.ac.in, es.study.iitm.ac.in or study.iitm.ac.in.
    </Notice>
  );
  if (problem) return <Notice title="Could not reach chat" action={<button type="button" className={main} onClick={() => void check()}>Try again</button>}>Check your connection.</Notice>;
  if (!me) return <Notice title="Loading chat…" />;
  if (!me.access) return (
    <Notice title="Chat is only for IITM BS student accounts" action={<button type="button" className={main} onClick={signInAs}>Switch account</button>}>
      You are signed in as {user.email}. Your progress, marks and degree plan are saved in this account and do not move to another one.
      You can switch back at any time.
    </Notice>
  );
  return <Chat key={user.id} groups={groups} me={me} recheck={check} userId={user.id} />;
}

function Notice({ title, children, action }: { title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div>
      <PageHeading title="Student chat" />
      <section className="panel max-w-xl p-5">
        <h2 className="text-xl">{title}</h2>
        {children && <p className="mt-2 text-sm leading-6 text-muted [overflow-wrap:anywhere]">{children}</p>}
        {action && <div className="mt-4">{action}</div>}
      </section>
    </div>
  );
}

function Chat({ groups, me, recheck, userId }: { groups: ChatGroup[]; me: ChatMe; recheck: () => Promise<void>; userId: string }) {
  const { client, enrollments } = useCompanion();
  const params = useSearchParams();
  const asked = params.get("room");
  const all = useMemo(() => groups.flatMap((group) => group.rooms), [groups]);
  const found = all.find((room) => room.id === asked);
  // On a phone the list comes first; on a wide screen the general room is open beside it.
  const room = found || all[0];
  const [query, setQuery] = useState("");
  const [latest, setLatest] = useState<Record<string, number>>({});
  const [read, setRead] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!client) return;
    let live = true;
    const load = () => {
      if (document.visibilityState === "hidden") return;
      chatApi(client).activity().then((now) => {
        if (!live) return;
        let saved: Record<string, number> | null = null;
        try { saved = JSON.parse(localStorage.getItem(readKey(userId)) || "null"); } catch { /* start again */ }
        // On the first visit everything counts as read, or every room would have a dot.
        if (!saved) { saved = now; try { localStorage.setItem(readKey(userId), JSON.stringify(now)); } catch { /* private window */ } }
        setLatest(now);
        setRead(saved);
      }, () => undefined);
    };
    load();
    document.addEventListener("visibilitychange", load);
    return () => { live = false; document.removeEventListener("visibilitychange", load); };
  }, [client, userId, asked]);

  const markRead = useCallback((id: string, message: number) => {
    setRead((old) => {
      if ((old[id] || 0) >= message) return old;
      const next = { ...old, [id]: message };
      try { localStorage.setItem(readKey(userId), JSON.stringify(next)); } catch { /* private window */ }
      return next;
    });
  }, [userId]);

  const shown = useMemo(() => {
    const words = query.trim().toLowerCase();
    if (words) return [{ title: "Rooms found", rooms: all.filter((item) => `${item.code || ""} ${item.name}`.toLowerCase().includes(words)) }];
    const mine = all.filter((item) => item.code && enrollments.includes(item.code));
    return mine.length ? [groups[0], { title: "My courses", rooms: mine }, ...groups.slice(1)] : groups;
  }, [query, all, groups, enrollments]);

  return (
    <div className="-mx-4 -my-8 sm:mx-0 sm:-my-3">
      <h1 className="sr-only">Student chat</h1>
      <div className="grid h-[calc(100dvh-var(--nav-h,3.5rem))] min-h-[24rem] overflow-hidden border-line bg-surface sm:h-[calc(100dvh-var(--nav-h,3.5rem)-3rem)] sm:rounded-2xl sm:border lg:grid-cols-[18rem_minmax(0,1fr)]">
        <nav aria-label="Rooms" className={`min-h-0 flex-col border-line lg:flex lg:border-r ${found ? "hidden" : "flex"}`}>
          <div className="border-b border-line p-3">
            <p aria-hidden="true" className="mb-2 font-serif text-xl text-heading">Student chat</p>
            <label className="relative block">
              <span className="sr-only">Find a room</span>
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a course or room"
                className="min-h-10 w-full rounded-full border border-line bg-canvas pl-9 pr-3 text-base outline-none focus:border-accent lg:text-sm" />
            </label>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-4">
            {shown.map((group) => (
              <section key={group.title} aria-label={group.title}>
                <h2 className="px-2 pb-1 pt-4 font-sans text-xs font-medium text-muted">{group.title}</h2>
                {!group.rooms.length && <p className="px-2 text-sm text-muted">No room matches that.</p>}
                <ul>
                  {group.rooms.map((item) => {
                    const on = item.id === room.id, unread = (latest[item.id] || 0) > (read[item.id] || 0) && !(on && found);
                    return (
                      <li key={item.id}>
                        <Link href={`/chat/?room=${item.id}`} scroll={false} prefetch={false} aria-current={on && found ? "page" : undefined}
                          className={`flex min-h-10 items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-hover focus-visible:-outline-offset-2 text-ink ${on ? "lg:bg-accent/15 lg:font-medium" : ""}`}>
                          <span className="min-w-0 flex-1">
                            <span className={`block truncate ${unread ? "font-medium" : ""}`}>{item.name}</span>
                            {item.code && <span className="mono block text-[11px] text-muted">{item.code}</span>}
                          </span>
                          {unread && <span className="size-2 shrink-0 rounded-full bg-accent"><span className="sr-only">New messages</span></span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </nav>
        <RoomPane open={Boolean(found)}>
          <ChatRoomView key={room.id} room={room} me={me} recheck={recheck} userId={userId} onRead={markRead} />
        </RoomPane>
      </div>
    </div>
  );
}

/** On a phone nothing is loaded until a room is chosen. */
function RoomPane({ open, children }: { open: boolean; children: React.ReactNode }) {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWide(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);
  return open || wide ? <>{children}</> : null;
}
