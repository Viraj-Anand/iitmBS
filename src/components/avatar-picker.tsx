"use client";

import { useEffect, useRef, useState } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { AvatarIcon } from "./avatar";
import { HumanAvatar } from "./human-avatar";
import { PORTRAIT_COUNT, portraitKeys, type Avatar } from "@/lib/avatars";
import { ChatError, MAX_ATTACHMENT_BYTES, uploadChatPhoto } from "@/lib/chat";
import {
  BG_COLORS, EYE_COLORS, HAIR_COLORS, OPTIONS, OUTFIT_COLORS, PRESETS, SKINS, randomHuman, readHuman, type HumanConfig,
} from "@/lib/human-avatar";

const button = "rounded-full border border-line px-4 py-2 text-sm hover:bg-hover disabled:opacity-50";

function Swatches({ label, colors, value, onPick }: { label: string; colors: string[]; value: string | number; onPick: (value: string | number) => void }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1.5">
      {colors.map((color, index) => {
        const chosen = typeof value === "number" ? value === index : value.toLowerCase() === color.toLowerCase();
        return (
          <button key={color} type="button" role="radio" aria-checked={chosen} aria-label={`${label} ${index + 1}`} onClick={() => onPick(typeof value === "number" ? index : color)}
            className={`size-7 rounded-full border ${chosen ? "ring-2 ring-accent ring-offset-2 ring-offset-surface" : "border-line"}`} style={{ background: color }} />
        );
      })}
    </div>
  );
}

/** The pop-up where a student builds their own face. Nothing is saved until Save. */
function AvatarEditor({ initial, onSave, onClose, saving, error }: { initial: HumanConfig; onSave: (config: HumanConfig) => void; onClose: () => void; saving: boolean; error: string }) {
  const [config, setConfig] = useState<HumanConfig>(initial);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && !saving) onClose(); };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = overflow; };
  }, [onClose, saving]);
  const set = <K extends keyof HumanConfig>(key: K, value: HumanConfig[K]) => setConfig((old) => ({ ...old, [key]: value }));
  const select = (key: keyof typeof OPTIONS, label: string) => (
    <label className="grid gap-1 text-sm">
      <span className="text-muted">{label}</span>
      <select value={config[key]} onChange={(event) => set(key, Number(event.target.value))} className="rounded-lg border border-line bg-canvas px-2 py-1.5 text-sm">
        {OPTIONS[key].map((name, index) => <option key={name} value={index}>{name}</option>)}
      </select>
    </label>
  );
  const group = (title: string, body: React.ReactNode) => (
    <div className="grid gap-1.5"><span className="text-sm text-muted">{title}</span>{body}</div>
  );
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-3" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="avatar-editor-title" className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h2 id="avatar-editor-title" className="text-xl">Design your avatar</h2>
          <button ref={closeRef} type="button" onClick={onClose} disabled={saving} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-hover">×</button>
        </div>
        <div className="grid min-h-0 flex-1 gap-5 overflow-y-auto p-5 md:grid-cols-[14rem_1fr]">
          <div className="flex flex-col items-center gap-3 md:sticky md:top-0 md:self-start">
            <HumanAvatar config={config} size={200} />
            <div className="flex gap-2">
              <button type="button" className={button} onClick={() => setConfig(randomHuman())}>Surprise me</button>
              <button type="button" className={button} onClick={() => setConfig(initial)}>Undo</button>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {group("Skin tone", <Swatches label="Skin tone" colors={SKINS} value={config.skin} onPick={(v) => set("skin", v as number)} />)}
            {group("Face size", (
              <input type="range" min={0} max={2} step={1} value={config.size} onChange={(event) => set("size", Number(event.target.value))} aria-label="Face size" className="accent-[var(--accent,#7a1f2b)]" />
            ))}
            {select("shape", "Face shape")}
            {select("hair", "Hair style")}
            {group("Hair colour", <Swatches label="Hair colour" colors={HAIR_COLORS} value={config.hairColor} onPick={(v) => set("hairColor", v as string)} />)}
            {select("eyes", "Eyes")}
            {group("Eye colour", <Swatches label="Eye colour" colors={EYE_COLORS} value={config.eyeColor} onPick={(v) => set("eyeColor", v as string)} />)}
            {select("brows", "Eyebrows")}
            {select("mouth", "Mouth")}
            {select("beard", "Beard")}
            {select("mustache", "Moustache")}
            {select("glasses", "Eyewear")}
            {select("outfit", "Outfit")}
            {group("Outfit colour", <Swatches label="Outfit colour" colors={OUTFIT_COLORS} value={config.outfitColor} onPick={(v) => set("outfitColor", v as string)} />)}
            {group("Background", <Swatches label="Background" colors={BG_COLORS} value={config.bg} onPick={(v) => set("bg", v as string)} />)}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line px-5 py-3">
          {error && <p role="alert" className="mr-auto text-sm text-amber-500">{error}</p>}
          <button type="button" className={button} onClick={onClose} disabled={saving}>Cancel</button>
          <button type="button" className="rounded-full bg-accent px-5 py-2 text-sm text-on-accent disabled:opacity-60" onClick={() => onSave(config)} disabled={saving}>{saving ? "Saving…" : "Save avatar"}</button>
        </div>
      </div>
    </div>
  );
}

