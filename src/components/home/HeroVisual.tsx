import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Code2, Cpu, GraduationCap, Layers, Sparkles, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface OrbitCapability {
  id: "build" | "ai" | "academy";
  label: string;
  tag: string;
  headline: string;
  telemetry: string;
  accent: string;
  pillPos: string;
  icon: typeof Code2;
  serviceSlug?: string;
}

const CAPABILITIES: readonly OrbitCapability[] = [
  {
    id: "build",
    label: "Web & Cloud",
    tag: "01 · Engineering",
    headline: "React, Next.js, Node.js & E-Commerce",
    telemetry: "shipping.pipeline -> fast, scalable web builds",
    accent: "#5BC9DF",
    pillPos: "left-2 top-3 sm:left-4 sm:top-4",
    icon: Code2,
    serviceSlug: "custom-web-application-development",
  },
  {
    id: "ai",
    label: "AI Agents",
    tag: "02 · AI Studio",
    headline: "RAG Assistants, Workflows & Automation",
    telemetry: "agent.runtime -> automating tasks 24/7",
    accent: "#F79C23",
    pillPos: "right-2 top-3 sm:right-4 sm:top-4",
    icon: Sparkles,
    serviceSlug: "ai-agent-development",
  },
  {
    id: "academy",
    label: "11 Courses",
    tag: "03 · Academy",
    headline: "Project-Based Tech, AI & Design Tracks",
    telemetry: "cohort.studio -> mentor-led real builds",
    accent: "#389EC2",
    pillPos: "bottom-3 left-1/2 -translate-x-1/2 sm:bottom-4",
    icon: GraduationCap,
  },
] as const;

/**
 * Eye-catching animated dark Orbital Core visual for the HomeHero right column.
 */
