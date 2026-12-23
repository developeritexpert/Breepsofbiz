import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Play, Sparkles } from "lucide-react";

import type { ServiceDetailData } from "@/data/services/types";
import { cn } from "@/lib/utils";

/**
 * Animated interactive workflow diagram tailored per service using its exact
 * delivery process milestones, live packet beam animation, and active inspector.
 */
export function ServiceWorkflowSection({ service }: { service: ServiceDetailData }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const stages = service.process;

  useEffect(() => {
    setActiveIndex(0);
  }, [service.slug]);

  useEffect(() => {
    if (paused || stages.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stages.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused, stages.length]);

  const activeStage = stages[activeIndex] ?? stages[0];

  return (
    <section
      id="animated-workflow"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <style>{`
        @keyframes svcFlowDash {
          to { stroke-dashoffset: -28; }
        }
        @keyframes svcBeamTravel {
          0% { transform: translate3d(0%, 0, 0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translate3d(100%, 0, 0); opacity: 0; }
        }
        @keyframes svcBeamDrop {
          0% { transform: translate3d(0, -10%, 0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translate3d(0, 100%, 0); opacity: 0; }
        }
        .svc-flow-line {
          stroke-dasharray: 7 7;
          animation: svcFlowDash 1.5s linear infinite;
        }
        .svc-beam-dot {
          animation: svcBeamTravel 4.8s linear infinite;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .svc-flow-line,
          .svc-beam-dot {
            animation: none;
          }
          .svc-beam-dot {
            display: none;
          }
        }
      `}</style>

      <div
        data-gsap-reveal
        className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            06 · Animated Delivery Workflow
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            How {service.title} moves from discovery to{" "}
            <span className="text-gradient">live launch</span>.
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#56585E]">
          Click or hover any stage below to inspect deliverables across our{" "}
          {stages.length}-stage connected workflow.
        </p>
      </div>

      {/* Dark interactive animated blueprint canvas */}
      <div
        data-gsap-reveal
        className="relative mt-10 overflow-hidden rounded-2xl border border-[#1E2C3A] bg-[#080E14] p-5 text-white shadow-soft max-[767px]:rounded-[12px] sm:p-7 lg:p-8"
      >
        {/* Top live status header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5BC9DF] opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2.5 rounded-full bg-[#5BC9DF]" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
              Live Pipeline · {service.title}
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-[#5BC9DF]">
            <Play className="size-3 text-[#F79C23]" />
            Stage 0{activeIndex + 1} / 0{stages.length}
          </span>
        </div>

        {/* Connected multi-stage pipeline */}
        <div className="relative mt-7">
          {/* Desktop animated SVG flow rail (>= 1600px where all 5 cards fit on 1 row) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[28px] hidden h-6 overflow-hidden min-[1600px]:block"
          >
            <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="h-full w-full">
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="rgba(91, 201, 223, 0.35)"
                strokeWidth="2"
                className="svc-flow-line"
              />
            </svg>
            <div className="svc-beam-dot absolute inset-y-0 left-0 flex w-full items-center">
              <span className="size-2.5 rounded-full bg-[#F79C23] shadow-[0_0_12px_rgba(247,156,35,0.95)]" />
            </div>
          </div>

          <div
            className={cn(
              "relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
              stages.length >= 5 ? "min-[1600px]:grid-cols-5" : "min-[1600px]:grid-cols-4",
            )}
          >
            {stages.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              const isOrange = idx % 2 === 1;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={cn(
                    "group relative flex min-w-0 cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF] max-[767px]:rounded-[12px]",
                    isActive
                      ? isOrange
                        ? "border-[#F79C23] bg-[#131C26] shadow-[0_14px_34px_-16px_rgba(247,156,35,0.5)]"
                        : "border-[#5BC9DF] bg-[#111C28] shadow-[0_14px_34px_-16px_rgba(91,201,223,0.5)]"
                      : isCompleted
                        ? "border-[#389EC2]/40 bg-[#0D1620]"
                        : "border-white/12 bg-[#0D151F] hover:border-white/30",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold transition-colors",
                          isActive
                            ? isOrange
                              ? "border-[#F79C23]/50 bg-[#F79C23]/15 text-[#F79C23]"
                              : "border-[#5BC9DF]/50 bg-[#5BC9DF]/15 text-[#5BC9DF]"
                            : "border-white/15 bg-white/[0.04] text-white/70",
                        )}
                      >
                        <span
                          className={cn(
                            "size-1.5 rounded-full",
                            isActive
                              ? isOrange
                                ? "bg-[#F79C23]"
                                : "bg-[#5BC9DF]"
                              : "bg-white/40",
                          )}
                        />
                        {stage.step}
                      </span>

                      {idx < stages.length - 1 ? (
                        <ArrowRight
                          aria-hidden="true"
                          className={cn(
                            "size-3.5 transition-transform duration-200",
                            isActive
                              ? "translate-x-0.5 text-[#5BC9DF]"
                              : "text-white/30",
                          )}
                        />
                      ) : (
                        <Sparkles
                          aria-hidden="true"
                          className={cn(
                            "size-3.5",
                            isActive ? "text-[#F79C23]" : "text-white/35",
                          )}
                        />
                      )}
                    </div>

                    <h3 className="mt-3.5 text-base font-semibold !text-white max-[767px]:!text-[20px]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      {stage.description}
                    </p>
                  </div>

                  {/* Animated progress indicator bar at card base */}
                  <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        isActive
                          ? isOrange
                            ? "w-full bg-[#F79C23]"
                            : "w-full bg-[#5BC9DF]"
                          : isCompleted
                            ? "w-full bg-[#389EC2]/55"
                            : "w-0 bg-transparent",
                      )}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom stage readout & deliverables strip */}
        {activeStage && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-2.5 sm:items-center">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#5BC9DF] sm:mt-0" />
              <div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                  Active Stage · {activeStage.step}
                </span>
                <p className="text-xs font-medium text-white/90 sm:text-sm">
                  {activeStage.title}: {activeStage.description}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-1.5">
              {service.heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-white/12 bg-[#070d16]/80 px-2 py-1 font-mono text-[10px] text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
