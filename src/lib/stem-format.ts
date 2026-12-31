/**
 * Many stored question stems are one long paragraph, with "List 1 ... List 2 ..." tables,
 * "A. B. C." / "I. II. III." / "(i) (ii)" / "Statement 1: Statement 2:" all run together.
 * This lays them out as a lead sentence, headed lists and one item per line when the stem is
 * plain text. Anything with its own markup (images, maths, code, tables) is returned unchanged.
 */

const esc = (s: string) => s.replace(/&(?!(?:[a-z]+|#\d+);)/gi, "&amp;").replace(/</g, "&lt;");

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
const LOWER_ROMAN = ROMAN.map((r) => r.toLowerCase());
const LETTERS = "ABCDEFGHIJ".split("");

type Scheme = { min: number; mark: (i: number) => RegExp; label: (i: number) => string };
const SCHEMES: Scheme[] = [
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))${LETTERS[i]}[.)]\\s+(?=\\S)`), label: (i) => `${LETTERS[i]}.` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))${ROMAN[i]}[.)]\\s+(?=\\S)`), label: (i) => `${ROMAN[i]}.` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))${LOWER_ROMAN[i]}[.)]\\s+(?=\\S)`), label: (i) => `${LOWER_ROMAN[i]}.` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))\\(${LOWER_ROMAN[i]}\\)\\s+(?=\\S)`), label: (i) => `(${LOWER_ROMAN[i]})` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))\\(${LETTERS[i].toLowerCase()}\\)\\s+(?=\\S)`), label: (i) => `(${LETTERS[i].toLowerCase()})` },
  { min: 3, mark: (i) => new RegExp(`(?:^|(?<=\\s))${LETTERS[i].toLowerCase()}[.)]\\s+(?=\\S)`), label: (i) => `${LETTERS[i].toLowerCase()}.` },
  { min: 3, mark: (i) => new RegExp(`(?:^|(?<=\\s))\\(${i + 1}\\)\\s+(?=\\S)`), label: (i) => `(${i + 1})` },
  { min: 3, mark: (i) => new RegExp(`(?:^|(?<=\\s))${i + 1}[.)]\\s+(?=[A-Za-z(])`), label: (i) => `${i + 1}.` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))Statement\\s*${i + 1}\\s*[:.)]\\s*`), label: (i) => `Statement ${i + 1}:` },
  { min: 2, mark: (i) => new RegExp(`(?:^|(?<=\\s))(?:${["Assertion(?:\\s*\\(A\\))?", "Reason(?:\\s*\\(R\\))?"][i]})\\s*[:.)-]\\s*`), label: (i) => ["Assertion:", "Reason:"][i] },
];
const ASSERT_MAX = 2;
const TAIL = /(?:(?<=[.?:!])\s+(?=(?:Choose|Which|Select|Identify|What|Find|Based on|Using|Pick|Arrange|Determine|Match the|How many|Is |Are |Mark |Give |Evaluate|Compute|Calculate)\b))|(?:\s+(?=(?:Select|Choose) the (?:correct|right)\b))|(?:\s+(?=(?:According to|Based on|Which of the following|Which one|Identify the|What is the)\b))/;
const HEAD = /(?:\s+(?=(?:List\s*(?:1|2|I|II)|Column\s*(?:A|B|I|II)|Group\s*(?:1|2|A|B))\s*\())|(?<=[.:?!])\s+(?=(?:List\s*(?:1|2|I|II)\b|Column\s*(?:A|B|I|II)\b|Group\s*(?:1|2|A|B)\b|(?:Commands|Outputs|Models|Options|Terms|Definitions|Concepts|Descriptions?|Items|Functions|Matches|Topics)\s*:))/;

type Hit = { at: number; end: number; idx: number };

function findRun(text: string, s: Scheme, maxItems: number): Hit[] {
  const hits: Hit[] = [];
  let from = 0;
  for (let i = 0; i < maxItems; i++) {
    const m = s.mark(i).exec(text.slice(from));
    if (!m) break;
    hits.push({ at: from + m.index, end: from + m.index + m[0].length, idx: i });
    from = from + m.index + m[0].length;
  }
  return hits;
}

function bullets(text: string): string | null {
  const parts = text.split(/\s*[•●▪]\s*/);
  if (parts.length < 3) return null;
  const lead = parts[0].trim();
  const items = parts.slice(1).map((x) => x.trim());
  if (items.some((x) => !x)) return null;
  const lastParts = items[items.length - 1].split(TAIL);
  let tail = "";
  if (lastParts.length > 1) { items[items.length - 1] = lastParts[0].trim(); tail = lastParts.slice(1).join(" ").trim(); }
  return `${lead ? `<p>${esc(lead)}</p>` : ""}<ul class="stem-list">${items.map((it) => `<li><span class="stem-mk">•</span><span>${esc(it)}</span></li>`).join("")}</ul>${tail ? `<p>${esc(tail)}</p>` : ""}`;
}

function block(text: string): string {
  text = text.trim();
  const b = bullets(text);
  if (b) return b;
  for (let si = 0; si < SCHEMES.length; si++) {
    const s = SCHEMES[si];
    const hits = findRun(text, s, s.label(0) === "Assertion:" ? ASSERT_MAX : 10);
    if (hits.length === 0 || hits[0].idx !== 0) continue;
    const lead = text.slice(0, hits[0].at).trim();
    // Two items are enough when the sentence before them introduces a list ("...True or False: 1. ... 2. ...").
    if (hits.length < (/[:?]$/.test(lead) ? 2 : s.min)) continue;
    // Items that come before the first marker must be a lead sentence, not a stray "I." or "A." inside prose.
    const items = hits.map((h, k) => text.slice(h.end, k + 1 < hits.length ? hits[k + 1].at : undefined).trim());
    let tail = "";
    const lastParts = items[items.length - 1].split(TAIL);
    if (lastParts.length > 1) { items[items.length - 1] = lastParts[0].trim(); tail = lastParts.slice(1).join(" ").trim(); }
    if (items.some((i) => i.length === 0)) continue;
    const list = items.map((it, k) => `<li><span class="stem-mk">${esc(s.label(hits[k].idx))}</span><span>${esc(it)}</span></li>`).join("");
    return `${lead ? `<p>${esc(lead)}</p>` : ""}<ul class="stem-list">${list}</ul>${tail ? `<p>${esc(tail)}</p>` : ""}`;
  }
  return `<p>${esc(text)}</p>`;
}

export function formatStem(html: string | null | undefined): string {
  const src = html || "";
  const m = /^\s*<p>([^<]*)<\/p>\s*$/.exec(src);
  if (!m || /[$\\]/.test(m[1])) return src;
  const text = m[1];
  // "List 1 (...) ... List 2 (...) ..." and similar headed groups become separate blocks with a bold heading.
  const parts = text.split(HEAD);
  const lead: string[] = [];
  const groups: string[] = [];
  parts.forEach((p, i) => (i === 0 ? lead.push(p) : groups.push(p)));
  if (groups.length === 0) {
    const out = block(text);
    return out === `<p>${esc(text.trim())}</p>` ? src : out;
  }
  const head = /^((?:List|Column|Group)\s*\w+(?:\s*\([^)]*\))?|(?:Commands|Outputs|Models|Options|Terms|Definitions|Concepts|Descriptions?|Items|Functions|Matches|Topics)\s*:)\s*/;
  const body = groups.map((g) => {
    const h = head.exec(g);
    return h ? `<p class="stem-h">${esc(h[1])}</p>${block(g.slice(h[0].length))}` : block(g);
  }).join("");
  // The first part may itself end in a trailing "Match ... in List 1 with ..." sentence; show it as plain lead text.
  return `${block(lead.join(" "))}${body}`;
}
