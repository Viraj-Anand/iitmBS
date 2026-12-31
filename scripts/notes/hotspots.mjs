/**
 * "Asked often in PYQs" for the notes pages. For every notes set whose course has
 * week-wise past papers (data/pyq/weeks/<CODE>.json) this adds
 *   - a panel on the notes landing page: the weeks asked most, and the end term focus, and
 *   - one line on each week's chapter page: how many past questions came from that week.
 * It only adds to the built pages (public/notes/<slug>/...); the notes themselves are not touched.
 * The counts come straight from the question lists, so they stay correct when papers are added.
 * Safe to run again: pages that already have the block are left alone.
 */
import fs from "fs";
import path from "path";

const CSS = `<style id="hot-css">
.hot{margin:18px 0;padding:14px 16px;border:1px solid var(--rule);border-left:4px solid var(--o);border-radius:10px;background:var(--pane);color:var(--ink);font:400 15px/1.5 "Plex Sans","Segoe UI",sans-serif}
.hot h2,.hot h3{margin:0 0 6px;font:500 18px/1.3 Spectral,Georgia,serif;color:var(--ink)}
.hot p{margin:4px 0;color:var(--mut)}.hot b{color:var(--ink);font-weight:600}
.hot .tag{display:inline-block;margin-right:8px;padding:1px 9px;border-radius:99px;background:var(--ot);color:var(--o);font:600 12px/20px "Plex Sans",sans-serif;letter-spacing:.03em;text-transform:uppercase}
.hot ol{margin:8px 0 0;padding:0;list-style:none;display:grid;gap:8px}
.hot li{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center}
.hot li .wk{font:500 13px/1 "Plex Mono",ui-monospace,monospace;color:var(--a);min-width:3.6em}
.hot li .bar{position:relative;height:8px;border-radius:99px;background:var(--rule);overflow:hidden}
.hot li .bar i{position:absolute;inset:0 auto 0 0;border-radius:99px;background:var(--o)}
.hot li .n{font:400 13px/1 "Plex Mono",ui-monospace,monospace;color:var(--mut);white-space:nowrap}
.hot li .t{grid-column:1 / -1;margin-top:-4px;font-size:14px;color:var(--ink)}
.hot a{color:var(--a)}
.hot .note{margin-top:8px;font-size:13px}
.imp{display:inline-block;margin-left:10px;padding:1px 9px;border-radius:99px;background:var(--ot);color:var(--o);font:600 11px/20px "Plex Sans",sans-serif;letter-spacing:.04em;text-transform:uppercase;vertical-align:middle;white-space:nowrap}
.imp.v{background:var(--o);color:var(--bg)}
.csr:target{outline:3px solid var(--o);outline-offset:2px;border-radius:8px;background:var(--ot);scroll-margin-top:72px}
@media print{.hot{display:none}}
</style>`;

// ---- topic level: mark headings whose subject shows up often in the week's past questions ----
const strip = (h) => String(h || "").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ").toLowerCase();
const STOP = new Set("the and for with from that this into are how what when your you its not use using about over under one two all can has have why via".split(" "));
const stem = (w) => w.slice(0, Math.max(4, w.length - 2));
const tokens = (s) => s.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)).map(stem);
const SKIP = /cheat|self-check|calculate|understand|summary|recap/;
const paperTexts = new Map();
function questionText(root, code) {
  if (paperTexts.has(code)) return paperTexts.get(code);
  const map = new Map(), dir = path.join(root, "public", "pyq", "papers");
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter((f) => f.startsWith(code.toLowerCase() + "-"))) {
    for (const q of read(path.join(dir, f)).questions || []) map.set(q.questionId, strip(q.stemHtml) + " " + Object.values(q.options || {}).map((o) => strip(o && o.html ? o.html : o)).join(" "));
  }
  paperTexts.set(code, map);
  return map;
}
/** Adds an "Imp" tag to h2/h3 headings that many of this week's past questions are about. */
function markHeadings(html, ids, texts, saved, key) {
  const total = texts.size ? ids.length : (saved[key] || {}).__total || ids.length;
  if (texts.size) (saved[key] = saved[key] || {}).__total = ids.length;
  if (total < 20) return html;
  const start = html.indexOf("<main");
  if (start < 0) return html;
  const body = html.slice(start).replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/g, (all, lvl, attrs, inner) => {
    const en = /<span class='en'>([\s\S]*?)<\/span>/.exec(inner);
    const title = strip(en ? en[1] : inner).trim();
    if (!title || SKIP.test(title)) return all;
    const st = tokens(title);
    if (!st.length) return all;
    const n = texts.size ? ids.filter((id) => { const t = texts.get(id) || ""; return st.every((x) => t.includes(x)); }).length : (saved[key] || {})[title] || 0;
    if (texts.size) (saved[key] = saved[key] || {})[title] = n;
    const share = n / total;
    const level = n >= 20 && share >= 0.15 ? "v" : n >= 5 && share >= 0.07 ? "" : null;
    if (level === null) return all;
    const label = level ? "Very important" : "Important";
    return `<h${lvl}${attrs}>${inner}<span class="imp ${level}" title="${n} of ${total} past questions from this week are about this topic">${label}</span></h${lvl}>`;
  });
  return html.slice(0, start) + body;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const paperOf = (id) => id.replace(/-q\d+$/, "");

