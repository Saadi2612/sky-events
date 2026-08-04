// Dev-only visual check: full-page screenshots of every route at two widths.
//   node scripts/shots.mjs [outDir]
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const CHROME =
  "/Users/mac/.cache/puppeteer/chrome/mac_arm-148.0.7778.97/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing";

const OUT = process.argv[2] ?? "./shots";
const BASE = "http://localhost:3000";

const routes = [
  ["home", "/"],
  ["services", "/services"],
  ["portfolio", "/portfolio"],
  ["project", "/portfolio/celestial-radiance"],
  ["about", "/about"],
  ["contact", "/contact"],
];

const viewports = [
  ["desktop", 1440, 900],
  ["mobile", 390, 844],
];

await mkdir(OUT, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--hide-scrollbars", "--autoplay-policy=user-gesture-required"],
});

for (const [vpName, width, height] of viewports) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });

  for (const [name, path] of routes) {
    await page.goto(BASE + path, { waitUntil: "networkidle2", timeout: 60000 });

    // Walk the page so every IntersectionObserver reveal fires, then return.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 90));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 800));
    });

    // fullPage capture re-renders offscreen content, which can catch reveal
    // elements mid-transition. Pin them open for the shot.
    await page.addStyleTag({
      content: "[data-reveal]{opacity:1!important;transform:none!important}",
    });

    await page.screenshot({
      path: `${OUT}/${vpName}-${name}.png`,
      fullPage: true,
    });
    console.log(`${vpName}-${name}.png`);
  }

  await page.close();
}

await browser.close();
