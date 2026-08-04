import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/gallery";
import { CtaBand } from "@/components/ui";
import {
  coverImage,
  getProject,
  projectImages,
  projects,
} from "@/lib/projects";
import { reveal } from "@/lib/reveal";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.blurb,
    openGraph: { images: [coverImage(project)] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const images = projectImages(project);
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const prev = projects[(index - 1 + projects.length) % projects.length];

  return (
    <>
      {/* --- Masthead ------------------------------------------------------ */}
      <section className="shell pt-[144px] pb-2xl md:pt-[233px]">
        <Link href="/portfolio" className="eyebrow link-rule text-ink-55">
          &larr;&nbsp; Portfolio
        </Link>

        <h1
          className="display mt-lg max-w-[16ch] text-4xl md:text-5xl"
          {...reveal()}
        >
          {project.title}
        </h1>

        <dl className="mt-2xl grid gap-lg border-t border-ink pt-md md:grid-cols-12">
          <div className="md:col-span-3" {...reveal(60)}>
            <dt className="eyebrow text-ink-55">Discipline</dt>
            <dd className="mt-sm text-base">{project.category}</dd>
          </div>
          <div className="md:col-span-2" {...reveal(120)}>
            <dt className="eyebrow text-ink-55">Frames</dt>
            <dd className="mt-sm text-base">
              {String(images.length).padStart(2, "0")}
            </dd>
          </div>
          <div className="md:col-span-6 md:col-start-7" {...reveal(180)}>
            <dt className="eyebrow text-ink-55">The set</dt>
            <dd className="mt-sm max-w-[48ch] text-lg text-ink-80">
              {project.blurb}
            </dd>
          </div>
        </dl>
      </section>

      {/* --- Opening plate, full bleed ------------------------------------- */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-07 md:aspect-[2/1]">
        <Image
          src={coverImage(project)}
          alt={project.title}
          fill
          sizes="100vw"
          priority
          className="curtain object-cover"
        />
      </div>

      {/* --- Gallery -------------------------------------------------------- */}
      <section className="shell py-3xl md:py-4xl">
        <Gallery images={images.slice(1)} title={project.title} />
      </section>

      {/* --- Prev / next ---------------------------------------------------- */}
      <nav
        className="shell grid gap-lg border-t border-rule py-2xl md:grid-cols-2"
        aria-label="More work"
      >
        <Link href={`/portfolio/${prev.slug}`} className="group">
          <p className="eyebrow text-ink-55">&larr;&nbsp; Previous</p>
          <p className="display mt-md text-xl group-hover:text-ink-55 md:text-2xl">
            {prev.title}
          </p>
        </Link>
        <Link
          href={`/portfolio/${next.slug}`}
          className="group md:text-right"
        >
          <p className="eyebrow text-ink-55">Next&nbsp; &rarr;</p>
          <p className="display mt-md text-xl group-hover:text-ink-55 md:text-2xl">
            {next.title}
          </p>
        </Link>
      </nav>

      <CtaBand />
    </>
  );
}
