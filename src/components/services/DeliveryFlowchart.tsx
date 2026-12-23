import { Compass, FileText, Layers, Rocket, Search, Target } from "lucide-react";
import { SystemWorkflowDiagram, type SystemWorkflowConfig } from "@/components/common/SystemWorkflowDiagram";

const SERVICES_WORKFLOW_CONFIG: SystemWorkflowConfig = {
  idPrefix: "sf",
  sectionId: "workflow",
  variant: "diamond",
  sharpCorners: true,
  eyebrow: "Closed-Loop Delivery",
  heading: "How ideas move from scope to ongoing growth",
  description:
    "Marketing sites launch in 2–4 weeks; custom apps and AI integrations progress via weekly milestones, reviews, and dependable post-launch maintenance.",
  layerLabels: ["01 · Discovery Intake", "02 · Delivery Pipeline & Sync Bus", "03 · Live Launch Core"],
  junctionLabels: ["SCOPE SYNC", "BUILD PIPE", "LAUNCH OPS"],
  inputs: [
    {
      id: "svc-in-call",
      title: "Discovery Call",
      meta: "Business goals & requirements",
      icon: FileText,
    },
    {
      id: "svc-in-scope",
      title: "Scope Roadmap",
      meta: "Custom timeline — no fixed tiers",
      icon: Target,
    },
    {
      id: "svc-in-stack",
      title: "Tech Stack",
      meta: "Web, Apps, Figma & AI",
      icon: Compass,
    },
  ],
  stages: [
    {
      id: "svc-stage-01",
      num: "01",
      title: "Discover",
      tag: "Goals & Scope",
      summary:
        "Every engagement starts with a discovery call to align on business objectives, feature scope, and timeline—no rigid fixed packages.",
      subprocesses: ["Discovery Call", "Scope Estimate"],
      metric: "Custom Proposal & Brief",
      icon: Search,
      tone: "blue",
    },
    {
      id: "svc-stage-02",
      num: "02",
      title: "Plan & Design",
      tag: "Wireframes & UI",
      summary:
        "We structure conversion-focused layouts, component systems, and clear interface flows you can inspect before development begins.",
      subprocesses: ["User Flows", "Figma Screens"],
      metric: "Figma Prototype",
      icon: Compass,
      tone: "blue",
    },
    {
      id: "svc-stage-03",
      num: "03",
      title: "Develop",
      tag: "Code & AI Build",
      summary:
        "Marketing websites typically ship in 2–4 weeks; custom web apps, stores, and AI automation advance through weekly milestones.",
      subprocesses: ["Full-Stack & AI", "Weekly QA"],
      metric: "Production Build",
      icon: Layers,
      tone: "orange",
    },
    {
      id: "svc-stage-04",
      num: "04",
      title: "Launch & Grow",
      tag: "SEO & Support",
      summary:
        "After go-live, we support ongoing updates, performance optimization, SEO reporting, and next-phase improvements.",
      subprocesses: ["Analytics Setup", "Maintenance"],
      metric: "Analytics & Support",
      icon: Rocket,
      tone: "orange",
    },
  ],
  output: {
    badge: "Final Output",
    title: "Production Product & Growth",
    convergedText: "All delivery phases converged",
    processingText: "Running delivery pipeline...",
    ctas: [
      { label: "Start a Project", to: "/contact", variant: "primary" },
      { label: "View Projects", to: "/projects", variant: "yellow" },
    ],
  },
};

/**
 * Multi-Layer System Delivery Architecture for /services (#workflow).
 */
export function DeliveryFlowchart() {
  return <SystemWorkflowDiagram config={SERVICES_WORKFLOW_CONFIG} className="pt-0 md:pt-0 lg:pt-20" />;
}
