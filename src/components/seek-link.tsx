import { ExternalLink } from "lucide-react";

/** Small link to the official course page on the IITM Seek portal. It stays clickable on cards that are one large link. */
export function SeekLink({ href, code, className = "" }: { href: string; code: string; className?: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={`${code} on the official Seek portal`} title="Official Seek portal, for enrolled students"
      className={`relative z-10 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs text-ink hover:border-accent hover:text-accent ${className}`}>
      Seek<ExternalLink aria-hidden="true" className="size-3" />
    </a>
  );
}
