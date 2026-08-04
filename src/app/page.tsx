import Link from "next/link";
import { Hero } from "@/components/hero";
import { ClientMarquee } from "@/components/client-marquee";
import { ProjectCard } from "@/components/project-card";
import { ArrowLink, CtaBand, SectionHeading } from "@/components/ui";
import { featuredSlugs, getProject } from "@/lib/projects";
import { pillars, process, stats } from "@/lib/site";
import { reveal } from "@/lib/reveal";

export default function HomePage() {
  const featured = featuredSlugs
    .map((slug) => getProject(slug))
    .filter((p) => p !== undefined);

  return (
    <>
      <Hero />

      {/* --- Statement ---------------------------------------------------- */}
      <section className="shell py-3xl md:py-4xl">
        <p
          className="display max-w-[22ch] text-2xl md:text-4xl lg:text-5xl"
          {...reveal()}
        >
          Bold ideas become luxury experiences &mdash; previewed to the last
          detail, delivered with nothing out of place.
        </p>
      </section>

      {/* --- What we do --------------------------------------------------- */}
      <section className="shell pb-3xl md:pb-4xl">
        <SectionHeading
          align="split"
          eyebrow="What we do"
          title="Three disciplines, one production team."
          lede="Design, fabrication and show-calling stay in the same room, which is why the render and the night look alike."
        />

        <ul className="mt-2xl grid gap-x-xl gap-y-2xl md:grid-cols-3">
          {pillars.map((p, i) => (
            <li
              key={p.title}
              className="border-t border-ink pt-md"
              {...reveal(i * 100)}
            >
              <p className="eyebrow text-ink-55">{p.index}</p>
              <h3 className="display mt-xl text-xl md:text-2xl">{p.title}</h3>
              <p className="mt-md max-w-[34ch] text-base text-ink-80">
                {p.body}
              </p>
              <ArrowLink href={p.href} className="mt-lg">
                Explore
              </ArrowLink>
            </li>
          ))}
        </ul>
      </section>

      {/* --- Clients ------------------------------------------------------ */}
      <section className="border-y border-rule bg-paper-pure py-2xl">
        <div className="shell">
          <p className="eyebrow text-ink-55" {...reveal()}>
            Our clients &nbsp;/&nbsp; a selection of brands served
          </p>
        </div>
        <div className="mt-lg" {...reveal(80)}>
          <ClientMarquee />
        </div>
      </section>

      {/* --- Featured work ------------------------------------------------
          Deliberately uneven grid: a wide plate, an offset portrait, then a
          3-up. Equal tiles read like a catalogue; this reads like a
          portfolio. */}
      <section className="shell py-3xl md:py-4xl">
        <SectionHeading
          align="split"
          eyebrow="Featured work"
          title="A glimpse into recent productions."
          lede="Nineteen sets in the public portfolio, across weddings, launches and live shows."
        />

        {featured.length >= 3 ? (
          <div className="mt-2xl grid gap-x-lg gap-y-2xl md:grid-cols-12">
            <div className="md:col-span-7">
              <ProjectCard
                project={featured[0]}
                ratio="wide"
                sizes="(min-width: 768px) 58vw, 100vw"
                priority
              />
            </div>
            <div className="md:col-span-5 md:mt-4xl">
              <ProjectCard
                project={featured[1]}
                ratio="portrait"
                sizes="(min-width: 768px) 42vw, 100vw"
                delay={80}
              />
            </div>

            {featured.slice(2).map((p, i) => (
              <div key={p.slug} className="md:col-span-4">
                <ProjectCard
                  project={p}
                  ratio="square"
                  sizes="(min-width: 768px) 33vw, 100vw"
                  delay={i * 80}
                />
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-2xl border-t border-rule pt-md" {...reveal()}>
          <ArrowLink href="/portfolio">View the full portfolio</ArrowLink>
        </div>
      </section>

      {/* --- Approach ----------------------------------------------------- */}
      <section className="bg-ink-07">
        <div className="shell py-3xl md:py-4xl">
          <div className="grid gap-2xl md:grid-cols-12">
            <div className="md:col-span-6">
              <SectionHeading
                eyebrow="Our approach"
                title="From concept to applause."
                lede="Every production runs on lifelike previews and flawless delivery: the client signs off a render, then watches it walk off the screen."
              />
            </div>

            <dl className="grid grid-cols-2 gap-x-lg gap-y-xl self-end md:col-span-5 md:col-start-8">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="border-t border-ink-35 pt-md"
                  {...reveal(i * 80)}
                >
                  <dt className="display text-3xl md:text-4xl">{s.figure}</dt>
                  <dd className="mt-sm text-xs text-ink-55">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* --- Process ------------------------------------------------------ */}
      <section className="shell py-3xl md:py-4xl">
        <SectionHeading
          align="split"
          eyebrow="Process"
          title="Four steps, no surprises."
        />

        <ol className="mt-2xl">
          {process.map((s, i) => (
            <li
              key={s.step}
              className="grid gap-md border-t border-rule py-xl last:border-b md:grid-cols-12 md:gap-xl"
              {...reveal(i * 60)}
            >
              <p className="eyebrow text-ink-55 md:col-span-2">{s.step}</p>
              <h3 className="display text-xl md:col-span-4 md:text-2xl">
                {s.title}
              </h3>
              <p className="max-w-[52ch] text-base text-ink-80 md:col-span-6">
                {s.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-2xl" {...reveal()}>
          <Link href="/services" className="eyebrow link-rule">
            See the full service list &nbsp;&rarr;
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
