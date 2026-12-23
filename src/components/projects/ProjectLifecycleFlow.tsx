import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { PROJECT_LIFECYCLE_STAGES, type LifecycleStage } from "./project-workflows";

const TONE_BADGE: Record<LifecycleStage["tone"], string> = {
  blue: "bg-[#389EC2]/10 text-[#389EC2] border-[#389EC2]/30",
  cyan: "bg-[#5BC9DF]/15 text-[#298BA1] border-[#5BC9DF]/40",
  orange: "bg-[#F79C23]/12 text-[#D97F0C] border-[#F79C23]/35",
};

const TONE_ACTIVE: Record<LifecycleStage["tone"], string> = {
  blue: "border-[#389EC2] shadow-[0_12px_30px_-16px_rgba(56,158,194,0.45)]",
  cyan: "border-[#5BC9DF] shadow-[0_12px_30px_-16px_rgba(91,201,223,0.5)]",
  orange: "border-[#F79C23] shadow-[0_12px_30px_-16px_rgba(247,156,35,0.45)]",
};

export function ProjectLifecycleFlow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PROJECT_LIFECYCLE_STAGES[activeIndex] ?? PROJECT_LIFECYCLE_STAGES[0];

  return (
    <section className="bg-white py-12 lg:py-20">
      <div className="container-x">
        <style>{`
          @keyframes lifecycleFlow {
            to { stroke-dashoffset: -24; }
          }
          @keyframes lifecyclePulseDot {
            0% { transform: translate3d(0px, 0px, 0); opacity: 0; }
            12% { opacity: 1; }
            88% { opacity: 1; }
            100% { transform: translate3d(960px, 0px, 0); opacity: 0; }
          }
          .lifecycle-dash {
            animation: lifecycleFlow 1.4s linear infinite;
          }
          .lifecycle-dot {
            animation: lifecyclePulseDot 5.2s linear infinite;
            will-change: transform, opacity;
          }
          @media (prefers-reduced-motion: reduce) {
            .lifecycle-dash,
            .lifecycle-dot {
              animation: none;
            }
            .lifecycle-dot {
              display: none;
            }
          }
        `}</style>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" />
              Execution Lifecycle
            </span>
            <h2 className="text-navy">From idea to live production.</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Every project follows a connected 5-stage engineering and design pipeline — select any stage to inspect its inputs and deliverables.
          </p>
        </div>

        {/* Connected 5-stage diagram */}
        <div className="relative mt-10">
          {/* Desktop horizontal SVG flow rail */}
          <svg
            viewBox="0 0 1000 24"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[28px] hidden h-6 w-[84%] xl:block"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="12"
              x2="1000"
              y2="12"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="lifecycle-dash"
            />
            <circle cx="0" cy="12" r="4.5" fill="#389EC2" className="lifecycle-dot" />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {PROJECT_LIFECYCLE_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex flex-col justify-between rounded-xl border bg-white p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                    isActive
                      ? TONE_ACTIVE[stage.tone]
                      : "border-border hover:border-primary/45",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs font-bold",
                          TONE_BADGE[stage.tone],
                        )}
                      >
                        {stage.num}
                      </span>
                      {idx < PROJECT_LIFECYCLE_STAGES.length - 1 && (
                        <ArrowRight
                          className={cn(
                            "size-4 transition-transform duration-200",
                            isActive ? "translate-x-0.5 text-primary" : "text-muted-foreground/50",
                          )}
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <h3 className="mt-4 text-base font-bold text-navy">{stage.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {stage.summary}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-border/80 pt-3 font-mono text-[11px] text-foreground/80">
                    {stage.outputs}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Inspection Strip */}
        {activeStage && (
          <div className="mt-6 grid items-center gap-4 rounded-xl border border-border bg-[#F8FAFC] p-5 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Stage {activeStage.num} · Input
              </span>
              <span className="mt-1 block text-sm font-semibold text-navy">
                {activeStage.inputs}
              </span>
            </div>

            <ArrowRight className="hidden size-4 text-[#389EC2] md:block" aria-hidden="true" />

            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                Core Process · {activeStage.title}
              </span>
              <span className="mt-1 block text-sm text-foreground/85">
                {activeStage.summary}
              </span>
            </div>

            <ArrowRight className="hidden size-4 text-[#F79C23] md:block" aria-hidden="true" />

            <div className="flex items-start gap-2 md:justify-end">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#389EC2]" aria-hidden="true" />
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Deliverable
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-navy">
                  {activeStage.outputs}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
