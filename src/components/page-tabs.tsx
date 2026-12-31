"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

/** Tabs for the parts of one page. The open tab is in the address (#contributors), so it can be linked to. */
export function PageTabs({ label, tabs }: { label: string; tabs: { id: string; label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const list = useRef<HTMLDivElement>(null);
  const ids = tabs.map((tab) => tab.id).join(" ");

  useEffect(() => {
    const read = () => {
      const wanted = window.location.hash.slice(1);
      if (ids.split(" ").includes(wanted)) setActive(wanted);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [ids]);

  function show(id: string) {
    setActive(id);
    window.history.replaceState(window.history.state, "", `#${id}`);
  }
  function onKey(event: KeyboardEvent) {
    const at = tabs.findIndex((tab) => tab.id === active);
    const next = event.key === "ArrowRight" ? at + 1 : event.key === "ArrowLeft" ? at - 1 : event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const tab = tabs[(next + tabs.length) % tabs.length];
    show(tab.id);
    list.current?.querySelector<HTMLElement>(`#tab-${tab.id}`)?.focus();
  }

  return (
    <>
      <div ref={list} role="tablist" aria-label={label} onKeyDown={onKey} className="flex gap-1 border-b border-line">
        {tabs.map((tab) => (
          <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={active === tab.id} aria-controls={`panel-${tab.id}`} tabIndex={active === tab.id ? 0 : -1} onClick={() => show(tab.id)}
            className={`-mb-px min-h-11 border-b-2 px-3 text-[15px] sm:px-4 ${active === tab.id ? "border-accent font-medium text-accent" : "border-transparent text-muted hover:text-ink"}`}>{tab.label}</button>
        ))}
      </div>
      {tabs.map((tab) => <div key={tab.id} id={`panel-${tab.id}`} role="tabpanel" aria-labelledby={`tab-${tab.id}`} hidden={active !== tab.id} className="pt-5">{tab.content}</div>)}
    </>
  );
}
