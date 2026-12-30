"use client";

import { useEffect, useState } from "react";
import { PartyPopper } from "lucide-react";
import { Fireworks, salvo } from "./festive-fireworks";

const AREA: [number, number, number, number] = [0.22, 0.78, 0.1, 0.5], EVERY: [number, number] = [1, 1.9];
const GOLD = ["#e8b64a", "#f3d27a", "#d99a2b"];
/** A few gold flecks that rise and twinkle behind the hero text. Spread by arithmetic so server and browser agree. */
const flecks = Array.from({ length: 16 }, (_, i) => ({ left: (i * 41 + 9) % 100, top: 8 + ((i * 23) % 70), size: 3 + (i % 3) * 1.5, time: 5 + ((i * 7) % 6), delay: -((i * 1.9) % 9), color: GOLD[i % GOLD.length] }));

/** The new year on the first screen: a big gold year, fireworks and confetti (tap the greeting for a show), a shimmer, and a greeting that names the year being welcomed. */
export function FestiveHero({ exam }: { exam?: string }) {
  const [year, setYear] = useState(0);
  // In December the year being welcomed is the one about to begin.
  useEffect(() => { const now = new Date(); setYear(now.getFullYear() + (now.getMonth() === 11 ? 1 : 0)); }, []);
  if (!year) return null;
  return (
    <>
      <Fireworks area={AREA} every={EVERY} power={1.25} show className="absolute inset-0 z-[2] h-full w-full" />
      <div aria-hidden="true" className="ny-year pointer-events-none absolute right-[3%] top-[9%] z-[1] select-none font-serif leading-none max-lg:hidden">{year}</div>
      <div aria-hidden="true" className="ny-sheen pointer-events-none absolute inset-0 overflow-hidden">
        {flecks.map((fleck, i) => <span key={i} className={`ny-fleck absolute rounded-full ${i % 2 ? "max-sm:hidden" : ""}`} style={{ left: `${fleck.left}%`, top: `${fleck.top}%`, width: fleck.size, height: fleck.size, background: fleck.color, animationDuration: `${fleck.time}s`, animationDelay: `${fleck.delay}s` }} />)}
      </div>
      {[0, 1].map((side) => (
        <button key={side} type="button" onClick={salvo} aria-label="Pop the party poppers" className={`absolute bottom-3 z-[6] grid size-14 place-items-center rounded-full text-[#d99a2b] transition hover:scale-110 max-sm:size-11 ${side ? "right-3" : "left-3"}`} style={{ transform: side ? "scaleX(-1)" : undefined }}>
          <PartyPopper className="size-9 max-sm:size-7" strokeWidth={1.6} aria-hidden />
        </button>
      ))}
      <button type="button" onClick={salvo} title="Fireworks" className="landing-rise relative z-10 mb-4 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/85 px-3.5 py-1.5 text-sm text-ink shadow-sm">
        <span aria-hidden="true" className="ny-star size-2 rotate-45 rounded-[2px]" />
        Welcome to {year}{exam && <span className="text-muted max-sm:hidden">· {exam}</span>}
      </button>
    </>
  );
}
