// Places unclassified PYQ questions into syllabus weeks without any API call.
// Learns from questions already in data/pyq/weeks (nearest neighbours on TF-IDF text).
// Picture-only stems use OCR text from --ocr (one JSON [questionId, text] per line).
// Dry run by default: prints cross-validated accuracy. --write updates the week files.
import fs from "fs";
import path from "path";

const argv = process.argv.slice(2);
const write = argv.includes("--write");
const value = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
const ocrFile = value("--ocr", "");
const target = Number(value("--precision", 0.8));

const ocr = new Map();
if (ocrFile && fs.existsSync(ocrFile)) {
  for (const line of fs.readFileSync(ocrFile, "utf8").split("\n")) {
    try { const [id, text] = JSON.parse(line); ocr.set(id, text); } catch { /* partial line */ }
  }
}

const strip = (h) => String(h || "").replace(/<[^>]+>|&#?\w+;/g, " ");
const STOP = new Set("the of and to in is are for on with following which that this be what from by an as it at or if will can one true false statement statements option options correct given select value question answer marks".split(" "));
const tokens = (text) => (text.toLowerCase().match(/[a-z_][a-z0-9_]+/g) || []).filter((w) => !STOP.has(w));

const catalog = JSON.parse(fs.readFileSync("data/pyq/catalog.json", "utf8"));
const byCourse = new Map();
for (const paper of catalog.papers) {
  const file = `public/pyq/papers/${paper.id}.json`;
  if (paper.parseStatus !== "ok" || !fs.existsSync(file)) continue;
  const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
  const passages = new Map((parsed.passages || []).map((p) => [p.id || p.passageId, p]));
  const list = byCourse.get(paper.code) || byCourse.set(paper.code, []).get(paper.code);
  for (const q of parsed.questions) {
    if (q.skipFromScore) continue;
    const passage = passages.get(q.parentId);
    const text = [strip(q.stemHtml), ocr.get(q.questionId), strip(passage?.html || passage?.stemHtml),
      ...(q.options || []).map((o) => strip(o.html)), q.code ? JSON.stringify(q.code) : ""].join(" ");
    list.push({ id: q.questionId, paper: paper.id, words: tokens(text) });
  }
}

function vectorise(words, idf) {
  const v = new Map();
  for (const w of words) if (idf.has(w)) v.set(w, (v.get(w) || 0) + 1);
  let norm = 0;
  for (const [w, n] of v) { const x = (1 + Math.log(n)) * idf.get(w); v.set(w, x); norm += x * x; }
  for (const [w, x] of v) v.set(w, x / Math.sqrt(norm));
  return v;
}

function model(train) {
  const df = new Map();
  for (const d of train) for (const w of new Set(d.words)) df.set(w, (df.get(w) || 0) + 1);
  const idf = new Map([...df].map(([w, n]) => [w, Math.log((train.length + 1) / n)]));
  const index = new Map();
  train.forEach((d, i) => {
    for (const [w, x] of vectorise(d.words, idf)) (index.get(w) || index.set(w, []).get(w)).push([i, x]);
  });
  return (words) => {
    const sims = new Map();
    for (const [w, x] of vectorise(words, idf)) for (const [i, y] of index.get(w) || []) sims.set(i, (sims.get(i) || 0) + x * y);
    const near = [...sims].sort((a, b) => b[1] - a[1]).slice(0, 7);
    const votes = {};
    for (const [i, s] of near) votes[train[i].week] = (votes[train[i].week] || 0) + s ** 3;
    const [best] = Object.entries(votes).sort((a, b) => b[1] - a[1]);
    if (!best) return null;
    const total = Object.values(votes).reduce((a, b) => a + b, 0);
    // confidence: share of the vote, scaled by how similar the closest match is
    return { week: best[0], score: (best[1] / total) * near[0][1] };
  };
}

const fold = (id) => [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 5;
const courses = [];
const checks = [];
for (const [code, docs] of byCourse) {
  const file = path.join("data", "pyq", "weeks", `${code}.json`);
  if (!fs.existsSync(file)) continue;
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  const weekOf = new Map(Object.entries(data.weeks).flatMap(([w, ids]) => ids.map((id) => [id, w])));
  const known = docs.filter((d) => weekOf.has(d.id) && d.words.length >= 4).map((d) => ({ ...d, week: weekOf.get(d.id) }));
  const pending = docs.filter((d) => !weekOf.has(d.id));
  if (known.length < 30) continue;
  // folds are by paper, so a question is never judged by its own paper
  for (let f = 0; f < 5; f++) {
    const predict = model(known.filter((d) => fold(d.paper) !== f));
    for (const d of known.filter((d) => fold(d.paper) === f)) {
      const p = predict(d.words);
      if (p) checks.push({ code, score: p.score, right: p.week === d.week });
    }
  }
  courses.push({ code, file, data, pending, predict: model(known) });
}

// lowest score at which the answers at or above it reach the target precision
checks.sort((a, b) => b.score - a.score);
let hits = 0, threshold = Infinity, coverage = 0;
checks.forEach((c, i) => {
  hits += c.right;
  if (i > 200 && hits / (i + 1) >= target) { threshold = c.score; coverage = (i + 1) / checks.length; }
});
console.log(`cross-validation: ${checks.length} questions, ${(100 * checks.filter((c) => c.right).length / checks.length).toFixed(1)}% right overall`);
console.log(`at ${target * 100}% precision: threshold ${threshold.toFixed(3)}, covers ${(100 * coverage).toFixed(1)}%`);

let added = 0, left = 0;
for (const { code, file, data, pending, predict } of courses) {
  let n = 0;
  for (const d of pending) {
    const p = d.words.length >= 4 ? predict(d.words) : null;
    if (!p || p.score < threshold) { left++; continue; }
    (data.weeks[p.week] ||= []).push(d.id);
    n++;
  }
  added += n;
  if (write && n) {
    const newline = fs.readFileSync(file, "utf8").endsWith("\n") ? "\n" : "";
    fs.writeFileSync(file, JSON.stringify(data) + newline);
  }
  if (pending.length > 100) console.log(`  ${code}: ${n}/${pending.length} placed`);
}
console.log(`${write ? "added" : "would add"} ${added}; left unplaced ${left}`);
