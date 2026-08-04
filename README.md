# Sky Events

Marketing site for Sky Events (Lahore) — corporate events, designer weddings,
special productions, and architecture & interior design.

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · TypeScript.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Design system

The visual language is the ramp.com system extracted by `designlang`
(2026-06-25): a single neutral `#000000`, the Times family at weight 400, an
8/13px spacing seed, and flat material. Everything lives in
[`src/app/globals.css`](src/app/globals.css) as a Tailwind v4 `@theme` block —
import from there rather than hard-coding values.

| Token group | Extracted                    | Derived                                                             |
| ----------- | ---------------------------- | ------------------------------------------------------------------- |
| Colour      | `#000000`                    | Greys are pure HSL lightness lifts (`ink-80` … `rule`, `ink-07`).     |
| Colour      | —                            | `paper` (`#faf9f6`) adds hue 40 / sat 20% — the one bend, see below.  |
| Type        | Times, weight 400, 16px base | Replaced — see below. Fibonacci ramp `micro` → `6xl`; no bold anywhere. |
| Spacing     | 8px and 13px                 | The sequence continued: 5·8·13·21·34·55·89·144·233.                   |
| Radius      | flat material, no radii      | Everything square (`border-radius: 0` globally).                     |

Three places bend the system, each annotated in the source with `note:`:

1. **`--color-paper`** — `#000000` cannot produce a warm tint by lightness
   alone, so the sheet is `hsl(40 20% 96%)`. A dead-neutral white page reads
   clinical for a luxury events brand.
2. **Instrument Serif + Inter instead of Times** — the largest departure, and a
   deliberate one. Three roles, wired in `globals.css` and loaded in
   [`src/lib/fonts.ts`](src/lib/fonts.ts):

   | Role             | Family           | Where                                        |
   | ---------------- | ---------------- | -------------------------------------------- |
   | `--font-display` | Instrument Serif | every heading, the footer wordmark            |
   | `--font-body`    | Inter            | running copy                                  |
   | `--font-ui`      | Inter            | tracked micro-labels, nav, buttons, form fields |

   Three roles rather than one because Instrument Serif is a *display* face:
   high-contrast and elegant at 89px, thin and tiring at 16px. Copy therefore
   moves to Inter instead of staying on the headline face.

   Two knock-on adjustments: display tracking eases to `-0.015em` (Instrument
   Serif is already tightly fitted), and the copy range `xs`→`lg` sits one step
   under the Fibonacci values because Inter sets larger than Times at the same
   pixel size — Inter at 15px optically matches the extracted 16px base.
   Display sizes are untouched.

   Still no bold: both families load at 400 only, and hierarchy comes from
   size, tracking and case.

3. **Hero headline sizing** — `clamp(38px, min(13vh, 12vw), 144px)` rather than
   a fixed step, because three 144px lines overflow a 13" laptop vertically and
   a phone horizontally.

Only weight 400 is loaded. There is no bold anywhere on the site — contrast
comes from size, tracking and case.

## Structure

```
src/
  app/
    page.tsx                  home
    services/page.tsx         the four practices
    portfolio/page.tsx        filterable index
    portfolio/[slug]/page.tsx project + lightbox gallery (SSG, 19 routes)
    about/page.tsx            story, numbers, core values
    contact/page.tsx          inquiry form
    contact/actions.ts        server action — validation + delivery
    globals.css               design tokens
  components/                 header, footer, hero, cards, gallery, form
  lib/
    site.ts                   all copy, contact details, service lists
    projects.ts               portfolio index (titles, categories, covers)
    reveal.ts                 scroll-reveal prop helper
public/assets/                images and the hero reel
scripts/
  optimize-images.mjs         PNG → WebP for newly dropped assets
  shots.mjs                   full-page screenshots of every route (dev check)
```

Copy lives in `src/lib/site.ts` and `src/lib/projects.ts` — edit content there,
not in the page components.

## Content and assets

Images, client logos, the portfolio sets and the hero reel came from the live
skyevents.pk and were converted to WebP (226MB → 22.6MB). To add work:

1. Drop frames in `public/assets/portfolio/<slug>/`, numbered `1.png` up.
2. `node scripts/optimize-images.mjs` — converts and removes the PNGs.
3. Add the entry to `projects` in `src/lib/projects.ts`. Set `cover` if frame 1
   is not the strongest image.

### Logo

The supplied mark (`public/assets/logo/image.png`) was flat gold on an opaque
white field with heavy padding — a white box in a bar that sits over video.
`node scripts/prepare-logo.mjs` derives from it:

| File            | Use                                                     |
| --------------- | ------------------------------------------------------- |
| `logo.png`      | trimmed, white knocked out to alpha, brand gold intact   |
| `logo-nav.png`  | 223×138, what the header actually loads (`unoptimized`)  |
| `logo-mask.png` | alpha-only silhouette, for `mask-image` + `currentColor` |
| `src/app/icon.png` | favicon / app icon                                    |

The header ships `logo-nav.png` straight from `public/` rather than through
`next/image`'s optimizer — a small flat PNG gains nothing from a resize pass,
and that route stalled in dev.

The brand gold `#d7a966` is the only colour on the site outside the extracted
mono ramp. It belongs to the mark, not to the token set — nothing else uses it.
If you'd rather the wordmark inverted with the header (paper over the hero, ink
on scroll), swap the `<Image>` for a `mask-image: url(logo-mask.png)` span.

Two notes on what the archive actually contains:

- The source site groups work as Corporate / Weddings / Interiors, and those
  three filters are kept. The two salon launches sit under **Interiors** — they
  are salon projects, though the surviving photos are launch-night coverage
  rather than finished-room interiors. Better interior frames would strengthen
  that filter.
- **The hero showreel streams from Cloudinary**, not from the repo — see `REEL`
  in `src/components/hero.tsx`. It is the untransformed upload, **53MB**, so
  the video is mounted only after hydration and only on viewports ≥768px with
  no Save-Data hint and no reduced-motion preference; everything else holds the
  poster frame, which cross-fades out once the reel actually starts playing.

  If that weight needs to come down, Cloudinary transcodes through URL
  transformations — no re-upload required. Inserting
  `q_auto:eco,f_auto,w_1600,c_limit,br_1500k` after `/upload/` returns the same
  reel at 8.4MB, and `…,w_720,…,br_700k` at 4.3MB, which is light enough to
  drop the ≥768px guard.

## The inquiry form

`submitInquiry` in [`src/app/contact/actions.ts`](src/app/contact/actions.ts)
validates server-side (plus a honeypot) and delivers through Resend. Until the
env vars below are set it refuses to claim success — it logs the inquiry and
tells the visitor to email or call instead.

```bash
# .env.local
RESEND_API_KEY=re_...
INQUIRY_FROM="Sky Events <site@yourdomain.pk>"   # must be a verified sender
INQUIRY_TO=info@skyevents.pk                     # optional, defaults to site.email
```

Swap the `fetch` call for another provider if Resend isn't the choice — the
validation and the response contract stay the same.

## Motion

Restrained by design: a curtain wipe on hero and opening plates, a scroll-reveal
fade driven by one `IntersectionObserver` in
[`src/components/reveal-observer.tsx`](src/components/reveal-observer.tsx), slow
image scale on hover, and a CSS client-logo marquee. Reveal styles are scoped to
`html.js`, so nothing is permanently invisible if JavaScript fails, and
`prefers-reduced-motion` disables all of it.

## Visual checks

```bash
node scripts/shots.mjs ./shots
```

Writes full-page screenshots of every route at 1440px and 390px. Needs a dev
server on :3000 and the Chrome build cached at the path in the script.
