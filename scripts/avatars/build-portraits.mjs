/** Turns the images in avatars-source/ into the 3D avatar set: square 256px webp files
 * public/avatars3d/portrait-01.webp ... and src/lib/portraits.json. Run: npm run avatars:build
 * Up to 99 images (the database accepts portrait-01 to portrait-99). Re-running replaces the set. */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "../..");
const source = path.join(root, "avatars-source"), out = path.join(root, "public/avatars3d");
const files = fs.readdirSync(source).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort().slice(0, 99);
fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (/^portrait-\d+\.webp$/.test(f)) fs.rmSync(path.join(out, f));
let n = 0;
for (const file of files) {
  n++;
  await sharp(path.join(source, file)).resize(256, 256, { fit: "cover", position: "attention" }).webp({ quality: 85 })
    .toFile(path.join(out, `portrait-${String(n).padStart(2, "0")}.webp`));
}
fs.writeFileSync(path.join(root, "src/lib/portraits.json"), JSON.stringify({ count: n }) + "\n");
console.log(`${n} portraits built`);
