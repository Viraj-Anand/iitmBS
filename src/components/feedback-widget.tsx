"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { browserClient } from "@/lib/supabase";
import { useCompanion } from "./companion-provider";

const KINDS = [
  { id: "praise", label: "Praise", placeholder: "What do you like about the site?",
    note: "It can be shown on the home page after a check.", thanks: "Thanks! Your note can appear on the home page after a check." },
  { id: "problem", label: "Problem", placeholder: "What is wrong, and where?",
    note: "Only the site team sees this.", thanks: "Thanks! The site team will look into it." },
  { id: "suggestion", label: "Suggestion", placeholder: "What should we add or change?",
    note: "Only the site team sees this.", thanks: "Thanks! The site team will read it." },
] as const;

const REPORT = "companion-report";
/** Opens the feedback box on "Problem", from a link or button anywhere on the site. */
export const openReport = () => window.dispatchEvent(new Event(REPORT));

/** Floating "Feedback" button, open on every page. Signed-in users can leave
 * one note of praise (a second send changes it) and several problems and suggestions. */
export function FeedbackWidget() {
  const { user, signIn, enabled } = useCompanion();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<(typeof KINDS)[number]["id"]>("praise");
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const field = useRef<HTMLTextAreaElement>(null);
  const [asked, setAsked] = useState(0);

  const chosen = KINDS.find((k) => k.id === kind)!;

  useEffect(() => {
    const report = () => {
      setKind("problem");
      setStatus((now) => (now === "sending" ? now : "idle"));
      setOpen(true);
      setAsked((count) => count + 1);
    };
    window.addEventListener(REPORT, report);
    return () => window.removeEventListener(REPORT, report);
  }, []);
  useEffect(() => { if (asked) field.current?.focus({ preventScroll: true }); }, [asked]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function send() {
    setStatus("sending");
    setError("");
    const { error: err } = await (browserClient()?.rpc("submit_site_feedback", {
      p_name: name, p_body: body, p_kind: kind, p_page: window.location.pathname,
    }) ?? Promise.resolve({ error: null }));
    if (err) { setStatus("error"); setError(err.message); return; }
    setStatus("sent");
    setBody("");
  }

  // It would cover the message box there.
  if (!open && /^\/chat\/?$/.test(path)) return null;
  return (
    <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div role="dialog" aria-label="Share feedback" className="mb-3 w-[min(90vw,22rem)] rounded-2xl border border-line bg-surface p-4 shadow-[0_28px_60px_-28px_var(--shadow)]">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-medium text-heading">Share feedback</h2>
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="rounded-full p-1 text-muted hover:bg-hover hover:text-ink">
              <X className="h-4 w-4" />
            </button>
          </div>
          {!user ? (
            <div className="mt-2 text-sm text-muted">
              <p>Sign in to send praise, a problem or a suggestion.</p>
              {enabled && <button type="button" onClick={signIn} className="mt-3 min-h-10 rounded-full bg-accent px-4" style={{ color: "var(--on-accent)" }}>Sign in with Google</button>}
            </div>
          ) : status === "sent" ? (
            <p className="mt-2 text-sm text-muted">{chosen.thanks}</p>
          ) : (
            <div className="mt-3 space-y-2">
              <div role="group" aria-label="Kind of feedback" className="flex flex-wrap gap-2">
                {KINDS.map((k) => (
                  <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}
                    className={`rounded-full border px-3 py-1 text-sm ${kind === k.id ? "border-accent bg-accent" : "border-line hover:bg-hover"}`}
                    style={kind === k.id ? { color: "var(--on-accent)" } : undefined}>
                    {k.label}
                  </button>
                ))}
              </div>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                aria-label="Your name (optional)"
                maxLength={60}
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm outline-none focus:border-accent/50"
              />
              <textarea
                ref={field}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={chosen.placeholder}
                aria-label="Your feedback"
                maxLength={300}
                rows={3}
                className="w-full resize-none rounded-lg border border-line bg-canvas px-3 py-2 text-sm outline-none focus:border-accent/50"
              />
              <p className="text-xs text-muted">{chosen.note}</p>
              {status === "error" && <p className="text-xs text-red-500">{error}</p>}
              <button
                type="button"
                disabled={status === "sending" || !body.trim()}
                onClick={send}
                className="w-full rounded-full bg-accent px-4 py-2 text-sm font-medium disabled:opacity-50"
                style={{ color: "var(--on-accent)" }}
              >
                {status === "sending" ? "Sending…" : "Send"}
              </button>
            </div>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={() => { if (!open && status !== "sending") setStatus("idle"); setOpen(!open); }}
        aria-label="Give feedback"
        className="ml-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent shadow-[0_12px_30px_-10px_var(--shadow)] transition hover:-translate-y-0.5"
        style={{ color: "var(--on-accent)" }}
      >
        <MessageCircle className="h-5 w-5" />
      </button>
    </div>
  );
}
