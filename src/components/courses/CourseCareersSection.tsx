import { Briefcase, Building2, Compass, Sparkles } from "lucide-react";
import type { CourseCareerInfo } from "@/data/courses-extended";

export function CourseCareersSection({
  courseTitle,
  careers,
}: {
  courseTitle: string;
  careers: CourseCareerInfo;
}) {
  return (
    <section className="border-y border-slate-200/70 bg-[#F7F9FB] py-12 sm:py-16 lg:py-20">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            <span className="h-px w-7 bg-current" />
            06 · Career Opportunities
          </span>
          <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
            Where {courseTitle} Skills Apply
          </h2>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-t border-slate-200/80 pt-4">
            <div className="flex items-center gap-2 text-navy">
              <Briefcase className="size-4 text-[#389EC2]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Relevant Job Roles</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {careers.roles.map((role) => (
                <li key={role} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#389EC2]" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200/80 pt-4">
            <div className="flex items-center gap-2 text-navy">
              <Building2 className="size-4 text-[#F79C23]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Industry Applications</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {careers.industries.map((ind) => (
                <li key={ind} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#F79C23]" />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200/80 pt-4">
            <div className="flex items-center gap-2 text-navy">
              <Compass className="size-4 text-[#389EC2]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Career Directions</h3>
            </div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {careers.directions.map((dir) => (
                <li key={dir} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#389EC2]" />
                  <span>{dir}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-200/80 pt-4">
            <div className="flex items-center gap-2 text-navy">
              <Sparkles className="size-4 text-[#F79C23]" aria-hidden="true" />
              <h3 className="text-base font-semibold">Expected Skills</h3>
            </div>
            <p className="mt-3 font-mono text-xs leading-relaxed text-navy/80">
              {careers.expectedSkills.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
