import { readHuman, SKINS, type HumanConfig } from "@/lib/human-avatar";

/** Darkens a #rrggbb colour a little, for shadows and outlines. */
function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.max(0, Math.min(255, Math.round(((n >> shift) & 255) * (1 - amount))));
  return `#${[16, 8, 0].map((s) => channel(s).toString(16).padStart(2, "0")).join("")}`;
}

function Face({ c, skin }: { c: HumanConfig; skin: string }) {
  switch (c.shape) {
    case 1: return <ellipse cx="50" cy="46" rx="19" ry="26" fill={skin} />;
    case 2: return <rect x="29" y="21" width="42" height="50" rx="13" fill={skin} />;
    case 3: return <ellipse cx="50" cy="47" rx="25" ry="22" fill={skin} />;
    default: return <ellipse cx="50" cy="46" rx="22" ry="24" fill={skin} />;
  }
}

function HairBack({ c }: { c: HumanConfig }) {
  const f = c.hairColor;
  if (c.hair === 2) return <path d="M26 48 Q22 18 50 17 Q78 18 74 48 L76 82 L24 82 Z" fill={f} />;
  if (c.hair === 3) return <g fill={f}><circle cx="30" cy="34" r="11" /><circle cx="70" cy="34" r="11" /><circle cx="50" cy="20" r="14" /><circle cx="38" cy="24" r="11" /><circle cx="62" cy="24" r="11" /></g>;
  if (c.hair === 7) return <circle cx="50" cy="36" r="31" fill={f} />;
  if (c.hair === 4) return <circle cx="50" cy="13" r="9" fill={f} />;
  return null;
}

function HairFront({ c }: { c: HumanConfig }) {
  const f = c.hairColor;
  switch (c.hair) {
    case 1: return <path d="M28 40 Q27 20 50 20 Q73 20 72 40 Q64 29 50 29 Q36 29 28 40 Z" fill={f} />;
    case 2: return <path d="M28 46 Q26 20 50 20 Q74 20 72 46 Q66 30 50 30 Q34 30 28 46 Z" fill={f} />;
    case 3: return <path d="M30 38 Q34 26 50 27 Q66 26 70 38 Q60 31 50 32 Q40 31 30 38 Z" fill={f} />;
    case 4: return <path d="M28 40 Q27 20 50 20 Q73 20 72 40 Q64 29 50 29 Q36 29 28 40 Z" fill={f} />;
    case 5: return <path d="M40 27 L41 8 Q50 -2 59 8 L60 27 Q50 22 40 27 Z" fill={f} />;
    case 6: return <path d="M28 42 Q26 19 52 19 Q74 20 72 40 Q60 26 40 34 Q33 37 28 42 Z" fill={f} />;
    case 7: return <path d="M30 38 Q36 25 50 26 Q64 25 70 38 Q60 31 50 32 Q40 31 30 38 Z" fill={f} />;
    default: return null;
  }
}

function Eyes({ c }: { c: HumanConfig }) {
  const xs = [41, 59];
  return (
    <g>
      {xs.map((x) => {
        switch (c.eyes) {
          case 1: return <g key={x}><ellipse cx={x} cy="46" rx="4.2" ry="2.1" fill="#fff" /><circle cx={x} cy="46" r="1.7" fill={c.eyeColor} /></g>;
          case 2: return <g key={x}><circle cx={x} cy="46" r="5.2" fill="#fff" /><circle cx={x} cy="46" r="3" fill={c.eyeColor} /><circle cx={x + 1} cy="45" r="0.9" fill="#fff" /></g>;
          case 3: return <path key={x} d={`M${x - 4} 47 Q${x} 41 ${x + 4} 47`} fill="none" stroke="#2b2118" strokeWidth="2" strokeLinecap="round" />;
          case 4: return <g key={x}><path d={`M${x - 4} 46 Q${x} 50 ${x + 4} 46`} fill="none" stroke="#2b2118" strokeWidth="2" strokeLinecap="round" /></g>;
          default: return <g key={x}><circle cx={x} cy="46" r="4" fill="#fff" /><circle cx={x} cy="46" r="2.3" fill={c.eyeColor} /></g>;
        }
      })}
    </g>
  );
}

