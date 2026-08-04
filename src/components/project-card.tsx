import Image from "next/image";
import Link from "next/link";
import { coverImage, type Project } from "@/lib/projects";
import { reveal } from "@/lib/reveal";

const ratios = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
} as const;

export function ProjectCard({
  project,
  ratio = "portrait",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  delay = 0,
  priority = false,
}: {
  project: Project;
  ratio?: keyof typeof ratios;
  sizes?: string;
  delay?: number;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className="group block"
      {...reveal(delay)}
    >
      <div className={`relative overflow-hidden bg-ink-07 ${ratios[ratio]}`}>
        <Image
          src={coverImage(project)}
          alt={project.title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-md flex items-baseline justify-between gap-md border-t border-rule pt-sm">
        <h3 className="display text-lg">{project.title}</h3>
        <span className="eyebrow shrink-0 text-ink-55">{project.category}</span>
      </div>
    </Link>
  );
}
