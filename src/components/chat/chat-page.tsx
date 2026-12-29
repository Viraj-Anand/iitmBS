"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { chatApi, ChatError, type ChatGroup, type ChatMe } from "@/lib/chat";
import { useCompanion } from "../companion-provider";
import { PageHeading } from "../page-heading";
import { PracticeDialog } from "../pyq/practice-dialogs";
import { ChatRoomView, NameForm } from "./chat-room";
import "./chat-glass.css";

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

/** Soft colour behind the glass. */
const Drops = () => <div aria-hidden="true" className="chat-drops"><i /><i /><i /><i /></div>;

function Notice({ title, children, action }: { title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div>
      <PageHeading title="Student chat" />
      <div className="chat-glass grid min-h-[24rem] place-items-center rounded-[28px] p-4 sm:p-8"><Drops />
      <section className="chat-panel w-full max-w-xl p-6">
        <h2 className="text-xl">{title}</h2>
        {children && <p className="mt-2 text-sm leading-6 text-muted [overflow-wrap:anywhere]">{children}</p>}
        {action && <div className="mt-4">{action}</div>}
      </section></div>
    </div>
  );
}

function WelcomeDialog({ client, recheck }: { client: ReturnType<typeof useCompanion>["client"]; recheck: () => Promise<void> }) {
  const [error, setError] = useState("");
  async function save(value: string) {
    if (!client) return false;
    setError("");
    try {
      await chatApi(client).setName(value);
      await recheck();
      return true;
    } catch (problem) {
      setError((problem as ChatError).message);
      return false;
    }
  }
  return (
    <PracticeDialog open title="Welcome to student chat" onClose={() => undefined}>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted">
        <li>Be kind. This is a shared space for every verified IITM BS student.</li>
        <li>No answers to live exams or graded assignments, in any course or room.</li>
        <li>No selling, advertising, or sharing personal details such as phone numbers.</li>
        <li>Your chat name and messages are visible to everyone in that room.</li>
        <li>A moderator can hide a message or mute a student who breaks these rules &mdash; use <span className="font-medium text-ink">Report</span> on anything that does.</li>
      </ul>
      <div className="mt-4">
        <NameForm onSave={save} />
        {error && <p role="alert" className="mt-2 text-sm text-accent">{error}</p>}
      </div>
    </PracticeDialog>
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
  const [open, setOpen] = useState<Record<string, boolean>>({});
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

  // One drop marks the open room and glides to the next one.
  const list = useRef<HTMLDivElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const dropAt = useRef<{ room: string; y: number } | null>(null);
  useLayoutEffect(() => {
    const box = drop.current, target = list.current?.querySelector<HTMLElement>("[data-on]");
    if (!box) return;
    box.style.opacity = target ? "1" : "0";
    if (!target) { dropAt.current = null; return; }
    const y = target.offsetTop, from = dropAt.current;
    box.style.height = `${target.offsetHeight}px`;
    box.style.transform = `translateY(${y}px)`;
    dropAt.current = { room: room.id, y };
    if (!from || from.room === room.id || from.y === y || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    box.animate([
      { transform: `translateY(${from.y}px)` },
      { transform: `translateY(${(from.y + y) / 2}px) scale(.96, 1.25)`, offset: 0.45 },
      { transform: `translateY(${y}px) scale(1.01, .94)`, offset: 0.8 },
      { transform: `translateY(${y}px)` },
    ], { duration: 380, easing: "ease-out" });
  }, [room.id, shown]);

  const height = useKeyboardHeight();
  return (
    <div className="-mx-4 -my-8 sm:mx-0 sm:-my-3">
      <h1 className="sr-only">Student chat</h1>
      {/* Moderators can act without picking a chat name; everyone else sees this before composing anything. */}
      {!me.name && !me.moderator && <WelcomeDialog client={client} recheck={recheck} />}
      <div style={height ? { height, minHeight: 0 } : undefined} className="chat-glass grid h-[calc(100dvh-var(--nav-h,3.5rem))] min-h-[24rem] grid-rows-[minmax(0,1fr)] gap-3 p-2 sm:h-[calc(100dvh-var(--nav-h,3.5rem)-3rem)] sm:rounded-[28px] sm:p-3 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <Drops />
        <nav aria-label="Rooms" className={`chat-panel min-h-0 flex-col overflow-hidden lg:flex ${found ? "hidden" : "flex"}`}>
          <div className="p-4 pb-2">
            <p aria-hidden="true" className="mb-2 font-serif text-xl text-heading">Student chat</p>
            <label className="relative block">
              <span className="sr-only">Find a room</span>
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a course or room"
                className="min-h-10 w-full rounded-full border border-line bg-surface/70 pl-9 pr-3 text-base outline-none focus:border-accent lg:text-sm" />
            </label>
          </div>
          <div ref={list} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-4">
            <div ref={drop} aria-hidden="true" className="chat-drop pointer-events-none absolute inset-x-2 top-0 hidden opacity-0 lg:block" />
            {shown.map((group) => {
              // The four course-level groups can run long, so they fold; everything else is always open.
              const canFold = group.title.endsWith(" courses") && group.title !== "My courses";
              const isOpen = !canFold || (open[group.title] ?? group.rooms.some((item) => item.id === room.id));
              return (
              <section key={group.title} aria-label={group.title}>
                {canFold ? (
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen((old) => ({ ...old, [group.title]: !isOpen }))}
                    className="flex min-h-9 w-full items-center justify-between gap-2 rounded-[10px] px-3 pb-1 pt-4 text-left font-sans text-xs font-medium text-muted hover:text-ink">
                    <span>{group.title}</span>
                    <ChevronDown aria-hidden="true" className={`size-3.5 shrink-0 transition-transform ${isOpen ? "" : "-rotate-90"}`} />
                  </button>
                ) : <h2 className="px-3 pb-1 pt-4 font-sans text-xs font-medium text-muted">{group.title}</h2>}
                {isOpen && (!group.rooms.length ? <p className="px-2 text-sm text-muted">No room matches that.</p> : <ul>
                  {group.rooms.map((item) => {
                    const on = item.id === room.id, unread = (latest[item.id] || 0) > (read[item.id] || 0) && !(on && found);
                    return (
                      <li key={item.id}>
                        <Link href={`/chat/?room=${item.id}`} scroll={false} prefetch={false} aria-current={on && found ? "page" : undefined} data-on={on || undefined}
                          className={`flex min-h-10 items-center gap-2 relative rounded-[14px] px-3 py-1.5 text-sm text-ink focus-visible:-outline-offset-2 ${on ? "lg:font-medium" : "hover:bg-surface/60"}`}>
                          <span className="min-w-0 flex-1">
                            <span className={`block truncate ${unread ? "font-medium" : ""}`}>{item.name}</span>
                            {item.code && <span className="mono block text-[11px] text-muted">{item.code}</span>}
                          </span>
                          {unread && <span className="chat-dot size-2.5 shrink-0"><span className="sr-only">New messages</span></span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>)}
              </section>
              );
            })}
          </div>
        </nav>
        <RoomPane open={Boolean(found)}>
          <ChatRoomView key={room.id} room={room} me={me} recheck={recheck} userId={userId} onRead={markRead} />
        </RoomPane>
      </div>
    </div>
  );
}

/** The height left above a phone keyboard, or 0 while there is none. The keyboard covers the page instead of resizing it. */
function useKeyboardHeight() {
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const view = window.visualViewport;
    if (!view || !window.matchMedia("(pointer: coarse)").matches) return;
    const apply = () => {
      const open = view.scale < 1.05 && window.innerHeight - view.height > 140;
      const bar = document.querySelector("header")?.offsetHeight || 56;
      setHeight(open ? Math.max(200, view.height - bar) : 0);
      if (open) window.scrollTo(0, 0);
    };
    view.addEventListener("resize", apply);
    return () => view.removeEventListener("resize", apply);
  }, []);
  return height;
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
