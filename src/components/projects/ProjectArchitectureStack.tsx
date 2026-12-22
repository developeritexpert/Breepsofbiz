import { memo, useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Compass,
  Globe,
  Layers,
  LayoutGrid,
  MousePointerClick,
  Server,
  Smartphone,
  Target,
} from "lucide-react";
import type {
  ProjectArchitectureConfig,
  ProjectStackLayer,
} from "@/data/projects";
import { cn } from "@/lib/utils";

const LAYER_ICONS: Record<ProjectStackLayer["artVariant"], typeof Server> = {
  viewport: Smartphone,
  funnel: Target,
  network: MousePointerClick,
  modules: BookOpen,
  ui: LayoutGrid,
  sitemap: Compass,
  foundation: Server,
};

const TONE_CLASSES: Record<
  ProjectStackLayer["tone"],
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
    planeStroke: "rgba(91, 201, 223, 0.9)",
    planeFill: "rgba(18, 44, 66, 0.92)",
  },
  teal: {
    border: "border-[#389EC2]/35",
    activeBorder: "border-[#389EC2]",
    text: "text-[#389EC2]",
    bg: "bg-[#389EC2]/14",
    dot: "bg-[#389EC2]",
    planeStroke: "rgba(56, 158, 194, 0.9)",
    planeFill: "rgba(15, 38, 58, 0.92)",
  },
  orange: {
    border: "border-[#F79C23]/35",
    activeBorder: "border-[#F79C23]",
    text: "text-[#F79C23]",
    bg: "bg-[#F79C23]/12",
    dot: "bg-[#F79C23]",
    planeStroke: "rgba(247, 156, 35, 0.92)",
    planeFill: "rgba(44, 30, 18, 0.92)",
  },
};

const BASE_TRANSFORM = "rotateX(56deg) rotateZ(-36deg)";
const ACTIVE_TRANSFORM =
  "rotateX(56deg) rotateZ(-36deg) translate3d(8px, -8px, 14px) scale(1.04)";

