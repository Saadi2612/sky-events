"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const POSTER = "/assets/portfolio/celestial-radiance/1.webp";

/* The showreel streams from Cloudinary, so it no longer lives in the repo.
   note: this is the untransformed upload — 53MB. Cloudinary can transcode via
   URL transformations (e.g. q_auto:eco,f_auto,w_1600,c_limit,br_1500k brings
   it to 8.4MB) if the weight ever needs to come down. */
const REEL =
  "https://res.cloudinary.com/dpjkgt0km/video/upload/v1785879138/hero_a0abty.mp4";

/**
 * Full-bleed showreel hero. The video sits under the fixed header, which stays
 * inverted until the user scrolls past it.
 *
 * Mounted after hydration rather than server-rendered, so phones, Save-Data
 * connections and reduced-motion never start a 53MB download — they hold the
 * poster frame instead.
 */
export function Hero() {
  const [src, setSrc] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;

    const decide = () => {
      setPlaying(false);
      setSrc(wide.matches && !calm.matches && !conn?.saveData ? REEL : null);
    };

    decide();
    wide.addEventListener("change", decide);
    calm.addEventListener("change", decide);
    return () => {
      wide.removeEventListener("change", decide);
      calm.removeEventListener("change", decide);
    };
  }, []);

  return (
    <section className="relative flex h-[100svh] min-h-[610px] flex-col justify-end overflow-hidden bg-ink text-paper">
      {/* Poster and reel cross-fade rather than stack. Both are held at 70%
          against the ink ground, so leaving the still underneath a playing
          video showed straight through it as a ghost image. */}
      <Image
        src={POSTER}
        alt=""
        aria-hidden
        fill
        priority
        sizes="100vw"
        className={`object-cover transition-opacity duration-1000 ease-[var(--ease-editorial)] ${
          playing ? "opacity-0" : "opacity-70"
        }`}
      />

      {src ? (
        <video
          key={src}
          src={src}
          onPlaying={() => setPlaying(true)}
          onWaiting={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onError={() => setPlaying(false)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-[var(--ease-editorial)] ${
            playing ? "opacity-70" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
        />
      ) : null}

      {/* Legibility wash — heavier at the foot where the type sits. */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/55"
      />

      <div className="shell relative pb-2xl md:pb-3xl">
        <p className="eyebrow curtain text-paper/70">
          {site.tagline} &nbsp;/&nbsp; Lahore, Pakistan
        </p>

        {/* Sized against both axes: 144px lines overflow a 13" laptop
            vertically and a phone horizontally. */}
        <h1 className="display curtain mt-lg text-[clamp(38px,min(13vh,12vw),144px)] leading-[0.92]">
          Corporate.
          <br />
          Weddings.
          <br />
          Interiors.
        </h1>

        <div className="mt-xl grid gap-lg border-t border-paper/25 pt-md md:grid-cols-12">
          <p className="text-lg text-paper/80 md:col-span-6 lg:col-span-5">
            The Conceptualizer &amp; Visualizer team delivers photo-real 3D
            previews, so the experience is approved on screen before it is ever
            built.
          </p>
          <p className="eyebrow self-end text-paper/50 md:col-span-3 md:col-start-10 md:text-right">
            Scroll
          </p>
        </div>
      </div>
    </section>
  );
}
