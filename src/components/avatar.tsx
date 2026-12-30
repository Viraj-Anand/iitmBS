import { colorFor, initialsOf, avatar3dSrc, photoUrl, type Avatar as AvatarValue } from "@/lib/avatars";
import { HumanAvatar } from "./human-avatar";

/** The icon shown for each built-in avatar: a simple, friendly glyph that reads well small. */
const GLYPH: Record<string, string> = {
  fox: "M12 4c-2 0-3 2-3 4l-4 2 3 1-1 4 5-2 5 2-1-4 3-1-4-2c0-2-1-4-3-4zm-2 8.5a1 1 0 112 0 1 1 0 01-2 0zm4 0a1 1 0 112 0 1 1 0 01-2 0z",
  owl: "M12 4C8 4 5 7 5 11c0 3 1 5 3 6l-1 3 2-1 1 1 2-1 2 1 1-1 2 1-1-3c2-1 3-3 3-6 0-4-3-7-7-7zm-3 7a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm6 0a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z",
  cat: "M6 4l2 4h8l2-4-1 7a7 7 0 11-10 0zm3 9.5a1 1 0 112 0 1 1 0 01-2 0zm4 0a1 1 0 112 0 1 1 0 01-2 0zM10 17q2 2 4 0",
  panda: "M12 4a8 8 0 00-8 8 8 8 0 1016 0 8 8 0 00-8-8zM6 8a2 2 0 110-4 2 2 0 010 4zm12 0a2 2 0 110-4 2 2 0 010 4zM9 12.5a1.4 1.4 0 112.8 0 1.4 1.4 0 01-2.8 0zm3.2 0a1.4 1.4 0 112.8 0 1.4 1.4 0 01-2.8 0zM11 15.5h2l-1 1.5z",
  robot: "M9 3h6v2h2a2 2 0 012 2v9a2 2 0 01-2 2h-1v2h-2v-2h-4v2H8v-2H7a2 2 0 01-2-2V7a2 2 0 012-2h2V3zm-1 7a1.3 1.3 0 102.6 0A1.3 1.3 0 008 10zm7 0a1.3 1.3 0 102.6 0A1.3 1.3 0 0015 10zM9 15h6v1.5H9z",
  rocket: "M12 2c2.5 2 4 5.5 4 9 0 2-1 4-2 5l.6 3-2.6-1.4L9.4 19 10 16c-1-1-2-3-2-5 0-3.5 1.5-7 4-9zm0 5.5a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zM8 16l-3 3 .8-4zm8 0l3 3-.8-4z",
  compass: "M12 2a10 10 0 100 20 10 10 0 000-20zm3.5 5.5l-2 5-5 2 2-5 5-2zm-3.5 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3z",
  leaf: "M19 5C9 5 5 11 5 17c0 1 .2 1.6.4 2L17 7l1 1L6.6 20c.5.2 1.1.4 2 .4C14.6 20.4 19 15 19 5z",
  star: "M12 2l2.8 6.2 6.7.7-5 4.6 1.4 6.6L12 16.8 6.1 20.1l1.4-6.6-5-4.6 6.7-.7z",
  bolt: "M13 2L4 14h6l-1 8 10-13h-6z",
  book: "M4 4.5A1.5 1.5 0 015.5 3H11v18H5.5A1.5 1.5 0 014 19.5v-15zM20 4.5A1.5 1.5 0 0018.5 3H13v18h5.5a1.5 1.5 0 001.5-1.5v-15z",
  sprout: "M12 22v-9m0 0C7 13 5 9 5 5c4 0 8 2 9 6m-2-6c4 0 6 3 6 7-3 0-6-2-7-5",
};

/** One person's avatar: the built-in glyph they chose, or their initials. Same everywhere: chat, leaderboard, account. */
export function AvatarIcon({ avatar, name, size = 32, className = "" }: { avatar?: { kind: string; key: string | null; config?: unknown } | AvatarValue | null; name: string; size?: number; className?: string }) {
  const config = avatar && "config" in avatar ? avatar.config : null;
  if (avatar?.kind === "custom" && config) return <HumanAvatar config={config} size={size} className={className} />;
  if (avatar?.kind === "avatar3d" && avatar.key && avatar3dSrc(avatar.key)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={avatar3dSrc(avatar.key)!} alt="" width={size} height={size} loading="lazy" className={`shrink-0 rounded-full bg-[#2a2733] object-cover ${className}`} style={{ width: size, height: size }} aria-hidden="true" />;
  }
  if (avatar?.kind === "photo" && avatar.key && photoUrl(avatar.key)) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photoUrl(avatar.key)!} alt="" width={size} height={size} loading="lazy" className={`shrink-0 rounded-full object-cover ${className}`} style={{ width: size, height: size }} aria-hidden="true" />;
  }
  const color = colorFor(name || avatar?.key || "?");
  const glyph = avatar?.kind === "builtin" ? GLYPH[avatar.key || ""] : null;
  return (
    <span className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium text-white ${className}`}
      style={{ width: size, height: size, background: color, fontSize: size * 0.4 }} aria-hidden="true">
      {glyph ? (
        <svg viewBox="0 0 24 24" width={size * 0.6} height={size * 0.6} fill="currentColor" aria-hidden="true"><path d={glyph} /></svg>
      ) : initialsOf(name)}
    </span>
  );
}
