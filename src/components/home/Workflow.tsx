import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const steps = [
  { num: "01", title: "Discover", focus: "Goals & Scope", deliverable: "Technical Brief", outcome: "Shared alignment on requirements & timeline" },
  { num: "02", title: "Plan & Design", focus: "Wireframes & UI", deliverable: "Figma Prototype", outcome: "Clear flows you can review before code" },
  { num: "03", title: "Develop", focus: "Build & QA", deliverable: "Production App", outcome: "Clean, tested web or AI system" },
  { num: "04", title: "Launch & Grow", focus: "Deploy & Scale", deliverable: "Analytics & Support", outcome: "Ongoing improvements after release" },
] as const;

const INPUT_NODES = [
  { id: "in-1", label: "Client Brief" },
  { id: "in-2", label: "User Goals" },
  { id: "in-3", label: "Tech Scope" },
] as const;

const SUB_PROCESSES: Record<string, [string, string]> = {
  "01": ["Scope Audit", "Risk Map"],
  "02": ["System Flow", "UI Tokens"],
  "03": ["Core Build", "Auto QA"],
  "04": ["Edge Deploy", "Telemetry"],
};

const MODULE_GRID_CLASSES = [
  "col-start-1 col-span-4 row-start-1", // 01 Discover
  "col-start-4 col-span-4 row-start-2", // 02 Plan & Design
  "col-start-6 col-span-4 row-start-1", // 03 Develop
  "col-start-9 col-span-4 row-start-2", // 04 Launch & Grow
] as const;

type Pt = [number, number];

interface CircuitPath {
  id: string;
  p0: Pt;
  p1: Pt;
  p2: Pt;
  p3: Pt;
  startPhase: number;
  endPhase: number;
  stageOwner: number;
  tone: "blue" | "cyan" | "orange";
}

interface RelayNode {
  id: string;
  label: string;
  x: number;
  y: number;
  activateAt: number;
}

interface MeasuredTopology {
  width: number;
  height: number;
  circuits: CircuitPath[];
  relays: RelayNode[];
}

