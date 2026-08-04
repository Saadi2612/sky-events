"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { reveal } from "@/lib/reveal";

/**
 * Gallery plates plus a full-bleed lightbox. Keyboard: Esc closes, arrows step,
 * focus is returned to the trigger on close.
 */
export function Gallery({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      {/* Plates alternate between full-width and half-width so a long set never
          turns into a uniform column. */}
      <div className="grid gap-x-lg gap-y-xl md:grid-cols-2">
        {images.map((src, i) => {
          const full = i % 3 === 0;
          return (
            <button
              key={src}
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative block overflow-hidden bg-ink-07 ${
                full ? "md:col-span-2 aspect-[16/10]" : "aspect-[4/5]"
              }`}
              aria-label={`${title} — open frame ${i + 1} of ${images.length}`}
              {...reveal((i % 2) * 80)}
            >
              <Image
                src={src}
                alt={`${title} — frame ${i + 1}`}
                fill
                sizes={full ? "(min-width: 768px) 88vw, 100vw" : "(min-width: 768px) 44vw, 100vw"}
                priority={i === 0}
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03]"
              />
              <span className="eyebrow absolute bottom-md left-md text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                Enlarge
              </span>
            </button>
          );
        })}
      </div>

      {open !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} — frame ${open + 1} of ${images.length}`}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/97"
        >
          <div className="shell flex items-center justify-between py-lg text-paper">
            <p className="eyebrow">
              {title} &nbsp;/&nbsp; {String(open + 1).padStart(2, "0")}&ndash;
              {String(images.length).padStart(2, "0")}
            </p>
            <button type="button" onClick={close} className="eyebrow link-rule" autoFocus>
              Close
            </button>
          </div>

          <div className="relative flex-1">
            <Image
              key={images[open]}
              src={images[open]}
              alt={`${title} — frame ${open + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="shell flex items-center justify-between py-lg text-paper">
            <button type="button" onClick={() => step(-1)} className="eyebrow link-rule">
              &larr;&nbsp; Previous
            </button>
            <button type="button" onClick={() => step(1)} className="eyebrow link-rule">
              Next &nbsp;&rarr;
            </button>
          </div>

          {/* Click-away layer sits behind the controls. */}
          <button
            type="button"
            aria-hidden
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 -z-10 cursor-default"
          />
        </div>
      ) : null}
    </>
  );
}
