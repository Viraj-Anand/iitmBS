/**
 * Build the interactive notes: notes/<slug>/ (content) + notes/_engine/ (shared) -> public/notes/<slug>/ (pages, gitignored).
 * Runs before `next dev` and `next build`. A set is skipped when neither its content nor the engine has changed.
 */
import { spawnSync } from "child_process";
import crypto from "crypto";
import fs from "fs";
import { createRequire } from "module";
import path from "path";
import { injectHotspots } from "./hotspots.mjs";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "notes");
const ENGINE = path.join(SRC, "_engine");
const OUT = path.join(ROOT, "public", "notes");
const BASE = process.env.BASE_PATH || process.env.NEXT_PUBLIC_BASE_PATH || "";
const REPORT = "https://docs.google.com/forms/d/e/1FAIpQLSdX2H4IgPnHLTVCncz1sYagxH-wsTl_axfAa_Iz6HI0giW_1g/viewform";
const require = createRequire(import.meta.url);

/** The bar of the course page (site-chrome.tsx + course-hub.tsx) as plain links: same tabs, Notes is the current one. */
const text = (s) => s.replace(/&(?!#?\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
function courseBar(course) {
  const site = "%R%../../";
  const home = `${site}courses/${course.stem}/`;
  const pyq = course.resources.some((r) => /previous year|pyq/i.test(`${r.group || ""} ${r.label}`));
  const tabs = [
    ["Dashboard", home], ["Syllabus", `${home}#syllabus`], ["Resources", `${home}#resources`],
    ...(pyq ? [["PYQs", `${home}#pyq`]] : []),
    ["Notes", "%R%./"], ["Reviews", `${home}#reviews`],
    ...(course.extra_tabs || []).map((t) => [t.label, `${home}#tab-${t.id}`]),
    ...(course.tips?.length ? [["Common problems", `${home}#problems`]] : []),
  ];
  const icon = (d, size) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${d}"/></svg>`;
  // Every level above this page is one click away: links in a row, on a phone behind one button. %UP% is the way to all chapters.
  const house = "M3 11l9-8 9 8M5 9.5V21h5v-6h4v6h5V9.5";
  return `<header class="cbar"><div><nav class="crumbs" aria-label="Back to"><a href="${site}" aria-label="Home" title="Home">${icon(house, 17)}</a><i>/</i><a href="${site}courses/" title="All courses">Courses</a><i>/</i>`
    + `<a class="here" href="${home}" title="${text(course.title)}, course dashboard"><span class="code">${course.code}</span><span class="name">${text(course.title)}</span></a></nav>`
    + `<details class="up"><summary aria-label="Back to">${icon("M12 19l-7-7 7-7M19 12H5", 16)}</summary><div>%UP%<a href="${home}">Course dashboard</a><a href="${site}courses/">All courses</a><a href="${site}">Home</a></div></details>`
    + `<nav class="tabs" aria-label="Course">${tabs.map(([label, href]) => `<a href="${href}"${label === "Notes" ? ' aria-current="true"' : ""}>${text(label)}</a>`).join("")}</nav>`
    + `<select aria-label="Course section">${tabs.map(([label, href]) => `<option value="${href}"${label === "Notes" ? " selected" : ""}>${text(label)}</option>`).join("")}</select>`
    + `<button type="button" id="theme"></button></div></header>`;
}

const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.name === "node_modules" ? [] : e.isDirectory() ? files(p) : [p];
}).sort();

// All notes pages share one copy of the fonts. The folder name changes with the fonts, so browsers can keep them.
const FONT_DIR = path.join(ENGINE, "fonts");
const fontHash = crypto.createHash("sha1");
for (const file of files(FONT_DIR)) fontHash.update(path.basename(file)).update(fs.readFileSync(file));
const FONTS = `_fonts/${fontHash.digest("hex").slice(0, 8)}/`;
fs.rmSync(path.join(OUT, "_fonts"), { recursive: true, force: true });
fs.cpSync(FONT_DIR, path.join(OUT, FONTS), { recursive: true });
const fontTags = ["spectral-latin-400", "spectral-latin-600", "ibm-plex-sans-latin-400"].map((name) => `<link rel="preload" href="${BASE}/notes/${FONTS}${name}-normal.woff2" as="font" type="font/woff2" crossorigin>`).join("\n");

