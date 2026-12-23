import { Compass, Layers, Lightbulb, Rocket, ShieldAlert, Target, Wrench } from "lucide-react";

import {
  SystemWorkflowDiagram,
  type SystemWorkflowConfig,
} from "@/components/common/SystemWorkflowDiagram";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceIntro({ service }: { service: ServiceDetailData }) {
  const stackPreview = service.technologies.slice(0, 3).join(" · ");
  const [h1, h2, h3] = service.heroHighlights;

  const workflowConfig: SystemWorkflowConfig = {
    idPrefix: `svc-${service.slug}`,
    sectionId: "service-overview",
    desktopBreakpoint: "3xl",
    eyebrow: "01 · Service Introduction & Architecture",
    heading: `Understanding ${service.title}.`,
    description: service.shortDescription,
    layerLabels: [
      "01 · Context Inputs",
      "02 · Architecture & Problem-Solution Bus",
      "03 · Target Outcome",
    ],
    junctionLabels: ["CONTEXT", "SOLUTION PIPE", "OUTCOME"],
    inputs: [
      {
        id: "svc-in-goal",
        title: service.categoryName,
        meta: h1,
        icon: Target,
      },
      {
        id: "svc-in-stack",
        title: "Core Stack",
        meta: stackPreview || "Modern Production Tools",
        icon: Layers,
      },
      {
        id: "svc-in-scope",
        title: "Delivery Guardrail",
        meta: h2,
        icon: Compass,
      },
    ],
    stages: [
      {
        id: "svc-intro-what",
        num: "01",
        title: "What It Is",
        tag: "Foundation",
        summary: service.introduction.whatItIs,
        subprocesses: [service.technologies[0] ?? "Core Architecture", service.technologies[1] ?? "Clean Integrations"],
        metric: "System Spec",
        icon: Lightbulb,
        tone: "blue",
      },
      {
        id: "svc-intro-problem",
        num: "02",
        title: "The Problem It Solves",
        tag: "Friction Audit",
        summary: service.introduction.problemSolved,
        subprocesses: [h1, "Manual Gaps"],
        metric: "Root Diagnosis",
        icon: ShieldAlert,
        tone: "blue",
      },
      {
        id: "svc-intro-why",
        num: "03",
        title: "Why Businesses Need It",
        tag: "Business Impact",
        summary: service.introduction.whyBusinessesNeedIt,
        subprocesses: [h2, "Scalable Ops"],
        metric: "Measurable ROI",
        icon: Target,
        tone: "orange",
      },
      {
        id: "svc-intro-how",
        num: "04",
        title: "How Breep Sofbiz Helps",
        tag: "Execution",
        summary: service.introduction.howBreepHelps,
        subprocesses: [h3, "Verified QA"],
        metric: "Live Delivery",
        icon: Wrench,
        tone: "orange",
      },
    ],
    output: {
      badge: "Service Outcome",
      title: service.title,
      convergedText: "All architecture pillars converged",
      processingText: "Mapping service architecture...",
      ctas: [
        { label: "Discuss Your Project", to: "/contact", variant: "primary" },
        { label: "View Projects", to: "/projects", variant: "yellow" },
      ],
    },
  };

  return (
    <SystemWorkflowDiagram
      config={workflowConfig}
      className="border-b border-border/70 py-14 md:py-20 [&>div]:border-t-0 [&>div]:pt-0"
    />
  );
}
