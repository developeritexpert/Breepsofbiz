import { useEffect, useState } from "react";
import type { ServiceCategoryId } from "@/data/services/types";
import { cn } from "@/lib/utils";
import "./CategoryWorkflowVisual.css";

export type MegaMenuTheme = "dark" | "light";

const WORKFLOW_META: Record<
  ServiceCategoryId,
  { eyebrow: string; title: string; subtitle: string; stages: string[] }
> = {
  ai: {
    eyebrow: "Neural Automation",
    title: "Intelligent Automation Pipeline",
    subtitle: "Signals flow from business triggers through AI reasoning into automated action.",
    stages: [
      "Business Input",
      "Trigger Detection",
      "AI Processing",
      "Intelligent Decision",
      "Action Execution",
      "Automated Outcome",
    ],
  },
  web: {
    eyebrow: "Product Journey",
    title: "Creative Development Journey",
    subtitle: "From wireframes and UI systems to production-ready web & mobile interfaces.",
    stages: [
      "Planning & Discovery",
      "UI/UX Design",
      "Development",
      "Testing & Integration",
      "Deployment & Launch",
    ],
  },
  cloud: {
    eyebrow: "Infrastructure Topology",
    title: "Connected Cloud Architecture",
    subtitle: "Layered cloud systems linking databases, APIs, servers, and live monitoring.",
    stages: [
      "System Assessment",
      "Cloud Architecture",
      "Development / Migration",
      "System Integration",
      "Monitoring & Maintenance",
    ],
  },
  marketing: {
    eyebrow: "Growth Ecosystem",
    title: "Dynamic Growth Cycle",
    subtitle: "Continuous audience insight, campaign execution, and measurable conversion lift.",
    stages: [
      "Audience Research",
      "Marketing Strategy",
      "Campaign Execution",
      "Performance Optimization",
      "Business Growth",
    ],
  },
};

function getThemePalette(theme: MegaMenuTheme) {
  const isLight = theme === "light";
  return {
    isLight,
    nodeFill: isLight ? "#FFFFFF" : "#0B131C",
    coreFill: isLight ? "#FFFFFF" : "#0E1822",
    inactiveStroke: isLight ? "rgba(13, 20, 26, 0.2)" : "rgba(255, 255, 255, 0.22)",
    subtleStroke: isLight ? "rgba(13, 20, 26, 0.1)" : "rgba(255, 255, 255, 0.12)",
    activeText: isLight ? "#0D141A" : "#FFFFFF",
    mutedText: isLight ? "#475569" : "rgba(255, 255, 255, 0.68)",
    sketchFill: isLight ? "rgba(13, 20, 26, 0.08)" : "rgba(255, 255, 255, 0.16)",
    sketchStroke: isLight ? "rgba(13, 20, 26, 0.28)" : "rgba(255, 255, 255, 0.35)",
    cyan: isLight ? "#2A87AA" : "#5BC9DF",
    blue: "#389EC2",
    orange: isLight ? "#D9820F" : "#F79C23",
  };
}

function useSequentialStep(categoryId: ServiceCategoryId, totalSteps: number) {
  const [step, setStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setStep(0);
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % totalSteps);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [categoryId, totalSteps, reducedMotion]);

  return { step, reducedMotion };
}