function cubicPoint(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

function toSvgPath(c: CircuitPath): string {
  return `M ${c.p0[0]} ${c.p0[1]} C ${c.p1[0]} ${c.p1[1]}, ${c.p2[0]} ${c.p2[1]}, ${c.p3[0]} ${c.p3[1]}`;
}

function smoothHorizontal(p0: Pt, p3: Pt): Pick<CircuitPath, "p0" | "p1" | "p2" | "p3"> {
  const dx = (p3[0] - p0[0]) * 0.5;
  return {
    p0,
    p1: [p0[0] + dx, p0[1]],
    p2: [p3[0] - dx, p3[1]],
    p3,
  };
}

function smoothVertical(p0: Pt, p3: Pt): Pick<CircuitPath, "p0" | "p1" | "p2" | "p3"> {
  const dy = (p3[1] - p0[1]) * 0.5;
  return {
    p0,
    p1: [p0[0], p0[1] + dy],
    p2: [p3[0], p3[1] - dy],
    p3,
  };
}

const TOTAL_PHASES = 4.4;
const DURATION_MS = 5200;
const HOLD_MS = 1800;

export function Workflow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktopCanvasRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [inView, setInView] = useState(false);
  const [phase, setPhase] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [topology, setTopology] = useState<MeasuredTopology | null>(null);

  const completed = phase >= 4.2;

  const measureDesktopTopology = useCallback(() => {
    const canvas = desktopCanvasRef.current;
    const outEl = outputRef.current;
    if (!canvas || !outEl) return;

    const cRect = canvas.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    const inRects = inputRefs.current.map((el) => el?.getBoundingClientRect() ?? null);
    const stRects = stageRefs.current.map((el) => el?.getBoundingClientRect() ?? null);
    const oRect = outEl.getBoundingClientRect();

    if (inRects.some((r) => !r) || stRects.some((r) => !r)) return;

    const [in1, in2, in3] = inRects as [DOMRect, DOMRect, DOMRect];
    const [s0, s1, s2, s3] = stRects as [DOMRect, DOMRect, DOMRect, DOMRect];

    const left = (r: DOMRect, yRatio = 0.5): Pt => [
      r.left - cRect.left,
      r.top - cRect.top + r.height * yRatio,
    ];
    const right = (r: DOMRect, yRatio = 0.5): Pt => [
      r.right - cRect.left,
      r.top - cRect.top + r.height * yRatio,
    ];
    const top = (r: DOMRect, xRatio = 0.5): Pt => [
      r.left - cRect.left + r.width * xRatio,
      r.top - cRect.top,
    ];
    const bottom = (r: DOMRect, xRatio = 0.5): Pt => [
      r.left - cRect.left + r.width * xRatio,
      r.bottom - cRect.top,
    ];

    // Open central horizontal corridor between top row (01, 03) and bottom row (02, 04)
    const topRowBottom = Math.max(s0.bottom, s2.bottom) - cRect.top;
    const bottomRowTop = Math.min(s1.top, s3.top) - cRect.top;
    const midY = (topRowBottom + bottomRowTop) / 2;

    const r1Pt: Pt = [(s0.right - cRect.left + (s1.left - cRect.left)) / 2, midY];
    const r2Pt: Pt = [(s1.right - cRect.left + (s2.left - cRect.left)) / 2, midY];
    const r3Pt: Pt = [(s2.right - cRect.left + (s3.left - cRect.left)) / 2, midY];

    const relays: RelayNode[] = [
      { id: "relay-1", label: "SPEC-SYNC", x: r1Pt[0], y: r1Pt[1], activateAt: 1.1 },
      { id: "relay-2", label: "BUILD-PIPE", x: r2Pt[0], y: r2Pt[1], activateAt: 2.2 },
      { id: "relay-3", label: "TELEMETRY", x: r3Pt[0], y: r3Pt[1], activateAt: 3.2 },
    ];

    const circuits: CircuitPath[] = [
      // A. Input Layer -> Stage 01 & Relay 1
      {
        id: "in1-s1",
        ...smoothHorizontal(right(in1), left(s0, 0.35)),
        startPhase: 0.0,
        endPhase: 0.85,
        stageOwner: 0,
        tone: "blue",
      },
      {
        id: "in2-s1",
        ...smoothHorizontal(right(in2), left(s0, 0.68)),
        startPhase: 0.05,
        endPhase: 0.9,
        stageOwner: 0,
        tone: "cyan",
      },
      {
        id: "in3-r1",
        ...smoothHorizontal(right(in3), r1Pt),
        startPhase: 0.15,
        endPhase: 1.15,
        stageOwner: 0,
        tone: "blue",
      },

      // B. Stage 01 -> Stage 02 & Relay 1
      {
        id: "s1-s2",
        ...smoothVertical(bottom(s0, 0.38), left(s1, 0.45)),
        startPhase: 0.8,
        endPhase: 1.75,
        stageOwner: 1,
        tone: "cyan",
      },
      {
        id: "s1-r1",
        ...smoothVertical(bottom(s0, 0.72), r1Pt),
        startPhase: 0.85,
        endPhase: 1.65,
        stageOwner: 1,
        tone: "blue",
      },

      // C. Relay 1 -> Stage 02 & Relay 2
      {
        id: "r1-s2",
        ...smoothVertical(r1Pt, top(s1, 0.32)),
        startPhase: 1.25,
        endPhase: 1.95,
        stageOwner: 1,
        tone: "cyan",
      },
      {
        id: "r1-r2",
        ...smoothHorizontal(r1Pt, r2Pt),
        startPhase: 1.35,
        endPhase: 2.25,
        stageOwner: 2,
        tone: "blue",
      },

      // D. Stage 02 -> Stage 03 & Relay 2
      {
        id: "s2-r2",
        ...smoothVertical(top(s1, 0.72), r2Pt),
        startPhase: 1.85,
        endPhase: 2.55,
        stageOwner: 2,
        tone: "blue",
      },
      {
        id: "s2-s3",
        ...smoothHorizontal(right(s1, 0.45), bottom(s2, 0.35)),
        startPhase: 1.8,
        endPhase: 2.75,
        stageOwner: 2,
        tone: "cyan",
      },

      // E. Relay 2 -> Stage 03 & Relay 3
      {
        id: "r2-s3",
        ...smoothVertical(r2Pt, bottom(s2, 0.68)),
        startPhase: 2.25,
        endPhase: 2.85,
        stageOwner: 2,
        tone: "cyan",
      },
      {
        id: "r2-r3",
        ...smoothHorizontal(r2Pt, r3Pt),
        startPhase: 2.4,
        endPhase: 3.25,
        stageOwner: 3,
        tone: "orange",
      },

      // F. Stage 03 -> Stage 04 & Relay 3
      {
        id: "s3-r3",
        ...smoothVertical(bottom(s2, 0.88), r3Pt),
        startPhase: 2.8,
        endPhase: 3.45,
        stageOwner: 3,
        tone: "cyan",
      },
      {
        id: "s3-s4",
        ...smoothHorizontal(right(s2, 0.65), top(s3, 0.32)),
        startPhase: 2.75,
        endPhase: 3.65,
        stageOwner: 3,
        tone: "orange",
      },

      // G. Relay 3 -> Stage 04
      {
        id: "r3-s4",
        ...smoothVertical(r3Pt, top(s3, 0.68)),
        startPhase: 3.25,
        endPhase: 3.85,
        stageOwner: 3,
        tone: "cyan",
      },

      // H. Final Convergence -> Output Core
      {
        id: "s3-out",
        ...smoothHorizontal(right(s2, 0.32), left(oRect, 0.25)),
        startPhase: 3.3,
        endPhase: 4.1,
        stageOwner: 4,
        tone: "cyan",
      },
      {
        id: "r3-out",
        ...smoothHorizontal(r3Pt, left(oRect, 0.5)),
        startPhase: 3.35,
        endPhase: 4.15,
        stageOwner: 4,
        tone: "orange",
      },
      {
        id: "s4-out",
        ...smoothHorizontal(right(s3, 0.5), left(oRect, 0.75)),
        startPhase: 3.55,
        endPhase: 4.25,
        stageOwner: 4,
        tone: "orange",
      },
    ];

    setTopology({
      width: cRect.width,
      height: cRect.height,
      circuits,
      relays,
    });
  }, []);

  useLayoutEffect(() => {
    measureDesktopTopology();
    const canvas = desktopCanvasRef.current;
    if (!canvas) return;

    const ro = new ResizeObserver(() => measureDesktopTopology());
    ro.observe(canvas);
    window.addEventListener("resize", measureDesktopTopology);
    let cancelled = false;
    void document.fonts?.ready?.then(() => {
      if (!cancelled) measureDesktopTopology();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener("resize", measureDesktopTopology);
    };
  }, [measureDesktopTopology, inView]);

  const runSimulation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const cycleMs = DURATION_MS + HOLD_MS;
    const start = performance.now();

    const tick = (now: number) => {
      const cycleElapsed = (now - start) % cycleMs;
      const t = Math.min(1, cycleElapsed / DURATION_MS);
      setPhase(Math.max(0.05, t * TOTAL_PHASES));
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    runSimulation();
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [inView, runSimulation]);

  const activeStageIndex =
    hovered !== null
      ? hovered
      : Math.min(3, Math.max(0, Math.floor(phase)));
  const activeStep = steps[activeStageIndex] ?? steps[0];

  return (
    <section id="workflow" className="bg-gradient-to-b from-[#F7F9FB] to-white py-12 lg:py-24">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <span className="text-5xl font-bold leading-none text-primary md:text-6xl">05</span>
            <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Delivery Path
            </span>
          </div>
          <div>
            <h2>A clear path from idea to impact</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Every project follows four transparent stages so you always know what is being decided, what is built, and what ships next.
            </p>
          </div>
        </div>

        {/* Multi-Layer System Architecture Canvas */}
        <div
          ref={containerRef}
          className={cn(
            "relative mt-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#070d16] p-5 text-white shadow-[0_28px_80px_-24px_rgba(2,8,20,0.75)] transition-all duration-700 sm:p-7 lg:p-8",
            inView ? "scale-100 opacity-100" : "scale-[0.98] opacity-0",
          )}
        >
          {/* Ambient lighting & fine dotted technical grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(50% 60% at 15% 20%, color-mix(in oklab, var(--color-primary-blue) 22%, transparent), transparent 70%), radial-gradient(45% 55% at 88% 75%, color-mix(in oklab, var(--color-accent-orange) 18%, transparent), transparent 70%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Top System Telemetry Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "size-2 rounded-full transition-colors duration-300",
                  completed ? "bg-[var(--color-accent-orange)] shadow-[0_0_10px_#F79C23]" : "animate-pulse bg-[var(--color-light-cyan)]",
                )}
              />
              <span>
                {completed
                  ? "Architecture Converged · Production Ready"
                  : `System Bus Active · Stage ${activeStep.num}`}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline">4 Layers · 17 Circuits</span>
              <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 tabular-nums text-white/85">
                {Math.min(100, Math.round((phase / TOTAL_PHASES) * 100))}%
              </span>
            </div>
          </div>

          {/* DESKTOP ARCHITECTURE CANVAS (grid-based above 1100px so modules never overlap at <= 1599px or any desktop width) */}
          <div
            ref={desktopCanvasRef}
            className="relative z-10 mt-6 hidden w-full pt-9 pb-2 min-[1100px]:grid min-[1100px]:grid-cols-[auto_minmax(0,1fr)_minmax(128px,142px)] min-[1100px]:items-center min-[1100px]:gap-x-5 min-[1400px]:gap-x-7"
          >
            {/* Layer Labels */}
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
              <span>01 · Input Layer</span>
              <span>02 · Processing &amp; Integration Bus</span>
              <span>03 · Output Core</span>
            </div>

            {/* Anchor-Measured SVG Circuit Network (1:1 CSS pixel viewBox) */}
            {topology && (
              <svg
                viewBox={`0 0 ${topology.width} ${topology.height}`}
                fill="none"
                className="pointer-events-none absolute inset-0 size-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="arch-blue" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: "var(--color-primary-blue)" }} />
                    <stop offset="100%" style={{ stopColor: "var(--color-light-cyan)" }} />
                  </linearGradient>
                  <linearGradient id="arch-orange" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: "var(--color-light-cyan)" }} />
                    <stop offset="100%" style={{ stopColor: "var(--color-bright-orange)" }} />
                  </linearGradient>
                </defs>

                {topology.circuits.map((c) => {
                  const d = toSvgPath(c);
                  const t = Math.max(0, Math.min(1, (phase - c.startPhase) / (c.endPhase - c.startPhase)));
                  const isHighlighted =
                    completed || (hovered !== null && c.stageOwner === hovered);
                  const strokeUrl =
                    c.tone === "orange" ? "url(#arch-orange)" : "url(#arch-blue)";
                  const pt = t > 0.02 && t < 0.98 ? cubicPoint(c.p0, c.p1, c.p2, c.p3, t) : null;

                  return (
                    <g key={c.id}>
                      <path
                        d={d}
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="1.25"
                        strokeDasharray="4 6"
                      />
                      <path
                        d={d}
                        stroke={strokeUrl}
                        strokeWidth={isHighlighted ? "2.4" : "1.6"}
                        strokeOpacity={isHighlighted ? 0.95 : 0.72}
                        pathLength={1}
                        strokeDasharray="1"
                        strokeDashoffset={1 - t}
                        strokeLinecap="round"
                      />
                      {/* Physical anchor port dots docked at exact source & destination boundaries */}
                      <circle
                        cx={c.p0[0]}
                        cy={c.p0[1]}
                        r="2.5"
                        fill={t > 0 ? "var(--color-light-cyan)" : "rgba(255,255,255,0.25)"}
                      />
                      <circle
                        cx={c.p3[0]}
                        cy={c.p3[1]}
                        r="2.5"
                        fill={t >= 1 ? (c.tone === "orange" ? "var(--color-bright-orange)" : "var(--color-light-cyan)") : "rgba(255,255,255,0.25)"}
                      />
                      {pt && (
                        <g>
                          <circle
                            cx={pt[0]}
                            cy={pt[1]}
                            r="7"
                            fill={c.tone === "orange" ? "var(--color-bright-orange)" : "var(--color-light-cyan)"}
                            fillOpacity="0.28"
                          />
                          <circle cx={pt[0]} cy={pt[1]} r="3" fill="#ffffff" />
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Central Integration Bus Relay Nodes centered directly on intersections */}
                {topology.relays.map((relay) => {
                  const active = phase >= relay.activateAt;
                  return (
                    <g key={relay.id}>
                      <circle
                        cx={relay.x}
                        cy={relay.y}
                        r={active ? 16 : 13}
                        fill="#0b1523"
                        stroke={active ? "var(--color-light-cyan)" : "rgba(255,255,255,0.2)"}
                        strokeWidth="1.5"
                        style={{ transition: "all 400ms ease" }}
                      />
                      <circle
                        cx={relay.x}
                        cy={relay.y}
                        r="4"
                        fill={completed ? "var(--color-bright-orange)" : active ? "var(--color-light-cyan)" : "rgba(255,255,255,0.25)"}
                      />
                      <text
                        x={relay.x}
                        y={relay.y + 27}
                        textAnchor="middle"
                        fill={active ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.3)"}
                        fontSize="9.5"
                        fontFamily="monospace"
                        letterSpacing="1.4"
                      >
                        {relay.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}

            {/* A. Input Layer Nodes */}
            <div className="relative z-10 flex flex-col justify-between gap-10 self-stretch py-10">
              {INPUT_NODES.map((inp, idx) => {
                const active = phase >= idx * 0.08;
                return (
                  <div
                    key={inp.id}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    className={cn(
                      "whitespace-nowrap rounded-xl border px-3 py-2 font-mono text-[11px] backdrop-blur-md transition-all duration-500",
                      active
                        ? "border-[var(--color-light-cyan)]/40 bg-white/[0.06] text-white/90"
                        : "border-white/10 bg-white/[0.02] text-white/40",
                    )}
                  >
                    <span className="mr-1.5 inline-block size-1.5 rounded-full bg-[var(--color-light-cyan)]" />
                    {inp.label}
                  </div>
                );
              })}
            </div>

            {/* B. Four Primary Workflow Modules (disjoint 12-col staggered tracks + 72px bus corridor) */}
            <div className="relative z-10 grid grid-cols-12 items-stretch gap-x-2 gap-y-[72px]">
              {steps.map((s, i) => {
                const gridCls = MODULE_GRID_CLASSES[i] ?? "";
                const activated = phase >= i * 0.85 + 0.3;
                const isCurrent = Math.floor(phase) === i && !completed;
                const isHovered = hovered === i;
                const subs = SUB_PROCESSES[s.num] ?? ["Sub-step A", "Sub-step B"];

                return (
                  <WorkflowModule
                    key={s.num}
                    moduleRef={(el) => {
                      stageRefs.current[i] = el;
                    }}
                    step={s}
                    subProcesses={subs}
                    activated={activated}
                    isCurrent={isCurrent}
                    isHovered={isHovered}
                    completed={completed}
                    onEnter={() => setHovered(i)}
                    onLeave={() => setHovered(null)}
                    className={cn("min-w-0", gridCls)}
                  />
                );
              })}
            </div>

            {/* D. Final Output Layer Core */}
            <div
              ref={outputRef}
              className={cn(
                "relative z-10 w-full rounded-2xl border p-4 text-center backdrop-blur-md transition-all duration-700",
                completed
                  ? "border-[var(--color-accent-orange)]/70 bg-white/[0.09] shadow-[0_0_36px_-8px_rgba(247,156,35,0.55)]"
                  : "border-white/15 bg-white/[0.04]",
              )}
            >
              <span
                className={cn(
                  "mx-auto grid size-10 place-items-center rounded-full border font-mono text-xs font-bold transition-all duration-500",
                  completed
                    ? "border-[var(--color-accent-orange)] bg-[var(--color-accent-orange)] text-[#070d16]"
                    : "border-white/20 bg-white/[0.05] text-white/60",
                )}
              >
                OUT
              </span>
              <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-light-cyan)]">
                Final Output
              </p>
              <p className="mt-1 text-xs font-semibold text-white">
                {steps[3].deliverable}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-white/60">
                {completed ? "All stages converged" : "Awaiting convergence"}
              </p>
            </div>
          </div>

          {/* MOBILE / TABLET VERTICAL ARCHITECTURE (< 1100px) */}
          <div className="relative z-10 mt-6 flex flex-col gap-5 min-[1100px]:hidden">
            <div className="flex flex-wrap gap-2">
              {INPUT_NODES.map((inp) => (
                <span
                  key={inp.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-light-cyan)]/35 bg-white/[0.05] px-3 py-1.5 font-mono text-[11px] text-white/85"
                >
                  <span className="size-1.5 rounded-full bg-[var(--color-light-cyan)]" />
                  {inp.label}
                </span>
              ))}
            </div>

            <div className="relative pl-6">
              <svg
                viewBox="0 0 8 400"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-1.5 top-0 h-full w-2"
                aria-hidden="true"
              >
                <line x1="4" y1="0" x2="4" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="2" strokeDasharray="4 6" />
                <line
                  x1="4"
                  y1="0"
                  x2="4"
                  y2="400"
                  stroke="var(--color-light-cyan)"
                  strokeWidth="2"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset={1 - Math.min(1, phase / 3.8)}
                />
              </svg>

              <div className="flex flex-col gap-4">
                {steps.map((s, i) => {
                  const activated = phase >= i * 0.85 + 0.2;
                  const isCurrent = Math.floor(phase) === i && !completed;
                  const subs = SUB_PROCESSES[s.num] ?? ["Sub-step A", "Sub-step B"];
                  return (
                    <div key={s.num} className="relative">
                      {/* Horizontal branch stub physically connecting vertical bus to mobile module */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute -left-4 top-1/2 h-0.5 w-4 -translate-y-1/2 transition-colors duration-300",
                          activated ? "bg-[var(--color-light-cyan)]" : "bg-white/15",
                        )}
                      />
                      <WorkflowModule
                        step={s}
                        subProcesses={subs}
                        activated={activated}
                        isCurrent={isCurrent}
                        isHovered={hovered === i}
                        completed={completed}
                        onEnter={() => setHovered(i)}
                        onLeave={() => setHovered(null)}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={cn(
                "flex items-center justify-between rounded-2xl border p-4 transition-all duration-500",
                completed
                  ? "border-[var(--color-accent-orange)]/70 bg-white/[0.08]"
                  : "border-white/15 bg-white/[0.03]",
              )}
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-light-cyan)]">
                  Final Output
                </span>
                <p className="text-sm font-semibold text-white">{steps[3].deliverable}</p>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1 font-mono text-[11px] font-semibold",
                  completed
                    ? "bg-[var(--color-accent-orange)] text-[#070d16]"
                    : "border border-white/15 text-white/60",
                )}
              >
                {completed ? "CONVERGED" : "PENDING"}
              </span>
            </div>
          </div>

          {/* Bottom Live Stage Inspector */}
          <div className="relative z-10 mt-6 flex flex-col justify-between gap-3 border-t border-white/10 pt-4 text-xs sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <span className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono font-bold text-[var(--color-light-cyan)]">
                STAGE {activeStep.num}
              </span>
              <span className="font-semibold text-white">{activeStep.title}</span>
              <span className="hidden text-white/40 sm:inline">·</span>
              <span className="text-white/70">{activeStep.outcome}</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--color-accent-orange)]">
              Deliverable → {activeStep.deliverable}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

interface WorkflowModuleProps {
  moduleRef?: (el: HTMLDivElement | null) => void;
  step: (typeof steps)[number];
  subProcesses: [string, string];
  activated: boolean;
  isCurrent: boolean;
  isHovered: boolean;
  completed: boolean;
  onEnter: () => void;
  onLeave: () => void;
  className?: string;
  style?: React.CSSProperties;
}

function WorkflowModule({
  moduleRef,
  step,
  subProcesses,
  activated,
  isCurrent,
  isHovered,
  completed,
  onEnter,
  onLeave,
  className,
  style,
}: WorkflowModuleProps) {
  const highlighted = isHovered || isCurrent || completed;

  return (
    <div
      ref={moduleRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
      tabIndex={0}
      style={style}
      className={cn(
        "rounded-2xl border p-4 backdrop-blur-md transition-all duration-500 focus:outline-none",
        highlighted
          ? "border-[var(--color-light-cyan)]/60 bg-[#0d1929]/95 shadow-[0_14px_34px_-12px_rgba(56,158,194,0.4)]"
          : activated
            ? "border-white/20 bg-[#0b1523]/90"
            : "border-white/10 bg-white/[0.03] opacity-55",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-white">
          <span
            className={cn(
              "size-2 rounded-full transition-colors",
              isCurrent
                ? "animate-ping bg-[var(--color-accent-orange)]"
                : activated
                  ? "bg-[var(--color-light-cyan)]"
                  : "bg-white/25",
            )}
          />
          {step.num}
        </span>
        <span className="text-right font-mono text-[10px] uppercase tracking-wider text-white/55">
          {step.focus}
        </span>
      </div>

      <h4 className="mt-2.5 text-base font-semibold text-white">{step.title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-white/65">{step.outcome}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {subProcesses.map((sub) => (
          <span
            key={sub}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10px] transition-colors duration-300",
              activated
                ? "border-[var(--color-light-cyan)]/30 bg-[var(--color-light-cyan)]/10 text-[var(--color-light-cyan)]"
                : "border-white/10 bg-white/[0.03] text-white/40",
            )}
          >
            <span className="size-1 rounded-full bg-current" />
            {sub}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px]">
        <span className="text-white/45">OUTPUT</span>
        <span className="font-medium text-[var(--color-accent-orange)]">{step.deliverable}</span>
      </div>
    </div>
  );
}