function renderPlaneArt(
  variant: ProjectStackLayer["artVariant"],
  isSelected: boolean,
  stroke: string,
) {
  const accentBorder = isSelected ? stroke : "rgba(255,255,255,0.2)";

  switch (variant) {
    case "viewport":
      return (
        <div className="relative flex h-full w-full items-center justify-between gap-1.5 p-2.5">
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

    case "funnel":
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
            <span className="size-2.5 rounded-full bg-[#F79C23]" />
          </div>
        </div>
      );

    case "network":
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

    case "modules":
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

    case "ui":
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

    case "sitemap":
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-1.5 p-2.5">
          {[
            "bg-[#389EC2]/30",
            "bg-[#5BC9DF]/25",
            "bg-[#F79C23]/28",
            "bg-white/12",
            "bg-[#389EC2]/25",
            "bg-white/14",
          ].map((bg, idx) => (
            <div
              key={idx}
              className={cn("flex flex-col justify-between rounded-xs border border-white/18 p-1", bg)}
              style={isSelected && idx < 3 ? { borderColor: stroke } : undefined}
            >
              <span className="h-1 w-2/3 rounded-full bg-white/45" />
              <span className="h-1 w-full rounded-full bg-white/15" />
            </div>
          ))}
        </div>
      );

    case "foundation":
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

interface ArchitecturePlaneProps {
  layer: ProjectStackLayer;
  idx: number;
  total: number;
  topOffset: number;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const ArchitecturePlane = memo(function ArchitecturePlane({
  layer,
  idx,
  total,
  topOffset,
  isSelected,
  onSelect,
}: ArchitecturePlaneProps) {
  const tone = TONE_CLASSES[layer.tone];

  return (
    <button
      type="button"
      aria-label={`Layer ${layer.num}: ${layer.title}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(layer.id)}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onSelect(layer.id);
      }}
      style={{
        top: `${topOffset}px`,
        zIndex: total - idx,
        transform: isSelected ? ACTIVE_TRANSFORM : BASE_TRANSFORM,
        borderColor: isSelected ? tone.planeStroke : "rgba(255, 255, 255, 0.2)",
        backgroundColor: isSelected ? tone.planeFill : "rgba(11, 20, 36, 0.88)",
        boxShadow: isSelected
          ? `0 0 22px -4px ${tone.planeStroke}`
          : "0 8px 18px -12px rgba(0, 0, 0, 0.8)",
      }}
      className="absolute left-1/2 h-[116px] w-[164px] -translate-x-1/2 cursor-pointer rounded-lg border will-change-transform transition-transform duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF] motion-reduce:transition-none sm:h-[130px] sm:w-[186px]"
    >
      {renderPlaneArt(layer.artVariant, isSelected, tone.planeStroke)}
    </button>
  );
});

/**
 * Globally reusable, performance-optimized exploded 3D Architecture Explorer
 * supporting any number of layers across all project types.
 */
export function ProjectArchitectureStack({
  config,
}: {
  config: ProjectArchitectureConfig;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(null);
    setMobileExpandedId(null);
  }, [config.id]);

  const handleSelect = useCallback((id: string) => {
    setSelectedId((prev) => (prev === id ? prev : id));
  }, []);

  const selectedLayer = useMemo(
    () =>
      selectedId
        ? (config.layers.find((l) => l.id === selectedId) ?? null)
        : null,
    [config.layers, selectedId],
  );

  const SelectedIcon = selectedLayer
    ? LAYER_ICONS[selectedLayer.artVariant]
    : Layers;
  const selectedTone = selectedLayer
    ? TONE_CLASSES[selectedLayer.tone]
    : TONE_CLASSES.cyan;

  const mobileLayers = useMemo(
    () =>
      [...config.layers].sort(
        (a, b) => Number.parseInt(a.num, 10) - Number.parseInt(b.num, 10),
      ),
    [config.layers],
  );

  const layerCount = config.layers.length;
  const stepPx = layerCount <= 4 ? 46 : layerCount <= 6 ? 38 : 34;
  const stackHeightPx = Math.max(240, 138 + Math.max(0, layerCount - 1) * stepPx);

  return (
    <div className="relative z-10 mt-4 md:mt-6 lg:mt-7">
      <div className="hidden flex-wrap items-center justify-between gap-2 md:mb-4 md:flex">
        <div className="flex min-w-0 items-center gap-2">
          <Layers className="size-4 shrink-0 text-[#5BC9DF]" aria-hidden="true" />
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
            {config.heading}
          </span>
          <span className="font-mono text-[10.5px] text-white/50 lg:hidden">
            · {layerCount} Layers
          </span>
        </div>
        {config.liveUrl && (
          <a
            href={config.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/80 transition-colors hover:border-[#5BC9DF]/60 hover:text-[#5BC9DF]"
          >
            <Globe className="size-3 shrink-0 text-[#5BC9DF]" aria-hidden="true" />
            {config.domain}
          </a>
        )}
      </div>

      {/* Mobile & Tablet (< lg): Compact Expandable Architecture Rows (ascending 01..N, one open at a time) */}
      <div className="divide-y divide-white/10 border-y border-white/10 lg:hidden">
        {mobileLayers.map((layer) => {
          const isOpen = mobileExpandedId === layer.id;
          const tone = TONE_CLASSES[layer.tone];
          const inlineItems = [
            ...layer.components,
            ...(layer.technologies ?? []),
          ];

          return (
            <div key={layer.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() =>
                  setMobileExpandedId((prev) =>
                    prev === layer.id ? null : layer.id,
                  )
                }
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF]"
              >
                <span className="flex min-w-0 items-baseline gap-2.5">
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[11px] font-bold",
                      tone.text,
                    )}
                  >
                    {layer.num}
                  </span>
                  <span className="break-words text-[13px] font-semibold leading-snug text-white">
                    {layer.title}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-white/50 transition-transform duration-150",
                    isOpen && "rotate-180 text-[#5BC9DF]",
                  )}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-3.5 pl-7 pr-1">
                  <p className="text-[12.5px] leading-relaxed text-white/75">
                    {layer.summary}
                  </p>
                  {inlineItems.length > 0 && (
                    <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[#5BC9DF]/85">
                      {inlineItems.join(" · ")}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop (lg+): Existing Interactive Exploded 3D Architecture Explorer (unchanged) */}
      <div className="hidden items-stretch gap-6 rounded-2xl border border-white/10 bg-[#060B12] p-6 lg:grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative flex flex-col items-center justify-between overflow-hidden rounded-xl border border-white/8 bg-[#04080E] p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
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
                "radial-gradient(65% 58% at 50% 52%, rgba(56, 158, 194, 0.16), transparent 72%)",
            }}
          />

          {/* Top live layer indicator */}
          <div className="relative z-10 flex w-full items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#08101C] px-2.5 py-1">
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  selectedLayer ? selectedTone.dot : "bg-[#5BC9DF]",
                )}
              />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                {selectedLayer
                  ? `Layer ${selectedLayer.num} · ${selectedLayer.title}`
                  : `${layerCount}-Layer Component Stack`}
              </span>
            </div>
          </div>

          {/* Dynamic-height 3D Stack */}
          <div
            className="relative my-3 w-[230px] sm:w-[270px]"
            style={{ perspective: "1100px", height: `${stackHeightPx}px` }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-2 h-[145px] w-[200px] -translate-x-1/2 rounded-full border border-[#5BC9DF]/20 sm:h-[168px] sm:w-[228px]"
              style={{ transform: BASE_TRANSFORM }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 bottom-4 h-[122px] w-[170px] -translate-x-1/2 rounded-full border border-[#F79C23]/18 sm:h-[140px] sm:w-[192px]"
              style={{ transform: BASE_TRANSFORM }}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[36%] top-5 bottom-5 w-px bg-gradient-to-b from-[#5BC9DF]/35 via-[#389EC2]/20 to-[#F79C23]/35"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-3 bottom-3 w-px -translate-x-1/2 bg-gradient-to-b from-[#5BC9DF]/45 via-[#389EC2]/30 to-[#F79C23]/45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[64%] top-5 bottom-5 w-px bg-gradient-to-b from-[#5BC9DF]/35 via-[#389EC2]/20 to-[#F79C23]/35"
            />

            {config.layers.map((layer, idx) => (
              <ArchitecturePlane
                key={layer.id}
                layer={layer}
                idx={idx}
                total={layerCount}
                topOffset={14 + idx * stepPx}
                isSelected={selectedLayer?.id === layer.id}
                onSelect={handleSelect}
              />
            ))}
          </div>

          {/* Touch & keyboard friendly quick-select layer strip */}
          <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-2.5">
            <div className="flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className={cn(
                  "cursor-pointer rounded-md border px-2 py-1 font-mono text-[10px] transition-colors",
                  selectedId === null
                    ? "border-[#5BC9DF] bg-[#5BC9DF]/15 text-[#5BC9DF]"
                    : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white",
                )}
              >
                All
              </button>
              {config.layers.map((layer) => {
                const active = selectedLayer?.id === layer.id;
                const tone = TONE_CLASSES[layer.tone];
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => handleSelect(layer.id)}
                    aria-label={`Inspect Layer ${layer.num}: ${layer.title}`}
                    className={cn(
                      "cursor-pointer rounded-md border px-2 py-1 font-mono text-[10px] transition-colors",
                      active
                        ? cn(tone.activeBorder, tone.bg, tone.text)
                        : "border-white/12 bg-white/[0.03] text-white/65 hover:border-white/25 hover:text-white",
                    )}
                  >
                    {layer.num}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-white/45">
              Hover or tap layer
            </span>
          </div>
        </div>

        {/* Right / Bottom: Architecture Overview / Selected Layer Detail Card (updates in-place without remounting) */}
        <div className="flex min-w-0 flex-col justify-center">
          <div className="rounded-xl border border-white/12 bg-[#0B1420] p-3.5 sm:p-5">
            {selectedLayer ? (
              <>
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
                      <h3 className="truncate text-sm font-bold text-white">
                        {selectedLayer.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="shrink-0 cursor-pointer rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/75 transition-colors hover:border-[#5BC9DF]/50 hover:text-[#5BC9DF]"
                  >
                    Overview
                  </button>
                </div>

                <p className="mt-2.5 font-mono text-[10.5px] text-white/55">
                  Role: <span className="text-white/90">{selectedLayer.role}</span>
                </p>

                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {selectedLayer.summary}
                </p>

                {selectedLayer.responsibilities && selectedLayer.responsibilities.length > 0 && (
                  <div className="mt-3">
                    <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Responsibilities
                    </span>
                    <ul className="space-y-1 text-[11px] text-white/75">
                      {selectedLayer.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-1.5">
                          <span className={cn("mt-1.5 size-1 shrink-0 rounded-full", selectedTone.dot)} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-3">
                  <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Key Components
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedLayer.components.map((comp) => (
                      <span
                        key={comp}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10px] text-white/85",
                          selectedTone.border,
                          "bg-white/[0.03]",
                        )}
                      >
                        <span className={cn("size-1 rounded-full", selectedTone.dot)} />
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedLayer.technologies && selectedLayer.technologies.length > 0 && (
                  <div className="mt-3">
                    <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      Technologies
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedLayer.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="mt-3 border-t border-white/8 pt-2.5 text-[11px] text-white/60">
                  <span className={cn("font-mono font-semibold", selectedTone.text)}>
                    Connection:
                  </span>{" "}
                  {selectedLayer.connectionNote}
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-[#5BC9DF]/45 bg-[#5BC9DF]/12 text-[#5BC9DF]">
                    <Layers className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#5BC9DF]">
                      System Overview · {layerCount} Connected Layers
                    </span>
                    <h3 className="truncate text-sm font-bold text-white">
                      {config.overviewTitle}
                    </h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-white/75">
                  {config.overviewSummary}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {config.pillars.map((pillar) => (
                    <span
                      key={pillar}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#5BC9DF]/25 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-white/80"
                    >
                      <span className="size-1 rounded-full bg-[#5BC9DF]" />
                      {pillar}
                    </span>
                  ))}
                </div>

                <p className="mt-3 border-t border-white/8 pt-2.5 font-mono text-[10.5px] text-white/50">
                  Hover or tap any 3D plane or layer number on the left to inspect its components and connections.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
