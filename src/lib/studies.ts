import { termAssessments } from "./assessments";
import { loadCatalog, loadCourses, loadDates, loadDegree, loadGrading, loadGradingDocs, loadTerm, summaries } from "./content";
import { lectureRecords } from "./lectures";
import { courseRoom } from "./chat-rooms";

/** Everything the Grades and planner page needs. The three addresses open the same page on a different tab. */
export function studiesData() {
  const dates = loadDates(), term = loadTerm(), grading = loadGrading();
  return {
    summaries: summaries(),
    grading,
    gradingDocs: loadGradingDocs(),
    rules: loadDegree(),
    dates,
    assessments: termAssessments(dates, term.term, term.courses, grading),
    termCourses: term.courses,
    lectureKeys: Object.fromEntries(loadCourses().map((course) => [course.code, lectureRecords(course.weeks_data).map((row) => row.key)])),
    catalog: loadCatalog().sections.map((section) => ({ id: section.id, codes: section.groups.flatMap((group) => group.codes) })),
    chatRooms: Object.fromEntries(loadCourses().map((course) => [course.code, courseRoom(course)]).filter((entry): entry is [string, string] => entry[1] != null)),
  };
}

export type StudiesData = ReturnType<typeof studiesData>;
