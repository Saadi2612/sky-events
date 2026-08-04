import Link from "next/link";
import { nav, site } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell pt-3xl pb-xl">
        <div className="grid gap-2xl md:grid-cols-12">
          <div className="md:col-span-5" {...reveal()}>
            <p className="display text-2xl md:text-3xl max-w-[13ch]">
              Let&rsquo;s design the night.
            </p>
            <Link
              href="/contact"
              className="eyebrow link-rule mt-lg inline-block"
            >
              Start a project
            </Link>
          </div>

          <nav
            className="md:col-span-3 md:col-start-7"
            aria-label="Footer"
            {...reveal(80)}
          >
            <p className="eyebrow text-paper/45">Pages</p>
            <ul className="mt-md flex flex-col gap-sm text-sm">
              {[...nav, { label: "Get a Quote", href: "/contact" }].map((i) => (
                <li key={i.href}>
                  <Link href={i.href} className="link-rule">
                    {i.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3" {...reveal(160)}>
            <p className="eyebrow text-paper/45">Studio</p>
            <address className="mt-md flex flex-col gap-sm text-sm not-italic">
              <span className="text-paper/70">
                {site.address.line1}
                <br />
                {site.address.line2}
              </span>
              <a href={`mailto:${site.email}`} className="link-rule">
                {site.email}
              </a>
              <a href={`tel:${site.phoneHref}`} className="link-rule">
                {site.phone}
              </a>
            </address>
            <ul className="mt-md flex gap-md">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="eyebrow link-rule"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized wordmark, set to the width of the shell — the one piece of
            pure typographic scale on the page. 26vw fills the measure at every
            width down to 390px; the min() caps it once the shell stops growing
            at its 1440px max. */}
        <p
          aria-hidden
          className="display mt-3xl min-w-0 select-none whitespace-nowrap text-[min(26vw,375px)] leading-[0.8] text-paper/90"
        >
          Sky Events
        </p>

        <div className="mt-xl flex flex-col gap-sm border-t border-paper/20 pt-md eyebrow text-paper/45 sm:flex-row sm:justify-between">
          <span>
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>{site.tagline} — Lahore, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
