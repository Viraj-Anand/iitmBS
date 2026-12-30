"use client";

import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; fade: number; hue: string; size: number };
type Piece = { x: number; y: number; vx: number; vy: number; spin: number; turn: number; life: number; hue: string; w: number; g?: number; drag?: number };

export const SALVO = "ny-salvo";
/** Ask every fireworks canvas that listens to put on a show. */
export const salvo = () => window.dispatchEvent(new Event(SALVO));

type Props = {
  /** Where bursts may open, as fractions of the canvas: x from, x to, y from, y to. On narrow screens x spreads over the width. */
  area: [number, number, number, number];
  /** Seconds between rockets, from and to. */
  every: [number, number];
  /** Size of a burst. */
  power?: number;
  /** Only golds, for places that should look like fireworks over a gold card. */
  gold?: boolean;
  /** Put on a show once when the page first opens in this tab, and whenever `salvo()` is called. */
  show?: boolean;
  className?: string;
};

/** Fireworks and confetti in plain 2D canvas. It rests when off screen or when the tab is hidden, and is not drawn at all with reduced motion. */
export function Fireworks({ area, every, power = 1, gold = false, show = false, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null), flat = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = ref.current, top = flat.current, ctx = node?.getContext("2d"), fx = top?.getContext("2d");
    if (!node || !ctx || !top || !fx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 1, h = 1, raf = 0, last = 0, next = 0.5, seen = false, sparks: Spark[] = [], pieces: Piece[] = [], rockets: { x: number; y: number; to: number; vy: number }[] = [], queue: number[] = [];
    const dark = () => document.documentElement.classList.contains("dark") || document.documentElement.dataset.theme === "dark";
    const size = () => { w = Math.max(1, node.clientWidth); h = Math.max(1, node.clientHeight); const dpr = Math.min(window.devicePixelRatio || 1, 1.5); node.width = top.width = Math.round(w * dpr); node.height = top.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); fx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const palette = () => gold ? (dark() ? ["#f3d27a", "#e8b64a", "#ffe9a8", "#d99a2b", "#fff3c9"] : ["#c98a14", "#b8860b", "#d99a2b", "#a8730a", "#e0a82e"]) : dark() ? ["#f3d27a", "#ffb7c5", "#8be3d4", "#ffffff", "#e8b64a", "#9cc2ff"] : ["#c98a14", "#c2456f", "#168f7d", "#b8860b", "#d9534f", "#2f6fd0"];
    const pick = () => { const colors = palette(); return colors[Math.floor(Math.random() * colors.length)]; };
    const burst = (x: number, y: number) => {
      const a = pick(), b = pick(), ring = Math.random() < 0.4, n = (ring ? 54 : 70) + Math.floor(Math.random() * 20), top = (75 + Math.random() * 55) * power;
      for (let i = 0; i < n; i++) {
        const t = (i / n) * Math.PI * 2, v = ring ? top : top * (0.35 + Math.random() * 0.65);
        sparks.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, life: 1, fade: 0.5 + Math.random() * 0.3, hue: i % 3 ? a : b, size: 1.4 + Math.random() * 1.3 });
      }
      // A few slow glitter flecks that hang on after the burst.
      for (let i = 0; i < 12; i++) { const t = Math.random() * 6.3, v = top * 0.25 * Math.random(); sparks.push({ x, y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, life: 1.4, fade: 0.45, hue: "#f3d27a", size: 1 }); }
    };
    const confetti = (n: number) => { for (let i = 0; i < n; i++) pieces.push({ x: Math.random() * w, y: -10 - Math.random() * h * 0.25, vx: (Math.random() - 0.5) * 50, vy: 60 + Math.random() * 90, spin: (Math.random() - 0.5) * 9, turn: Math.random() * 6, life: 1, hue: pick(), w: 4 + Math.random() * 4 }); };
    const launch = () => {
      const [x0, x1, y0, y1] = area, narrow = w < 700, from = narrow ? 0.12 : x0, to = narrow ? 0.88 : x1;
      rockets.push({ x: w * (from + Math.random() * (to - from)), y: h * 0.82, to: h * (y0 + Math.random() * (y1 - y0)), vy: -(280 + Math.random() * 70) });
    };
    /** Two party poppers go off in the bottom corners and throw confetti across the page. */
    const popper = () => {
      for (const side of [-1, 1]) for (let i = 0; i < 46; i++) {
        const aim = (side < 0 ? -1 : -1) * (0.7 + Math.random() * 0.55), v = 520 + Math.random() * 420, dir = side < 0 ? 1 : -1;
        pieces.push({ x: side < 0 ? 34 : w - 34, y: h - 38, vx: Math.cos(aim) * v * dir, vy: Math.sin(aim) * v, spin: (Math.random() - 0.5) * 14, turn: Math.random() * 6, life: 1, hue: pick(), w: 4 + Math.random() * 5, g: 420, drag: 1.7 });
      }
    };
    const play = () => { queue = [0, 0.3, 0.65, 1.05]; confetti(40); popper(); };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
      next -= dt; if (next <= 0 && rockets.length < 3) { launch(); next = every[0] + Math.random() * (every[1] - every[0]); }
      if (queue.length) { queue = queue.map((t) => t - dt); while (queue.length && queue[0] <= 0) { queue.shift(); launch(); } }
      // Trails: fade what is already drawn instead of clearing it.
      ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.2)"; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = dark() ? "lighter" : "source-over";
      for (const r of rockets) { r.y += r.vy * dt; ctx.globalAlpha = 0.75; ctx.fillStyle = dark() ? "#f3d27a" : "#c98a14"; ctx.fillRect(r.x - 0.9, r.y, 1.8, 8); }
      rockets = rockets.filter((r) => { if (r.y <= r.to) { burst(r.x, r.y); return false; } return true; });
      for (const s of sparks) { s.vx *= 1 - 1.4 * dt; s.vy = s.vy * (1 - 1.4 * dt) + 50 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= s.fade * dt; ctx.globalAlpha = Math.max(0, Math.min(1, s.life)) * 0.9; ctx.fillStyle = s.hue; ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, 6.3); ctx.fill(); }
      sparks = sparks.filter((s) => s.life > 0);
      ctx.globalCompositeOperation = "source-over";
      fx.clearRect(0, 0, w, h);
      for (const p of pieces) { if (p.drag) { p.vx *= 1 - p.drag * dt; p.vy = p.vy * (1 - p.drag * dt) + (p.g || 0) * dt; if (p.vy > 150) p.vy = 150; } p.x += (p.vx + Math.sin(now / 400 + p.turn) * 24) * dt; p.y += p.vy * dt; p.turn += p.spin * dt; p.life -= dt * 0.28; fx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.5)); fx.fillStyle = p.hue; fx.save(); fx.translate(p.x, p.y); fx.rotate(p.turn); fx.scale(1, Math.abs(Math.cos(p.turn * 1.7)) * 0.9 + 0.1); fx.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); fx.restore(); }
      pieces = pieces.filter((p) => p.life > 0 && p.y < h + 12);
      ctx.globalAlpha = 1;
    };
    const update = () => { cancelAnimationFrame(raf); if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    size();
    const watch = new IntersectionObserver(([entry]) => { const was = seen; seen = entry.isIntersecting; if (seen && !was && show) { let done = false; try { done = sessionStorage.getItem("ny-intro") === "1"; sessionStorage.setItem("ny-intro", "1"); } catch { /* Shown again on the next visit. */ } if (!done) play(); } update(); });
    const resize = new ResizeObserver(size);
    watch.observe(node); resize.observe(node);
    const again = () => { if (seen) play(); };
    if (show) window.addEventListener(SALVO, again);
    document.addEventListener("visibilitychange", update);
    return () => { cancelAnimationFrame(raf); watch.disconnect(); resize.disconnect(); window.removeEventListener(SALVO, again); document.removeEventListener("visibilitychange", update); };
  }, [area, every, power, gold, show]);
  return <><canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} /><canvas ref={flat} aria-hidden="true" className={`pointer-events-none ${className}`} /></>;
}
