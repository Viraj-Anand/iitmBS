/** The built-in avatar set: a small illustrated choice, or plain initials.
 * Keep this list in step with supabase/migrations/0029_avatars.sql. */
import portraits from "./portraits.json";

export const BUILTIN_AVATARS = ["fox", "owl", "cat", "panda", "robot", "rocket", "compass", "leaf", "star", "bolt", "book", "sprout"] as const;
export type BuiltinAvatar = (typeof BUILTIN_AVATARS)[number];
export type AvatarKind = "initials" | "builtin" | "custom" | "photo" | "avatar3d";
export type Avatar = { kind: AvatarKind; key: string | null; config?: Record<string, number | string> | null };

/** Where uploaded profile photos live. The key is always avatar/<uuid>.<ext> (checked by the database).
 * Served via chat-media so a private Filebase bucket still works on Free. */
export function photoUrl(key: string): string | null {
  if (!/^avatar\/[a-f0-9-]{36}\.(jpg|jpeg|png|webp|gif)$/.test(key)) return null;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  return base ? `${base}/functions/v1/chat-media/${key}` : `https://s3.filebase.io/iitmbs/${key}`;
}

const PALETTE = ["#c8352f", "#b5651d", "#9a7d0a", "#4f8a3d", "#1f7a6c", "#2e6fa8", "#5a56c9", "#9b3f9e", "#c23a72"];

/** A stable colour for a name, so the same person always gets the same one. */
export function colorFor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return PALETTE[hash % PALETTE.length];
}

export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return (words[0]?.[0] || "?").toUpperCase() + (words.length > 1 ? (words[words.length - 1][0] || "").toUpperCase() : "");
}

/** How many 3D portraits are installed (see scripts/avatars/build-portraits.mjs). */
export const PORTRAIT_COUNT: number = portraits.count;
export const portraitKeys = () => Array.from({ length: PORTRAIT_COUNT }, (_, i) => `portrait-${String(i + 1).padStart(2, "0")}`);

export function avatar3dSrc(key: string): string | null {
  return /^portrait-\d{2}$/.test(key) ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/avatars3d/${key}.webp` : null;
}