/** Per week: questions, end term questions, papers it appeared in, share of all questions, rank and level. */
export function weekStats(data) {
  const entries = Object.entries(data.weeks || {}).map(([week, ids]) => {
    const unique = [...new Set(ids)];
    return { week: Number(week), title: (data.titles || {})[week] || "", q: unique.length, endterm: unique.filter((id) => id.includes("-endterm-")).length, papers: new Set(unique.map(paperOf)).size };
  }).filter((w) => w.q > 0);
  const total = entries.reduce((n, w) => n + w.q, 0);
  if (!entries.length || total < 20) return null; // too few questions to say anything
  const mean = total / entries.length;
  const ranked = [...entries].sort((a, b) => b.q - a.q || a.week - b.week);
  const top = Math.max(1, Math.round(entries.length / 4));
  ranked.forEach((w, i) => {
    w.rank = i + 1;
    w.share = Math.round((100 * w.q) / total);
    w.level = i < top && w.q >= 1.2 * mean ? "most" : w.q >= mean ? "often" : "less";
  });
  const endTotal = entries.reduce((n, w) => n + w.endterm, 0);
  const byEnd = endTotal >= 15 ? [...entries].sort((a, b) => b.endterm - a.endterm || a.week - b.week).filter((w) => w.endterm > 0) : [];
  return { entries, ranked, byEnd, total, endTotal, count: entries.length };
}

const LABEL = { most: "Asked most often", often: "Asked often", less: "Asked less often" };

function landingPanel(stats, code, up) {
  const rows = (list, key) => list.map((w) => {
    const max = Math.max(...list.map((x) => x[key])) || 1;
    return `<li><span class="wk">Week ${w.week}</span><span class="bar"><i style="width:${Math.round((100 * w[key]) / max)}%"></i></span><span class="n">${w[key]} Qs</span>${w.title ? `<span class="t">${esc(w.title)}</span>` : ""}</li>`;
  }).join("");
  const mostAsked = stats.ranked.slice(0, Math.min(5, stats.count));
  const endFocus = stats.byEnd.slice(0, Math.min(4, stats.byEnd.length));
  const practice = `${up}practice/session/?paper=week-${code.toLowerCase()}-${mostAsked[0].week}`;
  return `<section class="hot" id="hot" aria-labelledby="hot-t"><h2 id="hot-t">What past papers ask most</h2>
<p>Counted from the ${stats.total} week-wise past questions on this site. Give these weeks extra time.</p>
<h3 style="margin-top:10px;font-size:16px">Asked most overall</h3><ol>${rows(mostAsked, "q")}</ol>
${endFocus.length ? `<h3 style="margin-top:14px;font-size:16px">End term focus</h3><ol>${rows(endFocus, "endterm")}</ol>` : ""}
<p class="note">Start with the top week, then solve the week-wise PYQs for the rest: <a href="${practice}">practise Week ${mostAsked[0].week}</a>. Past papers show what was asked before. They do not promise what comes next, so do not skip the other weeks.</p></section>`;
}

