// approve-suggestion: a moderator approves a pending suggestion and this
// function turns it into a GitHub pull request editing data/courses/<stem>.json
// (for a new resource), or into a GitHub issue (broken link / correction,
// which need human judgement rather than a mechanical file edit).
//
// A "PYQ answer key is wrong" report is different: approving it fixes the key at once. The AI turns
// the student's suggested answer into option ids and writes a new solution (public.pyq_key_fixes).
//
// Secrets (supabase secrets set ...): GITHUB_TOKEN, GITHUB_REPO ("owner/repo"), ANTHROPIC_API_KEY (key fixes).
// The caller's JWT is verified and their moderator role re-checked here, on
// the server; the client-side check in moderate-panel.tsx is cosmetic only.

import { createClient } from "jsr:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, x-client-info, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function reply(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}

const GH_API = "https://api.github.com";

async function gh(token: string, method: string, path: string, body?: unknown) {
  const res = await fetch(GH_API + path, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`GitHub ${method} ${path} -> ${res.status}: ${json.message || "error"}`);
  }
  return json;
}

// UTF-8-safe base64 (atob/btoa alone mangle non-ASCII).
function b64encode(s: string): string {
  return btoa(String.fromCharCode(...new TextEncoder().encode(s)));
}
function b64decode(s: string): string {
  return new TextDecoder().decode(
    Uint8Array.from(atob(s.replace(/\n/g, "")), (c) => c.charCodeAt(0)),
  );
}

const PYQ_BASE = (Deno.env.get("PYQ_DATA_URL") || "https://iitmbs-pyq-cdn.iitmbs.workers.dev").replace(/\/$/, "");
const MODEL = "claude-haiku-5-5";

const plain = (html?: string) => String(html || "")
  .replace(/<br\s*\/?>|<\/(p|div|li|tr|pre|h\d)>/g, "\n").replace(/<sup>(.*?)<\/sup>/g, "^($1)").replace(/<sub>(.*?)<\/sub>/g, "_($1)").replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").trim();

type Q = {
  questionId: string; type: string; parentId?: string; stemHtml?: string;
  options?: { id: string; html?: string }[];
  answer?: { optionIds?: string[]; value?: string; source?: string } | null;
};

