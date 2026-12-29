import { Studies } from "@/components/studies";
import { studiesData } from "@/lib/studies";

export const metadata = {
  title: "IITM BS grade calculator",
  description: "Work out your IIT Madras BS course score and grade from assignments, quizzes and the end term exam, and see what you still need.",
};

export default function CalculatorPage() {
  return <Studies data={studiesData()} />;
}
