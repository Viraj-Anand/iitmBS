import { CourseCatalog } from "@/components/course-catalog";
import { loadCatalog, loadCourses, loadTerm, summaries } from "@/lib/content";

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
  return <CourseCatalog sections={loadCatalog().sections} summaries={summaries()} away={away} />;
}
