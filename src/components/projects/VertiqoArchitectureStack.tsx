import { useState } from "react";
import {
  BookOpen,
  Compass,
  Globe,
  Layers,
  LayoutGrid,
  MousePointerClick,
  Server,
  Smartphone,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface VertiqoLayer {
  num: string;
  id: string;
  title: string;
  shortLabel: string;
  metric: string;
  role: string;
  summary: string;
  elements: string[];
  connectionNote: string;
  tone: "teal" | "cyan" | "orange";
  icon: typeof Server;
}

const VERTIQO_LAYERS: VertiqoLayer[] = [
  {
    num: "07",
    id: "responsive-experience",
    title: "Responsive Experience",
    shortLabel: "Desktop · Tablet · Mobile",
    metric: "3 Breakpoints",
    role: "Multi-device presentation & viewport adaptation",
    summary:
      "Adapts layout grids, typography, and touch-friendly navigation cleanly across desktop monitors, tablets, and mobile devices.",
    elements: ["Desktop Viewports", "Tablet Breakpoints", "Mobile Navigation"],
    connectionNote: "Delivers every page and guide consistently across screen sizes.",
    tone: "cyan",
    icon: Smartphone,
  },
  {
    num: "06",
    id: "conversion-journey",
    title: "Conversion Journey",
    shortLabel: "Programs · Pricing · Contact",
    metric: "3 Funnels",
    role: "Prospective pilot onboarding & enquiry flow",
    summary:
      "Guides prospective drone pilots from exploring training programs and pricing options to submitting enquiries.",
    elements: ["Program Exploration", "Pricing Review", "Contact Enquiries"],
    connectionNote: "Connects Learning & Business Resources to direct enquiries.",
    tone: "orange",
    icon: Target,
  },
  {
    num: "05",
    id: "interaction-network",
    title: "Interaction Network",
    shortLabel: "Menus · CTAs · Forms",
    metric: "Nav + Forms",
    role: "Navigation routing & interactive user controls",
    summary:
      "Coordinates top-level navigation, route transitions, interactive guide links, and contact form submission.",
    elements: ["Primary Navigation", "Interactive CTAs", "Contact Forms"],
    connectionNote: "Links Component System UI elements to Conversion Journey.",
    tone: "teal",
    icon: MousePointerClick,
  },
  {
    num: "04",
    id: "learning-business-resources",
    title: "Learning & Business Resources",
    shortLabel: "FAA Part 107 · Founder Guides",
    metric: "Training + Biz",
    role: "Domain education & drone entrepreneurship curriculum",
    summary:
      "Core educational and entrepreneurial content covering FAA Part 107 preparation alongside commercial drone business frameworks.",
    elements: ["FAA Part 107 Prep", "Drone Business Guidance", "Niche Strategy"],
    connectionNote: "Powers Page & Content Structure with specialized domain material.",
    tone: "orange",
    icon: BookOpen,
  },
  {
    num: "03",
    id: "component-system",
    title: "Component System",
    shortLabel: "Header · Hero · Guides · Footer",
    metric: "7 Families",
    role: "Reusable interface patterns & layout primitives",
    summary:
      "Reusable UI building blocks shared across the site for visual consistency and clear information hierarchy.",
    elements: ["Header & Nav", "Hero & Content Blocks", "Guide & CTA Sections", "Footer"],
    connectionNote: "Renders Page & Content Structure with uniform styling.",
    tone: "cyan",
    icon: LayoutGrid,
  },
  {
    num: "02",
    id: "page-content-structure",
    title: "Page & Content Structure",
    shortLabel: "6 Core Website Routes",
    metric: "6 Pages",
    role: "Information architecture & top-level site map",
    summary:
      "Organizes Vertiqo Group's core destinations into a clear, discoverable multi-page information architecture.",
    elements: ["Homepage", "FAA Part 107", "Business Guide", "Niche Guides", "Pricing", "Contact"],
    connectionNote: "Built atop the Digital Foundation and surfaced through Component System.",
    tone: "teal",
    icon: Compass,
  },
  {
    num: "01",
    id: "digital-foundation",
    title: "Digital Foundation",
    shortLabel: "Platform · Hosting · CMS · Assets",
    metric: "vertiqogrp.com",
    role: "Core web runtime, hosting & media delivery",
    summary:
      "Underlying web platform, hosting infrastructure, content management, and media assets supporting vertiqogrp.com.",
    elements: ["Web Platform", "Production Hosting", "CMS & Content", "Media Assets"],
    connectionNote: "Supports all upper application, content, and interaction layers.",
    tone: "cyan",
    icon: Server,
  },
];

const TONE_CLASSES: Record<
  VertiqoLayer["tone"],
  {
    border: string;
    activeBorder: string;
    text: string;
    bg: string;
    dot: string;
    planeStroke: string;
    planeFill: string;
  }
> = {
  cyan: {
    border: "border-[#5BC9DF]/30",
    activeBorder: "border-[#5BC9DF]",
    text: "text-[#5BC9DF]",
    bg: "bg-[#5BC9DF]/12",
    dot: "bg-[#5BC9DF]",
    planeStroke: "rgba(91, 201, 223, 0.85)",
    planeFill: "rgba(91, 201, 223, 0.14)",
  },
  teal: {
    border: "border-[#389EC2]/35",
    activeBorder: "border-[#389EC2]",
    text: "text-[#389EC2]",
    bg: "bg-[#389EC2]/14",
    dot: "bg-[#389EC2]",
    planeStroke: "rgba(56, 158, 194, 0.85)",
    planeFill: "rgba(56, 158, 194, 0.15)",
  },
  orange: {
    border: "border-[#F79C23]/35",
    activeBorder: "border-[#F79C23]",
    text: "text-[#F79C23]",
    bg: "bg-[#F79C23]/12",
    dot: "bg-[#F79C23]",
    planeStroke: "rgba(247, 156, 35, 0.9)",
    planeFill: "rgba(247, 156, 35, 0.16)",
  },
};

/**
 * Renders distinct internal architectural geometry for each of the 7 isometric planes
 * so the exploded stack visually communicates each layer's role.
 */
function renderPlaneArt(
  layerId: string,
  isSelected: boolean,
  stroke: string,
) {
  const accentBorder = isSelected ? stroke : "rgba(255,255,255,0.22)";

  switch (layerId) {
    case "responsive-experience":
      return (
        <div className="relative flex h-full w-full items-center justify-between gap-1.5 p-2.5">
          {/* Desktop viewport */}
          <div
            className="flex h-full flex-1 flex-col gap-1 rounded-xs border bg-[#5BC9DF]/10 p-1.5"
            style={{ borderColor: accentBorder }}
          >
            <div className="flex gap-1">
              <span className="size-1 rounded-full bg-[#5BC9DF]" />
              <span className="h-1 flex-1 rounded-full bg-white/25" />
            </div>
            <div className="grid flex-1 grid-cols-3 gap-1">
              <span className="col-span-2 rounded-xs bg-[#5BC9DF]/20" />
              <span className="rounded-xs bg-white/10" />
            </div>
          </div>
          {/* Tablet & Mobile frames */}
          <div
            className="flex h-[82%] w-[26%] flex-col gap-1 rounded-xs border bg-white/[0.06] p-1"
            style={{ borderColor: accentBorder }}
          >
            <span className="h-1 w-full rounded-full bg-[#5BC9DF]/60" />
            <span className="flex-1 rounded-xs bg-white/12" />
          </div>
          <div
            className="flex h-[64%] w-[16%] flex-col gap-1 rounded-xs border bg-white/[0.06] p-1"
            style={{ borderColor: accentBorder }}
          >
            <span className="h-1 w-full rounded-full bg-[#F79C23]/75" />
            <span className="flex-1 rounded-xs bg-white/12" />
          </div>
        </div>
      );

    case "conversion-journey":
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 flex-1 rounded-xs border border-[#F79C23]/45 bg-[#F79C23]/20" />
            <span className="size-1.5 rounded-full bg-[#F79C23]" />
            <span className="h-2.5 w-[34%] rounded-xs border border-white/20 bg-white/10" />
          </div>
          <div className="flex items-center gap-1.5 px-2">
            <span className="h-2 flex-1 rounded-xs border border-[#5BC9DF]/40 bg-[#5BC9DF]/15" />
            <span className="h-2 w-[28%] rounded-xs border border-[#F79C23]/55 bg-[#F79C23]/30" />
          </div>
          <div className="flex items-center justify-between gap-2 px-4">
            <span className="h-2.5 flex-1 rounded-xs border border-[#F79C23]/70 bg-[#F79C23]/35" />
            <span className="size-2.5 rounded-full bg-[#F79C23] shadow-[0_0_8px_rgba(247,156,35,0.9)]" />
          </div>
        </div>
      );

    case "interaction-network":
      return (
        <svg viewBox="0 0 180 120" className="h-full w-full p-2" aria-hidden="true">
          <path
            d="M22 26 L78 26 L112 58 L158 58 M22 88 L64 88 L112 58 M78 26 L64 88 M112 58 L150 94"
            fill="none"
            stroke={isSelected ? "#5BC9DF" : "rgba(91,201,223,0.45)"}
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          {[
            { x: 22, y: 26, c: "#5BC9DF", r: 4.5 },
            { x: 78, y: 26, c: "#389EC2", r: 4 },
            { x: 112, y: 58, c: "#F79C23", r: 5.5 },
            { x: 158, y: 58, c: "#5BC9DF", r: 4.5 },
            { x: 22, y: 88, c: "#389EC2", r: 4 },
            { x: 64, y: 88, c: "#5BC9DF", r: 4.5 },
            { x: 150, y: 94, c: "#F79C23", r: 4 },
          ].map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r={n.r} fill={n.c} opacity={isSelected ? 1 : 0.78} />
          ))}
        </svg>
      );

    case "learning-business-resources":
      return (
        <div className="grid h-full w-full grid-cols-2 gap-2 p-2.5">
          <div
            className="flex flex-col justify-between rounded-xs border bg-[#F79C23]/18 p-1.5"
            style={{ borderColor: isSelected ? "#F79C23" : "rgba(247,156,35,0.45)" }}
          >
            <span className="h-1.5 w-2/3 rounded-full bg-[#F79C23]/85" />
            <span className="h-1 w-full rounded-full bg-white/20" />
            <span className="h-1 w-4/5 rounded-full bg-white/15" />
          </div>
          <div
            className="flex flex-col justify-between rounded-xs border bg-[#5BC9DF]/16 p-1.5"
            style={{ borderColor: isSelected ? "#5BC9DF" : "rgba(91,201,223,0.4)" }}
          >
            <span className="h-1.5 w-1/2 rounded-full bg-[#5BC9DF]/85" />
            <span className="h-1 w-full rounded-full bg-white/20" />
            <span className="h-1 w-3/4 rounded-full bg-white/15" />
          </div>
          <div className="col-span-2 flex items-center gap-1.5 rounded-xs border border-white/15 bg-white/[0.06] px-2 py-1">
            <span className="size-1.5 rounded-full bg-[#F79C23]" />
            <span className="h-1.5 flex-1 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-[#5BC9DF]" />
          </div>
        </div>
      );

    case "component-system":
      return (
        <div className="flex h-full w-full flex-col gap-1.5 p-2.5">
          <div
            className="flex h-3 items-center justify-between rounded-xs border bg-[#5BC9DF]/22 px-1.5"
            style={{ borderColor: accentBorder }}
          >
            <span className="h-1 w-5 rounded-full bg-[#5BC9DF]" />
            <div className="flex gap-1">
              <span className="h-1 w-3 rounded-full bg-white/40" />
              <span className="h-1 w-3 rounded-full bg-[#F79C23]/80" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5">
            <span className="rounded-xs border border-[#5BC9DF]/40 bg-[#5BC9DF]/15" />
            <span className="rounded-xs border border-[#389EC2]/45 bg-[#389EC2]/18" />
            <span className="rounded-xs border border-[#F79C23]/45 bg-[#F79C23]/18" />
          </div>
          <div className="h-2.5 rounded-xs border border-white/15 bg-white/[0.07]" />
        </div>
      );

    case "page-content-structure":
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-1.5 p-2.5">
          {["bg-[#389EC2]/30", "bg-[#5BC9DF]/25", "bg-[#F79C23]/28", "bg-white/12", "bg-[#389EC2]/25", "bg-white/14"].map(
            (bg, idx) => (
              <div
                key={idx}
                className={cn("flex flex-col justify-between rounded-xs border border-white/18 p-1", bg)}
                style={isSelected && idx < 3 ? { borderColor: stroke } : undefined}
              >
                <span className="h-1 w-2/3 rounded-full bg-white/45" />
                <span className="h-1 w-full rounded-full bg-white/15" />
              </div>
            ),
          )}
        </div>
      );

    case "digital-foundation":
    default:
      return (
        <div className="relative flex h-full w-full flex-col justify-between p-2.5">
          <div className="grid grid-cols-4 gap-1.5">
            <span className="col-span-2 h-3 rounded-xs border border-[#5BC9DF]/50 bg-[#5BC9DF]/22" />
            <span className="h-3 rounded-xs border border-[#F79C23]/45 bg-[#F79C23]/22" />
            <span className="h-3 rounded-xs border border-white/20 bg-white/10" />
          </div>
          <div className="flex items-center gap-1">
            <span className="size-1.5 rounded-full bg-[#5BC9DF]" />
            <span className="h-px flex-1 bg-gradient-to-r from-[#5BC9DF]/80 via-[#389EC2]/60 to-[#F79C23]/80" />
            <span className="size-1.5 rounded-full bg-[#F79C23]" />
          </div>
          <div className="h-3.5 rounded-xs border border-[#389EC2]/45 bg-gradient-to-r from-[#389EC2]/25 via-[#5BC9DF]/20 to-[#F79C23]/25" />
        </div>
      );
  }
}

