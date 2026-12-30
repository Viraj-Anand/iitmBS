/** A person-style avatar is a handful of small numbers and colours.
 * Keep the keys in step with valid_avatar_config() in supabase/migrations/0032_human_avatars.sql. */
export type HumanConfig = {
  skin: number; shape: number; size: number;
  hair: number; hairColor: string;
  eyes: number; eyeColor: string; brows: number; mouth: number;
  beard: number; mustache: number; glasses: number;
  outfit: number; outfitColor: string; bg: string;
};

export const SKINS = ["#fbe0c8", "#f3c9a5", "#e0a97d", "#c58c5f", "#9b6a43", "#6f4628"];
export const HAIR_COLORS = ["#1b1410", "#3a2a1a", "#6b4423", "#a9672a", "#d6a84b", "#c9c9c9", "#b3262e", "#3b5bdb"];
export const OUTFIT_COLORS = ["#2e6fa8", "#c8352f", "#1f7a6c", "#5a56c9", "#c58a1e", "#2b2b30", "#e8e4dc", "#c23a72"];
export const BG_COLORS = ["#f6d9c4", "#d6e9f5", "#dcefd8", "#ecdcf2", "#fbe9a9", "#e2e2e6", "#ffd1d6", "#c9ece4"];
export const EYE_COLORS = ["#2b2118", "#3d6b3f", "#2e5c8a", "#6b4a2b", "#555a63"];

/** Names for each numeric option, in order. The editor builds its dropdowns from these. */
export const OPTIONS: Record<"shape" | "hair" | "eyes" | "brows" | "mouth" | "beard" | "mustache" | "glasses" | "outfit", string[]> = {
  shape: ["Round", "Oval", "Square", "Wide"],
  hair: ["Bald", "Short", "Long", "Curly", "Bun", "Mohawk", "Side part", "Afro"],
  eyes: ["Round", "Narrow", "Wide", "Happy", "Sleepy"],
  brows: ["Flat", "Arched", "Thick", "Angled", "None"],
  mouth: ["Smile", "Neutral", "Grin", "Surprised"],
  beard: ["None", "Stubble", "Full", "Goatee"],
  mustache: ["None", "Classic", "Handlebar", "Thin"],
  glasses: ["None", "Round", "Square", "Sunglasses"],
  outfit: ["T-shirt", "Hoodie", "Collar shirt", "Suit and tie", "Kurta"],
};

export const DEFAULT_HUMAN: HumanConfig = {
  skin: 2, shape: 0, size: 1, hair: 1, hairColor: HAIR_COLORS[1], eyes: 0, eyeColor: EYE_COLORS[0], brows: 1, mouth: 0,
  beard: 0, mustache: 0, glasses: 0, outfit: 0, outfitColor: OUTFIT_COLORS[0], bg: BG_COLORS[1],
};

/** Ready-made faces for the dropdown. Each is a full config, so choosing one is the same as customizing it. */
export const PRESETS: { name: string; config: HumanConfig }[] = [
  { name: "Student", config: DEFAULT_HUMAN },
  { name: "Bookworm", config: { ...DEFAULT_HUMAN, skin: 1, hair: 6, hairColor: HAIR_COLORS[0], glasses: 1, outfit: 2, outfitColor: OUTFIT_COLORS[1], bg: BG_COLORS[3] } },
  { name: "Cool shades", config: { ...DEFAULT_HUMAN, skin: 3, hair: 1, hairColor: HAIR_COLORS[0], glasses: 3, mouth: 2, outfit: 1, outfitColor: OUTFIT_COLORS[5], bg: BG_COLORS[4] } },
  { name: "Long hair", config: { ...DEFAULT_HUMAN, skin: 0, shape: 1, hair: 2, hairColor: HAIR_COLORS[3], eyes: 2, brows: 0, outfit: 4, outfitColor: OUTFIT_COLORS[7], bg: BG_COLORS[6] } },
  { name: "Curly", config: { ...DEFAULT_HUMAN, skin: 4, hair: 3, hairColor: HAIR_COLORS[0], eyes: 3, outfit: 0, outfitColor: OUTFIT_COLORS[2], bg: BG_COLORS[7] } },
  { name: "Bearded", config: { ...DEFAULT_HUMAN, skin: 2, shape: 2, hair: 1, hairColor: HAIR_COLORS[1], beard: 2, brows: 2, outfit: 1, outfitColor: OUTFIT_COLORS[3], bg: BG_COLORS[5] } },
  { name: "Moustache", config: { ...DEFAULT_HUMAN, skin: 3, shape: 3, hair: 6, hairColor: HAIR_COLORS[5], mustache: 2, outfit: 3, outfitColor: OUTFIT_COLORS[5], bg: BG_COLORS[0] } },
  { name: "Top knot", config: { ...DEFAULT_HUMAN, skin: 1, hair: 4, hairColor: HAIR_COLORS[0], eyes: 1, mouth: 2, outfit: 0, outfitColor: OUTFIT_COLORS[4], bg: BG_COLORS[2] } },
  { name: "Punk", config: { ...DEFAULT_HUMAN, skin: 0, hair: 5, hairColor: HAIR_COLORS[7], brows: 3, mouth: 1, outfit: 1, outfitColor: OUTFIT_COLORS[1], bg: BG_COLORS[5] } },
  { name: "Afro", config: { ...DEFAULT_HUMAN, skin: 5, hair: 7, hairColor: HAIR_COLORS[0], eyes: 3, mouth: 2, outfit: 2, outfitColor: OUTFIT_COLORS[4], bg: BG_COLORS[4] } },
];

/** Reads whatever the database holds into a complete config, so a missing or bad field never breaks the drawing. */
export function readHuman(raw: unknown): HumanConfig {
  const out: Record<string, number | string> = { ...DEFAULT_HUMAN };
  if (raw && typeof raw === "object") {
    for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
      if (!(key in DEFAULT_HUMAN)) continue;
      const base = (DEFAULT_HUMAN as Record<string, number | string>)[key];
      if (typeof base === "number" && typeof value === "number" && Number.isFinite(value)) out[key] = value;
      else if (typeof base === "string" && typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value)) out[key] = value;
    }
  }
  return out as HumanConfig;
}

export function randomHuman(): HumanConfig {
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  const n = (key: keyof typeof OPTIONS) => Math.floor(Math.random() * OPTIONS[key].length);
  return {
    skin: Math.floor(Math.random() * SKINS.length), shape: n("shape"), size: Math.floor(Math.random() * 3),
    hair: n("hair"), hairColor: pick(HAIR_COLORS), eyes: n("eyes"), eyeColor: pick(EYE_COLORS), brows: n("brows"), mouth: n("mouth"),
    beard: Math.random() < 0.7 ? 0 : n("beard"), mustache: Math.random() < 0.8 ? 0 : n("mustache"), glasses: Math.random() < 0.6 ? 0 : n("glasses"),
    outfit: n("outfit"), outfitColor: pick(OUTFIT_COLORS), bg: pick(BG_COLORS),
  };
}