export function HeroVisual() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % CAPABILITIES.length);
    }, 2600);

    return () => window.clearTimeout(id);
  }, [activeIdx]);

  const active = CAPABILITIES[activeIdx] ?? CAPABILITIES[0]!;
  const ActiveIcon = active.icon;

  return (
    <div
      className="home-hero-visual relative mx-auto w-full min-w-0 max-w-[500px] overflow-hidden rounded-2xl border border-white/12 bg-[#0b131e]/95 p-4 text-white shadow-[0_24px_70px_-24px_rgba(2,8,20,0.9)] backdrop-blur-md sm:p-5 xl:ml-auto xl:mr-0"
      aria-label="Breep Sofbiz Animated Studio Core"
    >
      {/* Header Telemetry Bar */}
      <div className="hv-header flex flex-col items-start gap-2 border-b border-white/10 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5BC9DF] opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-[#5BC9DF]" />
          </span>
          Digital &amp; AI Core
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5BC9DF]">
          <Zap className="size-3 text-[#F79C23]" />
          Live Studio
        </span>
      </div>

      {/* Animated Orbital Stage */}
      <div className="hv-stage relative mt-3 h-[265px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070d16] sm:h-[295px]">
        {/* Ambient Radial Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-all duration-700"
          style={{
            background: `radial-gradient(52% 52% at 50% 50%, ${active.accent}24, transparent 72%), radial-gradient(38% 38% at 85% 15%, rgba(247,156,35,0.14), transparent 70%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Rotating Multi-Ring Orbital SVG */}
        <svg
          viewBox="0 0 360 360"
          className="hv-orbit-svg pointer-events-none absolute inset-0 m-auto size-full max-h-[290px] max-w-[290px]"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hv-arc-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5BC9DF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#389EC2" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#5BC9DF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="hv-arc-amber" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F79C23" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#F79C23" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#F79C23" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="hv-core-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5BC9DF" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#389EC2" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#070d16" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Center Aura */}
          <circle cx="180" cy="180" r="82" fill="url(#hv-core-glow)" className="hv-core-pulse" />

          {/* Outer Dotted Guide Ring */}
          <circle
            cx="180"
            cy="180"
            r="142"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />

          {/* Outer Rotating Gradient Arc + Orbiting Cyan Satellite */}
          <g className="hv-ring-cw">
            <circle
              cx="180"
              cy="180"
              r="142"
              stroke="url(#hv-arc-blue)"
              strokeWidth="2.2"
              strokeDasharray="190 720"
              strokeLinecap="round"
            />
            <circle cx="180" cy="38" r="5" fill="#5BC9DF" />
            <circle cx="180" cy="38" r="10" fill="#5BC9DF" fillOpacity="0.22" />
            <circle cx="322" cy="180" r="3" fill="#389EC2" fillOpacity="0.8" />
          </g>

          {/* Middle Counter-Rotating Amber Ring + Satellite */}
          <g className="hv-ring-ccw">
            <circle
              cx="180"
              cy="180"
              r="108"
              stroke="rgba(247,156,35,0.22)"
              strokeWidth="1"
              strokeDasharray="5 6"
            />
            <circle
              cx="180"
              cy="180"
              r="108"
              stroke="url(#hv-arc-amber)"
              strokeWidth="2.2"
              strokeDasharray="140 560"
              strokeLinecap="round"
            />
            <circle cx="72" cy="180" r="4.5" fill="#F79C23" />
            <circle cx="72" cy="180" r="9.5" fill="#F79C23" fillOpacity="0.24" />
          </g>

          {/* Inner Fast Energy Ring */}
          <g className="hv-ring-fast">
            <circle
              cx="180"
              cy="180"
              r="72"
              stroke="rgba(91,201,223,0.45)"
              strokeWidth="1.4"
              strokeDasharray="24 18 8 18"
              className="hv-sweep-dash"
            />
          </g>

          {/* Crosshair Axis Hairlines */}
          <line x1="28" y1="180" x2="72" y2="180" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="288" y1="180" x2="332" y2="180" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="180" y1="28" x2="180" y2="72" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <line x1="180" y1="288" x2="180" y2="332" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </svg>

        {/* Center Glowing Node */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className="hv-center-node relative flex size-20 flex-col items-center justify-center rounded-2xl border bg-[#0d1726]/95 shadow-[0_0_40px_-8px_rgba(91,201,223,0.55)] transition-colors duration-500 sm:size-24"
            style={{ borderColor: `${active.accent}80` }}
          >
            <ActiveIcon
              className="size-7 transition-transform duration-500 sm:size-8"
              style={{ color: active.accent }}
            />
            <span className="mt-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-white/80">
              {active.id}
            </span>
          </div>
        </div>

        {/* Interactive Orbiting Capability Pills */}
        {CAPABILITIES.map((cap, idx) => {
          const Icon = cap.icon;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={cap.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              className={cn(
                "absolute z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 !text-[11px] font-semibold backdrop-blur-md transition-all duration-300 sm:!text-xs",
                cap.pillPos,
                idx === 0 ? "hv-float" : idx === 1 ? "hv-float-delay" : "",
                isSelected
                  ? "border-white/40 bg-[#122033]/95 text-white shadow-[0_0_24px_-6px_rgba(91,201,223,0.65)]"
                  : "border-white/15 bg-[#0b131e]/85 text-white/75 hover:border-white/30 hover:text-white",
              )}
            >
              <Icon className="size-3.5 shrink-0" style={{ color: cap.accent }} />
              <span>{cap.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Live Signal & Active Track Readout */}
      <div className="hv-readout mt-3 rounded-xl border border-white/10 bg-[#070d16] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]"
            style={{ color: active.accent }}
          >
            <Cpu className="size-3.5" />
            {active.tag}
          </span>
          {active.serviceSlug ? (
            <Link
              to="/services/$slug"
              params={{ slug: active.serviceSlug }}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-white/85 transition-colors hover:text-[#5BC9DF]"
            >
              Explore <ArrowUpRight className="size-3.5 text-[#5BC9DF]" />
            </Link>
          ) : (
            <Link
              to="/courses"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-white/85 transition-colors hover:text-[#5BC9DF]"
            >
              Explore <ArrowUpRight className="size-3.5 text-[#5BC9DF]" />
            </Link>
          )}
        </div>

        <div
          key={active.id}
          className="animate-in fade-in slide-in-from-bottom-1 mt-1.5 text-sm font-bold text-white duration-300"
        >
          {active.headline}
        </div>

        {/* Scanning Energy Line */}
        <div className="relative mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="hv-scan-bar h-full w-2/5 rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${active.accent}, transparent)`,
            }}
          />
        </div>

        <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10.5px] text-white/60">
          <span className="truncate">{active.telemetry}</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-white/75">
            <Layers className="size-3 text-[#5BC9DF]" />
            {activeIdx + 1}/3
          </span>
        </div>
      </div>
    </div>
  );
}