/**
 * Vertiqo Group 7-layer exploded 3D isometric architecture visualization.
 */
export function VertiqoArchitectureStack() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedLayer = selectedId
    ? (VERTIQO_LAYERS.find((l) => l.id === selectedId) ?? null)
    : null;
  const SelectedIcon = selectedLayer?.icon ?? Layers;
  const selectedTone = selectedLayer
    ? TONE_CLASSES[selectedLayer.tone]
    : TONE_CLASSES.cyan;

  return (
    <div className="relative z-10 mt-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="size-4 text-[#5BC9DF]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BC9DF]">
            Vertiqo Exploded 3D Architecture
          </span>
        </div>
        <a
          href="https://vertiqogrp.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/80 transition-colors hover:border-[#5BC9DF]/60 hover:text-[#5BC9DF]"
        >
          <Globe className="size-3 text-[#5BC9DF]" aria-hidden="true" />
          vertiqogrp.com
        </a>
      </div>

      <div className="grid items-stretch gap-6 rounded-2xl border border-white/10 bg-[#060B12] p-4 sm:p-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left: Exploded 3D Isometric Translucent Planes */}
        <div className="relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-[#04080E] p-4 sm:min-h-[370px]">
          {/* Subtle technical grid & radial ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                "radial-gradient(rgba(91, 201, 223, 0.25) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(65% 58% at 50% 52%, rgba(56, 158, 194, 0.18), transparent 72%)",
            }}
          />

          {/* Top-left live indicator */}
          <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#08101C]/85 px-2.5 py-1 backdrop-blur-xs">
            <span
              className={cn(
                "size-1.5 rounded-full",
                selectedLayer ? selectedTone.dot : "bg-[#5BC9DF]",
              )}
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/75">
              {selectedLayer
                ? `Layer ${selectedLayer.num} · ${selectedLayer.title}`
                : "7-Layer Exploded Stack"}
            </span>
          </div>

          {/* Isometric Stacked 3D Planes */}
          <div
            className="relative h-[285px] w-[240px] sm:h-[330px] sm:w-[275px]"
            style={{ perspective: "1100px" }}
            aria-hidden="true"
          >
            {/* Concentric isometric pedestal rings under Layer 01 */}
            <div
              className="pointer-events-none absolute left-1/2 bottom-2 h-[155px] w-[210px] -translate-x-1/2 rounded-full border border-[#5BC9DF]/20 sm:h-[178px] sm:w-[238px]"
              style={{ transform: "rotateX(56deg) rotateZ(-36deg)" }}
            />
            <div
              className="pointer-events-none absolute left-1/2 bottom-4 h-[130px] w-[178px] -translate-x-1/2 rounded-full border border-[#F79C23]/18 sm:h-[148px] sm:w-[202px]"
              style={{ transform: "rotateX(56deg) rotateZ(-36deg)" }}
            />

            {/* Vertical alignment rails connecting the stack */}
            <div className="pointer-events-none absolute left-[36%] top-6 bottom-6 w-px bg-gradient-to-b from-[#5BC9DF]/35 via-[#389EC2]/20 to-[#F79C23]/35" />
            <div className="pointer-events-none absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-[#5BC9DF]/45 via-[#389EC2]/30 to-[#F79C23]/45" />
            <div className="pointer-events-none absolute left-[64%] top-6 bottom-6 w-px bg-gradient-to-b from-[#5BC9DF]/35 via-[#389EC2]/20 to-[#F79C23]/35" />

            {VERTIQO_LAYERS.map((layer, idx) => {
              const isSelected = selectedLayer?.id === layer.id;
              const tone = TONE_CLASSES[layer.tone];
              const topOffset = 18 + idx * 35;

              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-label={`Layer ${layer.num}: ${layer.title}`}
                  onClick={() => setSelectedId(layer.id)}
                  onMouseEnter={() => setSelectedId(layer.id)}
                  style={{
                    top: `${topOffset}px`,
                    zIndex: VERTIQO_LAYERS.length - idx,
                    transform: isSelected
                      ? "rotateX(56deg) rotateZ(-36deg) translate3d(8px, -8px, 16px) scale(1.05)"
                      : "rotateX(56deg) rotateZ(-36deg)",
                    borderColor: isSelected ? tone.planeStroke : "rgba(255, 255, 255, 0.2)",
                    backgroundColor: isSelected ? tone.planeFill : "rgba(11, 20, 36, 0.72)",
                    boxShadow: isSelected
                      ? `0 0 32px -4px ${tone.planeStroke}`
                      : "0 12px 26px -14px rgba(0, 0, 0, 0.85)",
                  }}
                  className="absolute left-1/2 h-[118px] w-[166px] -translate-x-1/2 cursor-pointer rounded-lg border backdrop-blur-[2px] transition-all duration-300 motion-reduce:transition-none sm:h-[134px] sm:w-[190px]"
                >
                  {renderPlaneArt(layer.id, isSelected, tone.planeStroke)}
                </button>
              );
            })}
          </div>

          <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            Click or hover any plane to inspect
          </span>
        </div>

        {/* Right: Architecture Overview / Selected Layer Detail Card */}
        <div className="flex flex-col justify-center">

          {/* Active Layer Detail Readout or Overall Architecture Overview */}
          {selectedLayer ? (
            <div
              key={selectedLayer.id}
              className="rounded-xl border border-white/12 bg-[#0B1420] p-4 animate-in fade-in-0 duration-200"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-lg border",
                      selectedTone.activeBorder,
                      selectedTone.bg,
                      selectedTone.text,
                    )}
                  >
                    <SelectedIcon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "block font-mono text-[10px] font-bold uppercase tracking-[0.14em]",
                        selectedTone.text,
                      )}
                    >
                      Layer {selectedLayer.num} · {selectedLayer.shortLabel}
                    </span>
                    <h3 className="truncate text-sm font-bold text-white">{selectedLayer.title}</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="shrink-0 cursor-pointer rounded-md border border-white/12 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-white/70 transition-colors hover:border-[#5BC9DF]/50 hover:text-[#5BC9DF]"
                >
                  Overview
                </button>
              </div>

              <p className="mt-2 font-mono text-[10.5px] text-white/55">
                Role: <span className="text-white/85">{selectedLayer.role}</span>
              </p>

              <p className="mt-2 text-xs leading-relaxed text-white/75">{selectedLayer.summary}</p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {selectedLayer.elements.map((el) => (
                  <span
                    key={el}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] text-white/85",
                      selectedTone.border,
                      "bg-white/[0.03]",
                    )}
                  >
                    <span className={cn("size-1 rounded-full", selectedTone.dot)} />
                    {el}
                  </span>
                ))}
              </div>

              <p className="mt-3 border-t border-white/8 pt-2.5 text-[11px] text-white/60">
                <span className={cn("font-mono font-semibold", selectedTone.text)}>
                  Connection:
                </span>{" "}
                {selectedLayer.connectionNote}
              </p>
            </div>
          ) : (
            <div
              key="overview"
              className="rounded-xl border border-white/12 bg-[#0B1420] p-4 animate-in fade-in-0 duration-200"
            >
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#5BC9DF]/45 bg-[#5BC9DF]/12 text-[#5BC9DF]">
                  <Layers className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5BC9DF]">
                    System Overview · 7 Connected Layers
                  </span>
                  <h3 className="truncate text-sm font-bold text-white">
                    Vertiqo Group Web Architecture
                  </h3>
                </div>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                Exploded view of how <span className="font-semibold text-white">vertiqogrp.com</span>{" "}
                layers its digital foundation, 6 core routes, reusable UI components, and FAA Part
                107 &amp; business guides into a responsive conversion journey.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {["01–03 Foundation & UI", "04–06 Training & Funnel", "07 Responsive Delivery"].map(
                  (pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#5BC9DF]/25 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/80"
                    >
                      <span className="size-1 rounded-full bg-[#5BC9DF]" />
                      {pillar}
                    </span>
                  ),
                )}
              </div>

              <p className="mt-3 border-t border-white/8 pt-2.5 font-mono text-[10.5px] text-white/50">
                Click or hover any plane on the left to inspect its role and connections.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
