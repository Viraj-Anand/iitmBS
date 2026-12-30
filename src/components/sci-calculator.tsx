"use client";

import { Calculator, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { evaluate, show } from "@/lib/sci-calc";

type Key = { label: string; put?: string; run?: "clear" | "back" | "equals" | "mc" | "mr" | "mplus" | "mminus" | "ans"; wide?: boolean; tone?: "fn" | "op" | "go" };

const KEYS: Key[][] = [
  [{ label: "sin", put: "sin(", tone: "fn" }, { label: "cos", put: "cos(", tone: "fn" }, { label: "tan", put: "tan(", tone: "fn" }, { label: "log", put: "log(", tone: "fn" }, { label: "ln", put: "ln(", tone: "fn" }],
  [{ label: "sin⁻¹", put: "asin(", tone: "fn" }, { label: "cos⁻¹", put: "acos(", tone: "fn" }, { label: "tan⁻¹", put: "atan(", tone: "fn" }, { label: "eˣ", put: "exp(", tone: "fn" }, { label: "10ˣ", put: "10^", tone: "fn" }],
  [{ label: "√", put: "sqrt(", tone: "fn" }, { label: "x²", put: "^2", tone: "fn" }, { label: "xʸ", put: "^", tone: "fn" }, { label: "n!", put: "!", tone: "fn" }, { label: "1/x", put: "1/(", tone: "fn" }],
  [{ label: "(", put: "(", tone: "fn" }, { label: ")", put: ")", tone: "fn" }, { label: "π", put: "π", tone: "fn" }, { label: "e", put: "e", tone: "fn" }, { label: "Ans", run: "ans", tone: "fn" }],
  [{ label: "7", put: "7" }, { label: "8", put: "8" }, { label: "9", put: "9" }, { label: "⌫", run: "back", tone: "op" }, { label: "AC", run: "clear", tone: "op" }],
  [{ label: "4", put: "4" }, { label: "5", put: "5" }, { label: "6", put: "6" }, { label: "×", put: "×", tone: "op" }, { label: "÷", put: "÷", tone: "op" }],
  [{ label: "1", put: "1" }, { label: "2", put: "2" }, { label: "3", put: "3" }, { label: "+", put: "+", tone: "op" }, { label: "−", put: "−", tone: "op" }],
  [{ label: "0", put: "0" }, { label: ".", put: "." }, { label: "×10ˣ", put: "e", tone: "fn" }, { label: "%", put: "%", tone: "op" }, { label: "=", run: "equals", tone: "go" }],
];

/** A scientific calculator that floats over the page. Type on the keyboard or press the keys. */
export function SciCalculator({ className = "bottom-4 left-4", panelClassName = `${className} max-h-[calc(100dvh-2rem)]` }: { className?: string; /** Where the open calculator sits, with a max-h that keeps it on the screen. */ panelClassName?: string }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [trail, setTrail] = useState("");
  const [degrees, setDegrees] = useState(true);
  const [memory, setMemory] = useState(0);
  const [error, setError] = useState(false);
  const answer = useRef(0);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => { if (open) field.current?.focus(); }, [open]);

  const put = (piece: string) => {
    const box = field.current, start = box?.selectionStart ?? text.length, end = box?.selectionEnd ?? text.length;
    // After a result, a new number starts over and an operator carries on from it.
    const base = trail && result && !error ? ("+-×÷^%!".includes(piece[0]) ? result : "") : text;
    const at = trail && result && !error ? base.length : start, to = trail && result && !error ? base.length : end;
    const next = base.slice(0, at) + piece + base.slice(to);
    setText(next); setTrail(""); setResult(""); setError(false);
    requestAnimationFrame(() => { box?.focus(); box?.setSelectionRange(at + piece.length, at + piece.length); });
  };
  const equals = () => {
    if (!text.trim()) return;
    try { const value = evaluate(text, { degrees, ans: answer.current }); answer.current = value; setTrail(text); setResult(show(value)); setError(false); }
    catch (e) { setError(true); setResult(e instanceof Error ? e.message : "Error"); setTrail(text); }
  };
  const current = () => { try { return evaluate(text || "0", { degrees, ans: answer.current }); } catch { return NaN; } };
  const run = (action: NonNullable<Key["run"]>) => {
    if (action === "clear") { setText(""); setResult(""); setTrail(""); setError(false); }
    else if (action === "back") { setText(text.slice(0, -1)); setResult(""); setTrail(""); setError(false); }
    else if (action === "equals") equals();
    else if (action === "ans") put("Ans");
    else if (action === "mc") setMemory(0);
    else if (action === "mr") put(show(memory));
    else { const v = result && !error ? Number(result) : current(); if (!Number.isNaN(v)) setMemory(memory + (action === "mplus" ? v : -v)); }
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} aria-label="Open the scientific calculator" title="Scientific calculator" className={`fixed z-40 inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-sm text-ink shadow-lg hover:bg-hover print:hidden ${className}`}>
        <Calculator className="size-4 text-accent" aria-hidden /><span className="max-sm:hidden">Calculator</span>
      </button>
    );
  }
  return (
    <div role="dialog" aria-label="Scientific calculator" onKeyDown={(event) => { event.stopPropagation(); if (event.key === "Escape") setOpen(false); }}
      className={`fixed z-[60] w-[min(20rem,calc(100vw-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface px-3 pb-3 text-ink shadow-2xl print:hidden ${panelClassName}`}>
      <div className="sticky top-0 z-10 -mx-3 flex items-center justify-between gap-2 bg-surface px-3 py-2">
        <p className="flex items-center gap-1.5 text-sm font-medium"><Calculator className="size-4 text-accent" aria-hidden /> Calculator</p>
        <div className="flex items-center gap-1.5">
          <button type="button" aria-pressed={degrees} onClick={() => setDegrees(!degrees)} className="min-h-8 rounded-full border border-line px-2.5 text-xs hover:bg-hover" title="Angles for sin, cos and tan">{degrees ? "DEG" : "RAD"}</button>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close the calculator" className="grid size-8 place-items-center rounded-full hover:bg-hover"><X className="size-4" aria-hidden /></button>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-canvas px-3 py-2 text-right">
        <p className="min-h-4 truncate text-xs text-muted" aria-hidden="true">{trail ? `${trail} =` : memory ? `M = ${show(memory)}` : " "}</p>
        <input ref={field} value={text} onChange={(event) => { setText(event.target.value); setResult(""); setTrail(""); setError(false); }}
          onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); equals(); } }}
          inputMode="none" autoComplete="off" spellCheck={false} aria-label="Expression" placeholder="0"
          className="mono w-full border-0 bg-transparent p-0 text-right text-lg text-ink outline-none focus-visible:outline-none" style={{ boxShadow: "none" }} />
        <p aria-live="polite" className={`mono min-h-7 truncate ${result.length > 13 ? "text-lg" : "text-2xl"} ${error ? "text-base text-[var(--amber)]" : "text-heading"}`}>{result || " "}</p>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-1.5 text-sm" role="group" aria-label="Memory">
        {([["MC", "mc"], ["MR", "mr"], ["M+", "mplus"], ["M−", "mminus"]] as const).map(([label, action]) => (
          <button key={label} type="button" onClick={() => run(action)} className="min-h-7 rounded-lg border border-line text-xs text-muted hover:bg-hover hover:text-ink">{label}</button>
        ))}
        <span aria-hidden="true" />
      </div>
      <div className="mt-1.5 grid gap-1.5">
        {KEYS.map((row, i) => (
          <div key={i} className="grid grid-cols-5 gap-1.5">
            {row.map((key) => (
              <button key={key.label} type="button" onClick={() => (key.run ? run(key.run) : put(key.put ?? key.label))}
                className={`min-h-[clamp(1.75rem,4.6dvh,2.5rem)] rounded-lg border text-sm ${key.tone === "go" ? "border-transparent bg-accent text-on-accent" : key.tone === "fn" ? "border-line bg-canvas text-muted hover:bg-hover hover:text-ink" : key.tone === "op" ? "border-line bg-hover hover:brightness-95" : "border-line bg-surface font-medium hover:bg-hover"}`}>{key.label}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