function Brows({ c }: { c: HumanConfig }) {
  if (c.brows === 4) return null;
  const col = c.hairColor === "#c9c9c9" ? "#8a8a8a" : c.hairColor;
  const w = c.brows === 2 ? 3.4 : 2;
  const d = (x: number, mirror: number) => {
    switch (c.brows) {
      case 1: return `M${x - 5} 39.5 Q${x} ${36.5} ${x + 5} 39.5`;
      case 3: return `M${x - 5 * mirror} 40 L${x + 5 * mirror} 37.5`;
      default: return `M${x - 5} 38.5 L${x + 5} 38.5`;
    }
  };
  return (
    <g fill="none" stroke={col} strokeWidth={w} strokeLinecap="round">
      <path d={d(41, 1)} /><path d={d(59, -1)} />
    </g>
  );
}

function Mouth({ c }: { c: HumanConfig }) {
  switch (c.mouth) {
    case 1: return <path d="M44 60 L56 60" stroke="#7a3b32" strokeWidth="2" strokeLinecap="round" />;
    case 2: return <path d="M42 57 Q50 69 58 57 Z" fill="#7a3b32" stroke="#7a3b32" strokeWidth="1" strokeLinejoin="round" />;
    case 3: return <ellipse cx="50" cy="61" rx="3.2" ry="4" fill="#7a3b32" />;
    default: return <path d="M43 58 Q50 66 57 58" fill="none" stroke="#7a3b32" strokeWidth="2" strokeLinecap="round" />;
  }
}

function Beard({ c }: { c: HumanConfig }) {
  const f = c.hairColor;
  switch (c.beard) {
    case 1: return <path d="M29 52 Q31 70 50 72 Q69 70 71 52 Q64 64 50 64 Q36 64 29 52 Z" fill={f} opacity="0.35" />;
    case 2: return <path d="M28 48 Q27 74 50 76 Q73 74 72 48 Q70 62 58 63 Q50 60 42 63 Q30 62 28 48 Z" fill={f} />;
    case 3: return <ellipse cx="50" cy="68" rx="5" ry="5.5" fill={f} />;
    default: return null;
  }
}

function Mustache({ c }: { c: HumanConfig }) {
  const f = c.hairColor;
  switch (c.mustache) {
    case 1: return <path d="M40 56 Q45 52 50 55 Q55 52 60 56 Q55 59 50 57 Q45 59 40 56 Z" fill={f} />;
    case 2: return <path d="M50 55 Q44 52 40 56 Q36 58 35 54 Q38 61 46 58 Q50 57 50 57 Q50 57 54 58 Q62 61 65 54 Q64 58 60 56 Q56 52 50 55 Z" fill={f} />;
    case 3: return <path d="M41 55.5 Q50 52 59 55.5" fill="none" stroke={f} strokeWidth="2" strokeLinecap="round" />;
    default: return null;
  }
}

function Glasses({ c }: { c: HumanConfig }) {
  switch (c.glasses) {
    case 1: return <g fill="rgb(255 255 255 / .15)" stroke="#2b2b30" strokeWidth="1.6"><circle cx="41" cy="46" r="7" /><circle cx="59" cy="46" r="7" /><path d="M48 46 L52 46 M34 45 L29 43 M66 45 L71 43" fill="none" /></g>;
    case 2: return <g fill="rgb(255 255 255 / .15)" stroke="#2b2b30" strokeWidth="1.6"><rect x="33" y="40" width="16" height="12" rx="3" /><rect x="51" y="40" width="16" height="12" rx="3" /><path d="M49 45 L51 45 M33 43 L29 42 M67 43 L71 42" fill="none" /></g>;
    case 3: return <g stroke="#111" strokeWidth="1.6"><path d="M32 41 H49 V47 Q49 53 41 53 Q33 53 32 47 Z" fill="#17171c" /><path d="M51 41 H68 V47 Q67 53 59 53 Q51 53 51 47 Z" fill="#17171c" /><path d="M49 43 H51 M32 42 L28 41 M68 42 L72 41" fill="none" /></g>;
    default: return null;
  }
}

