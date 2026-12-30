"use client";

import { useEffect, useRef, useState } from "react";

const GOLD = ["#e8b64a", "#f3d27a", "#d99a2b"];
const FLAGS = ["#e8b64a", "#e8729f", "#2fb8a4", "#4c8df6"];
/** A wire hung in five soft bows with a small flag every few steps. Heights follow the same curve as the wire. */
const BOWS = 5, STEP = 1000 / BOWS, COUNT = 25;
const flags = Array.from({ length: COUNT }, (_, i) => { const x = ((i + 0.5) / COUNT) * 1000, t = (x % STEP) / STEP; return { x, y: 4 + 4 * 30 * t * (1 - t) * 0.5, color: FLAGS[i % FLAGS.length], delay: (i * 0.41) % 3 }; });
/** A few gold flecks that rise and twinkle behind the hero text. Spread by arithmetic so server and browser agree. */
const flecks = Array.from({ length: 16 }, (_, i) => ({ left: (i * 41 + 9) % 100, top: 8 + ((i * 23) % 70), size: 3 + (i % 3) * 1.5, time: 5 + ((i * 7) % 6), delay: -((i * 1.9) % 9), color: GOLD[i % GOLD.length] }));

type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; hue: string; size: number };

/** Fireworks in plain 2D canvas: one burst every couple of seconds on the right of the hero, resting when it is off screen or the tab is hidden. */
function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = ref.current, ctx = node?.getContext("2d");
    if (!node || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 1, h = 1, dpr = 1, raf = 0, last = 0, next = 0.6, seen = false, sparks: Spark[] = [], rockets: { x: number; y: number; to: number; vy: number }[] = [];
    const dark = () => document.documentElement.classList.contains("dark") || document.documentElement.dataset.theme === "dark";
    const size = () => { w = Math.max(1, node.clientWidth); h = Math.max(1, node.clientHeight); dpr = Math.min(window.devicePixelRatio || 1, 1.5); node.width = Math.round(w * dpr); node.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const palette = () => dark() ? ["#f3d27a", "#ffb7c5", "#8be3d4", "#ffffff", "#e8b64a"] : ["#c98a14", "#c2456f", "#168f7d", "#b8860b", "#d9534f"];
    const burst = (x: number, y: number) => {
      const colors = palette(), a = colors[Math.floor(Math.random() * colors.length)], b = colors[Math.floor(Math.random() * colors.length)], n = 46 + Math.floor(Math.random() * 18), power = 70 + Math.random() * 55;
      for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, v = power * (0.82 + Math.random() * 0.22); sparks.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, life: 1, fade: 0.55 + Math.random() * 0.3, hue: i % 3 ? a : b, size: 1.3 + Math.random() * 1.2 }); }
    };
    const launch = () => { const x = w * (w < 700 ? 0.15 + Math.random() * 0.7 : 0.52 + Math.random() * 0.42); rockets.push({ x, y: h * 0.78, to: h * (0.14 + Math.random() * 0.3), vy: -(260 + Math.random() * 60) }); };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      next -= dt; if (next <= 0 && rockets.length < 2) { launch(); next = 1.8 + Math.random() * 1.6; }
      // Trails: fade what is already drawn instead of clearing it.
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = dark() ? "lighter" : "source-over";
      for (const r of rockets) { r.y += r.vy * dt; ctx.globalAlpha = 0.7; ctx.fillStyle = dark() ? "#f3d27a" : "#c98a14"; ctx.fillRect(r.x - 0.8, r.y, 1.6, 7); }
      rockets = rockets.filter((r) => { if (r.y <= r.to) { burst(r.x, r.y); return false; } return true; });
      for (const s of sparks) { s.vx *= 1 - 1.5 * dt; s.vy = s.vy * (1 - 1.5 * dt) + 55 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.fade * dt; ctx.globalAlpha = Math.max(0, s.life) * 0.85; ctx.fillStyle = s.hue; ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, 6.3); ctx.fill(); }
      sparks = sparks.filter((s) => s.life > 0);
      ctx.globalAlpha = 1;
    };
    const update = () => { cancelAnimationFrame(raf); if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    size();
    const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; update(); });
    const resize = new ResizeObserver(size);
    watch.observe(node); resize.observe(node);
    document.addEventListener("visibilitychange", update);
    return () => { cancelAnimationFrame(raf); watch.disconnect(); resize.disconnect(); document.removeEventListener("visibilitychange", update); };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] h-full w-full" />;
}

/** The new year on the first screen: bunting, fireworks, a gold shimmer and a greeting that names the year being welcomed. */
export function FestiveHero({ exam }: { exam?: string }) {
  const [year, setYear] = useState(0);
  // In December the year being welcomed is the one about to begin.
  useEffect(() => { const now = new Date(); setYear(now.getFullYear() + (now.getMonth() === 11 ? 1 : 0)); }, []);
  if (!year) return null;
  return (
    <>
      <Fireworks />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-10 overflow-hidden">
        <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-6 w-full" fill="none">
          <path d={Array.from({ length: BOWS }, (_, i) => `${i ? "" : "M0 0"}Q${i * STEP + STEP / 2} 32 ${(i + 1) * STEP} 0`).join("")} stroke="#d99a2b" strokeOpacity=".75" vectorEffect="non-scaling-stroke" />
        </svg>
        {flags.map((flag, i) => <span key={i} className={`ny-flag absolute h-3 w-2.5 ${i % 2 ? "max-sm:hidden" : ""}`} style={{ left: `${flag.x / 10}%`, top: flag.y, background: flag.color, animationDelay: `${flag.delay}s` }} />)}
      </div>
      <div aria-hidden="true" className="ny-sheen pointer-events-none absolute inset-0 overflow-hidden">
        {flecks.map((fleck, i) => <span key={i} className={`ny-fleck absolute rounded-full ${i % 2 ? "max-sm:hidden" : ""}`} style={{ left: `${fleck.left}%`, top: `${fleck.top}%`, width: fleck.size, height: fleck.size, background: fleck.color, animationDuration: `${fleck.time}s`, animationDelay: `${fleck.delay}s` }} />)}
      </div>
      <p className="landing-rise relative z-10 mb-4 inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface/85 px-3.5 py-1.5 text-sm text-ink shadow-sm">
        <span aria-hidden="true" className="ny-star size-2 rotate-45 rounded-[2px]" />
        Welcome to {year}{exam && <span className="text-muted max-sm:hidden">· {exam}</span>}
      </p>
    </>
  );
}
