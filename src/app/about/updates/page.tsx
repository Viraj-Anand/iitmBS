import { loadUpdates, summaryMap } from "@/lib/content";
import { UpdatesList } from "@/components/updates-list";
import { Contribute, Contributors } from "@/components/contributors";
import { PageHeading } from "@/components/page-heading";
import { PageTabs } from "@/components/page-tabs";

export const metadata = {
  title: "About",
  description: "Site changes, new study resources and the people who made IITMBS, the free study companion for the IIT Madras BS degree.",
};

export default function UpdatesPage() {
  const data = loadUpdates();
  const courses = summaryMap();
  const stems: Record<string, string> = {};
  Object.entries(courses).forEach(([code, course]) => { stems[code] = course.stem; });
  const notes = data.notes.map((note) => ({
    date: note.date,
    kind: (note.kind === "res" ? "res" : "site") as "res" | "site",
    title: note.title,
    text: note.text || note.summary || "",
    courses: (note.courses || []).map((code) => code.toUpperCase()),
  }));
  return (
    <div>
      <PageHeading title="About IITMBS" description="What is new on this site, who made it possible, and how you can help." />
      <PageTabs label="About" tabs={[
        { id: "updates", label: "Updates", content: <UpdatesList notes={notes} stems={stems} /> },
        { id: "contributors", label: "Contributors", content: <Contributors /> },
        { id: "contribute", label: "Contribute", content: <Contribute /> },
      ]} />
    </div>
  );
}