/* -------------------------------------------------------------------------- */
/* 01. AI Solutions – Neural Network / Intelligent Automation                 */
/* -------------------------------------------------------------------------- */
function AiNeuralWorkflow({
  step,
  reducedMotion,
  theme,
}: {
  step: number;
  reducedMotion: boolean;
  theme: MegaMenuTheme;
}) {
  const p = getThemePalette(theme);
  const nodes = [
    { id: "input", label: "Business Input", x: 56, y: 54, tone: p.blue },
    { id: "trigger", label: "Trigger Detection", x: 56, y: 158, tone: p.cyan },
    { id: "decision", label: "Intelligent Decision", x: 254, y: 50, tone: p.cyan },
    { id: "action", label: "Action Execution", x: 254, y: 162, tone: p.orange },
    { id: "outcome", label: "Automated Outcome", x: 344, y: 106, tone: p.orange },
  ];

  const paths = [
    { id: "p1", d: "M 68 54 C 110 54, 122 96, 154 102", tone: p.blue, dur: "2.2s" },
    { id: "p2", d: "M 68 158 C 110 158, 122 116, 154 110", tone: p.cyan, dur: "2.4s" },
    { id: "p3", d: "M 190 98 C 218 82, 224 54, 242 50", tone: p.cyan, dur: "2.1s" },
    { id: "p4", d: "M 190 114 C 218 130, 224 158, 242 162", tone: p.orange, dur: "2.3s" },
    { id: "p5", d: "M 266 54 C 304 62, 314 90, 332 102", tone: p.cyan, dur: "2.0s" },
    { id: "p6", d: "M 266 158 C 304 150, 314 122, 332 110", tone: p.orange, dur: "2.2s" },
  ];

  const isCoreActive = step === 2;

  return (
    <svg viewBox="0 0 400 212" className="h-auto w-full select-none" aria-hidden="true">
      <defs>
        <radialGradient id={`aiCoreGlow-${theme}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.cyan} stopOpacity={p.isLight ? "0.22" : "0.35"} />
          <stop offset="100%" stopColor={p.cyan} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="172" cy="106" r="54" fill={`url(#aiCoreGlow-${theme})`} className="mega-wf-pulse" />

      {paths.map((pathItem, idx) => (
        <g key={pathItem.id}>
          <path
            id={`ai-nn-${theme}-${pathItem.id}`}
            d={pathItem.d}
            fill="none"
            stroke={pathItem.tone}
            strokeOpacity={p.isLight ? "0.45" : "0.35"}
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />
          {!reducedMotion && (
            <circle r="2.6" fill={pathItem.tone}>
              <animateMotion
                dur={pathItem.dur}
                begin={`${idx * 0.28}s`}
                repeatCount="indefinite"
              >
                <mpath href={`#ai-nn-${theme}-${pathItem.id}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}

      <g transform="translate(172, 106)">
        <polygon
          points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14"
          fill={p.coreFill}
          stroke={isCoreActive ? p.cyan : p.inactiveStroke}
          strokeWidth={isCoreActive ? "2" : "1.3"}
        />
        <circle r="9" fill="rgba(56, 158, 194, 0.16)" stroke={p.cyan} strokeWidth="1.4" />
        <circle r="3.2" fill={p.cyan} />
        <text
          y="42"
          textAnchor="middle"
          fill={isCoreActive ? p.activeText : p.mutedText}
          fontSize="9.5"
          fontWeight="600"
        >
          AI Processing
        </text>
      </g>

      {nodes.map((node, idx) => {
        const mappedStep = idx < 2 ? idx : idx + 1;
        const active = step === mappedStep;
        return (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <circle
              r={active ? "13" : "10"}
              fill={p.nodeFill}
              stroke={active ? node.tone : p.inactiveStroke}
              strokeWidth={active ? "1.8" : "1.2"}
            />
            <circle r="3.5" fill={active ? node.tone : p.mutedText} />
            <text
              y={node.y < 100 ? "-17" : "24"}
              textAnchor="middle"
              fill={active ? p.activeText : p.mutedText}
              fontSize="9"
              fontWeight={active ? "600" : "500"}
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 02. Website & App Dev – Creative Digital Product Journey                   */
/* -------------------------------------------------------------------------- */
function WebJourneyWorkflow({
  step,
  reducedMotion,
  theme,
}: {
  step: number;
  reducedMotion: boolean;
  theme: MegaMenuTheme;
}) {
  const p = getThemePalette(theme);
  const journeyPath = "M 36 126 Q 116 58, 196 106 T 364 82";

  return (
    <svg viewBox="0 0 400 212" className="h-auto w-full select-none" aria-hidden="true">
      <path
        id={`web-journey-curve-${theme}`}
        d={journeyPath}
        fill="none"
        stroke="rgba(56, 158, 194, 0.38)"
        strokeWidth="1.75"
        strokeDasharray="4 4"
        className="mega-wf-dash"
      />

      {!reducedMotion && (
        <circle r="3.5" fill={p.cyan}>
          <animateMotion dur="5s" repeatCount="indefinite">
            <mpath href={`#web-journey-curve-${theme}`} />
          </animateMotion>
        </circle>
      )}

      {/* Stage 1: Planning & Discovery */}
      <g transform="translate(38, 126)">
        <rect
          x="-22"
          y="-20"
          width="44"
          height="36"
          rx="6"
          fill={p.nodeFill}
          stroke={step === 0 ? p.cyan : p.inactiveStroke}
          strokeWidth={step === 0 ? "1.8" : "1.2"}
        />
        <line x1="-14" y1="-10" x2="14" y2="-10" stroke={p.sketchStroke} strokeWidth="1.5" />
        <rect x="-14" y="-3" width="12" height="11" rx="2" fill="rgba(56,158,194,0.22)" />
        <rect x="2" y="-3" width="12" height="11" rx="2" fill={p.sketchFill} />
        <text y="30" textAnchor="middle" fill={step === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Planning
        </text>
      </g>

      {/* Stage 2: UI/UX Design */}
      <g transform="translate(116, 76)">
        <rect
          x="-24"
          y="-22"
          width="48"
          height="38"
          rx="7"
          fill={p.coreFill}
          stroke={step === 1 ? p.orange : p.inactiveStroke}
          strokeWidth={step === 1 ? "1.8" : "1.2"}
        />
        <circle cx="-12" cy="-10" r="3" fill={p.orange} />
        <circle cx="-3" cy="-10" r="3" fill={p.cyan} />
        <rect x="-16" y="-2" width="32" height="6" rx="3" fill="rgba(247,156,35,0.28)" />
        <rect x="-16" y="7" width="20" height="4" rx="2" fill={p.sketchFill} />
        <text y="30" textAnchor="middle" fill={step === 1 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          UI/UX Design
        </text>
      </g>

      {/* Stage 3: Development */}
      <g transform="translate(198, 118)">
        <rect
          x="-28"
          y="-24"
          width="56"
          height="44"
          rx="7"
          fill={p.coreFill}
          stroke={step === 2 ? p.blue : p.inactiveStroke}
          strokeWidth={step === 2 ? "1.8" : "1.2"}
        />
        <line x1="-28" y1="-13" x2="28" y2="-13" stroke={p.subtleStroke} strokeWidth="1" />
        <circle cx="-20" cy="-18.5" r="1.5" fill={p.mutedText} />
        <circle cx="-14" cy="-18.5" r="1.5" fill={p.mutedText} />
        <text y="4" textAnchor="middle" fill={p.cyan} fontSize="12" fontFamily="monospace" fontWeight="700">
          {"</>"}
        </text>
        <text y="34" textAnchor="middle" fill={step === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Development
        </text>
      </g>

      {/* Stage 4: Testing & Integration */}
      <g transform="translate(282, 112)">
        <circle
          r="19"
          fill={p.nodeFill}
          stroke={step === 3 ? p.cyan : p.inactiveStroke}
          strokeWidth={step === 3 ? "1.8" : "1.2"}
        />
        <path d="M -7 0 L -2 5 L 8 -6" fill="none" stroke={p.cyan} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text y="33" textAnchor="middle" fill={step === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Testing &amp; QA
        </text>
      </g>

      {/* Stage 5: Deployment & Launch */}
      <g transform="translate(360, 82)">
        <rect
          x="-24"
          y="-22"
          width="48"
          height="38"
          rx="8"
          fill={p.coreFill}
          stroke={step === 4 ? p.orange : p.inactiveStroke}
          strokeWidth={step === 4 ? "2" : "1.3"}
        />
        <circle cx="0" cy="-3" r="7" fill="rgba(247,156,35,0.2)" stroke={p.orange} strokeWidth="1.5" />
        <circle cx="0" cy="-3" r="2.5" fill={p.orange} />
        <text y="30" textAnchor="middle" fill={step === 4 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Live Launch
        </text>
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 03. Cloud, Software & Integration – Connected Infrastructure Topology      */
/* -------------------------------------------------------------------------- */
function CloudInfraWorkflow({
  step,
  reducedMotion,
  theme,
}: {
  step: number;
  reducedMotion: boolean;
  theme: MegaMenuTheme;
}) {
  const p = getThemePalette(theme);
  const spokes = [
    { id: "c1", d: "M 74 52 C 122 52, 138 92, 166 102", tone: p.cyan, dur: "2.3s" },
    { id: "c2", d: "M 74 158 C 122 158, 138 118, 166 108", tone: p.blue, dur: "2.5s" },
    { id: "c3", d: "M 234 98 C 266 86, 286 56, 326 52", tone: p.cyan, dur: "2.1s" },
    { id: "c4", d: "M 234 114 C 266 126, 286 154, 326 158", tone: p.orange, dur: "2.4s" },
    { id: "c5", d: "M 200 136 L 200 168", tone: p.cyan, dur: "1.8s" },
  ];

  const isCloudCore = step === 1;

  return (
    <svg viewBox="0 0 400 212" className="h-auto w-full select-none" aria-hidden="true">
      <ellipse
        cx="200"
        cy="106"
        rx="118"
        ry="72"
        fill="none"
        stroke={p.subtleStroke}
        strokeWidth="1"
        strokeDasharray="3 5"
      />

      {spokes.map((s, idx) => (
        <g key={s.id}>
          <path
            id={`cloud-topo-${theme}-${s.id}`}
            d={s.d}
            fill="none"
            stroke={s.tone}
            strokeOpacity={p.isLight ? "0.45" : "0.38"}
            strokeWidth="1.5"
          />
          {!reducedMotion && (
            <circle r="2.4" fill={s.tone}>
              <animateMotion dur={s.dur} begin={`${idx * 0.32}s`} repeatCount="indefinite">
                <mpath href={`#cloud-topo-${theme}-${s.id}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}

      <g transform="translate(200, 102)">
        <rect
          x="-36"
          y="-26"
          width="72"
          height="52"
          rx="12"
          fill={p.coreFill}
          stroke={isCloudCore ? p.cyan : p.inactiveStroke}
          strokeWidth={isCloudCore ? "2" : "1.3"}
        />
        <path
          d="M -14 4 H 14 A 7 7 0 0 0 13 -10 A 10 10 0 0 0 -6 -12 A 8 8 0 0 0 -14 4 Z"
          fill="rgba(56, 158, 194, 0.16)"
          stroke={p.cyan}
          strokeWidth="1.5"
        />
        <text y="18" textAnchor="middle" fill={p.activeText} fontSize="8.5" fontWeight="600">
          Cloud Core
        </text>
      </g>

      <g transform="translate(64, 52)">
        <rect
          x="-28"
          y="-16"
          width="56"
          height="32"
          rx="8"
          fill={p.nodeFill}
          stroke={step === 0 ? p.cyan : p.inactiveStroke}
          strokeWidth={step === 0 ? "1.8" : "1.2"}
        />
        <text y="3" textAnchor="middle" fill={step === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Assessment
        </text>
      </g>

      <g transform="translate(64, 158)">
        <rect
          x="-28"
          y="-16"
          width="56"
          height="32"
          rx="8"
          fill={p.nodeFill}
          stroke={step === 2 ? p.blue : p.inactiveStroke}
          strokeWidth={step === 2 ? "1.8" : "1.2"}
        />
        <text y="3" textAnchor="middle" fill={step === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Migration
        </text>
      </g>

      <g transform="translate(336, 52)">
        <rect
          x="-32"
          y="-16"
          width="64"
          height="32"
          rx="8"
          fill={p.nodeFill}
          stroke={step === 3 ? p.cyan : p.inactiveStroke}
          strokeWidth={step === 3 ? "1.8" : "1.2"}
        />
        <text y="3" textAnchor="middle" fill={step === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          APIs &amp; ERP
        </text>
      </g>

      <g transform="translate(336, 158)">
        <rect
          x="-32"
          y="-16"
          width="64"
          height="32"
          rx="8"
          fill={p.nodeFill}
          stroke={step === 4 ? p.orange : p.inactiveStroke}
          strokeWidth={step === 4 ? "1.8" : "1.2"}
        />
        <text y="3" textAnchor="middle" fill={step === 4 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">
          Monitoring
        </text>
      </g>

      <g transform="translate(200, 182)">
        <rect x="-36" y="-12" width="72" height="24" rx="12" fill={p.nodeFill} stroke={p.inactiveStroke} strokeWidth="1.2" />
        <circle cx="-22" cy="0" r="3" fill={p.cyan} />
        <text x="6" y="3" textAnchor="middle" fill={p.activeText} fontSize="8.5" fontWeight="600">
          Data Sync
        </text>
      </g>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 04. Digital Marketing & Online Growth – Circular Growth Ecosystem          */
/* -------------------------------------------------------------------------- */
function MarketingCycleWorkflow({
  step,
  reducedMotion,
  theme,
}: {
  step: number;
  reducedMotion: boolean;
  theme: MegaMenuTheme;
}) {
  const p = getThemePalette(theme);
  const cx = 200;
  const cy = 108;
  const radius = 72;

  const stages = [
    { label: "Research", angle: -90, tone: p.cyan },
    { label: "Strategy", angle: -18, tone: p.blue },
    { label: "Campaigns", angle: 54, tone: p.orange },
    { label: "Optimize", angle: 126, tone: p.cyan },
    { label: "Growth", angle: 198, tone: p.orange },
  ];

  return (
    <svg viewBox="0 0 400 212" className="h-auto w-full select-none" aria-hidden="true">
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={p.subtleStroke}
        strokeWidth="1.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        fill="none"
        stroke={p.orange}
        strokeOpacity="0.6"
        strokeWidth="1.75"
        strokeDasharray="18 28"
        className={reducedMotion ? undefined : "mega-wf-orbit"}
      />

      <g transform={`translate(${cx}, ${cy})`}>
        <circle
          r="34"
          fill={p.coreFill}
          stroke={step === 4 ? p.orange : p.inactiveStroke}
          strokeWidth="1.6"
        />
        <polyline
          points="-16,10 -5,2 4,6 16,-10"
          fill="none"
          stroke={p.orange}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="-10" r="2.8" fill={p.cyan} />
        <text y="22" textAnchor="middle" fill={p.activeText} fontSize="8" fontWeight="700">
          ROI GROWTH
        </text>
      </g>

      {stages.map((s, idx) => {
        const rad = (s.angle * Math.PI) / 180;
        const x = cx + radius * Math.cos(rad);
        const y = cy + radius * Math.sin(rad);
        const active = step === idx;
        const labelX = cx + (radius + 26) * Math.cos(rad);
        const labelY = cy + (radius + 22) * Math.sin(rad);

        return (
          <g key={s.label}>
            <circle
              cx={x}
              cy={y}
              r={active ? "10" : "7.5"}
              fill={p.nodeFill}
              stroke={active ? s.tone : p.inactiveStroke}
              strokeWidth={active ? "2" : "1.3"}
            />
            <circle cx={x} cy={y} r="3" fill={active ? s.tone : p.mutedText} />
            <text
              x={labelX}
              y={labelY + 3}
              textAnchor="middle"
              fill={active ? p.activeText : p.mutedText}
              fontSize="9"
              fontWeight={active ? "700" : "500"}
            >
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function CategoryWorkflowVisual({
  categoryId,
  theme = "dark",
  compact = false,
}: {
  categoryId: ServiceCategoryId;
  theme?: MegaMenuTheme;
  compact?: boolean;
}) {
  const meta = WORKFLOW_META[categoryId];
  const { step, reducedMotion } = useSequentialStep(categoryId, meta.stages.length);
  const isLight = theme === "light";

  return (
    <div
      key={categoryId}
      className={cn(
        "mega-wf-stage-enter flex h-full flex-col justify-between rounded-xl border transition-colors duration-300",
        isLight
          ? "border-border bg-[#F8FAFC] text-navy"
          : "border-white/10 bg-[#0B131C] text-white",
        compact ? "p-3.5" : "p-4",
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-[10px] font-bold uppercase tracking-[0.16em]",
              isLight ? "text-primary" : "text-[#5BC9DF]",
            )}
          >
            {meta.eyebrow}
          </span>
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors duration-300",
              isLight
                ? "border-border bg-white text-muted-foreground"
                : "border-white/10 bg-white/[0.04] text-white/65",
            )}
          >
            {String(step + 1).padStart(2, "0")} / {String(meta.stages.length).padStart(2, "0")}
          </span>
        </div>
        <h4
          className={cn(
            "mt-1 text-sm font-semibold transition-colors duration-300",
            isLight ? "!text-navy" : "!text-white",
          )}
        >
          {meta.title}
        </h4>
        <p
          className={cn(
            "mt-0.5 text-xs leading-relaxed transition-colors duration-300",
            isLight ? "text-muted-foreground" : "text-white/60",
          )}
        >
          {meta.subtitle}
        </p>
      </div>

      <div className="my-2 overflow-hidden">
        {categoryId === "ai" && (
          <AiNeuralWorkflow step={step} reducedMotion={reducedMotion} theme={theme} />
        )}
        {categoryId === "web" && (
          <WebJourneyWorkflow step={step} reducedMotion={reducedMotion} theme={theme} />
        )}
        {categoryId === "cloud" && (
          <CloudInfraWorkflow step={step} reducedMotion={reducedMotion} theme={theme} />
        )}
        {categoryId === "marketing" && (
          <MarketingCycleWorkflow step={step} reducedMotion={reducedMotion} theme={theme} />
        )}
      </div>

      <div
        className={cn(
          "flex items-center justify-between gap-2 border-t pt-2.5 transition-colors duration-300",
          isLight ? "border-border" : "border-white/10",
        )}
      >
        <span
          className={cn(
            "truncate font-mono text-[10.5px] font-semibold transition-colors duration-300",
            isLight ? "text-navy" : "text-white/85",
          )}
        >
          {meta.stages[step]}
        </span>
        <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
          {meta.stages.map((stageLabel, idx) => (
            <span
              key={stageLabel}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                idx === step
                  ? isLight
                    ? "w-4 bg-primary"
                    : "w-4 bg-[#5BC9DF]"
                  : isLight
                    ? "w-1.5 bg-slate-300"
                    : "w-1.5 bg-white/20",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
