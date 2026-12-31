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
@media print{.hot{display:none}}
</style>`;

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
  let landing = 0, chapters = 0;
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
      fs.writeFileSync(page, next.includes('id="hot-css"') ? next : next.replace("</head>", () => `${CSS}\n</head>`));
      return true;
    };
    // Landing page, above the list of chapters.
    if (edit(path.join(dir, "index.html"), (html) => (html.includes('<section id="chapters"') ? html.replace('<section id="chapters"', () => `${landingPanel(stats, code, "../../")}\n<section id="chapters"`) : html))) landing++;
    // Each chapter that belongs to a week.
    const weeks = read(path.join(dir, "chapters.json")).weeks || {};
    for (const [week, list] of Object.entries(weeks)) {
      const w = byWeek.get(Number(week));
      if (!w) continue;
      for (const { slug: chapter } of list) {
        if (edit(path.join(dir, chapter, "index.html"), (html) => html.replace(/(<main id="content">[\s\S]*?<\/h1>)/, (m) => `${m}\n${chapterLine(w, stats, code, "../../../")}`))) chapters++;
      }
    }
  }
  console.log(`notes: PYQ frequency added to ${landing} landing pages and ${chapters} chapters`);
}
