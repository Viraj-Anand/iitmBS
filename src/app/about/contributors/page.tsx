import Link from "next/link";

export const metadata = { title: "Page moved", robots: { index: false } };

/** Contributors are on the updates page now; old links land here. */
export default function ContributorsMoved() {
  const target = JSON.stringify(`${process.env.BASE_PATH || ""}/about/updates/#contributors`);
  return (
    <div>
      <script dangerouslySetInnerHTML={{ __html: `window.location.replace(${target});` }} />
      <h1>This page has moved</h1>
      <Link href="/about/updates#contributors" className="mt-3 inline-block text-accent underline">Continue to contributors</Link>
    </div>
  );
}
