"use client";

import { useEffect, useState } from "react";
import { Fireworks } from "./festive-fireworks";

const AREA: [number, number, number, number] = [0.08, 0.92, 0.12, 0.5], EVERY: [number, number] = [1.3, 2.4];
const STARS = Array.from({ length: 11 }, (_, i) => ({ x: 4 + i * 9.2, size: 9 + (i % 3) * 3, delay: -((i * 0.53) % 3), drop: 3 + ((i * 7) % 5) * 2 }));

/** A strip above the footer: a thread of gold stars, a few fireworks behind it and a wish for the year. */
export function NewYearBand() {
  const [year, setYear] = useState(0);
  useEffect(() => { const now = new Date(); setYear(now.getFullYear() + (now.getMonth() === 11 ? 1 : 0)); }, []);
  if (!year) return null;
  return (
    <div className="relative mb-3 flex min-h-[9.5rem] flex-col justify-between overflow-hidden rounded-2xl print:hidden">
      <Fireworks area={AREA} every={EVERY} gold power={1.7} className="absolute inset-0 h-full w-full" />
      <div aria-hidden="true" className="relative h-9">
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#d99a2b]/70 to-transparent" />
        {STARS.map((star, i) => <span key={i} className={`ny-twinkle absolute -translate-x-1/2 ${i % 2 ? "max-sm:hidden" : ""}`} style={{ left: `${star.x}%`, top: star.drop, width: star.size, height: star.size, animationDelay: `${star.delay}s` }} />)}
      </div>
      <p className="relative pb-3 text-center font-serif text-lg text-heading sm:text-xl">
        Here’s to {year}. <span className="text-muted">All the best for the term ahead.</span>
      </p>
    </div>
  );
}
