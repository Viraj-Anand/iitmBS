import fs from "fs";
import path from "path";

const ROOT = process.cwd();
const src = path.join(ROOT, "data", "pyq", "catalog.json");
const destDir = path.join(ROOT, "public", "pyq");
const dest = path.join(destDir, "catalog.json");

if (!fs.existsSync(src)) {
  console.error("Missing data/pyq/catalog.json");
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });
// data/pyq/copies.json: papers that hold the same questions as another paper, as {copy: the one that is listed}.
const copies = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "pyq", "copies.json"), "utf8"));
const catalog = JSON.parse(fs.readFileSync(src, "utf8"));
const ready = new Set(catalog.papers.filter((paper) => paper.parseStatus === "ok").map((paper) => paper.id));
catalog.papers = catalog.papers.map((paper) => ready.has(copies[paper.id]) ? { ...paper, copyOf: copies[paper.id] } : paper);
fs.writeFileSync(dest, JSON.stringify(catalog, null, 2));
console.log(`Wrote ${path.relative(ROOT, dest)} (${fs.statSync(dest).size} bytes)`);

// The published papers show a generated answer for some questions that do have an official key.
// `use`: official keys from the exam PDFs (data/pyq/official-keys.json), shown and graded instead of the generated answer.
// `replaced`: official keys that a checked answer replaced on purpose; the site shows both.
const keysDir = path.join(ROOT, "data", "pyq", "keys");
const replaced = {};
for (const name of fs.readdirSync(keysDir).filter((file) => file.endsWith(".json"))) {
  const overlay = JSON.parse(fs.readFileSync(path.join(keysDir, name), "utf8"));
  for (const [id, key] of Object.entries(overlay.questions || {})) if (key.officialKey != null) replaced[id] = [key.officialKey].flat().map(String);
}
const use = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "pyq", "official-keys.json"), "utf8"));
for (const id of Object.keys(replaced)) delete use[id];
fs.writeFileSync(path.join(destDir, "official-keys.json"), JSON.stringify({ use, replaced }));
console.log(`Wrote ${Object.keys(use).length} official keys to use and ${Object.keys(replaced).length} replaced ones`);
