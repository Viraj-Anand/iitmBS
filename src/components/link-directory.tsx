"use client";

import { useState, type ReactNode } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { LinkDirectoryItem } from "@/lib/types";
import { PageHeading, SectionLinks } from "./page-heading";
import { ResourceStatus } from "./resource-status";

type Group = { id: string; title: string; short?: string; items: LinkDirectoryItem[] };

/** Turns the phrases listed in introLinks into links. */
function withLinks(text: string, links: Record<string, string>): ReactNode {
  const phrase = Object.keys(links || {}).find((key) => text.includes(key));
  if (!phrase) return text;
  const [before, after] = text.split(phrase);
  return <>{before}<a href={links[phrase]} target="_blank" rel="noreferrer" className="text-accent underline underline-offset-2">{phrase}</a>{after}</>;
}

function Official() {
  return <BadgeCheck role="img" aria-label="Official" className="ml-1.5 inline-block size-4 align-[-3px] text-accent" />;
}

function LinkRow({ item }: { item: LinkDirectoryItem }) {
  const links = item.links || [], primary = links[0], several = links.length > 1;
  return (
    <li className="group relative flex items-start gap-3 border-b border-line px-4 py-3 hover:bg-hover sm:px-5 md:odd:border-r md:last:odd:col-span-2 md:last:odd:border-r-0">
      <div className="min-w-0 flex-1">
        <p className="font-medium leading-snug text-ink">
          {primary ? <a href={primary.url} target="_blank" rel="noreferrer" className="group-hover:text-accent after:absolute after:inset-0 after:content-['']">{item.title}</a> : item.title}
          {item.src === "official" && <Official />}
        </p>
        {item.desc && <p className="mt-0.5 text-sm text-muted">{item.desc}</p>}
        {several && (
          <div className="mt-2 flex flex-wrap gap-2">
            {links.map((link) => (
              <span key={link.url + link.label} className="inline-flex flex-wrap items-center gap-1">
                <a href={link.url} target="_blank" rel="noreferrer" className="relative z-10 rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink hover:border-accent hover:text-accent">{link.label}</a>
                {link.url !== primary.url && <ResourceStatus url={link.url} auth="public" />}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className="flex shrink-0 items-center gap-2 pt-0.5">
        {item.src === "student" && <span className="text-[11px] leading-5 text-muted">Student-run</span>}
        {primary && <ResourceStatus url={primary.url} auth={primary.auth ?? item.auth} short />}
        {primary && <ArrowUpRight aria-hidden="true" className="size-4 text-muted group-hover:text-accent" />}
      </div>
    </li>
  );
}

export function LinkDirectory({ groups, intro, introLinks }: { groups: Group[]; intro: string; introLinks: Record<string, string> }) {
  const [q, setQ] = useState("");
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const pins = groups.flatMap((group) => group.items).filter((item) => item.pin && item.links?.length).sort((a, b) => a.pin!.order - b.pin!.order);
  const shown = groups.map((group) => ({
    ...group,
    items: group.items.filter((item) => {
      const text = [group.title, item.title, item.desc, item.pin?.title, item.pin?.tag, ...(item.links || []).map((link) => link.label)].join(" ").toLowerCase();
      return words.every((word) => text.includes(word));
    }),
  })).filter((group) => group.items.length);

  return (
    <>
      <PageHeading
        title="Important links"
        description={<>{withLinks(intro, introLinks)} <span className="whitespace-nowrap"><Official /> marks official IITM pages.</span></>}
        actions={<input type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search links" placeholder="Search a link, try exit, calendar, resume" className="h-11 w-full max-w-md border border-line bg-surface px-4 text-sm shadow-sm" />}
      />
      {!words.length && (
        <>
          <section aria-labelledby="links-most-used" className="mb-6">
            <h2 id="links-most-used" className="mb-2.5 text-xl">Most used</h2>
            <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {pins.map((item) => (
                <li key={item.title}>
                  <a href={item.links![0].url} target="_blank" rel="noreferrer" className="panel group block h-full px-4 py-3 transition-colors hover:border-accent/40 hover:bg-hover">
                    <span className="block font-serif text-lg leading-snug text-heading group-hover:text-accent">{item.pin!.title}</span>
                    <span className="mt-0.5 block text-xs text-muted">{item.pin!.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <SectionLinks label="Link groups" items={groups.map((group) => ({ href: `#${group.id}`, label: group.short || group.title }))} />
        </>
      )}
      <div className="mt-5 grid gap-6">
        {shown.map((group) => (
          <section key={group.id} id={group.id} className="min-w-0 scroll-mt-24">
            <h2 className="mb-2.5 text-xl">{group.title}</h2>
            <div className="panel overflow-hidden">
              <ul className="-mb-px grid md:grid-cols-2">{group.items.map((item) => <LinkRow key={item.title} item={item} />)}</ul>
            </div>
          </section>
        ))}
        {!shown.length && <p className="panel p-5 text-sm text-muted">No link matches. Try another word.</p>}
      </div>
    </>
  );
}
