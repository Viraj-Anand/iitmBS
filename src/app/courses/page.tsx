import { CourseCatalog } from "@/components/course-catalog";
import { isPyq } from "@/lib/badges";
import { loadCatalog, loadCourses, loadTerm, summaries } from "@/lib/content";
import { loadNotes } from "@/lib/notes";

export const metadata = {
  title: "All IIT Madras BS courses",
  description: "Every IIT Madras BS course by level, Foundation, Diploma and Degree, with lectures, past papers and study resources.",
};

export default function CoursesPage() {
  const running = loadTerm().courses;
  const away: Record<string, string> = {};
  loadCourses().forEach((course) => {
    if (running[course.code] || course.kind === "project") return;
    away[course.code] = /not introduced/i.test(course.term) ? "Not introduced yet" : /discontinued/i.test(course.term) ? "Discontinued" : "Not running this term";
  });
  const notes = Object.fromEntries(loadNotes().map((set) => [set.code, set.slug]));
  const pyqs = loadCourses().filter((course) => course.resources.some(isPyq)).map((course) => course.code);
  return <CourseCatalog sections={loadCatalog().sections} summaries={summaries()} away={away} notes={notes} pyqs={pyqs} />;
}
