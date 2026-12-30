import { notFound } from "next/navigation";
import { CourseHub } from "@/components/course-hub";
import { ResourceStatusProvider } from "@/components/resource-status";
import { termAssessments } from "@/lib/assessments";
import { courseByStem, loadCourses, loadDates, loadGrading, loadTerm, seekUrl } from "@/lib/content";
import { courseRoom } from "@/lib/chat-rooms";
import { courseGrading } from "@/lib/grade-weights";
import { notesByCode } from "@/lib/notes";
import { questionWeeks } from "@/lib/pyq/course-weeks";
import { StructuredData, courseData, courseSeo } from "@/lib/seo";

export function generateStaticParams() {
  return loadCourses().map((course) => ({ stem: course.stem }));
}

export function generateMetadata({ params }: { params: Promise<{ stem: string }> }) {
  return params.then(({ stem }) => {
    const course = courseByStem(stem);
    return course ? courseSeo(course) : { title: "Course" };
  });
}

export default async function CoursePage({ params }: { params: Promise<{ stem: string }> }) {
  const { stem } = await params;
  const course = courseByStem(stem);
  if (!course) notFound();
  const term = loadTerm();
  const dates = loadDates();
  const exams: Record<string, string> = {};
  (term.term === dates.term ? dates.items : []).forEach((item) => {
    if (item.title === "Quiz 1") exams.quiz1 = item.date;
    if (item.title === "Quiz 2") exams.quiz2 = item.date;
    if (item.title === "End term exam") exams.endterm = item.date;
  });
  const grading = loadGrading();
  const graded = grading.levels.flatMap((level) => level.courses).find((item) => item.code === course.code);
  const oppes = termAssessments(dates, term.term, term.courses, grading)
    .filter((item) => item.programmingQuiz && item.codes.includes(course.code))
    .map((item) => ({ date: item.date, end: item.end, label: item.title }));
  const resourceUrls = [...course.resources, ...(course.extra_tabs || []).flatMap((tab) => tab.links || [])].map((resource) => resource.url);
  return (
    <ResourceStatusProvider urls={resourceUrls}>
      <StructuredData data={courseData(course)} />
      <CourseHub course={course} questions={questionWeeks(course.code)} notes={notesByCode(course.code)} chatRoom={courseRoom(course)} calendar={term.courses[course.code] || null} termName={term.term} examDates={exams} oppes={oppes} examSource={dates.source} seek={seekUrl(course.code, term.term)} grading={graded ? courseGrading(graded, grading) : null} />
    </ResourceStatusProvider>
  );
}
