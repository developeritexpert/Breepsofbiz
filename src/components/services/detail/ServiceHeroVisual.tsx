import { Activity, Bot, Check, Cloud, Layers, LineChart, MessageSquare, ShieldCheck, Smartphone, Workflow } from "lucide-react";

import type { ServiceDetailData, ServiceHeroVisualVariant } from "@/data/services/types";

interface VisualMeta {
  tag: string;
  nodes: readonly [string, string, string];
  icon: typeof Bot;
  accent: string;
}

const variantMeta: Record<ServiceHeroVisualVariant, VisualMeta> = {
  "ai-workflow": {
    tag: "Automation Pipeline",
    nodes: ["Event Trigger", "AI Routing & Logic", "Synced Systems"],
    icon: Workflow,
    accent: "#5BC9DF",
  },
  "ai-chat": {
    tag: "Conversational AI",
    nodes: ["User Query", "Intent & Context", "Verified Reply"],
    icon: MessageSquare,
    accent: "#5BC9DF",
  },
  "ai-agent": {
    tag: "Autonomous Agent Loop",
    nodes: ["Goal Planning", "Tool Execution", "Audit & Guardrails"],
    icon: Bot,
    accent: "#F79C23",
  },
  "ai-voice": {
    tag: "Voice Pipeline",
    nodes: ["Speech Stream", "Low-Latency LLM", "CRM Call Summary"],
    icon: Activity,
    accent: "#5BC9DF",
  },
  "ai-rag": {
    tag: "Knowledge Retrieval",
    nodes: ["Indexed Docs", "Vector + Hybrid Search", "Cited Answer"],
    icon: Layers,
    accent: "#389EC2",
  },
  "web-platform": {
    tag: "Web Architecture",
    nodes: ["Design System UI", "API & State Core", "Edge Delivery"],
    icon: Layers,
    accent: "#389EC2",
  },
  "web-commerce": {
    tag: "Commerce Engine",
    nodes: ["Storefront UX", "Checkout & Inventory", "Order Sync"],
    icon: ShieldCheck,
    accent: "#F79C23",
  },
  "web-mobile": {
    tag: "Mobile & App Stack",
    nodes: ["Responsive Client", "Offline & Push Sync", "Cloud Backend"],
    icon: Smartphone,
    accent: "#389EC2",
  },
  "cloud-infra": {
    tag: "Cloud Infrastructure",
    nodes: ["Compute & Containers", "Automated CI/CD", "Live Telemetry"],
    icon: Cloud,
    accent: "#5BC9DF",
  },
  "cloud-integration": {
    tag: "System Integration Bus",
    nodes: ["Source Platforms", "Transform & Queue", "Unified Records"],
    icon: Workflow,
    accent: "#389EC2",
  },
  "marketing-seo": {
    tag: "Search Visibility",
    nodes: ["Technical Crawl", "Content Authority", "Qualified Traffic"],
    icon: LineChart,
    accent: "#F79C23",
  },
  "marketing-growth": {
    tag: "Conversion System",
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
      className="relative min-w-0 rounded-2xl border border-[#DDE3E9] bg-[#0D141A] p-5 text-white shadow-soft max-[767px]:rounded-[12px] sm:p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className="grid size-8 place-items-center rounded-lg border border-white/15 bg-white/[0.06]"
            style={{ color: meta.accent }}
          >
            <Icon className="size-4" />
          </span>
          <div>
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
              {meta.tag}
            </span>
            <span className="block text-xs font-semibold text-white">
              {service.title}
            </span>
          </div>
        </div>
        <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#5BC9DF]">
          Blueprint
        </span>
      </div>

      {/* 3-stage connected blueprint */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {meta.nodes.map((node, index) => (
          <div
            key={node}
            className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
          >
            <span
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
              style={{ color: meta.accent }}
            >
              0{index + 1}
            </span>
            <p className="mt-1 text-xs font-semibold leading-snug text-white">
              {node}
            </p>
          </div>
        ))}
      </div>

      {/* Service highlights */}
      <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-4">
        <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-white/50">
          Key Focus Areas
        </span>
        {service.heroHighlights.map((highlight) => (
          <div key={highlight} className="flex items-start gap-2 text-xs text-white/85">
            <span
              className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-white/10"
              style={{ color: meta.accent }}
            >
              <Check className="size-2.5" />
            </span>
            <span className="leading-snug">{highlight}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
