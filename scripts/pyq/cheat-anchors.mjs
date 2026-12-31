/**
 * For every question in a course that has week cheat sheets, find the cheat sheet row (formula/topic)
 * the question is about. Output: data/pyq/cheat-anchor/<CODE>.json = { questionId: "<anchor>" }, where
 * the anchor is the id of the topic in the notes (e.g. "cocomo"); the cheat sheet rows carry id="r-<anchor>".
 * Needs the question text (public/pyq/papers) and the built notes (public/notes), so run it locally:
 *   node scripts/notes/build.mjs && node scripts/pyq/cheat-anchors.mjs   then commit data/pyq/cheat-anchor.
 */
import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const strip = (h) => String(h || "").replace(/<span class="imp[^>]*>.*?<\/span>/g, " ").replace(/<span class='hi'[^>]*>.*?<\/span>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").toLowerCase();
const STOP = new Set("the and for with from that this into are how what when your you its not use using about over under one two all can has have why via of in to a".split(" "));
const stem = (w) => w.slice(0, Math.max(4, w.length - 2));
const tokens = (s) => s.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)).map(stem);
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const outDir = path.join(ROOT, "data", "pyq", "cheat-anchor");
fs.mkdirSync(outDir, { recursive: true });

for (const set of read(path.join(ROOT, "data", "notes.json"))) {
  const { slug, code } = set;
  const weeksFile = path.join(ROOT, "data", "pyq", "weeks", `${code}.json`);
  if (!fs.existsSync(weeksFile)) continue;
  const weeks = read(weeksFile).weeks;
  const texts = new Map();
  const pdir = path.join(ROOT, "public", "pyq", "papers");
  for (const f of fs.readdirSync(pdir).filter((f) => f.startsWith(code.toLowerCase() + "-"))) {
    for (const q of read(path.join(pdir, f)).questions || []) texts.set(q.questionId, strip(q.stemHtml) + " " + Object.values(q.options || {}).map((o) => strip(o && o.html ? o.html : o)).join(" "));
  }
  const result = {};
  for (const [week, ids] of Object.entries(weeks)) {
    const cheatPage = path.join(ROOT, "public", "notes", slug, `week-${week}-cheat`, "index.html");
    const notePage = path.join(ROOT, "public", "notes", slug, `week-${week}`, "index.html");
    if (!fs.existsSync(cheatPage) || !fs.existsSync(notePage)) continue;
    const cheat = fs.readFileSync(cheatPage, "utf8"), note = fs.readFileSync(notePage, "utf8");
    const rows = [];
    for (const m of cheat.matchAll(/<div class="csn"><a href="[^"#]*#([^"]+)">(.*?)<\/a>/g)) {
      const anchor = m[1], name = strip(m[2]).trim();
      const h = new RegExp(`<h([23])[^>]*id="${anchor}"[^>]*>([\\s\\S]*?)</h\\1>`).exec(note);
      const sets = [tokens(name), h ? tokens(strip(h[2])) : []].filter((t) => t.length);
      if (sets.length) rows.push({ anchor, sets });
    }
    for (const id of new Set(ids)) {
      const t = texts.get(id);
      if (!t) continue;
      let best = null;
      for (const r of rows) {
        for (const s of r.sets) {
          if (s.every((x) => t.includes(x)) && (!best || s.length > best.len)) best = { anchor: r.anchor, len: s.length };
        }
      }
      if (best) result[id] = best.anchor;
    }
  }
  const n = Object.keys(result).length;
  if (n) { fs.writeFileSync(path.join(outDir, `${code}.json`), JSON.stringify(result)); console.log(code, n, "questions linked"); }
}
