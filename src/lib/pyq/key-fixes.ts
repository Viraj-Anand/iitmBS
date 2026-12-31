import { browserClient } from "@/lib/supabase";
import type { PyqPaper } from "./types";
import { sourcePaperId } from "./collect";

type Fix = { question_id: string; option_ids: string[] | null; value: string | null; steps: string[] | null };

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Answer keys that moderators corrected after the paper was published. Applied on top of the paper; any failure leaves the paper as it is. */
export async function applyKeyFixes(paper: PyqPaper): Promise<PyqPaper> {
  try {
    const client = browserClient();
    if (!client) return paper;
    const papers = [...new Set(paper.questions.map((question) => sourcePaperId(question.questionId)))].slice(0, 20);
    const { data } = await client.from("pyq_key_fixes").select("question_id,option_ids,value,steps").in("paper_id", papers);
    const fixes = new Map((data as Fix[] | null || []).map((fix) => [fix.question_id, fix]));
    if (!fixes.size) return paper;
    return {
      ...paper,
      questions: paper.questions.map((question) => {
        const fix = fixes.get(question.questionId);
        if (!fix) return question;
        const answer = fix.value != null && question.type === "nat"
          ? { kind: "nat", value: fix.value, tolerance: question.answer?.tolerance ?? 0, source: "reviewed" }
          : fix.option_ids?.length ? { kind: question.type, optionIds: fix.option_ids, source: "reviewed" } : question.answer;
        const steps = (fix.steps || []).filter(Boolean).map((step) => ({ html: `<p>${escapeHtml(step)}</p>` }));
        return { ...question, answer, solution: steps.length ? { status: "reviewed", steps } : question.solution };
      }),
    };
  } catch {
    return paper;
  }
}