/** Reads the report, sets the new key and writes a solution for it. Returns a note for the moderator. */
async function fixKey(
  admin: ReturnType<typeof createClient>, uid: string, sug: { id: string; payload: Record<string, string> },
): Promise<{ ok: true; note: string } | { ok: false; status: number; error: string }> {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY")?.trim();
  if (!apiKey) return { ok: false, status: 500, error: "ANTHROPIC_API_KEY secret is not set" };
  const desc = String(sug.payload?.desc || "");
  const id = desc.match(/Question ([a-z0-9-]+-q\d+)\./i)?.[1] || "";
  const suggested = desc.split("Suggested answer:")[1]?.trim().slice(0, 400) || "";
  const label = String(sug.payload?.label || "");
  const wantsKey = /answer key is wrong/i.test(label);
  if (!id) return { ok: false, status: 400, error: "Could not find the question id in this report" };
  if (wantsKey && !suggested) return { ok: false, status: 400, error: "This report has no suggested answer. Reject it or ask the student for one." };
  const paperId = id.replace(/-q\d+$/, "");
  const res = await fetch(`${PYQ_BASE}/papers/${paperId}.json`);
  if (!res.ok) return { ok: false, status: 502, error: "Could not load the paper" };
  const paper = await res.json() as { questions: Q[]; passages?: { id: string; html?: string; stemHtml?: string }[] };
  const q = paper.questions.find((item) => item.questionId === id);
  if (!q) return { ok: false, status: 404, error: "Question not found in its paper" };
  const passage = paper.passages?.find((item) => item.id === q.parentId);
  const options = (q.options || []).map((o) => `(${o.id}) ${plain(o.html)}`).join("\n");
  const current = q.answer ? (q.answer.optionIds?.join(", ") || q.answer.value || "") : "none";
  const prompt = [
    `Past exam question.\n${plain(passage?.html || passage?.stemHtml)}\n${plain(q.stemHtml)}`,
    options && `Options:\n${options}`,
    `Type: ${q.type}. Current key: ${current}.`,
    wantsKey ? `A student says the correct answer is: ${suggested}. A moderator approved this correction.` : "A student says the solution is wrong.",
    `Student's note: ${desc.slice(0, 600)}`,
    "Reply with JSON only: {\"answer\": <for mcq/msq an array of option ids in lower case, for nat a string>, \"agrees\": <true if you independently reach the answer the student suggested>, \"steps\": [<3 to 6 short plain-text solution steps that lead to the answer, no Markdown or LaTeX>]}.",
    wantsKey ? "Use the student's suggested answer as the answer. Set agrees to false if your own working gives something else, and still write steps for the suggested answer only if they hold; otherwise explain the working you did in steps." : "Keep the current key unless the working shows it is wrong.",
  ].filter(Boolean).join("\n\n");
  const ai = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: MODEL, max_tokens: 900, thinking: { type: "disabled" }, messages: [{ role: "user", content: prompt }] }),
  });
  const body = await ai.json().catch(() => null);
  if (!ai.ok) return { ok: false, status: 502, error: "The AI could not write the solution just now. Try again." };
  const text = (body?.content || []).filter((part: { type?: string }) => part.type === "text").map((part: { text?: string }) => part.text).join("");
  let out: { answer?: unknown; agrees?: boolean; steps?: unknown };
  try { out = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1)); } catch { return { ok: false, status: 502, error: "The AI reply could not be read. Try again." }; }
  const steps = (Array.isArray(out.steps) ? out.steps : []).map((step) => String(step).slice(0, 500)).filter(Boolean).slice(0, 8);
  const known = new Set((q.options || []).map((o) => o.id.toLowerCase()));
  let optionIds: string[] | null = null;
  let value: string | null = null;
  if (q.type === "nat") value = String(Array.isArray(out.answer) ? out.answer[0] : out.answer ?? "").trim() || null;
  else optionIds = [...new Set((Array.isArray(out.answer) ? out.answer : [out.answer]).map((x) => String(x).toLowerCase().trim()))].filter((x) => known.has(x));
  if (!steps.length || (q.type === "nat" ? !value : !optionIds?.length)) return { ok: false, status: 502, error: "The AI did not give a usable answer. Try again." };
  if (q.type === "mcq" && optionIds!.length !== 1) return { ok: false, status: 502, error: "The AI gave more than one option for a single-answer question. Try again." };
  if (!wantsKey) { // keep the current key, only the solution is new
    optionIds = q.answer?.optionIds || optionIds; value = q.answer?.value ?? value;
  }
  const { error } = await admin.from("pyq_key_fixes").upsert({
    question_id: id, paper_id: paperId, option_ids: optionIds, value, steps, suggestion_id: sug.id,
    approved_by: uid, ai_agrees: out.agrees ?? null, updated_at: new Date().toISOString(),
  });
  if (error) return { ok: false, status: 500, error: "Could not save the fix. Has migration 0041 been run? " + error.message };
  const shown = optionIds?.join(", ") || value;
  return { ok: true, note: `Key set to ${shown} with a new solution.${out.agrees === false ? " The AI disagrees with this answer. Check the new solution." : ""}` };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return reply(405, { error: "POST only" });

  const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const ghToken = Deno.env.get("GITHUB_TOKEN");
  const ghRepo = Deno.env.get("GITHUB_REPO");

  // 1. who is calling, and are they a moderator?
  const auth = req.headers.get("Authorization") || "";
  const admin = createClient(supabaseUrl, serviceKey);
  const { data: userData, error: userErr } = await admin.auth.getUser(
    auth.replace(/^Bearer\s+/i, ""),
  );
  if (userErr || !userData?.user) return reply(401, { error: "not signed in" });
  const uid = userData.user.id;

  const { data: profile } = await admin.from("profiles").select("role").eq("id", uid).single();
  if (!profile || (profile.role !== "moderator" && profile.role !== "admin")) {
    return reply(403, { error: "moderators only" });
  }

  // 2. load the pending suggestion
  let suggestionId = "";
  try {
    suggestionId = (await req.json()).id || "";
  } catch { /* fall through */ }
  if (!suggestionId) return reply(400, { error: "body must be {\"id\": \"<suggestion uuid>\"}" });

  const { data: sug } = await admin.from("suggestions").select("*").eq("id", suggestionId).single();
  if (!sug) return reply(404, { error: "suggestion not found" });
  if (sug.status !== "pending") return reply(409, { error: `already ${sug.status}` });

  if (sug.kind === "correction" && /^PYQ (answer key|solution) is wrong/i.test(String(sug.payload?.label || ""))) {
    const fixed = await fixKey(admin, uid, sug);
    if (!fixed.ok) return reply(fixed.status, { error: fixed.error });
    await admin.from("suggestions").update({ status: "approved", reviewer_id: uid, review_note: fixed.note }).eq("id", suggestionId);
    return reply(200, { ok: true, note: fixed.note });
  }
  if (!ghToken || !ghRepo) return reply(500, { error: "GITHUB_TOKEN / GITHUB_REPO secrets not set" });

  const stem = String(sug.course_code || "").toLowerCase();
  if (!/^[a-z0-9]+$/.test(stem)) return reply(400, { error: "bad course code" });
  const payload = sug.payload || {};
  let resultUrl = "";

  try {
    if (sug.kind === "new_resource") {
      // 3. read the course JSON with its blob SHA, so a concurrent edit makes
      //    the commit fail instead of silently overwriting it.
      const path = `${Deno.env.get("GITHUB_DATA_DIR") || "data/courses"}/${stem}.json`;
      const file = await gh(ghToken, "GET", `/repos/${ghRepo}/contents/${path}?ref=main`);
      const course = JSON.parse(b64decode(file.content));

      const resource: Record<string, string> = {
        label: String(payload.label || "").slice(0, 200),
        url: String(payload.url || "").slice(0, 2000),
        group: String(payload.group || "Notes").slice(0, 100),
        added: new Date().toISOString().slice(0, 10),
      };
      if (!/^https?:\/\//.test(resource.url) || !resource.label) {
        return reply(400, { error: "suggestion payload needs a label and an http(s) url" });
      }
      if (payload.desc) resource.desc = String(payload.desc).slice(0, 500);
      if (payload.by) resource.by = String(payload.by).slice(0, 100);
      course.resources = course.resources || [];
      if (course.resources.some((r: { url?: string }) => r.url === resource.url)) {
        return reply(409, { error: "that url is already in the course resources" });
      }
      course.resources.push(resource);

      // 4. branch from main, commit with the SHA guard, open the PR
      const main = await gh(ghToken, "GET", `/repos/${ghRepo}/git/ref/heads/main`);
      const branch = `suggestion/${suggestionId.slice(0, 8)}`;
      await gh(ghToken, "POST", `/repos/${ghRepo}/git/refs`, {
        ref: `refs/heads/${branch}`,
        sha: main.object.sha,
      });
      await gh(ghToken, "PUT", `/repos/${ghRepo}/contents/${path}`, {
        message: `Add resource to ${sug.course_code}: ${resource.label}`,
        content: b64encode(JSON.stringify(course, null, 1) + "\n"),
        sha: file.sha, // concurrent edit -> 409, nothing lost
        branch,
      });
      const pr = await gh(ghToken, "POST", `/repos/${ghRepo}/pulls`, {
        title: `Add resource to ${sug.course_code}: ${resource.label}`,
        head: branch,
        base: "main",
        body: `Approved community suggestion \`${suggestionId}\`.\n\n` +
          `- **Label:** ${resource.label}\n- **URL:** ${resource.url}\n` +
          `- **Group:** ${resource.group}\n\n` +
          `Check that the link works and is not a paid or scam page before merging.`,
      });
      resultUrl = pr.html_url;
    } else {
      // broken_link / correction: a human has to decide, so open an issue.
      const title = sug.kind === "broken_link"
        ? `Broken link in ${sug.course_code}: ${payload.label || payload.url || ""}`
        : `Correction for ${sug.course_code}`;
      const issue = await gh(ghToken, "POST", `/repos/${ghRepo}/issues`, {
        title: title.slice(0, 200),
        body: `From the suggestion queue (\`${suggestionId}\`).\n\n` +
          "```json\n" + JSON.stringify(payload, null, 2) + "\n```",
        labels: ["community-suggestion"],
      });
      resultUrl = issue.html_url;
    }
  } catch (e) {
    return reply(502, { error: String(e instanceof Error ? e.message : e) });
  }

  // 5. mark it approved
  await admin.from("suggestions").update({
    status: "approved",
    reviewer_id: uid,
    pr_url: resultUrl,
  }).eq("id", suggestionId);

  return reply(200, { ok: true, url: resultUrl });
});
