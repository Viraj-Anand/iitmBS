import { loadContributors } from "@/lib/content";

const CONTACT_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSdX2H4IgPnHLTVCncz1sYagxH-wsTl_axfAa_Iz6HI0giW_1g/viewform";

/** The people who helped, and how to help. Shown under the updates. */
export function Contributors() {
  const { contribute, groups } = loadContributors();
  const links = [
    ...(contribute?.actions || []).filter((item) => !item.url.startsWith("mail:")),
    { label: "Contact form", url: CONTACT_FORM },
    ...(contribute?.linkedin ? [{ label: "LinkedIn", url: contribute.linkedin }] : []),
  ];
  return (
    <section id="contributors" className="mt-12 scroll-mt-24">
      <h2 className="text-2xl">Contributors</h2>
      {groups.map((group) => (
        <div key={group.id}>
          {group.intro && <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">{group.intro}</p>}
          <ul className="panel mt-4 columns-2 gap-x-8 px-6 py-5 text-sm leading-7 sm:columns-3 lg:columns-4">
            {group.people.map((person) => <li key={person.name} className="break-inside-avoid text-ink">{person.name}</li>)}
          </ul>
        </div>
      ))}
      {contribute && (
        <div id="contribute" className="mt-8 scroll-mt-24">
          <h3 className="text-xl">{contribute.title}</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {contribute.cards.map((card) => (
              <article key={card.title} className="panel p-5">
                <h4 className="font-sans text-base font-medium text-heading">{card.title}</h4>
                <p className="mt-1 text-sm leading-6 text-muted">{card.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">Reach us on</span>
            {links.map((item, i) => (
              <a key={item.url} href={item.url} target="_blank" rel="noreferrer"
                className={`rounded-full px-4 py-1.5 text-sm ${i === 0 ? "bg-accent text-on-accent" : "border border-line bg-surface hover:bg-hover"}`}>{item.label}</a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
