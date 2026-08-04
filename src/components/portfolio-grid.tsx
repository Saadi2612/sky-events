"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { categories, projects, type Category } from "@/lib/projects";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

export function PortfolioGrid() {
  const [active, setActive] = useState<Filter>("All");

  const shown = useMemo(
    () =>
      active === "All"
        ? projects
        : projects.filter((p) => p.category === active),
    [active],
  );

  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-md border-t border-ink pt-md">
        <ul className="flex flex-wrap gap-lg" role="list">
          {filters.map((f) => {
            const on = f === active;
            return (
              <li key={f}>
                <button
                  type="button"
                  onClick={() => setActive(f)}
                  aria-pressed={on}
                  className={`eyebrow link-rule ${on ? "link-rule-on text-ink" : "text-ink-55 hover:text-ink"}`}
                >
                  {f}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="eyebrow text-ink-55" aria-live="polite">
          {shown.length} {shown.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* One ratio for the whole index. Mixed ratios ragged the rows and left
          holes between captions; the archive reads calmer on a single plate
          size, and the home page carries the asymmetry instead. */}
      <div className="mt-2xl grid gap-x-lg gap-y-2xl sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            ratio="portrait"
            sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
            priority={i < 3}
            delay={(i % 3) * 80}
          />
        ))}
      </div>
    </>
  );
}
