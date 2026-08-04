import Image from "next/image";
import type { Metadata } from "next";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { process, services } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Corporate events, weddings and social celebrations, special productions, and architecture & interior design — delivered end to end by one team in Lahore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything the night needs, under one contract."
        lede="Four practices, one production team. Nothing is sub-let to a stranger halfway through the build."
      />

      {/* Alternating full-width bands: index and list on one side, a frame from
          the archive on the other. */}
      <div className="shell pb-3xl md:pb-4xl">
        {services.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="grid scroll-mt-[144px] gap-xl border-t border-ink py-2xl md:grid-cols-12 md:gap-2xl md:py-3xl"
          >
            <div
              className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2 md:col-start-8" : ""}`}
              {...reveal()}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-07">
                <Image
                  src={s.image}
                  alt={`${s.title} — from the Sky Events archive`}
                  fill
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div
              className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1 md:col-start-1" : "md:col-start-7"}`}
            >
              <p className="eyebrow text-ink-55" {...reveal(60)}>
                {s.index} &nbsp;/&nbsp; {s.title}
              </p>

              <h2
                className="display mt-lg max-w-[16ch] text-2xl md:text-3xl"
                {...reveal(120)}
              >
                {s.lede}
              </h2>

              <ul className="mt-xl" {...reveal(180)}>
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-md border-t border-rule py-md text-base text-ink-80 last:border-b"
                  >
                    <span aria-hidden className="eyebrow text-ink-35">
                      &#9679;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* --- How it runs --------------------------------------------------- */}
      <section className="bg-ink-07">
        <div className="shell py-3xl md:py-4xl">
          <SectionHeading
            align="split"
            eyebrow="How it runs"
            title="The same four steps, whatever the scale."
            lede="A 200-guest nikah and a 3,000-capacity concert move through an identical sequence."
          />

          <ol className="mt-2xl grid gap-xl md:grid-cols-4">
            {process.map((s, i) => (
              <li
                key={s.step}
                className="border-t border-ink pt-md"
                {...reveal(i * 80)}
              >
                <p className="eyebrow text-ink-55">{s.step}</p>
                <h3 className="display mt-lg text-xl">{s.title}</h3>
                <p className="mt-md text-sm text-ink-80">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Which of the four is it?"
        body="Send the brief and the date. A scoped proposal and a first concept follow."
      />
    </>
  );
}
