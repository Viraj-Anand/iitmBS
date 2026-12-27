import { loadLinks } from "@/lib/content";
import { LinkDirectory } from "@/components/link-directory";
import { ResourceStatusProvider } from "@/components/resource-status";

export const metadata = {
  title: "Important links for IIT Madras BS students",
  description: "Official portals, documents, forums and communities for IIT Madras BS students, collected on one page.",
};

export default function LinksPage() {
  const data = loadLinks();
  const urls = data.groups.flatMap((group) => group.items.flatMap((item) => item.links?.map((link) => link.url) || []));
  return (
    <ResourceStatusProvider urls={urls}>
      <LinkDirectory groups={data.groups} intro={data.intro} introLinks={data.intro_links} />
    </ResourceStatusProvider>
  );
}
