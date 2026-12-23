import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Layers,
  Rocket,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { CourseWorkflowStage } from "@/data/courses-extended";
import { cn } from "@/lib/utils";

const STAGE_ICONS = [
  Code2,
  Sparkles,
  Cpu,
  Layers,
  Wrench,
  Bot,
  CheckCircle2,
  Rocket,
];

const TONE_MAP: Record<
  CourseWorkflowStage["tone"],
  { border: string; stroke: string; text: string; bg: string; dot: string }
> = {
  blue: {
    border: "border-[#389EC2]",
    stroke: "#389EC2",
    text: "text-[#389EC2]",
    bg: "bg-[#389EC2]/15",
    dot: "bg-[#389EC2]",
  },
  cyan: {
    border: "border-[#5BC9DF]",
    stroke: "#5BC9DF",
    text: "text-[#5BC9DF]",
    bg: "bg-[#5BC9DF]/15",
    dot: "bg-[#5BC9DF]",
  },
  orange: {
    border: "border-[#F79C23]",
    stroke: "#F79C23",
    text: "text-[#F79C23]",
    bg: "bg-[#F79C23]/15",
    dot: "bg-[#F79C23]",
  },
};

interface PipelineEdge {
  from: number;
  to: number;
  isFinal?: boolean;
}

interface MeasuredCurve {
  id: string;
  d: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  delaySec: number;
}

/**
 * Computes a 4-column branching & merging pipeline topology for 6, 7, 8+ stages.
 */
function buildPipelineTopology(total: number): {
  columns: { label: string; indices: number[] }[];
  edges: PipelineEdge[];
} {
  if (total <= 4) {
    const indices = Array.from({ length: total }, (_, i) => i);
    return {
      columns: indices.map((i) => ({ label: `STAGE 0${i + 1}`, indices: [i] })),
      edges: indices.slice(0, -1).map((i) => ({
        from: i,
        to: i + 1,
        isFinal: i + 1 === total - 1,
      })),
    };
  }

  if (total === 6) {
    return {
      columns: [
        { label: "01 · INPUT", indices: [0] },
        { label: "02 · PARALLEL CORE", indices: [1, 2] },
        { label: "03 · SYNTHESIS", indices: [3, 4] },
        { label: "04 · OUTPUT", indices: [5] },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 0, to: 2 },
        { from: 1, to: 3 },
        { from: 2, to: 4 },
        { from: 3, to: 5, isFinal: true },
        { from: 4, to: 5, isFinal: true },
      ],
    };
  }

  if (total === 7) {
    return {
      columns: [
        { label: "01 · INPUT", indices: [0] },
        { label: "02 · PARALLEL CORE", indices: [1, 2] },
        { label: "03 · ARCHITECTURE", indices: [3, 4] },
        { label: "04 · BUILD & SHIP", indices: [5, 6] },
      ],
      edges: [
        { from: 0, to: 1 },
        { from: 0, to: 2 },
        { from: 1, to: 3 },
        { from: 2, to: 4 },
        { from: 3, to: 5 },
        { from: 4, to: 5 },
        { from: 4, to: 6, isFinal: true },
      ],
    };
  }

  // 8+ stages: Input -> 2 Parallel -> 3 Processing -> Build & Deploy
  const midExtra = Array.from({ length: total - 7 }, (_, i) => 5 + i);
  const buildIdx = total - 2;
  const deployIdx = total - 1;

  const edges: PipelineEdge[] = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: buildIdx },
    { from: 4, to: buildIdx },
    { from: 5, to: deployIdx, isFinal: true },
    { from: buildIdx, to: deployIdx, isFinal: true },
  ];

  for (const extraIdx of midExtra) {
    if (extraIdx > 5) {
      edges.push({ from: extraIdx - 1, to: extraIdx });
      edges.push({ from: extraIdx, to: deployIdx, isFinal: true });
    }
  }

  return {
    columns: [
      { label: "01 · INPUT", indices: [0] },
      { label: "02 · CORE PARALLEL", indices: [1, 2] },
      { label: "03 · PROCESSING BUS", indices: [3, 4, ...midExtra] },
      { label: "04 · SHIP & SCALE", indices: [buildIdx, deployIdx] },
    ],
    edges,
  };
}

