import { Studies } from "@/components/studies";
import { studiesData } from "@/lib/studies";

export const metadata = {
  title: "IITM BS degree planner",
  description: "Plan your IIT Madras BS degree term by term: courses, credits and what is left at each level.",
};

export default function PlannerPage() {
  return <Studies data={studiesData()} />;
}
