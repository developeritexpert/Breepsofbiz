import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Workflow } from "lucide-react";
import { projects, projectCategories, type Project } from "@/data/projects";
import { ProjectModal } from "@/components/projects/ProjectModal";
import { ProjectBrowserPreview } from "@/components/projects/ProjectBrowserPreview";
import { PROJECT_BLUEPRINTS } from "@/components/projects/project-workflows";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

export function ProjectsShowcase({
  onInspectWorkflow,
}: {
  onInspectWorkflow: (id: Project["id"]) => void;
}) {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All");
  const [modalProject, setModalProject] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (category === "All" ? projects : projects.filter((p) => p.category === category)),
    [category],
  );

  return (
    <section id="projects-explorer" className="bg-white pb-12 pt-0 sm:pb-16 lg:pb-24 lg:pt-0">
      <div className="container-x">
        {/* Open editorial header + category filter */}
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-7 sm:pb-8 xl:flex-row xl:items-end xl:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" />
              Website Showcase
            </span>
            <h2>
              Concepts built as <TypingGradient text="interactive" /> experiences.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "min-h-[36px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:px-4",
                    active
                      ? "bg-[#070d16] text-white"
                      : "bg-slate-100 text-foreground/75 hover:bg-slate-200/70 hover:text-navy",
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Open editorial project showcase rows */}
        <div className="divide-y divide-slate-200/80">
          {filtered.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            const blueprint =
              PROJECT_BLUEPRINTS[project.id] ?? PROJECT_BLUEPRINTS["nova-commerce"]!;

            return (
              <article
                key={project.id}
                className="grid items-center gap-7 py-10 sm:gap-9 sm:py-12 xl:grid-cols-[1.08fr_0.92fr] xl:gap-14 xl:py-16"
              >
                {/* Modern Browser-Style Website Preview Frame */}
                <div className={cn("min-w-0", index % 2 === 1 && "xl:order-2")}>
                  <ProjectBrowserPreview
                    project={project}
                    blueprint={blueprint}
                    indexNum={num}
                    onExpand={() => setModalProject(project)}
                  />
                </div>

                {/* Open Editorial Presentation */}
                <div className={cn("min-w-0", index % 2 === 1 && "xl:order-1")}>
                  <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]">
                    <span className="font-bold text-[#389EC2]">{num}</span>
                    <span className="text-muted-foreground">{project.category}</span>
                  </div>

                  <h3 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {project.description} {blueprint.objective}
                  </p>

                  {/* Key Features & Outcome (open typographic list) */}
                  <ul className="mt-5 space-y-2 text-sm text-navy/90">
                    {blueprint.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 shrink-0 text-[#389EC2]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                    <li className="flex items-center gap-2 font-medium text-navy">
                      <CheckCircle2 className="size-4 shrink-0 text-[#F79C23]" aria-hidden="true" />
                      <span>{blueprint.outcome}</span>
                    </li>
                  </ul>

                  {/* Technologies Used (inline labels, no boxed cards) */}
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted-foreground">
                    {project.tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1.5">
                        <span className="size-1.5 rounded-full bg-[#389EC2]" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Primary CTAs */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => onInspectWorkflow(project.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#070d16] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#389EC2] sm:w-auto sm:py-2.5"
                    >
                      <Workflow className="size-3.5 text-[#5BC9DF]" />
                      Explore Project Workflow
                    </button>
                    {blueprint.liveUrl && (
                      <a
                        href={blueprint.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-semibold text-navy transition-colors hover:border-[#389EC2] hover:text-[#389EC2] sm:w-auto sm:py-2.5"
                      >
                        Visit Live Site
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <ProjectModal
          project={modalProject}
          onClose={() => setModalProject(null)}
          onExploreWorkflow={onInspectWorkflow}
        />
      </div>
    </section>
  );
}