export function CourseLearningWorkflow({
  courseTitle,
  stages,
}: {
  courseTitle: string;
  stages: CourseWorkflowStage[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [visibleCount, setVisibleCount] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [pulseIdx, setPulseIdx] = useState<number>(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [curves, setCurves] = useState<MeasuredCurve[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  const topology = useMemo(
    () => buildPipelineTopology(stages.length),
    [stages.length],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [courseTitle]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setVisibleCount(stages.length);
  }, [stages.length]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion || typeof IntersectionObserver === "undefined") {
      setVisibleCount(stages.length);
      return;
    }

    const timers: number[] = [];
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        stages.forEach((_, idx) => {
          const t = window.setTimeout(() => {
            setVisibleCount((prev) => Math.max(prev, idx + 1));
          }, idx * 80);
          timers.push(t);
        });
      },
      { threshold: 0.12 },
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [stages, reducedMotion]);

  // Progressive node illumination synced with continuous data flow
  useEffect(() => {
    if (reducedMotion || stages.length === 0) return;
    let step = 0;
    const timer = window.setInterval(() => {
      step = (step + 1) % stages.length;
      setPulseIdx(step);
    }, 1050);
    return () => window.clearInterval(timer);
  }, [stages.length, reducedMotion]);

  const measurePipeline = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cRect = canvas.getBoundingClientRect();

    const nextCurves: MeasuredCurve[] = [];
    topology.edges.forEach((edge, idx) => {
      const fromEl = nodeRefs.current[edge.from];
      const toEl = nodeRefs.current[edge.to];
      if (!fromEl || !toEl) return;

      const a = fromEl.getBoundingClientRect();
      const b = toEl.getBoundingClientRect();

      const x1 = a.right - cRect.left;
      const y1 = a.top - cRect.top + a.height / 2;
      const x2 = b.left - cRect.left;
      const y2 = b.top - cRect.top + b.height / 2;
      const dx = Math.max(24, x2 - x1);
      const cx1 = x1 + dx * 0.52;
      const cx2 = x2 - dx * 0.52;

      nextCurves.push({
        id: `edge-${edge.from}-${edge.to}`,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cx1.toFixed(1)} ${y1.toFixed(1)}, ${cx2.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        x1,
        y1,
        x2,
        y2,
        stroke: edge.isFinal ? "#F79C23" : "#5BC9DF",
        delaySec: Number(((idx % 5) * 0.45).toFixed(2)),
      });
    });

    setSvgSize((prev) =>
      prev.width === cRect.width && prev.height === cRect.height
        ? prev
        : { width: cRect.width, height: cRect.height },
    );
    setCurves((prev) =>
      prev.length === nextCurves.length &&
      prev.every((c, i) => c.d === nextCurves[i]?.d)
        ? prev
        : nextCurves,
    );
  }, [topology.edges]);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const raf = requestAnimationFrame(measurePipeline);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measurePipeline)
        : null;
    ro?.observe(canvas);
    window.addEventListener("resize", measurePipeline);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", measurePipeline);
    };
  }, [measurePipeline, visibleCount]);

  const activeStage = stages[activeIdx] ?? stages[0];
  if (!activeStage) return null;

  const progressPct = Math.round(((activeIdx + 1) / stages.length) * 100);
  const activeTone = TONE_MAP[activeStage.tone];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#060B12] py-14 text-white sm:py-16 lg:py-24"
    >
      <style>{`
        @keyframes pipeDashFlow {
          to { stroke-dashoffset: -20; }
        }
        @keyframes pipeVerticalParticle {
          0% { transform: translateY(0%); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(100%); opacity: 0; }
        }
        .pipe-dash {
          animation: pipeDashFlow 1.4s linear infinite;
        }
        .pipe-vdot {
          animation: pipeVerticalParticle 3.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .pipe-dash, .pipe-vdot { animation: none; opacity: 0; }
        }
      `}</style>

      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(91, 201, 223, 0.25) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="container-x relative z-10">
        {/* Header + Active Stage Progress */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5BC9DF]">
              <span className="h-px w-7 bg-current" />
              04 · Interactive Learning Workflow
            </span>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              How {courseTitle} Progresses from Foundations to Launch
            </h2>
          </div>

          <div className="w-full max-w-xs">
            <div className="flex items-center justify-between font-mono text-[11px] text-white/70">
              <span>
                Stage {activeStage.step} / {String(stages.length).padStart(2, "0")}
              </span>
              <span className="text-[#5BC9DF]">{progressPct}%</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#389EC2] via-[#5BC9DF] to-[#F79C23] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Desktop (lg+): 4-Column Branching & Merging Technical Pipeline */}
        <div
          ref={canvasRef}
          className="relative mt-10 hidden rounded-2xl border border-white/10 bg-[#080F19] p-6 lg:block"
        >
          {/* Top Pipeline Status Header */}
          <div className="mb-6 flex items-center justify-between border-b border-white/8 pb-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white/55">
            <span className="inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-[#5BC9DF]" />
              {courseTitle} · Learning Data Pipeline
            </span>
            <span>{stages.length} Processing Nodes · Live Flow</span>
          </div>

          {/* Measured Cubic-Bezier SVG Connectors + Travelling Data Particles */}
          {svgSize.width > 0 && svgSize.height > 0 && curves.length > 0 && (
            <svg
              width={svgSize.width}
              height={svgSize.height}
              viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
              className="pointer-events-none absolute inset-0 z-0"
              aria-hidden="true"
            >
              {curves.map((curve) => (
                <g key={curve.id}>
                  <path
                    d={curve.d}
                    fill="none"
                    stroke={curve.stroke}
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  <path
                    d={curve.d}
                    fill="none"
                    stroke={curve.stroke}
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                    className="pipe-dash"
                  />
                  <circle cx={curve.x1} cy={curve.y1} r="2.5" fill={curve.stroke} opacity="0.7" />
                  <circle cx={curve.x2} cy={curve.y2} r="2.5" fill={curve.stroke} opacity="0.7" />

                  {!reducedMotion && (
                    <>
                      <circle r="5.5" fill={curve.stroke} fillOpacity="0.22">
                        <animateMotion
                          path={curve.d}
                          dur="2.5s"
                          begin={`${curve.delaySec}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="2.6" fill={curve.stroke}>
                        <animateMotion
                          path={curve.d}
                          dur="2.5s"
                          begin={`${curve.delaySec}s`}
                          repeatCount="indefinite"
                        />
                      </circle>
                    </>
                  )}
                </g>
              ))}
            </svg>
          )}

          {/* Processing Columns */}
          <div className="relative z-10 grid grid-cols-4 items-center gap-7">
            {topology.columns.map((col) => (
              <div key={col.label} className="flex flex-col gap-4">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45">
                  {col.label}
                </span>

                {col.indices.map((stageIdx) => {
                  const stage = stages[stageIdx];
                  if (!stage) return null;
                  const Icon = STAGE_ICONS[stageIdx % STAGE_ICONS.length]!;
                  const isActive = stageIdx === activeIdx;
                  const isPulsed = stageIdx === pulseIdx;
                  const isRevealed = stageIdx < visibleCount;
                  const tone = TONE_MAP[stage.tone];
                  const isFinal = stageIdx === stages.length - 1;

                  return (
                    <button
                      key={stage.step}
                      ref={(el) => {
                        nodeRefs.current[stageIdx] = el;
                      }}
                      type="button"
                      onClick={() => setActiveIdx(stageIdx)}
                      onMouseEnter={() => setActiveIdx(stageIdx)}
                      className={cn(
                        "group relative flex w-full cursor-pointer flex-col rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF]",
                        isRevealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                        isActive
                          ? cn(
                              isFinal ? "border-[#F79C23]" : tone.border,
                              "bg-[#0E1A2A] shadow-[0_0_24px_-6px_rgba(91,201,223,0.45)]",
                            )
                          : isPulsed
                            ? "border-[#5BC9DF]/60 bg-[#0C1726]"
                            : "border-white/12 bg-[#0B131F] hover:border-white/30",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "font-mono text-[10.5px] font-bold tracking-[0.14em]",
                            isFinal ? "text-[#F79C23]" : tone.text,
                          )}
                        >
                          STAGE {stage.step}
                        </span>
                        <span
                          className={cn(
                            "grid size-6 place-items-center rounded-md border",
                            isActive || isPulsed
                              ? cn(tone.border, tone.bg, tone.text)
                              : "border-white/12 bg-white/[0.03] text-white/60",
                          )}
                        >
                          <Icon className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-xs font-bold leading-snug text-white xl:text-sm">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-white/65">
                        {stage.shortDesc}
                      </p>

                      <div className="mt-2.5 border-t border-white/8 pt-2 font-mono text-[10px] text-white/55">
                        {stage.deliverable}
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Tablet & Mobile (< lg): Clean Vertical Processing Pipeline */}
        <ol className="relative mt-8 space-y-3.5 pl-8 lg:hidden">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[11px] top-3 bottom-3 w-px overflow-hidden bg-white/15"
          >
            <span className="pipe-vdot block h-3 w-full rounded-full bg-[#5BC9DF] shadow-[0_0_8px_#5BC9DF]" />
          </span>
          {stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length]!;
            const isActive = idx === activeIdx;
            const tone = TONE_MAP[stage.tone];

            return (
              <li key={stage.step} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className="w-full cursor-pointer text-left"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-8 top-2.5 grid size-6 place-items-center rounded-md border bg-[#070d16] font-mono text-[10px] font-bold",
                      isActive ? cn(tone.border, tone.text) : "border-white/20 text-white/65",
                    )}
                  >
                    {stage.step}
                  </span>
                  <div
                    className={cn(
                      "rounded-xl border p-3.5 transition-colors",
                      isActive ? cn(tone.border, "bg-[#0E1A2A]") : "border-white/10 bg-[#0B131F]",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-white">
                        {stage.title}
                      </h3>
                      <Icon className={cn("size-3.5 shrink-0", tone.text)} aria-hidden="true" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      {stage.shortDesc}
                    </p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Active Stage Inspection Bar */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-white/12 bg-[#0B131F] p-4 sm:flex-row sm:items-center sm:p-5">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={cn("size-2 rounded-full", activeTone.dot)} />
              <span className={cn("font-mono text-[11px] font-bold uppercase tracking-[0.14em]", activeTone.text)}>
                Active Stage {activeStage.step} · {activeStage.title}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-white/80">
              {activeStage.detail}
            </p>
          </div>
          <div className="shrink-0 border-t border-white/10 pt-3 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
              Milestone Output
            </span>
            <span className="mt-0.5 block font-mono text-xs font-semibold text-[#F79C23]">
              {activeStage.deliverable}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