/** The pop-up of 3D portraits. */
function Avatar3dDialog({ current, onPick, onClose, saving, error }: { current: string | null; onPick: (key: string) => void; onClose: () => void; saving: boolean; error: string }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape" && !saving) onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, saving]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-3" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="av3d-title" className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="av3d-title" className="text-xl">Choose a 3D avatar</h2>
          <button type="button" onClick={onClose} disabled={saving} aria-label="Close" className="grid size-9 place-items-center rounded-full hover:bg-hover">×</button>
        </div>
        <div className="overflow-y-auto p-5">
          <div role="radiogroup" aria-label="3D avatars" className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {portraitKeys().map((key, i) => (
              <button key={key} type="button" role="radio" aria-checked={current === key} aria-label={`Avatar ${i + 1}`} disabled={saving} onClick={() => onPick(key)}
                className={`grid place-items-center rounded-full p-1 hover:bg-hover ${current === key ? "ring-2 ring-accent" : ""}`}>
                <AvatarIcon avatar={{ kind: "avatar3d", key }} name={key} size={84} />
              </button>
            ))}
          </div>
          {error && <p role="alert" className="mt-3 text-sm text-amber-500">{error}</p>}
        </div>
      </div>
    </div>
  );
}

/** The account page's avatar card: pick a ready-made face, design your own, upload a photo, or use initials. */
export function AvatarPicker({ client, name, avatar, onChange }: { client: SupabaseClient | null; name: string; avatar: Avatar | null; onChange: (avatar: Avatar) => void }) {
  const [editing, setEditing] = useState(false);
  const [picking3d, setPicking3d] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [editorError, setEditorError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function saveCustom(config: HumanConfig) {
    if (!client) return;
    setBusy(true); setEditorError("");
    const { error: failure } = await client.rpc("set_avatar_custom", { p_config: config });
    setBusy(false);
    if (failure) { setEditorError(failure.message); return; }
    onChange({ kind: "custom", key: null, config: config as unknown as Record<string, number | string> });
    setEditing(false);
  }

  async function usePreset(index: string) {
    const preset = PRESETS[Number(index)];
    if (!preset) return;
    setError("");
    await saveCustom(preset.config);
  }

  async function use3d(key: string) {
    if (!client) return;
    setBusy(true); setEditorError("");
    const { error: failure } = await client.rpc("set_avatar", { p_kind: "avatar3d", p_key: key });
    setBusy(false);
    if (failure) { setEditorError(failure.message); return; }
    onChange({ kind: "avatar3d", key, config: null });
    setPicking3d(false);
  }

  async function useInitials() {
    if (!client) return;
    setBusy(true); setError("");
    const { error: failure } = await client.rpc("set_avatar", { p_kind: "initials", p_key: null });
    setBusy(false);
    if (failure) { setError(failure.message); return; }
    onChange({ kind: "initials", key: null, config: null });
  }

  async function uploadPhoto(file: File | undefined) {
    if (!file || !client) return;
    setError("");
    if (file.size > MAX_ATTACHMENT_BYTES) { setError("Keep images under 8 MB."); return; }
    setBusy(true);
    try {
      const uploaded = await uploadChatPhoto(client, file, "avatar");
      const { error: failure } = await client.rpc("set_avatar_photo", { p_key: uploaded.key });
      if (failure) throw new ChatError("refused", failure.message);
      onChange({ kind: "photo", key: uploaded.key, config: null });
    } catch (problem) {
      setError(problem instanceof ChatError ? problem.message : "The photo could not be saved. Try again.");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const current = avatar?.kind === "custom" ? readHuman(avatar.config) : null;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-5">
        <AvatarIcon avatar={avatar} name={name} size={96} />
        <div className="grid min-w-0 gap-3">
          <div className="flex flex-wrap items-end gap-3">
            {PORTRAIT_COUNT > 0 && <button type="button" className="rounded-full bg-accent px-4 py-2 text-sm text-on-accent disabled:opacity-60" disabled={busy || !client} onClick={() => { setEditorError(""); setPicking3d(true); }}>Choose a 3D avatar</button>}
            <label className="grid gap-1 text-sm">
              <span className="text-muted">Or a cartoon face</span>
              <select value="" disabled={busy} onChange={(event) => void usePreset(event.target.value)} className="min-w-44 rounded-lg border border-line bg-canvas px-2 py-2 text-sm">
                <option value="" disabled>Choose a look…</option>
                {PRESETS.map((preset, index) => <option key={preset.name} value={index}>{preset.name}</option>)}
              </select>
            </label>
            <button type="button" className={button} disabled={busy || !client} onClick={() => { setEditorError(""); setEditing(true); }}>Customize avatar</button>
          </div>
          <div className="flex flex-wrap gap-2">
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" disabled={busy} onChange={(event) => void uploadPhoto(event.target.files?.[0])} />
            <button type="button" className={button} disabled={busy || !client} onClick={() => fileRef.current?.click()}>{busy ? "Working…" : "Upload a photo"}</button>
            <button type="button" className={button} disabled={busy || avatar?.kind === "initials" || !avatar} onClick={() => void useInitials()}>Use my initials</button>
          </div>
        </div>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-amber-500">{error}</p>}
      <p className="mt-3 text-xs text-muted">Shown on the PYQ leaderboard, in student chat, and here. A moderator can reset an avatar that breaks the chat rules.</p>
      {picking3d && <Avatar3dDialog current={avatar?.kind === "avatar3d" ? avatar.key : null} onPick={(key) => void use3d(key)} onClose={() => setPicking3d(false)} saving={busy} error={editorError} />}
      {editing && <AvatarEditor initial={current ?? PRESETS[0].config} onSave={(config) => void saveCustom(config)} onClose={() => setEditing(false)} saving={busy} error={editorError} />}
    </div>
  );
}
