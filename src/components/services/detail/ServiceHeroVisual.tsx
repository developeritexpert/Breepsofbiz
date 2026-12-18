import {
  Activity,
  Bot,
  Check,
  Cloud,
  Cpu,
  Layers,
  LineChart,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";

import { getTechBadgeInfo } from "@/data/services/servicesIndex";
import type { ServiceDetailData, ServiceHeroVisualVariant } from "@/data/services/types";

interface VisualMeta {
  tag: string;
  image: string;
  nodes: readonly [string, string, string];
  icon: typeof Bot;
  accent: string;
}

const variantMeta: Record<ServiceHeroVisualVariant, VisualMeta> = {
  "ai-workflow": {
    tag: "Automation Pipeline",
    image: "/images/services/ai-workflow.jpg",
    nodes: ["Event Trigger", "AI Routing & Logic", "Synced Systems"],
    icon: Workflow,
    accent: "#5BC9DF",
  },
  "ai-chat": {
    tag: "Conversational AI",
    image: "/images/services/ai-chat.jpg",
    nodes: ["User Query", "Intent & Context", "Verified Reply"],
    icon: MessageSquare,
    accent: "#5BC9DF",
  },
  "ai-agent": {
    tag: "Autonomous Agent Loop",
    image: "/images/services/ai-agent.jpg",
    nodes: ["Goal Planning", "Tool Execution", "Audit & Guardrails"],
    icon: Bot,
    accent: "#F79C23",
  },
  "ai-voice": {
    tag: "Voice Pipeline",
    image: "/images/services/ai-voice.jpg",
    nodes: ["Speech Stream", "Low-Latency LLM", "CRM Call Summary"],
    icon: Activity,
    accent: "#5BC9DF",
  },
  "ai-rag": {
    tag: "Knowledge Retrieval",
    image: "/images/services/ai-rag.jpg",
    nodes: ["Indexed Docs", "Vector + Hybrid Search", "Cited Answer"],
    icon: Layers,
    accent: "#389EC2",
  },
  "web-platform": {
    tag: "Web Architecture",
    image: "/images/services/web-platform.jpg",
    nodes: ["Design System UI", "API & State Core", "Edge Delivery"],
    icon: Layers,
    accent: "#389EC2",
  },
  "web-commerce": {
    tag: "Commerce Engine",
    image: "/images/services/web-commerce.jpg",
    nodes: ["Storefront UX", "Checkout & Inventory", "Order Sync"],
    icon: ShieldCheck,
    accent: "#F79C23",
  },
  "web-mobile": {
    tag: "Mobile & App Stack",
    image: "/images/services/web-mobile.jpg",
    nodes: ["Responsive Client", "Offline & Push Sync", "Cloud Backend"],
    icon: Smartphone,
    accent: "#389EC2",
  },
  "cloud-infra": {
    tag: "Cloud Infrastructure",
    image: "/images/services/cloud-infra.jpg",
    nodes: ["Compute & Containers", "Automated CI/CD", "Live Telemetry"],
    icon: Cloud,
    accent: "#5BC9DF",
  },
  "cloud-integration": {
    tag: "System Integration Bus",
    image: "/images/services/cloud-integration.jpg",
    nodes: ["Source Platforms", "Transform & Queue", "Unified Records"],
    icon: Workflow,
    accent: "#389EC2",
  },
  "marketing-seo": {
    tag: "Search Visibility",
    image: "/images/services/marketing-seo.jpg",
    nodes: ["Technical Crawl", "Content Authority", "Qualified Traffic"],
    icon: LineChart,
    accent: "#F79C23",
  },
  "marketing-growth": {
    tag: "Conversion System",
    image: "/images/services/marketing-growth.jpg",
    nodes: ["Targeted Reach", "Landing Experience", "Measured Pipeline"],
    icon: LineChart,
    accent: "#F79C23",
  },
};

export function ServiceHeroVisual({ service }: { service: ServiceDetailData }) {
  const meta = variantMeta[service.heroVisual];
  const Icon = meta.icon;

  return (
    <div
      data-gsap-reveal
      className="group relative min-w-0 rounded-2xl border border-white/12 bg-[#0B1420]/90 p-4 text-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)] max-[767px]:rounded-[12px] sm:p-5"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/15 bg-white/[0.06]"
            style={{ color: meta.accent }}
          >
            <Icon className="size-4" />
          </span>
          <div className="min-w-0">
            <span className="block truncate font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
              {meta.tag}
            </span>
            <span className="block truncate text-xs font-semibold text-white">
              {service.title}
            </span>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[10px] font-semibold">
          <span className="text-gradient">Digital Stack</span>
        </span>
      </div>

      {/* Bespoke digital technology artwork related to the opened service */}
      <div className="relative mt-3.5 aspect-[16/9] overflow-hidden rounded-xl border border-white/12 bg-[#070d16]">
        <img
          src={meta.image}
          alt={`${service.title} digital architecture illustration`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070d16]/90 via-[#070d16]/15 to-transparent"
        />

        {/* Compact 3-stage architecture overlay at bottom of visual (sm: >=480px) */}
        <div className="absolute inset-x-2.5 bottom-2.5 hidden grid-cols-3 gap-2 sm:grid">
          {meta.nodes.map((node, index) => (
            <div
              key={node}
              className="rounded-lg border border-white/12 bg-[#070d16]/85 px-2.5 py-1.5 backdrop-blur-md"
            >
              <span
                className="block font-mono text-[9px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: meta.accent }}
              >
                0{index + 1}
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-medium text-white/90">
                {node}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile (<480px) 3-stage architecture summary below artwork to avoid clipping */}
      <div className="mt-2.5 grid gap-1.5 sm:hidden">
        {meta.nodes.map((node, index) => (
          <div
            key={node}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5"
          >
            <span
              className="font-mono text-[10px] font-semibold"
              style={{ color: meta.accent }}
            >
              0{index + 1}
            </span>
            <span className="text-[11px] font-medium text-white/90">{node}</span>
          </div>
        ))}
      </div>

      {/* Service-specific Tech Stack images */}
      <div className="mt-3.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
            <Cpu className="size-3 text-[#5BC9DF]" />
            Tech Used for {service.title}
          </span>
          <span className="font-mono text-[10px] text-white/45">
            {service.technologies.length} Core Tools
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-2">
          {service.technologies.map((techName) => {
            const info = getTechBadgeInfo(techName);
            return (
              <div
                key={techName}
                className="flex items-center gap-2 rounded-lg border border-white/12 bg-[#070d16]/80 px-2.5 py-1.5 transition-colors hover:border-[#5BC9DF]/45"
              >
                {info.icon ? (
                  <img
                    src={info.icon}
                    alt={`${info.name} logo`}
                    className="size-4 shrink-0 object-contain"
                  />
                ) : (
                  <span className="grid size-4 shrink-0 place-items-center rounded bg-[#389EC2]/20 font-mono text-[9px] font-bold text-[#5BC9DF]">
                    {info.shortCode}
                  </span>
                )}
                <span className="text-[11px] font-medium text-white/90">
                  {info.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Key deliverables strip */}
      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 px-1">
        {service.heroHighlights.map((highlight) => (
          <div
            key={highlight}
            className="flex items-center gap-1.5 text-[11px] text-white/80"
          >
            <span
              className="grid size-3.5 shrink-0 place-items-center rounded-full bg-white/10"
              style={{ color: meta.accent }}
            >
              <Check className="size-2.5" />
            </span>
            <span>{highlight}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
