"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Star, X } from "lucide-react";

const HIDDEN = "iitmbs-greetings-hidden";
/** Each card: a front that says Happy New Year in its own way, and a wish on the back. */
const CARDS = [
  { tilt: -8, c1: "#f6d77f", c2: "#d99a2b", ink: "#5a3a05", rib: "#a8321f", wish: "May 2027 bring grades you are proud of and exams that feel kind.", tip: "Before the end term, give weeks 9 to 12 extra revision time. They are the newest and the easiest to forget." },
  { tilt: 5, c1: "#ffa7c2", c2: "#d9507f", ink: "#4a0f23", rib: "#7a1f4a", wish: "Fewer backlogs, more clarity, and a term that goes your way.", tip: "Solve week-wise PYQs after each week. It is the quickest way to build command over a topic." },
  { tilt: -4, c1: "#86e6d3", c2: "#1f9d89", ink: "#06332b", rib: "#0c5a68", wish: "Keep going. One week, one paper, one step at a time. A bright 2027 to you.", tip: "Once a week, attempt a full past paper in exam time. Then fix the topics where you lost marks." },
];

/** Greeting cards tucked into the right edge of the screen, a little tilted. Point at one and it leans out, tap and it opens to a wish. */
export function GreetingCards() {
  const path = usePathname();
  const [year, setYear] = useState(0);
  const [open, setOpen] = useState(-1);
  /** First tap slides a card out to show its front; the second opens it to the wish; the third puts it away. */
  const [flipped, setFlipped] = useState(false);
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const now = new Date(); setYear(now.getFullYear() + (now.getMonth() === 11 ? 1 : 0));
    try { setHidden(sessionStorage.getItem(HIDDEN) === "1"); } catch { setHidden(false); }
  }, []);
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(-1); setFlipped(false); } };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  // Not where people are writing or sitting an exam.
  if (!year || hidden || /^\/(practice\/session|chat|moderate|admin)/.test(path)) return null;
  const hide = () => { setHidden(true); try { sessionStorage.setItem(HIDDEN, "1"); } catch { /* Hidden until the page is reloaded. */ } };
  return (
    <aside aria-label="New Year greeting cards" className="ny-cards pointer-events-none fixed right-0 top-1/2 z-30 flex -translate-y-1/2 flex-col items-end gap-5 print:hidden max-md:top-[58%]">
      <button type="button" onClick={hide} aria-label="Hide the greeting cards" className="pointer-events-auto mr-2 grid size-6 place-items-center rounded-full border border-line bg-surface/90 text-muted hover:text-ink">
        <X className="size-3.5" aria-hidden />
      </button>
      {CARDS.map((card, i) => (
        <button
          key={i}
          type="button"
          aria-expanded={open === i && flipped}
          aria-label={open !== i ? `Show greeting card ${i + 1}` : flipped ? "Close this greeting card" : "Open this greeting card to read the wish"}
          onClick={() => { if (open !== i) { setOpen(i); setFlipped(false); } else if (!flipped) setFlipped(true); else { setOpen(-1); setFlipped(false); } }}
          data-shown={(open === i && !flipped) || undefined}
          data-open={(open === i && flipped) || undefined}
          className="ny-card pointer-events-auto"
          style={{ "--tilt": `${card.tilt}deg`, "--c1": card.c1, "--c2": card.c2, "--ink": card.ink, "--rib": card.rib } as React.CSSProperties}
        >
          <span className="ny-card-inner">
            <span className="ny-face ny-front">
              <span className="ny-rib"><img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/icon-192.png`} alt="" aria-hidden="true" className="ny-rib-mark" /></span>
              <svg className="ny-burst" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                {Array.from({ length: 12 }, (_, k) => <path key={k} d="M20 3v7" transform={`rotate(${k * 30} 20 20)`} strokeWidth={k % 2 ? 1.2 : 2} />)}
                <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
              </svg>
              <span className="ny-greet">Happy New Year</span>
              <span className="ny-num">{year}</span>
            </span>
            <span className="ny-face ny-back" aria-hidden={!(open === i && flipped)}>
              <span className="ny-to">A wish for you</span>
              <span className="ny-wish">{card.wish}</span>
              <span className="ny-tip"><b>Study tip</b> {card.tip}</span>
              <span className="ny-sign">With love, Vikash and Vivek</span>
              <span className="ny-seal"><Star className="size-3.5" fill="currentColor" aria-hidden /></span>
            </span>
          </span>
        </button>
      ))}
    </aside>
  );
}