function Outfit({ c, skin }: { c: HumanConfig; skin: string }) {
  const o = c.outfitColor, dark = shade(o, 0.25);
  const body = "M8 100 Q12 75 50 73 Q88 75 92 100 Z";
  const neck = <rect x="43" y="60" width="14" height="18" rx="4" fill={shade(skin, 0.12)} />;
  switch (c.outfit) {
    case 1: return (<g>{neck}<path d={body} fill={o} /><path d="M30 76 Q50 90 70 76 Q68 70 50 70 Q32 70 30 76 Z" fill={dark} /><path d="M45 82 V94 M55 82 V94" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" /></g>);
    case 2: return (<g>{neck}<path d={body} fill={o} /><path d="M38 74 L50 90 L62 74 Z" fill="#fff" /><path d="M38 74 L44 73 L50 82 Z M62 74 L56 73 L50 82 Z" fill="#fff" stroke={dark} strokeWidth="0.8" /></g>);
    case 3: return (<g>{neck}<path d={body} fill={o} /><path d="M38 74 L50 92 L62 74 Z" fill="#fff" /><path d="M47 80 L53 80 L52 96 L50 99 L48 96 Z" fill="#b3262e" /><path d="M38 74 L50 92 L40 98 L32 80 Z M62 74 L50 92 L60 98 L68 80 Z" fill={dark} /></g>);
    case 4: return (<g>{neck}<path d={body} fill={o} /><path d="M50 74 V100" stroke={dark} strokeWidth="1.4" /><circle cx="50" cy="82" r="1.2" fill="#f1d9a0" /><circle cx="50" cy="90" r="1.2" fill="#f1d9a0" /><path d="M40 74 Q50 80 60 74" fill="none" stroke={dark} strokeWidth="1.4" /></g>);
    default: return (<g>{neck}<path d={body} fill={o} /><path d="M40 74 Q50 84 60 74 Q50 71 40 74 Z" fill={shade(skin, 0.12)} /></g>);
  }
}

/** A drawn person: face, hair, eyes, outfit and so on, from a small config. Square, clipped to a circle. */
export function HumanAvatar({ config, size = 40, className = "" }: { config: unknown; size?: number; className?: string }) {
  const c = readHuman(config);
  const skin = SKINS[Math.min(Math.max(c.skin, 0), SKINS.length - 1)];
  const scale = 0.92 + 0.08 * Math.min(Math.max(c.size, 0), 2) + (c.size === 2 ? 0.04 : 0);
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={`shrink-0 rounded-full ${className}`} aria-hidden="true" style={{ background: c.bg }}>
      <defs><clipPath id={`ha-${size}`}><circle cx="50" cy="50" r="50" /></clipPath></defs>
      <g clipPath={`url(#ha-${size})`}>
        <rect width="100" height="100" fill={c.bg} />
        <HairBack c={c} />
        <Outfit c={c} skin={skin} />
        <g transform={`translate(50 46) scale(${scale}) translate(-50 -46)`}>
          <circle cx="28.5" cy="48" r="4" fill={shade(skin, 0.08)} /><circle cx="71.5" cy="48" r="4" fill={shade(skin, 0.08)} />
          <Face c={c} skin={skin} />
          <path d="M50 49 Q47 55 50 56" fill="none" stroke={shade(skin, 0.25)} strokeWidth="1.4" strokeLinecap="round" />
          <Eyes c={c} />
          <Brows c={c} />
          <Beard c={c} />
          <Mouth c={c} />
          <Mustache c={c} />
          <Glasses c={c} />
          <HairFront c={c} />
        </g>
      </g>
    </svg>
  );
}
