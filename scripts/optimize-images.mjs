// Convert the scraped PNGs to WebP in place (same basename, .webp) and drop
// the originals. 1080x1440 PNGs are ~2.5MB each; WebP q82 lands near 150KB.
import { readdir, stat, unlink } from "node:fs/promises";
import { join, extname } from "node:path";
import sharp from "sharp";

const ROOT = "/Users/mac/projects/sky-events/public/assets";

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (extname(entry.name).toLowerCase() === ".png") yield p;
  }
}

let before = 0;
let after = 0;
let n = 0;

for (const dir of ["portfolio", "clients"]) {
  for await (const png of walk(join(ROOT, dir))) {
    const out = png.replace(/\.png$/i, ".webp");
    before += (await stat(png)).size;
    // Clients are logos on white — keep them lossless-ish so edges stay crisp.
    const isLogo = dir === "clients";
    await sharp(png)
      .resize({ width: 1800, withoutEnlargement: true })
      .webp(isLogo ? { quality: 92, nearLossless: true } : { quality: 82 })
      .toFile(out);
    after += (await stat(out)).size;
    await unlink(png);
    n++;
  }
}

const mb = (b) => (b / 1024 / 1024).toFixed(1) + "MB";
console.log(`${n} files: ${mb(before)} -> ${mb(after)}`);
