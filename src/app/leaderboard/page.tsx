import { Suspense } from "react";
import { LeaderboardPage } from "@/components/pyq/leaderboard";
import { loadCourses } from "@/lib/content";
import { decodeText } from "@/lib/utils";

export const metadata = {
  title: "PYQ leaderboard for IIT Madras BS students",
  description: "Who has scored the most in IIT Madras BS past papers, for all courses or one course.",
};

export default function Page() {
  return <Suspense><LeaderboardPage names={Object.fromEntries(loadCourses().filter((course) => course.kind !== "project").map((course) => [course.code, decodeText(course.title)]))} /></Suspense>;
}
