import { Studies } from "@/components/studies";
import { studiesData } from "@/lib/studies";

export const metadata = { title: "Grades and planner", robots: { index: false } };

export default function MyTermPage() {
  return <Studies data={studiesData()} />;
}
