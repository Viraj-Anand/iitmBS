import fs from "fs";
import path from "path";
import { readyWeeks, type CourseWeeks } from "./weeks";

let ready: Set<string> | null = null;

/** For the course page: the topic of each week, and the weeks that have past questions ready to practise. */
export function questionWeeks(code: string): { topics: Record<string, string>; weeks: string[] } {
  const root = path.join(process.cwd(), "data", "pyq");
  const file = path.join(root, "weeks", `${code}.json`);
  if (!fs.existsSync(file)) return { topics: {}, weeks: [] };
  if (!ready) {
    const { papers } = JSON.parse(fs.readFileSync(path.join(root, "catalog.json"), "utf8")) as { papers: { id: string; parseStatus?: string }[] };
    ready = new Set(papers.filter((paper) => paper.parseStatus === "ok").map((paper) => paper.id));
  }
  const data = JSON.parse(fs.readFileSync(file, "utf8")) as CourseWeeks;
  return { topics: data.titles, weeks: Object.keys(readyWeeks(data, ready).weeks) };
}
