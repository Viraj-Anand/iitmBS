import { browserClient } from "@/lib/supabase";
import type { PyqPaper, PyqQuestion } from "./types";
import { sourcePaperId } from "./collect";
import { natEqual, textEqual } from "./grade";
import { asset } from "@/lib/utils";

type Fix = { question_id: string; option_ids: string[] | null; value: string | null; steps: string[] | null };

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** The AI that writes the new solution gets only text, so it cannot see these. */
const hasPicture = (question: PyqQuestion) => question.stemFigures.length > 0
  || question.options.some((option) => option.figure)
  || [question.stemContent, ...question.options.map((option) => option.content)].some((blocks) =>
    blocks?.some((block) => block.kind === "figure" || block.runs.some((run) => typeof run !== "string")));

type Key = { value?: string; optionIds?: string[] };
/** "0.67", or "A, C" for options. */
export const keyText = (key?: Key | null) => key?.value || (key?.optionIds || []).map((id) => id.toUpperCase()).join(", ");
const sameKey = (a: Key, b: Key) => {
  if (a.value && b.value) return natEqual(a.value, b.value) || textEqual(a.value, b.value);
  return [...(a.optionIds || [])].sort().join() === [...(b.optionIds || [])].sort().join() && !a.value === !b.value;
};

type OfficialKeys = { use: Record<string, string[]>; replaced: Record<string, string[]> };
let official: Promise<OfficialKeys> | null = null;
/** Official keys that the published papers do not hold; made by scripts/pyq/prepare-catalog.mjs. */
function officialKeys() {
  official ??= fetch(asset("/pyq/official-keys.json")).then((res) => { if (!res.ok) throw new Error("missing"); return res.json(); })
    .catch(() => { official = null; return { use: {}, replaced: {} }; });
  return official;
}

/** "0.62 to 0.72" is an accepted range: the middle and half of the width. */
function typedKey(text: string) {
  const range = /^([-+]?\d*\.?\d+)\s*to\s*([-+]?\d*\.?\d+)$/i.exec(text);
  if (!range) return { value: text, tolerance: 0 };
  const [low, high] = [Number(range[1]), Number(range[2])].sort((a, b) => a - b);
  return { value: String(Number(((low + high) / 2).toFixed(8))), tolerance: Number(((high - low) / 2).toFixed(8)) };
}

function toAnswer(question: PyqQuestion, key: string[]): NonNullable<PyqQuestion["answer"]> {
  if (question.type !== "nat") return { kind: question.type, optionIds: key, source: "official" };
  const [first, ...accepted] = key.map(typedKey);
  return { kind: "nat", ...first, source: "official", ...(accepted.length && { accepted }) };
}

/** Uses the official key. The solution stays only if it leads to the same answer. */
function withOfficial(question: PyqQuestion, key: string[] | undefined): PyqQuestion {
  if (!key || question.answer?.source === "official") return question;
  const answer = toAnswer(question, key);
  const old = question.answer;
  const agrees = !old || (old.value
    ? [{ value: answer.value || "", tolerance: answer.tolerance || 0 }, ...(answer.accepted || [])].some((one) => natEqual(old.value!, one.value, one.tolerance) || textEqual(old.value!, one.value, one.tolerance))
    : sameKey(old, answer));
  return { ...question, answer, solution: agrees ? question.solution : { status: "missing", steps: [] } };
}

async function moderatorFixes(paper: PyqPaper) {
  try {
    const client = browserClient();
    if (!client) return new Map<string, Fix>();
    const papers = [...new Set(paper.questions.map((question) => sourcePaperId(question.questionId)))].slice(0, 20);
    const { data } = await client.from("pyq_key_fixes").select("question_id,option_ids,value,steps").in("paper_id", papers);
    return new Map((data as Fix[] | null || []).map((fix) => [fix.question_id, fix]));
  } catch {
    return new Map<string, Fix>();
  }
}

function withFix(question: PyqQuestion, fix: Fix | undefined): PyqQuestion {
  if (!fix) return question;
  const answer = fix.value != null && question.type === "nat"
    ? { kind: "nat", value: fix.value, tolerance: question.answer?.tolerance ?? 0, source: "reviewed" }
    : fix.option_ids?.length ? { kind: question.type, optionIds: fix.option_ids, source: "reviewed" } : question.answer;
  // The old solution led to the old key, so a picture question shows none for now.
  if (hasPicture(question)) return { ...question, answer, solution: { status: "missing", steps: [] } };
  const steps = (fix.steps || []).filter(Boolean).map((step) => ({ html: `<p>${escapeHtml(step)}</p>` }));
  return { ...question, answer, solution: steps.length ? { status: "reviewed", steps } : question.solution };
}

/** Puts the official keys in, then the ones that moderators corrected, and notes the official key where ours is different. */
export async function applyKeyFixes(paper: PyqPaper): Promise<PyqPaper> {
  const [fixes, keys] = await Promise.all([
    moderatorFixes(paper),
    paper.questions.some((question) => !question.skipFromScore && question.answer?.source !== "official") ? officialKeys() : null,
  ]);
  return {
    ...paper,
    questions: paper.questions.map((item) => {
      const question = withOfficial(item, keys?.use[item.questionId]);
      const next = withFix(question, fixes.get(question.questionId));
      const old = keys?.replaced[question.questionId];
      const key = question.answer?.source === "official" ? question.answer : old && toAnswer(question, old);
      return key && next.answer && !sameKey(key, next.answer) ? { ...next, officialAnswer: { value: key.value, optionIds: key.optionIds } } : next;
    }),
  };
}
