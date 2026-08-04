// Client logos arrive as 250x250 canvases with the mark floating in a sea of
// transparent padding — anything from 200x127 down to 107x54 of actual ink. At
// a fixed render height that makes some marks four times the optical weight of
// others, with dead air between them.
//
// They also arrive at wildly different ink densities: one is white-on-
// transparent (built for a dark background, invisible on the paper rail), two
// more are pale grey. The rail renders greyscale anyway, so each mark is
// flattened to a single consistent ink range — inverted first if it is a light
// logo.
//
// This trims each file to its ink, re-renders it tight, and normalises the ink,
// so CSS can size and tint them consistently. Overwrites in place; originals
// are recoverable from skyevents.pk.
//
//   node scripts/normalize-logos.mjs
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const DIR = "public/assets/clients";
// Tall enough that a square mark stays crisp at 2x its display height.
const BOX = { width: 640, height: 240 };

// Target ink range on the paper rail. Not pure black: these sit at 60% opacity
// behind a greyscale filter, and full black reads heavier than the type around
// them.
const INK_DARK = 24;
const INK_LIGHT = 140;

const luma = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

const files = (await readdir(DIR)).filter((f) => f.endsWith(".webp"));

for (const file of files) {
  const path = join(DIR, file);
  const before = await sharp(path).metadata();

  const { data, info } = await sharp(path)
    .trim({ threshold: 5 })
    .resize({ ...BOX, fit: "inside", withoutEnlargement: false })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;

  // Survey the opaque pixels only — the padding carries no information.
  let sum = 0;
  let count = 0;
  let min = 255;
  let max = 0;
  for (let i = 0; i < data.length; i += channels) {
    if (data[i + 3] < 128) continue;
    const y = luma(data[i], data[i + 1], data[i + 2]);
    sum += y;
    count += 1;
    if (y < min) min = y;
    if (y > max) max = y;
  }

  // Invert only when the mark has no dark ink anywhere — a genuinely
  // white-on-transparent logo. Judging by the mean instead flips logos that are
  // mostly pale but carry black detail, turning that detail white.
  const meanInk = count ? sum / count : 0;
  const invert = min > 110;
  const lo = invert ? 255 - max : min;
  const hi = invert ? 255 - min : max;
  const span = Math.max(1, hi - lo);

  const out = Buffer.alloc(width * height * 4);
  for (let i = 0, o = 0; i < data.length; i += channels, o += 4) {
    let y = luma(data[i], data[i + 1], data[i + 2]);
    if (invert) y = 255 - y;
    const v = Math.round(
      INK_DARK + ((y - lo) / span) * (INK_LIGHT - INK_DARK),
    );
    out[o] = out[o + 1] = out[o + 2] = Math.max(0, Math.min(255, v));
    out[o + 3] = data[i + 3];
  }

  await sharp(out, { raw: { width, height, channels: 4 } })
    .webp({ quality: 92, nearLossless: true })
    .toFile(path);

  console.log(
    `${file.padEnd(9)} ${before.width}x${before.height} -> ${width}x${height}` +
      `  ink ${Math.round(meanInk)}${invert ? " (inverted)" : ""}`,
  );
}
