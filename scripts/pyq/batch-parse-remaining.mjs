import "./canvas-dom.mjs";
import fs from "fs";
import path from "path";
import { parsePaper } from "./normalize.mjs";

const ROOT = process.cwd();
const DATA = path.join(ROOT, "data", "pyq");
const PUBLIC = path.join(ROOT, "public", "pyq");
const CACHE = path.join(ROOT, ".cache", "pyq", "pdf");

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  return process.argv[i + 1] || fallback;
}

const idsFile = arg("ids", "");
const reportFile = arg("report", "/home/claude/pyqparse/meta/batch-report.json");
if (!idsFile) {
  console.error("Usage: node batch-parse-remaining.mjs --ids <file.json> [--report <file.json>]");
  process.exit(1);
}

const ids = JSON.parse(fs.readFileSync(idsFile, "utf8"));
const catalogPath = path.join(DATA, "catalog.json");
const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
const byId = new Map(catalog.papers.map((p) => [p.id, p]));

const report = [];
let ok = 0;
let fail = 0;

for (const id of ids) {
  const row = byId.get(id);
  if (!row) {
    report.push({ id, error: "not in catalog" });
    fail += 1;
    continue;
  }
  const pdfPath = path.join(CACHE, `${row.driveFileId}__${row.pdfName}`);
  if (!fs.existsSync(pdfPath)) {
    report.push({ id, error: "no cached pdf" });
    fail += 1;
    continue;
  }
  const buffer = fs.readFileSync(pdfPath);
  const assetDir = path.join(PUBLIC, "assets", id);
  try {
    const parsed = await Promise.race([
      parsePaper(buffer, row, assetDir),
      new Promise((_, reject) => setTimeout(() => reject(new Error("parse timed out")), 90000)),
    ]);
    const paper = parsed.paper;
    if (!paper) {
      report.push({ id, error: "no_section:" + (parsed.reason || "") });
      row.parseStatus = "needs_review";
      fail += 1;
      continue;
    }
    fs.mkdirSync(path.join(PUBLIC, "papers"), { recursive: true });
    fs.writeFileSync(path.join(PUBLIC, "papers", `${id}.json`), JSON.stringify(paper));
    const scored = paper.questions.filter((q) => !q.skipFromScore);
    row.questionCount = scored.length;
    row.totalMarks = paper.totalMarks;
    row.keyedCount = scored.filter((q) => q.answer).length;
    row.solutionCount = scored.filter((q) => q.solution.status !== "missing").length;
    row.parseStatus = paper.parseStatus;
    report.push({ id, ok: true, status: paper.parseStatus, questions: scored.length, marks: paper.totalMarks, keyed: row.keyedCount });
    ok += 1;
  } catch (e) {
    report.push({ id, error: e.message });
    fail += 1;
  }
  console.log(`[${ok + fail}/${ids.length}] ${id}: ${report[report.length - 1].ok ? "ok" : report[report.length - 1].error}`);
}

fs.writeFileSync(catalogPath, JSON.stringify({ ...catalog, generatedAt: new Date().toISOString(), papers: [...byId.values()] }, null, 2));
fs.writeFileSync(reportFile, JSON.stringify(report, null, 1));
console.log(`\nBatch finished. ${ok} ok, ${fail} failed. Catalog updated.`);
