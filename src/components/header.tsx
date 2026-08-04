"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The home hero is full-bleed video, so the bar starts inverted there and
  // resolves to paper once it leaves the hero.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const tone = overHero ? "text-paper" : "text-ink";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ease-[var(--ease-editorial)] ${
          overHero
            ? "bg-transparent"
            : "bg-paper/90 backdrop-blur-[6px] border-b border-rule"
        }`}
      >
        <div className={`shell flex items-center justify-between h-[89px] ${tone}`}>
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="shrink-0"
          >
            {/* note: the brand gold (#d7a966) is the one colour on the site
                outside the extracted mono ramp. It is the client's mark, not a
                token — nothing else may use it. */}
            {/* Pre-sized to 3x its display height and served straight from
                public/ — routing a small flat PNG through the image optimizer
                buys nothing and stalls in dev. */}
            <Image
              src="/assets/logo/logo-nav.png"
              alt={site.name}
              width={223}
              height={138}
              priority
              unoptimized
              className="h-[38px] w-auto md:h-[46px]"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-xl" aria-label="Primary">
            {nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`eyebrow link-rule ${active ? "link-rule-on" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-lg">
            <Link
              href="/contact"
              className={`hidden sm:inline-block eyebrow border px-md py-sm transition-colors duration-500 ease-[var(--ease-editorial)] ${
                overHero
                  ? "border-paper hover:bg-paper hover:text-ink"
                  : "border-ink hover:bg-ink hover:text-paper"
              }`}
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="md:hidden eyebrow"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 bg-ink text-paper md:hidden"
      >
        <div className="shell flex h-full flex-col justify-between pt-[144px] pb-2xl">
          <nav className="flex flex-col" aria-label="Mobile">
            {[...nav, { label: "Get a Quote", href: "/contact" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="display border-t border-paper/20 py-lg text-2xl last:border-b"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="eyebrow flex flex-col gap-sm text-paper/60">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.phoneHref}`}>{site.phone}</a>
          </div>
        </div>
      </div>
    </>
  );
}
