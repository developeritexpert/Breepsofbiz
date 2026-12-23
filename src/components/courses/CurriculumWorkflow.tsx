import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Cog } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CurriculumModule {
  title: string;
  topics: string;
}

interface ConveyorSegment {
  id: string;
  index: number;
  direction: "ltr" | "rtl" | "down";
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/** Minimal industrial robotic arm SVG mark for pipeline header. */
function RoboticArmIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M4 20h16M7 20v-3h6v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10 17L7.5 10.5L13.5 6L17.5 8.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.5" cy="10.5" r="1.5" fill="#F79C23" />
      <circle cx="13.5" cy="6" r="1.5" fill="#389EC2" />
      <path d="M17.5 8.5l2 1.5m-2-1.5l-1 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const SERPENTINE_ORDER_CLASSES = [
  "lg:order-1 xl:order-1",
  "lg:order-2 xl:order-2",
  "lg:order-4 xl:order-3",
  "lg:order-3 xl:order-6",
  "lg:order-5 xl:order-5",
  "lg:order-6 xl:order-4",
] as const;

const DWELL_MS = 1800;
const TRAVEL_MS = 950;
const STAGE_MS = DWELL_MS + TRAVEL_MS;

export function CurriculumWorkflow({
  modules,
}: {
  modules: readonly CurriculumModule[];
}) {
  const [highlightedIdx, setHighlightedIdx] = useState(0);
  const [manualIdx, setManualIdx] = useState<number | null>(null);
  const [travelEdgeIdx, setTravelEdgeIdx] = useState<number | null>(null);
  const [travelProgress, setTravelProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [segments, setSegments] = useState<ConveyorSegment[]>([]);
  const [trackSize, setTrackSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const measureConveyors = useCallback(() => {
    const container = trackRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const next: ConveyorSegment[] = [];
    for (let i = 0; i < modules.length - 1; i++) {
      const a = cardRefs.current[i];
      const b = cardRefs.current[i + 1];
      if (!a || !b) continue;

      const aRect = a.getBoundingClientRect();
      const bRect = b.getBoundingClientRect();
      const sameRow = Math.abs(aRect.top - bRect.top) < 24;

      if (sameRow) {
        const y = aRect.top - cRect.top + aRect.height / 2;
        if (bRect.left >= aRect.right - 2) {
          const x1 = aRect.right - cRect.left;
          const x2 = bRect.left - cRect.left;
          if (x2 > x1) {
            next.push({ id: `conv-ltr-${i}`, index: i, direction: "ltr", x1, y1: y, x2, y2: y });
          }
        } else if (aRect.left >= bRect.right - 2) {
          const x1 = aRect.left - cRect.left;
          const x2 = bRect.right - cRect.left;
          if (x1 > x2) {
            next.push({ id: `conv-rtl-${i}`, index: i, direction: "rtl", x1, y1: y, x2, y2: y });
          }
        }
      } else {
        const x = aRect.left - cRect.left + aRect.width / 2;
        const y1 = aRect.bottom - cRect.top;
        const y2 = bRect.top - cRect.top;
        if (y2 > y1) {
          next.push({ id: `conv-down-${i}`, index: i, direction: "down", x1: x, y1, x2: x, y2 });
        }
      }
    }

    setTrackSize({ width: cRect.width, height: cRect.height });
    setSegments(next);
  }, [modules.length]);

  useLayoutEffect(() => {
    const rafId = requestAnimationFrame(measureConveyors);
    const container = trackRef.current;
    if (!container) return () => cancelAnimationFrame(rafId);

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measureConveyors);
      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener("resize", measureConveyors);
      };
    }

    const ro = new ResizeObserver(() => requestAnimationFrame(measureConveyors));
    ro.observe(container);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [measureConveyors]);

  // Synchronized signal travel + automatic sequential card highlighting
  useEffect(() => {
    if (reducedMotion || modules.length <= 1 || manualIdx !== null) {
      setTravelEdgeIdx(null);
      setTravelProgress(0);
      return;
    }

    let rafId = 0;
    const totalCycleMs = modules.length * STAGE_MS;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - startTime) % totalCycleMs;
      const stageIdx = Math.floor(elapsed / STAGE_MS);
      const withinStage = elapsed - stageIdx * STAGE_MS;

      if (withinStage < DWELL_MS) {
        setHighlightedIdx(stageIdx);
        setTravelEdgeIdx(null);
        setTravelProgress(0);
      } else {
        // Signal is traveling from stageIdx -> stageIdx + 1
        const t = Math.min(1, (withinStage - DWELL_MS) / TRAVEL_MS);
        if (stageIdx < modules.length - 1) {
          setHighlightedIdx(-1);
          setTravelEdgeIdx(stageIdx);
          setTravelProgress(t);
        } else {
          // Smooth pause before restarting at Stage 01
          setHighlightedIdx(stageIdx);
          setTravelEdgeIdx(null);
          setTravelProgress(0);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, modules.length, manualIdx]);

  const activeCardIdx = manualIdx !== null ? manualIdx : highlightedIdx;

  return (
    <div className="lg:col-span-2">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {/* <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            <RoboticArmIcon className="size-4" />
            Robotic Production Pipeline
          </span> */}
          <h2 className="mt-2 text-3xl font-semibold text-navy">Curriculum</h2>
        </div>

        <p className="font-mono text-[11px] text-muted-foreground">
          {modules.length} Automated Stages · Click any station to inspect
        </p>
      </div>

      {/* Light-Themed Industrial Automation Canvas */}
      <div className="relative mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-4 text-navy shadow-[0_20px_50px_-30px_rgba(15,23,42,0.16)] sm:p-6 lg:p-8">
        <style>{`
          @keyframes roboConveyorBelt {
            to { stroke-dashoffset: -16; }
          }
          .robo-belt {
            animation: roboConveyorBelt 1.2s linear infinite;
          }
          @media (prefers-reduced-motion: reduce) {
            .robo-belt {
              animation: none;
            }
          }
        `}</style>

        {/* Subtle blue & orange ambient highlights + blueprint coordinate grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 50% at 10% 10%, rgba(56,158,194,0.08), transparent 70%), radial-gradient(45% 50% at 90% 90%, rgba(247,156,35,0.06), transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage: "radial-gradient(rgba(148,163,184,0.34) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        {/* Conveyor Network + Serpentine Processing Stations */}
        <div ref={trackRef} className="relative z-10">
          {trackSize.width > 0 && trackSize.height > 0 && (
            <svg
              width={trackSize.width}
              height={trackSize.height}
              viewBox={`0 0 ${trackSize.width} ${trackSize.height}`}
              className="pointer-events-none absolute inset-0 z-0"
              aria-hidden="true"
            >
              <defs>
                <filter id="robo-signal-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {segments.map((seg) => {
                const isTravelingHere = travelEdgeIdx === seg.index;
                const stroke = isTravelingHere ? "#389EC2" : "#94A3B8";

                const endX =
                  seg.direction === "ltr"
                    ? seg.x2 - 5
                    : seg.direction === "rtl"
                      ? seg.x2 + 5
                      : seg.x2;
                const endY = seg.direction === "down" ? seg.y2 - 5 : seg.y2;

                const midX = (seg.x1 + seg.x2) / 2;
                const midY = (seg.y1 + seg.y2) / 2;

                const signalX = seg.x1 + (endX - seg.x1) * travelProgress;
                const signalY = seg.y1 + (endY - seg.y1) * travelProgress;

                return (
                  <g key={seg.id}>
                    {/* Outer conveyor track */}
                    <line
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={endX}
                      y2={endY}
                      stroke="#CBD5E1"
                      strokeWidth="6"
                      strokeLinecap="round"
                      opacity="0.55"
                    />
                    {/* Directional dashed conveyor belt */}
                    <line
                      x1={seg.x1}
                      y1={seg.y1}
                      x2={endX}
                      y2={endY}
                      stroke={stroke}
                      strokeOpacity={isTravelingHere ? "0.95" : "0.65"}
                      strokeWidth={isTravelingHere ? "2" : "1.6"}
                      strokeDasharray="4 4"
                      className="robo-belt"
                    />
                    {/* Intermediate sensor relay node */}
                    <circle
                      cx={midX}
                      cy={midY}
                      r="3.5"
                      fill="#FFFFFF"
                      stroke={isTravelingHere ? "#389EC2" : "#94A3B8"}
                      strokeWidth="1.5"
                    />
                    {/* Directional arrowhead */}
                    {seg.direction === "ltr" && (
                      <polygon
                        points={`${seg.x2 - 6},${seg.y2 - 4} ${seg.x2 - 6},${seg.y2 + 4} ${seg.x2},${seg.y2}`}
                        fill={stroke}
                      />
                    )}
                    {seg.direction === "rtl" && (
                      <polygon
                        points={`${seg.x2 + 6},${seg.y2 - 4} ${seg.x2 + 6},${seg.y2 + 4} ${seg.x2},${seg.y2}`}
                        fill={stroke}
                      />
                    )}
                    {seg.direction === "down" && (
                      <polygon
                        points={`${seg.x2 - 4},${seg.y2 - 6} ${seg.x2 + 4},${seg.y2 - 6} ${seg.x2},${seg.y2}`}
                        fill={stroke}
                      />
                    )}
                    {/* Synchronized glowing cyan/blue signal traveling along this segment */}
                    {isTravelingHere && !reducedMotion && (
                      <circle
                        cx={signalX}
                        cy={signalY}
                        r="4.2"
                        fill="#5BC9DF"
                        stroke="#389EC2"
                        strokeWidth="1.2"
                        filter="url(#robo-signal-glow)"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          )}

          {/* White Opaque Processing Station Cards */}
          <div className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-10 xl:grid-cols-3 xl:gap-x-10 xl:gap-y-12">
            {modules.map((mod, i) => {
              const isActive = !reducedMotion && i === activeCardIdx;
              const isStart = i === 0;
              const isEnd = i === modules.length - 1;
              const num = String(i + 1).padStart(2, "0");

              return (
                <button
                  key={mod.title}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() =>
                    setManualIdx((prev) => (prev === i ? null : i))
                  }
                  aria-pressed={manualIdx === i}
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border p-5 text-left transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#389EC2]",
                    SERPENTINE_ORDER_CLASSES[i] ?? "",
                    isActive
                      ? "border-[#389EC2] bg-[#F2FAFD] shadow-[0_14px_34px_-14px_rgba(56,158,194,0.45)]"
                      : "border-slate-200/90 bg-white shadow-[0_6px_18px_-14px_rgba(15,23,42,0.12)] hover:border-[#389EC2]/60",
                  )}
                >
                  {/* Top station rail */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-0 top-0 h-[3px] transition-colors duration-500",
                      isActive
                        ? "bg-[#389EC2]"
                        : "bg-slate-200 group-hover:bg-[#5BC9DF]",
                    )}
                  />

                  <div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300",
                          isActive ? "text-[#389EC2]" : "text-slate-600",
                        )}
                      >
                        <Cog
                          className={cn(
                            "size-3.5 transition-colors duration-300",
                            isActive ? "text-[#F79C23]" : "text-[#389EC2]",
                          )}
                          aria-hidden="true"
                        />
                        Stage {num}
                      </span>

                      {(isStart || isEnd) && (
                        <span
                          className={cn(
                            "font-mono text-[10px] font-semibold uppercase tracking-[0.12em]",
                            isEnd ? "text-[#D97F0C]" : "text-[#389EC2]",
                          )}
                        >
                          {isStart ? "Start · Input" : "End · Output"}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-base font-bold text-navy">{mod.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {mod.topics}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 font-mono text-[10.5px] text-muted-foreground">
                    <span>IN → PROC → OUT</span>
                    <span className={isActive ? "font-semibold text-[#389EC2]" : "text-slate-500"}>
                      {i < modules.length - 1 ? `Next: ${String(i + 2).padStart(2, "0")}` : "Final Stage"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
