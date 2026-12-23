import {
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Layers,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Course, CourseExtendedDetails } from "@/data/courses";
import type { CourseLearnItem } from "@/data/courses-extended";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<CourseLearnItem["kind"], typeof Cpu> = {
  Concept: Cpu,
  Language: Code2,
  Framework: Layers,
  Tool: Wrench,
  Practice: Sparkles,
};

const KIND_TONE: Record<CourseLearnItem["kind"], string> = {
  Concept: "text-[#389EC2]",
  Language: "text-[#F79C23]",
  Framework: "text-[#389EC2]",
  Tool: "text-[#5BC9DF]",
  Practice: "text-[#F79C23]",
};

export function CourseOverviewSection({
  course,
  details,
}: {
  course: Course;
  details: CourseExtendedDetails;
}) {
  return (
    <>
      {/* Section 1: Course Overview */}
      <section id="course-details" className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
              <span className="h-px w-7 bg-current" />
              01 · Course Overview
            </span>
            <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
              About {course.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {course.overview}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              {details.overviewDetails.whyImportant}
            </p>

            <div className="mt-6 border-l-2 border-[#389EC2] pl-4">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                Why Learn This Now
              </span>
              <p className="mt-1.5 text-sm leading-relaxed text-navy/85 sm:text-base">
                {details.overviewDetails.whyLearn}
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-7">
            <div>
              <div className="flex items-center gap-2">
                <Compass className="size-4 text-[#389EC2]" aria-hidden="true" />
                <h3 className="text-base font-semibold text-navy sm:text-lg">
                  Real-World Applications
                </h3>
              </div>
              <ul className="mt-3 space-y-2.5">
                {details.overviewDetails.realWorldUses.map((useCase) => (
                  <li
                    key={useCase}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base"
                  >
                    <CheckCircle2
                      className="mt-1 size-4 shrink-0 text-[#389EC2]"
                      aria-hidden="true"
                    />
                    <span>{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-200/80 pt-6">
              <h3 className="text-base font-semibold text-navy sm:text-lg">
                Recommended Prerequisites
              </h3>
              <ul className="mt-3 space-y-2">
                {details.overviewDetails.prerequisites.map((pre) => (
                  <li
                    key={pre}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#F79C23]" />
                    <span>{pre}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: What You'll Learn */}
      <section className="border-y border-slate-200/70 bg-[#F7F9FB] py-12 sm:py-16 lg:py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
              <span className="h-px w-7 bg-current" />
              02 · What You&apos;ll Learn
            </span>
            <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
              Core Skills, Frameworks &amp; Tools
            </h2>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {details.learnItems.map((item) => {
              const Icon = KIND_ICON[item.kind];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 border-t border-slate-200/80 pt-5"
                >
                  <Icon
                    className={cn("mt-0.5 size-5 shrink-0", KIND_TONE[item.kind])}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.kind}
                    </span>
                    <h3 className="mt-1 text-base font-semibold leading-snug text-navy">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200/80 pt-6 font-mono text-xs text-navy/80">
            <span className="font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
              Stack Covered:
            </span>
            {course.skills.map((skill) => (
              <span key={skill} className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#F79C23]" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
