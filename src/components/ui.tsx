import Link from "next/link";
import type { ReactNode } from "react";
import { reveal } from "@/lib/reveal";

/* -------------------------------------------------------------------------
   Section heading — eyebrow above a hairline, display heading below.
   Used on every page so the rhythm never resets.
   ------------------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "split";
}) {
  if (align === "split") {
    return (
      <div className="grid gap-lg border-t border-rule pt-md md:grid-cols-12 md:gap-xl">
        <p className="eyebrow text-ink-55 md:col-span-3" {...reveal()}>
          {eyebrow}
        </p>
        <h2
          className="display text-2xl md:col-span-6 md:text-3xl"
          {...reveal(80)}
        >
          {title}
        </h2>
        {lede ? (
          <p className="text-sm text-ink-55 md:col-span-3" {...reveal(160)}>
            {lede}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="border-t border-rule pt-md">
      <p className="eyebrow text-ink-55" {...reveal()}>
        {eyebrow}
      </p>
      <h2
        className="display mt-lg max-w-[18ch] text-2xl md:text-4xl"
        {...reveal(80)}
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-lg max-w-[52ch] text-lg text-ink-80" {...reveal(160)}>
          {lede}
        </p>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------
   Links & buttons — flat, square, hairline. No fills except on hover.
   ------------------------------------------------------------------------- */

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`eyebrow link-rule inline-block ${className}`}>
      {children} <span aria-hidden>&nbsp;&rarr;</span>
    </Link>
  );
}

export function ButtonLink({
  href,
  children,
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  tone?: "ink" | "paper";
}) {
  const styles =
    tone === "ink"
      ? "border-ink text-ink hover:bg-ink hover:text-paper"
      : "border-paper text-paper hover:bg-paper hover:text-ink";
  return (
    <Link
      href={href}
      className={`eyebrow inline-block border px-lg py-md transition-colors duration-500 ease-[var(--ease-editorial)] ${styles}`}
    >
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------------
   Page header — the standing masthead on every interior page.
   ------------------------------------------------------------------------- */

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="shell pt-[144px] pb-2xl md:pt-[233px] md:pb-3xl">
      <p className="eyebrow text-ink-55" {...reveal()}>
        {eyebrow}
      </p>
      <h1
        className="display mt-lg max-w-[16ch] text-3xl md:text-4xl lg:text-5xl"
        {...reveal(80)}
      >
        {title}
      </h1>
      {lede ? (
        <p
          className="mt-xl max-w-[56ch] text-lg text-ink-80 md:text-xl"
          {...reveal(160)}
        >
          {lede}
        </p>
      ) : null}
    </section>
  );
}

/* -------------------------------------------------------------------------
   Closing call to action — inverted band that ends every page.
   ------------------------------------------------------------------------- */

export function CtaBand({
  title = "Tell us about the event.",
  body = "Share the date, the venue and the ambition. A concept and a photo-real preview follow.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-ink text-paper">
      <div className="shell py-3xl md:py-4xl">
        <div className="grid gap-xl md:grid-cols-12">
          <h2
            className="display text-3xl md:col-span-7 md:text-4xl"
            {...reveal()}
          >
            {title}
          </h2>
          <div className="md:col-span-4 md:col-start-9" {...reveal(120)}>
            <p className="text-lg text-paper/70">{body}</p>
            <div className="mt-xl">
              <ButtonLink href="/contact" tone="paper">
                Get a Quote
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
