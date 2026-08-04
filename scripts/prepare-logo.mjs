// Turns the supplied logo (flat gold on an opaque white field, heavily padded)
// into web assets:
//   logo.png        trimmed, white knocked out to alpha, brand gold preserved
//   logo-mask.png   trimmed alpha-only silhouette, for CSS mask-image tinting
//   ../../src/app/icon.png  square app icon
//
//   node scripts/prepare-logo.mjs
import sharp from "sharp";

const SRC = "public/assets/logo/image.png";

const { data, info } = await sharp(SRC)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height, channels } = info;
const gray = (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b;

// Sample the mark's own colour: the darkest pixels in the image are pure logo.
let min = 255;
let sample = [0, 0, 0];
for (let i = 0; i < data.length; i += channels) {
  const y = gray(data[i], data[i + 1], data[i + 2]);
  if (y < min) {
    min = y;
    sample = [data[i], data[i + 1], data[i + 2]];
  }
}

// Distance from white, normalised so a full-strength logo pixel is opaque.
// Anti-aliased edges land in between, which keeps the curves smooth.
const span = Math.max(1, 255 - min);
const out = Buffer.alloc(width * height * 4);
for (let i = 0, o = 0; i < data.length; i += channels, o += 4) {
  const a = Math.min(
    255,
    Math.round(((255 - gray(data[i], data[i + 1], data[i + 2])) / span) * 255),
  );
  out[o] = sample[0];
  out[o + 1] = sample[1];
  out[o + 2] = sample[2];
  out[o + 3] = a;
}

const knocked = sharp(out, { raw: { width, height, channels: 4 } }).png();

await knocked
  .clone()
  .trim({ threshold: 1 })
  .toFile("public/assets/logo/logo.png");

// Alpha-only silhouette: black mark, transparent ground. Used as a CSS mask so
// the wordmark can take currentColor and invert with the header.
await knocked
  .clone()
  .trim({ threshold: 1 })
  .composite([{ input: { create: { width: 1, height: 1, channels: 3, background: "#000" } }, tile: true, blend: "in" }])
  .toFile("public/assets/logo/logo-mask.png");

// App icon: the mark centred on a square, padded onto the brand sheet.
const trimmed = await sharp("public/assets/logo/logo.png")
  .resize(400, 400, { fit: "inside", withoutEnlargement: false })
  .toBuffer();

await sharp({
  create: { width: 512, height: 512, channels: 4, background: "#000000" },
})
  .composite([{ input: trimmed, gravity: "center" }])
  .png()
  .toFile("src/app/icon.png");

const meta = await sharp("public/assets/logo/logo.png").metadata();
console.log(
  `logo colour rgb(${sample.join(",")}) · trimmed to ${meta.width}x${meta.height}`,
);
