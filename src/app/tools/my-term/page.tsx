import { Studies } from "@/components/studies";
import { studiesData } from "@/lib/studies";

export const metadata = { title: "My studies", robots: { index: false } };

export default function MyTermPage() {
  return <Studies data={studiesData()} />;
}
