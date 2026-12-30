"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import type { StudiesData } from "@/lib/studies";
import { asset } from "@/lib/utils";
import { Grades } from "./grades";
import { MyTerm } from "./my-term";
import { PageHeading } from "./page-heading";
import { PlannerBoard } from "./planner-board";

// Each tab keeps its own address, so old links, bookmarks and offline copies still open the right one.
const TABS = [
  { path: "/tools/my-term", label: "This term", title: "Grades and planner" },
  { path: "/tools/calculator", label: "Grades", title: "IITM BS grade calculator" },
  { path: "/tools/planner", label: "Degree plan", title: "IITM BS degree planner" },
] as const;

export function Studies({ data }: { data: StudiesData }) {
  const pathname = usePathname();
  // A tab tapped right after loading must switch even if the router has not started to follow the address yet.
  const [opened, setOpened] = useState<{ from: string; path: string } | null>(null);
  useEffect(() => {
    const back = () => setOpened(null);
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  const path = (opened?.from === pathname ? opened.path : pathname).replace(/\/$/, "");
  const tab = TABS.find((item) => item.path === path) || TABS[0];
  const planCourses = useMemo(() => data.summaries.map(({ code, stem, title, credits, program, prereq, kind }) => ({ code, stem, title, credits, program, prereq, kind })), [data.summaries]);

  function open(target: string, hash = "") {
    const next = TABS.find((item) => item.path === target);
    if (!next) return;
    window.history.pushState(null, "", `${asset(`${target}/`)}${hash}`);
    setOpened({ from: pathname, path: target });
    document.title = document.title.replace(/^.*?(?= [|·] |$)/, next.title);
    window.scrollTo({ top: 0 });
  }
  function select(event: MouseEvent<HTMLAnchorElement>, target: string) {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (target !== tab.path) open(target);
  }

  return (
    <div>
      <PageHeading title="Grades and planner" />
      <nav aria-label="Grades and planner" className="mb-5 mt-4 border-b border-line">
        <ul className="flex gap-1">
          {TABS.map((item) => (
            <li key={item.path}>
              <a href={asset(`${item.path}/`)} onClick={(event) => select(event, item.path)} aria-current={tab === item ? "page" : undefined}
                className={`-mb-px block border-b-2 px-3 py-2.5 text-[15px] sm:px-4 ${tab === item ? "border-accent font-medium text-accent" : "border-transparent text-muted hover:text-ink"}`}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
      {tab.path === "/tools/my-term" && (
        <MyTerm summaries={data.summaries} dates={data.dates} assessments={data.assessments} termCourses={data.termCourses} grading={data.grading}
          lectureKeys={data.lectureKeys} catalog={data.catalog} chatRooms={data.chatRooms} onMarks={(code) => open("/tools/calculator", `#${code.toLowerCase()}`)} />
      )}
      {tab.path === "/tools/calculator" && (
        <Grades file={data.grading} docs={data.gradingDocs} rules={data.rules} courses={planCourses} onPlan={() => open("/tools/planner")} />
      )}
      {tab.path === "/tools/planner" && <PlannerBoard rules={data.rules} grading={data.grading} courses={planCourses} />}
    </div>
  );
}
