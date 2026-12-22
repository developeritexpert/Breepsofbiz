import { CheckCircle2, FolderGit2 } from "lucide-react";
import type { CourseProjectItem } from "@/data/courses-extended";
import { cn } from "@/lib/utils";

const LEVEL_STYLES: Record<CourseProjectItem["level"], string> = {
  Beginner: "border-[#5BC9DF]/40 bg-[#5BC9DF]/10 text-[#2A87AA]",
  Intermediate: "border-[#389EC2]/40 bg-[#389EC2]/10 text-[#389EC2]",
  Advanced: "border-[#F79C23]/45 bg-[#F79C23]/12 text-[#C47108]",
};

export function CourseProjectsSection({
  projects,
}: {
  projects: CourseProjectItem[];
}) {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            <span className="h-px w-7 bg-current" />
            05 · Practical Projects
          </span>
          <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
            Real Projects You Will Build
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((proj) => (
            <article
              key={proj.title}
              className="flex flex-col justify-between rounded-xl border border-slate-200/85 bg-[#F8FAFC] p-5 transition-colors hover:border-[#389EC2]/45 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <FolderGit2 className="size-4 text-[#389EC2]" aria-hidden="true" />
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold",
                      LEVEL_STYLES[proj.level],
                    )}
                  >
                    {proj.level}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-navy">
                  {proj.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {proj.description}
                </p>

                <div className="mt-4">
                  <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                    Skills Demonstrated
                  </span>
                  <ul className="mt-1.5 space-y-1 text-xs text-navy/85">
                    {proj.skills.map((skill) => (
                      <li key={skill} className="flex items-start gap-1.5">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-[#389EC2]" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200/80 pt-3.5">
                <p className="font-mono text-[11px] text-navy/75">
                  {proj.technologies.join(" · ")}
                </p>
                <p className="mt-2 flex items-start gap-1.5 text-xs font-medium text-navy">
                  <CheckCircle2
                    className="mt-0.5 size-3.5 shrink-0 text-[#F79C23]"
                    aria-hidden="true"
                  />
                  <span>{proj.outcome}</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
