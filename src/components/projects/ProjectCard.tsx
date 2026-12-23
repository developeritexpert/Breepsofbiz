import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index?: number;
  tall?: boolean;
  onOpen?: () => void;
}) {
  const num = index !== undefined ? String(index + 1).padStart(2, "0") : "01";

  return (
    <article className="h-full">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View ${project.title}`}
        className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-white text-left hover:border-primary/50"
      >
        <div>
          {project.thumbnail && (
            <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-white">
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          )}

          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                {num} · {project.category}
              </span>
              <span className="mobile-r10 shrink-0 rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                Concept
              </span>
            </div>

            <h5 className="mt-3 font-semibold text-navy">{project.title}</h5>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{project.description}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3.5">
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <span
                key={t}
                className="mobile-r10 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-foreground/80"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            View <ArrowUpRight className="size-4" />
          </span>
        </div>
      </button>
    </article>
  );
}
