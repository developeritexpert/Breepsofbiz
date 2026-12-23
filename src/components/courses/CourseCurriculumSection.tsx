import { useState } from "react";
import { ChevronDown, Terminal } from "lucide-react";
import type { CourseDetailedModule } from "@/data/courses-extended";
import { cn } from "@/lib/utils";

export function CourseCurriculumSection({
  modules,
}: {
  modules: CourseDetailedModule[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-y border-slate-200/75 bg-[#F7F9FB] py-14 sm:py-16 lg:py-24">
      <style>{`
        @keyframes currWaterRipple {
          0% {
            transform: scale(0.75);
            opacity: 0.7;
          }
          100% {
            transform: scale(1.45);
            opacity: 0;
          }
        }
        .curr-ripple-1 {
          animation: currWaterRipple 2.7s cubic-bezier(0.2, 0.6, 0.35, 1) infinite 0s;
        }
        .curr-ripple-2 {
          animation: currWaterRipple 2.7s cubic-bezier(0.2, 0.6, 0.35, 1) infinite 0.9s;
        }
        .curr-ripple-3 {
          animation: currWaterRipple 2.7s cubic-bezier(0.2, 0.6, 0.35, 1) infinite 1.8s;
        }
        @media (prefers-reduced-motion: reduce) {
          .curr-ripple-1, .curr-ripple-2, .curr-ripple-3 {
            animation: none;
            opacity: 0.35;
          }
        }
      `}</style>

      <div className="container-x">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
              <span className="h-px w-7 bg-current" />
              03 · Detailed Curriculum
            </span>
            <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
              Step-by-Step Learning Modules
            </h2>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            {modules.length} Structured Modules
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const isOpen = openIndex === idx;

            return (
              <div
                key={mod.title}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-2xl border bg-[#0B1420] text-white transition-all duration-200",
                  isOpen
                    ? "border-[#5BC9DF]/65 shadow-[0_20px_48px_-18px_rgba(56,158,194,0.45)]"
                    : "border-[#1B2B40] shadow-[0_14px_34px_-22px_rgba(13,20,26,0.55)] hover:border-[#389EC2]/60 hover:shadow-[0_20px_44px_-18px_rgba(56,158,194,0.35)]",
                )}
              >
                {/* Subtle top blue/cyan gradient */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b transition-opacity duration-200",
                    isOpen
                      ? "from-[#5BC9DF]/18 to-transparent opacity-100"
                      : "from-[#389EC2]/12 to-transparent opacity-75 group-hover:opacity-100",
                  )}
                />

                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="relative z-10 flex w-full cursor-pointer flex-col items-start p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF] sm:p-6"
                >
                  {/* Top row: Concentric Water-Ripple Module Core (zero dots, zero rotation) + Topic Count */}
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="relative grid size-12 shrink-0 place-items-center sm:size-14">
                      {/* 3 outward-expanding concentric circular outlines */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "curr-ripple-1 pointer-events-none absolute inset-1 rounded-full border transition-colors",
                          isOpen
                            ? "border-[#5BC9DF]/80"
                            : "border-[#5BC9DF]/50 group-hover:border-[#5BC9DF]/80",
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "curr-ripple-2 pointer-events-none absolute inset-1 rounded-full border transition-colors",
                          isOpen
                            ? "border-[#389EC2]/75"
                            : "border-[#389EC2]/45 group-hover:border-[#5BC9DF]/70",
                        )}
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "curr-ripple-3 pointer-events-none absolute inset-1 rounded-full border transition-colors",
                          isOpen
                            ? "border-[#5BC9DF]/65"
                            : "border-[#5BC9DF]/35 group-hover:border-[#5BC9DF]/60",
                        )}
                      />

                      {/* Stationary central circle */}
                      <span
                        className={cn(
                          "relative z-10 grid size-8 place-items-center rounded-full border font-mono text-xs font-bold transition-all duration-200",
                          isOpen
                            ? "border-[#5BC9DF] bg-[#102638] text-[#5BC9DF] shadow-[0_0_16px_rgba(91,201,223,0.45)]"
                            : "border-[#389EC2]/45 bg-[#08101A] text-white/90 group-hover:border-[#5BC9DF]/75 group-hover:text-[#5BC9DF] group-hover:shadow-[0_0_14px_rgba(91,201,223,0.32)]",
                        )}
                      >
                        {num}
                      </span>
                    </div>

                    {/* <div className="flex items-center gap-2">
                      <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10.5px] text-white/75">
                        {mod.topics.length} Topics
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-white/55 transition-transform duration-200",
                          isOpen && "rotate-180 text-[#5BC9DF]",
                        )}
                        aria-hidden="true"
                      />
                    </div> */}
                  </div>

                  {/* Module Title & Short Intro */}
                  <h3 className="mt-4 text-base font-bold leading-snug text-white sm:text-lg">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    {mod.summary}
                  </p>
                </button>

                {/* Expandable Curriculum Content */}
                {/* {isOpen && (
                  <div className="relative z-10 space-y-4 border-t border-white/10 bg-[#08101A]/80 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <div>
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                        Topics Covered
                      </span>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#5BC9DF]" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-white/8 pt-3">
                      <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/50">
                        Tools &amp; Technologies
                      </span>
                      <p className="mt-1 font-mono text-[11px] leading-relaxed text-white/80">
                        {mod.tools.join(" · ")}
                      </p>
                    </div>

                    <div className="border-t border-white/8 pt-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F79C23]">
                        <Terminal className="size-3.5" aria-hidden="true" />
                        Practical Exercise
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-white/70">
                        {mod.exercise}
                      </p>
                    </div>
                  </div>
                )} */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