function chapterLine(w, stats, code, up) {
  const end = stats.endTotal >= 15 ? `, ${w.endterm} of them in end terms` : "";
  const practice = `${up}practice/session/?paper=week-${code.toLowerCase()}-${w.week}`;
  return `<aside class="hot" aria-label="How often this week is asked"><p><span class="tag">${LABEL[w.level]}</span><b>${w.q} past questions</b> come from this week (${w.share}% of the course)${end}. It is number ${w.rank} of ${stats.count} weeks. <a href="${practice}">Practise Week ${w.week} PYQs</a></p></aside>`;
}

export function injectHotspots({ root, out, sets }) {
  let landing = 0, chapters = 0, topics = 0;
  // Counts are kept in data/notes-topics.json: the question text is not in git, so a clean build reads them from there.
  const savedFile = path.join(root, "data", "notes-topics.json");
  const saved = fs.existsSync(savedFile) ? read(savedFile) : {};
  for (const { slug, code } of sets) {
    const file = path.join(root, "data", "pyq", "weeks", `${code.toUpperCase()}.json`);
    const dir = path.join(out, slug);
    if (!fs.existsSync(file) || !fs.existsSync(path.join(dir, "chapters.json"))) continue;
    const stats = weekStats(read(file));
    if (!stats) continue;
    const byWeek = new Map(stats.entries.map((w) => [w.week, w]));
    const edit = (page, fn) => {
      if (!fs.existsSync(page)) return false;
      const html = fs.readFileSync(page, "utf8");
      if (html.includes('class="hot"')) return false;
      const next = fn(html);
      if (next === html) return false;
      fs.writeFileSync(page, next.replace(/<style id="hot-css">[\s\S]*?<\/style>\n?/, "").replace("</head>", () => `${CSS}\n</head>`));
      return true;
    };
    // Landing page, above the list of chapters.
    if (edit(path.join(dir, "index.html"), (html) => (html.includes('<section id="chapters"') ? html.replace('<section id="chapters"', () => `${landingPanel(stats, code, "../../")}\n<section id="chapters"`) : html))) landing++;
    // Each chapter that belongs to a week.
    const weeks = read(path.join(dir, "chapters.json")).weeks || {};
    const texts = questionText(root, code);
    for (const [week, list] of Object.entries(weeks)) {
      const w = byWeek.get(Number(week));
      if (!w) continue;
      const ids = [...new Set(read(file).weeks[week] || [])];
      for (const { slug: chapter } of list) {
        const cheatPage = path.join(dir, `${chapter}-cheat`, "index.html");
        if (fs.existsSync(cheatPage)) { // cheat sheet rows get an id so a question can open on its row
          const c = fs.readFileSync(cheatPage, "utf8");
          if (!c.includes('id="r-')) {
            const seen = new Set();
            const d = c.replace(/<div class="csr">(<div class="csn"><a href="[^"#]*#([^"]+)">)/g, (m, rest, anchor) => (seen.has(anchor) ? m : (seen.add(anchor), `<div class="csr" id="r-${anchor}">${rest}`)));
            fs.writeFileSync(cheatPage, d.replace(/<style id="hot-css">[\s\S]*?<\/style>\n?/, "").replace("</head>", () => `${CSS}\n</head>`));
          }
        }
        const page = path.join(dir, chapter, "index.html");
        if (!fs.existsSync(page)) continue;
        let html = fs.readFileSync(page, "utf8"), next = html;
        if (!next.includes('class="hot"')) { next = next.replace(/(<main id="content">[\s\S]*?<\/h1>)/, (m) => `${m}\n${chapterLine(w, stats, code, "../../../")}`); if (next !== html) chapters++; }
        if (!next.includes('class="imp')) { const marked = markHeadings(next, ids, texts, (saved[slug] = saved[slug] || {}), chapter); if (marked !== next) { next = marked; topics += (marked.match(/class="imp/g) || []).length; } }
        if (next !== html) fs.writeFileSync(page, next.replace(/<style id="hot-css">[\s\S]*?<\/style>\n?/, "").replace("</head>", () => `${CSS}\n</head>`));
      }
    }
  }
  if (topics) fs.writeFileSync(savedFile, JSON.stringify(saved, null, 1) + "\n");
  console.log(`notes: PYQ frequency added to ${landing} landing pages and ${chapters} chapters, ${topics} topics marked important`);
}
