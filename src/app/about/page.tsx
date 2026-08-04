import Image from "next/image";
import type { Metadata } from "next";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { ClientMarquee } from "@/components/client-marquee";
import { site, stats, story, values } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Sky Events works in the premium segment — large-scale weddings and social events delivered by 50+ in-house and outsourced specialists from Lahore.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A premium studio, built around one production team."
        lede={site.description}
      />

      {/* --- Story -------------------------------------------------------- */}
      <section className="shell pb-3xl md:pb-4xl">
        <div className="grid gap-2xl md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionHeading eyebrow="Our story" title="Originality, held to a standard." />
            <div className="mt-xl flex flex-col gap-lg">
              {story.map((para, i) => (
                <p
                  key={para.slice(0, 24)}
                  className="max-w-[56ch] text-lg text-ink-80"
                  {...reveal(i * 80)}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 md:col-start-8" {...reveal(120)}>
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-07">
              <Image
                src="/assets/portfolio/eternal-elegance/1.webp"
                alt="Eternal Elegance — a Sky Events wedding set"
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                priority
                className="object-cover"
              />
            </div>
            <p className="mt-md border-t border-rule pt-sm text-xs text-ink-55">
              Eternal Elegance &nbsp;/&nbsp; from the archive
            </p>
          </div>
        </div>
      </section>

      {/* --- Numbers ------------------------------------------------------ */}
      <section className="bg-ink text-paper">
        <div className="shell py-3xl md:py-4xl">
          <dl className="grid grid-cols-2 gap-x-lg gap-y-2xl md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className="border-t border-paper/25 pt-md"
                {...reveal(i * 80)}
              >
                <dt className="display text-4xl md:text-5xl">{s.figure}</dt>
                <dd className="mt-md max-w-[22ch] text-xs text-paper/60">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* --- Core values --------------------------------------------------- */}
      <section className="shell py-3xl md:py-4xl">
        <SectionHeading
          align="split"
          eyebrow="Core values"
          title="Five principles, applied literally."
          lede="They are the brief the studio gives itself before it takes yours."
        />

        <ol className="mt-2xl">
          {values.map((v, i) => (
            <li
              key={v.title}
              className="grid items-baseline gap-md border-t border-rule py-xl last:border-b md:grid-cols-12 md:gap-xl"
              {...reveal(i * 60)}
            >
              <p className="eyebrow text-ink-55 md:col-span-2">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="display text-xl md:col-span-4 md:text-2xl">
                {v.title}
              </h3>
              <p className="text-base text-ink-80 md:col-span-6">{v.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* --- Clients ------------------------------------------------------- */}
      <section className="border-y border-rule bg-paper-pure py-2xl">
        <div className="shell">
          <p className="eyebrow text-ink-55" {...reveal()}>
            Trusted by &nbsp;/&nbsp; a selection of brands served
          </p>
        </div>
        <div className="mt-lg" {...reveal(80)}>
          <ClientMarquee />
        </div>
      </section>

      {/* --- Studio -------------------------------------------------------- */}
      <section className="shell py-3xl md:py-4xl">
        <div className="grid gap-xl border-t border-ink pt-md md:grid-cols-12">
          <p className="eyebrow text-ink-55 md:col-span-3" {...reveal()}>
            The studio
          </p>
          <address className="not-italic md:col-span-4" {...reveal(80)}>
            <p className="display text-xl md:text-2xl">
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
          </address>
          <div className="flex flex-col gap-sm text-base md:col-span-3 md:col-start-10" {...reveal(160)}>
            <a href={`mailto:${site.email}`} className="link-rule">
              {site.email}
            </a>
            <a href={`tel:${site.phoneHref}`} className="link-rule">
              {site.phone}
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
