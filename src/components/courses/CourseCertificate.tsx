import { Award, CheckCircle2, FileCheck2, Share2, ShieldCheck } from "lucide-react";
import type { Course } from "@/data/courses";
import logoImg from "@/assets/imgs/breep-sofbiz-logo-final-YNqyGGNOK8hQ0D3M.avif";

const COMPLETION_HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Verified Credential ID",
    description:
      "Every graduate receives a uniquely numbered digital certificate for recruiter and employer verification.",
  },
  {
    icon: FileCheck2,
    title: "Project & Assessment Backed",
    description:
      "Awarded upon completing all 6 modules, practical labs, and mentor review of your final capstone project.",
  },
  {
    icon: Share2,
    title: "LinkedIn & Portfolio Ready",
    description:
      "Download high-resolution PDF/image formats and attach your credential directly to LinkedIn and resumes.",
  },
] as const;

/**
 * Displays completion certificate details, outcomes, and a live preview card
 * for each individual course detail page.
 */
export function CourseCertificate({ course }: { course: Course }) {
  const shortCode = course.slug
    .split("-")
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
    .slice(0, 3)
    .padEnd(2, "X");

  return (
    <section
      id="course-certificate"
      aria-labelledby="certificate-heading"
      className="border-t border-border bg-[#F8FAFC] py-12 sm:py-16 lg:py-20"
    >
      <div className="container-x">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* Left: About the Completion Certificate */}
          <div className="min-w-0">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" />
              Course Completion Certificate
            </span>

            <h2 id="certificate-heading" className="text-2xl font-semibold text-navy sm:text-3xl">
              Earn a verified {course.title} certificate on completion.
            </h2>

            <p className="mt-3 leading-relaxed text-muted-foreground">
              Finish all {course.modules.length} modules and your hands-on capstone project to earn
              an official Breep Sofbiz Certificate of Completion. It documents the real tools you
              worked with and the production work you built.
            </p>

            {/* 3 Verification Pillars */}
            <div className="mt-6 space-y-4">
              {COMPLETION_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-border/80 bg-white p-4"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-navy sm:text-base">{item.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Verified Course Outcomes */}
            {course.outcomes.length > 0 && (
              <div className="mt-6 rounded-xl border border-border/80 bg-white p-4 sm:p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-navy">
                  What you graduate with
                </p>
                <ul className="mt-3 space-y-2">
                  {course.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 size-4 shrink-0 text-[#389EC2]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Visual Certificate Specimen Card */}
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-[#389EC2]/25 bg-gradient-to-br from-[#0B131E] via-[#111C2B] to-[#070D16] p-4 text-white shadow-[0_24px_60px_-28px_rgba(2,8,20,0.65)] sm:p-6">
              {/* Subtle radial highlights */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(60% 50% at 10% 10%, rgba(91,201,223,0.16), transparent 70%), radial-gradient(50% 50% at 92% 92%, rgba(247,156,35,0.14), transparent 70%)",
                }}
              />

              {/* Inner Diploma Frame */}
              <div className="relative z-10 rounded-xl border border-white/15 bg-[#0A111C]/90 p-5 sm:p-7">
                {/* Corner geometric marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 size-3 border-l border-t border-[#5BC9DF]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 size-3 border-r border-t border-[#F79C23]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 size-3 border-b border-l border-[#F79C23]/60"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 size-3 border-b border-r border-[#5BC9DF]/60"
                />

                {/* Top Header: Brand Logo + Credential Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <img
                    src={logoImg}
                    alt="Breep Sofbiz"
                    className="h-7 w-auto object-contain sm:h-8"
                  />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5BC9DF]/30 bg-[#5BC9DF]/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                    <Award className="size-3 text-[#F79C23]" aria-hidden="true" />
                    Verified Credential
                  </span>
                </div>

                {/* Certificate Title & Body */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F79C23]">
                    Certificate of Completion
                  </p>
                  <p className="mt-2.5 text-xs text-white/65">
                    This certifies that upon completing the practical modules and capstone review:
                  </p>

                  <div className="mt-2.5 border-b border-white/15 pb-2">
                    <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      Graduate Learner Name
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-white/65">
                    has successfully fulfilled all requirements of the{" "}
                    <span className="font-semibold text-white">{course.category}</span> program in
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#5BC9DF] sm:text-2xl">
                    {course.title}
                  </h3>

                  {/* Skills Stamped on Certificate */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {course.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/12 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] font-medium text-white/85"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Sign-Off & Seal */}
                <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-4">
                  <div>
                    <p className="text-xs font-semibold text-white">Breep Sofbiz Academy</p>
                    <p className="mt-0.5 font-mono text-[10px] text-white/55">
                      Mohali · Mentored Practical Track
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
                        Credential ID
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-[#F79C23]">
                        BSB-{shortCode}-2026
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="grid size-10 place-items-center rounded-full border border-[#F79C23]/45 bg-[#F79C23]/15 text-[#F79C23]"
                    >
                      <ShieldCheck className="size-5" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
