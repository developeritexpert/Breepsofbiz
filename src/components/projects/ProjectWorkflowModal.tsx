import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { ArrowRight, CheckCircle2, Layers, X } from "lucide-react";
import {
  getProjectArchitectureConfig,
  getProjectBlueprint,
  projects,
  type Project,
} from "@/data/projects";
import { ProjectArchitectureStack } from "@/components/projects/ProjectArchitectureStack";
import { cn } from "@/lib/utils";

interface ProjectWorkflowModalProps {
  open: boolean;
  projectId: Project["id"];
  onClose: () => void;
}

interface Segment {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isFinalSegment: boolean;
}

export function ProjectWorkflowModal({
  open,
  projectId,
  onClose,
}: ProjectWorkflowModalProps) {
  const stageGridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [segments, setSegments] = useState<Segment[]>([]);
  const [gridSize, setGridSize] = useState({ width: 0, height: 0 });

  // Close on Escape and lock background scroll while open
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const measureSegments = useCallback(() => {
    const container = stageGridRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const nextSegments: Segment[] = [];
    const cards = cardRefs.current;

    for (let i = 0; i < cards.length - 1; i++) {
      const a = cards[i];
      const b = cards[i + 1];
      if (!a || !b) continue;

      const aRect = a.getBoundingClientRect();
      const bRect = b.getBoundingClientRect();
      const sameRow = Math.abs(aRect.top - bRect.top) < 24;

      if (sameRow) {
        // Horizontal segment strictly between right edge of card i and left edge of card i+1
        const x1 = aRect.right - cRect.left;
        const x2 = bRect.left - cRect.left;
        const y = aRect.top - cRect.top + aRect.height / 2;
        if (x2 > x1) {
          nextSegments.push({
            id: `seg-h-${i}`,
            x1,
            y1: y,
            x2,
            y2: y,
            isFinalSegment: i === cards.length - 2,
          });
        }
      } else {
        // Vertical segment strictly between bottom edge of card i and top edge of card i+1
        const x = aRect.left - cRect.left + aRect.width / 2;
        const y1 = aRect.bottom - cRect.top;
        const y2 = bRect.top - cRect.top;
        if (y2 > y1) {
          nextSegments.push({
            id: `seg-v-${i}`,
            x1: x,
            y1,
            x2: x,
            y2,
            isFinalSegment: i === cards.length - 2,
          });
        }
      }
    }

    setGridSize({ width: cRect.width, height: cRect.height });
    setSegments(nextSegments);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const rafId = requestAnimationFrame(measureSegments);
    const container = stageGridRef.current;
    if (!container) return () => cancelAnimationFrame(rafId);

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureSegments);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", measureSegments);
      };
    }

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(measureSegments);
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [open, projectId, measureSegments]);

  if (!open) return null;

  const project = projects.find((p) => p.id === projectId) ?? projects[0];
  if (!project) return null;
  const blueprint = getProjectBlueprint(project);
  const architectureConfig = getProjectArchitectureConfig(project);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs animate-in fade-in-0 duration-200 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} System Workflow`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90dvh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#070d16] p-4 text-white shadow-[0_32px_90px_-20px_rgba(2,8,20,0.92)] animate-in zoom-in-95 duration-200 sm:p-6 lg:p-8">
        <style>{`
          @keyframes wfSegDash {
            to { stroke-dashoffset: -16; }
          }
          @keyframes wfSegTravel {
            0% { transform: translate3d(0px, 0px, 0); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translate3d(calc(var(--dx) * 1px), calc(var(--dy) * 1px), 0); opacity: 0; }
          }
          .wf-seg-dash {
            animation: wfSegDash 1.2s linear infinite;
          }
          .wf-seg-dot {
            animation: wfSegTravel 1.6s linear infinite;
            will-change: transform, opacity;
          }
          @media (prefers-reduced-motion: reduce) {
            .wf-seg-dash,
            .wf-seg-dot {
              animation: none;
            }
            .wf-seg-dot {
              display: none;
            }
          }
        `}</style>

        {/* Subtle ambient corner glow & fine dotted grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 45% at 10% 8%, rgba(56,158,194,0.14), transparent 70%), radial-gradient(40% 45% at 92% 92%, rgba(247,156,35,0.1), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        />

        {/* Modal Header */}
        <div className="relative z-10 flex items-start justify-between gap-4 lg:border-b lg:border-white/10 pb-5">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BC9DF]">
              <span className="size-1.5 rounded-full bg-[#5BC9DF]" />
              System Architecture · {project.category}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              {blueprint.objective}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close workflow modal"
            className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 bg-[#0d1729] text-white/80 transition-colors hover:border-[#5BC9DF]/60 hover:text-white"
          >
            <X className="size-4" />
          </button>
        </div>

        {architectureConfig ? (
          <ProjectArchitectureStack config={architectureConfig} />
        ) : (
          <>
            {/* Architecture Layers Strip */}
            <div className="relative z-10 mt-6 grid grid-cols-1 items-center gap-3 xl:mt-7 xl:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {blueprint.architectureLayers.map((layer, idx) => (
                <div key={layer} className="contents">
                  <div className="flex items-center gap-3 rounded-lg border border-white/12 bg-[#0d1729] px-4 py-3">
                    <Layers
                      className={cn(
                        "size-4 shrink-0",
                        idx === 1 ? "text-[#F79C23]" : "text-[#5BC9DF]",
                      )}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                        Layer 0{idx + 1}
                      </span>
                      <span className="block truncate text-xs font-semibold text-white">{layer}</span>
                    </div>
                  </div>
                  {idx < blueprint.architectureLayers.length - 1 && (
                    <ArrowRight
                      className="mx-auto hidden size-4 text-[#5BC9DF]/70 xl:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Connected 4-Stage Workflow with Measured Segmented SVG Paths */}
            <div ref={stageGridRef} className="relative z-10 mt-8">
              {/* Segmented SVG Connectors: strictly between card edges, zero lines behind cards */}
              {gridSize.width > 0 && gridSize.height > 0 && (
                <svg
                  width={gridSize.width}
                  height={gridSize.height}
                  viewBox={`0 0 ${gridSize.width} ${gridSize.height}`}
                  className="pointer-events-none absolute inset-0 z-0"
                  aria-hidden="true"
                >
                  {segments.map((seg, idx) => {
                    const stroke = seg.isFinalSegment ? "#F79C23" : "#5BC9DF";
                    const style = {
                      "--dx": seg.x2 - seg.x1,
                      "--dy": seg.y2 - seg.y1,
                      animationDelay: `${idx * 0.35}s`,
                    } as CSSProperties;

                    return (
                      <g key={seg.id}>
                        <line
                          x1={seg.x1}
                          y1={seg.y1}
                          x2={seg.x2}
                          y2={seg.y2}
                          stroke={stroke}
                          strokeOpacity="0.65"
                          strokeWidth="1.75"
                          strokeDasharray="4 4"
                          className="wf-seg-dash"
                        />
                        <circle cx={seg.x1} cy={seg.y1} r="2" fill={stroke} opacity="0.7" />
                        <circle cx={seg.x2} cy={seg.y2} r="2" fill={stroke} opacity="0.7" />
                        <circle
                          cx={seg.x1}
                          cy={seg.y1}
                          r="3"
                          fill={stroke}
                          style={style}
                          className="wf-seg-dot"
                        />
                      </g>
                    );
                  })}
                </svg>
              )}

              {/* Opaque Solid Dark Navy Stage Cards (vertical below 991px, 4-col horizontal at 991px+) */}
              <div className="relative z-10 grid grid-cols-1 gap-6 xl:grid-cols-4 xl:gap-5">
                {blueprint.steps.map((s, idx) => {
                  const isFinal = idx === blueprint.steps.length - 1;
                  return (
                    <div
                      key={s.step}
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className={cn(
                        "flex flex-col justify-between rounded-xl border p-5 transition-colors",
                        isFinal
                          ? "border-[#F79C23]/65 bg-[#121626]"
                          : "border-[#389EC2]/40 bg-[#0d1729] hover:border-[#5BC9DF]/70",
                      )}
                    >
                      <div>
                        <span
                          className={cn(
                            "inline-block font-mono text-xs font-bold tracking-[0.14em]",
                            isFinal ? "text-[#F79C23]" : "text-[#5BC9DF]",
                          )}
                        >
                          STAGE {s.step}
                        </span>

                        <h3 className="mt-2.5 text-base font-bold text-white">{s.title}</h3>
                        <p className="mt-2 text-xs leading-relaxed text-white/70">
                          {s.detail}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-white/10 pt-3 font-mono text-[11px] text-white/80">
                        Deliverable:{" "}
                        <span className={isFinal ? "font-semibold text-[#F79C23]" : "font-semibold text-[#5BC9DF]"}>
                          {s.artifact}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Distinct Final Output Bar (minimal top-bordered section on mobile, boxed bar on desktop) */}
        <div className="relative z-10 mt-6 flex flex-col items-start justify-between gap-2.5 border-t border-[#F79C23]/35 pt-4 lg:mt-8 lg:flex-row lg:flex-wrap lg:items-center lg:gap-4 lg:rounded-xl lg:border lg:border-[#F79C23]/45 lg:bg-[#121626] lg:px-5 lg:py-4">
          <div className="flex min-w-0 items-start gap-2.5 lg:gap-3">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#F79C23]" aria-hidden="true" />
            <div className="min-w-0">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F79C23]">
                Final Outcome
              </span>
              <span className="mt-0.5 block break-words text-[13px] font-medium leading-relaxed text-white lg:text-sm">
                {blueprint.outcome}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-white/65 lg:text-white/70">
            {project.technologies.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1.5">
                <span className="size-1.5 shrink-0 rounded-full bg-[#5BC9DF]" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