const sets = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "notes.json"), "utf8"));
for (const { slug, code } of sets) {
  const dir = path.join(SRC, slug);
  const bar = courseBar(JSON.parse(fs.readFileSync(path.join(ROOT, "data", "courses", `${code.toLowerCase()}.json`), "utf8")));
  const out = path.join(OUT, slug);
  const stamp = path.join(ROOT, ".cache", `notes-${slug}.txt`);
  const hash = crypto.createHash("sha1").update(fs.readFileSync(new URL(import.meta.url))).update(bar).update(BASE);
  for (const file of [...files(ENGINE), ...files(dir)]) hash.update(path.relative(SRC, file)).update(fs.readFileSync(file));
  const key = hash.digest("hex");
  if (fs.existsSync(path.join(out, "chapters.json")) && fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === key) {
    console.log(`notes/${slug}: up to date`);
    continue;
  }
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  // The engine wins where both have a file, so a set can also be copied here with its own engine.
  const work = path.join(ROOT, ".cache", "notes", slug);
  fs.rmSync(work, { recursive: true, force: true });
  fs.cpSync(dir, work, { recursive: true });
  fs.cpSync(ENGINE, work, { recursive: true });
  const run = spawnSync(process.execPath, ["build.js"], {
    cwd: work, encoding: "utf8",
    env: {
      ...process.env, OUT: out, NOTES_HOME: `../../courses/${code.toLowerCase()}/`, NOTES_HOME_NAME: "IITMBS", NOTES_BAR: bar, NOTES_REPORT: REPORT, NOTES_THEME: "companion-theme", NOTES_CLEAN: "1", NOTES_FONTS: `${BASE}/notes/${FONTS}`,
      NOTES_COURSE_CODE: code, NOTES_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || "", NOTES_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    },
  });
  if (run.status !== 0) {
    console.error(run.stderr || run.stdout);
    process.exit(1);
  }
  // Each chapter's own built page has its real question count (class="qz"),
  // counted after the engine has resolved every {{Q:key}} marker.
  const nq = (slug) => {
    const file = path.join(out, slug, "index.html");
    if (!fs.existsSync(file)) return 0;
    return (fs.readFileSync(file, "utf8").match(/class="qz/g) || []).length;
  };
  let part = "";
  const chapters = [];
  for (const c of require(path.join(work, "src", "chapters.js"))) {
    if (c.part) part = c.part;
    else if (c.ready) chapters.push({ slug: c.slug, title: c.title, line: c.line, part, nq: nq(c.slug), cheat: fs.existsSync(path.join(work, "src", "chapters", `${c.slug}.sheet.js`)) && fs.readFileSync(path.join(work, "src", "chapters", `${c.slug}.html`), "utf8").includes("{{SHEET}}") });
  }
  // Notes that put their chapters under weeks have these pages for the whole course.
  const pages = Object.entries({ "cheat-all": "Cheat sheet", interview: "Interview", advanced: "Advanced" }).flatMap(([slug, title]) => (require(path.join(work, "src", "site.js")).weeks && fs.existsSync(path.join(out, slug)) ? [{ slug, title }] : []));
  // Week of the lectures to the chapters that belong to it, for the rows of the course page.
  const inWeeks = require(path.join(work, "src", "site.js")).weeks;
  const cheat = (s) => chapters.find((c) => c.slug === s)?.cheat;
  const weeks = inWeeks
    ? Object.fromEntries(inWeeks.map(([week, list]) => [week, list.map((entry) => {
      const [at, name] = entry.split("|"), [chapter, place] = at.split(":");
      return { slug: chapter, title: name || chapters.find((c) => c.slug === chapter).title, ...(place ? { place } : {}), cheat: cheat(chapter), nq: chapters.find((c2) => c2.slug === chapter)?.nq || 0 };
    })]))
    : Object.fromEntries(chapters.flatMap((c) => { const week = /^week-(\d+)$/.exec(c.slug)?.[1]; return week ? [[week, [{ slug: c.slug, title: c.title, cheat: c.cheat, nq: c.nq }]]] : []; }));
  fs.writeFileSync(path.join(out, "chapters.json"), JSON.stringify({ key: require(path.join(work, "src", "site.js")).key, chapters, pages, weeks }));
  fs.mkdirSync(path.dirname(stamp), { recursive: true });
  fs.writeFileSync(stamp, key);
  fs.rmSync(work, { recursive: true, force: true });
  console.log(`notes/${slug}: ${chapters.length} chapters built`);
}

// Notes pages are static HTML, so they do not load the Next footer timer.
const timeTag = `<script src="${BASE}/site-time.js" defer></script>`;
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://iitmbs.co.in/").replace(/\/$/, "");
/** What a shared link shows, and the address that search engines keep. */
const shareTags = (html, file) => {
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1], about = /<meta name="description" content="([^"]*)"/.exec(html)?.[1];
  if (!title || !about || html.includes('property="og:title"')) return html;
  const url = `${SITE}/notes/${path.relative(OUT, path.dirname(file)).split(path.sep).join("/")}/`;
  const tags = `<link rel="canonical" href="${url}">\n<meta property="og:type" content="article">\n<meta property="og:site_name" content="IITMBS">\n<meta property="og:title" content="${title.replace(/"/g, "&quot;")}">\n`
    + `<meta property="og:description" content="${about}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${SITE}/og-light.png">\n<meta name="twitter:card" content="summary_large_image">\n`;
  return html.replace("</title>", () => `</title>\n${fontTags}\n${tags}`);
};
/** Screen readers get an outline without gaps: a heading is one level below the nearest larger one. The look stays the same. */
const outline = (html) => {
  const open = [];
  return html.split(/(<script\b[\s\S]*?<\/script>)/).map((piece) => (piece.startsWith("<script") ? piece : piece.replace(/<h([1-6])\b([^>]*)>/g, (tag, n, rest) => {
    while (open.length && open.at(-1)[0] >= Number(n)) open.pop();
    const level = open.length ? open.at(-1)[1] + 1 : Number(n);
    open.push([Number(n), level]);
    return level === Number(n) || /aria-level/.test(rest) ? tag : `<h${n}${rest} aria-level="${level}">`;
  }))).join("");
};
const stampTime = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) stampTime(file);
    else if (entry.name === "index.html") {
      const html = fs.readFileSync(file, "utf8");
      if (!html.includes("/site-time.js")) fs.writeFileSync(file, outline(shareTags(html, file)).replace("</body>", () => `${timeTag}\n</body>`));
    }
  }
};
for (const { was } of sets) if (was) fs.rmSync(path.join(OUT, was), { recursive: true, force: true });
stampTime(OUT);
// How often each week is asked in past papers, added to the built pages.
injectHotspots({ root: ROOT, out: OUT, sets });

// Notes that had a short name before (`was` in data/notes.json): every old address opens the same page and place at the new one.
let moved = 0;
for (const { slug, was } of sets) {
  if (!was) continue;
  for (const file of files(path.join(OUT, slug)).filter((name) => path.basename(name) === "index.html")) {
    const page = path.relative(path.join(OUT, slug), path.dirname(file)).split(path.sep).filter(Boolean).map((part) => `${part}/`).join("");
    const to = `${BASE}/notes/${slug}/${page}`;
    const old = path.join(OUT, was, page);
    fs.mkdirSync(old, { recursive: true });
    fs.writeFileSync(path.join(old, "index.html"), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}/notes/${slug}/${page}">`
      + `<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script><noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript></head><body><p>This page has moved to <a href="${to}">its new address</a>.</p></body></html>\n`);
    moved++;
  }
}
console.log(`notes: ${moved} old addresses lead to the new ones`);
