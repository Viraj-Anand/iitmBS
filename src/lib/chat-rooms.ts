import { isIntroduced, loadCatalog, loadCourses } from "./content";
import type { ChatGroup, ChatRoom } from "./chat";
import { decodeText } from "./utils";

/** Catalog sections to the chat level their courses are listed under. The first match wins. */
const LEVEL_OF: Record<string, string> = {
  foundation: "foundation", "diploma-p": "diploma", "diploma-ds": "diploma", bsc: "degree", bs: "degree",
};
const LEVELS: [string, string][] = [["foundation", "Foundation"], ["diploma", "Diploma"], ["degree", "Degree"]];

/** The room of a course, or null when it has none. The same list is in supabase/migrations/0027_chat.sql. */
export function courseRoom(course: { code: string; kind?: string; term: string }) {
  return course.kind === "project" || !isIntroduced(course) ? null : `course:${course.code}`;
}

export function chatGroups(): ChatGroup[] {
  const level = new Map<string, string>();
  for (const section of loadCatalog().sections) {
    for (const code of section.groups.flatMap((group) => group.codes)) {
      if (!level.has(code) && LEVEL_OF[section.id]) level.set(code, LEVEL_OF[section.id]);
    }
  }
  const rooms = loadCourses().flatMap((course): (ChatRoom & { level: string })[] => {
    const id = courseRoom(course);
    return id ? [{ id, name: decodeText(course.title), code: course.code, level: level.get(course.code) || "other" }] : [];
  });
  const of = (id: string) => rooms.filter((room) => room.level === id).map(({ id, name, code }) => ({ id, name, code }));
  return [
    { title: "Everyone", rooms: [{ id: "general", name: "General" }, ...LEVELS.map(([id, name]) => ({ id: `level:${id}`, name: `${name} level` }))] },
    ...LEVELS.map(([id, title]) => ({ title: `${title} courses`, rooms: of(id) })),
    { title: "Other courses", rooms: of("other") },
  ].filter((group) => group.rooms.length);
}
