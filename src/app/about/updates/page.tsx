import { loadUpdates, summaryMap } from "@/lib/content";
import { UpdatesList } from "@/components/updates-list";
import { Contributors } from "@/components/contributors";
import { PageHeading, SectionLinks } from "@/components/page-heading";

export const metadata = {
  title: "Updates and contributors",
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
      <PageHeading title="Updates and contributors" description="What is new on this site, and the people who made it possible." />
      <SectionLinks label="On this page" items={[
        { href: "#updates", label: "Updates" },
        { href: "#contributors", label: "Contributors" },
        { href: "#contribute", label: "Contribute" },
      ]} />
      <div id="updates" className="mt-5 scroll-mt-24">
        <UpdatesList notes={notes} stems={stems} />
      </div>
      <Contributors />
    </div>
  );
}
