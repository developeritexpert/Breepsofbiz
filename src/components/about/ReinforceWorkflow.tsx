import { Code2, Compass, FileText, GraduationCap, Layers, Sparkles, Target } from "lucide-react";
import { SystemWorkflowDiagram, type SystemWorkflowConfig } from "@/components/common/SystemWorkflowDiagram";

const ABOUT_WORKFLOW_CONFIG: SystemWorkflowConfig = {
  idPrefix: "rw",
  sectionId: "operating-model",
  eyebrow: "Multi-Layer System Architecture",
  heading: "How our studio and academy reinforce each other",
  description:
    "An interconnected system where client briefs, engineering, mentorship, and live deployments continuously reinforce each other.",
  layerLabels: ["01 · Input Layer", "02 · Processing & Integration Bus", "03 · Output Core"],
  junctionLabels: ["SPEC SYNC", "BUILD PIPE", "TELEMETRY"],
  inputs: [
    {
      id: "input-brief",
      title: "Client Brief",
      meta: "Business & product scope",
      icon: FileText,
    },
    {
      id: "input-goals",
      title: "User Goals",
      meta: "UX & learner outcomes",
      icon: Target,
    },
    {
      id: "input-scope",
      title: "Tech Scope",
      meta: "Web, AI, Design & Cloud",
      icon: Compass,
    },
  ],
  stages: [
    {
      id: "stage-01",
      num: "01",
      title: "Studio Discovery & Scoping",
      tag: "Goals & Scope",
      summary: "Align business objectives, interface architecture, and timelines before engineering starts.",
      subprocesses: ["Scope Audit", "Briefing"],
      metric: "Technical Brief",
      icon: Layers,
      tone: "blue",
    },
    {
      id: "stage-02",
      num: "02",
      title: "Product Engineering & AI",
      tag: "Build & Systems",
      summary: "Senior builders ship React, Node.js, PHP apps, Figma systems, and AI workflows.",
      subprocesses: ["System Flow", "UI Tokens"],
      metric: "Production Build",
      icon: Code2,
      tone: "blue",
    },
    {
      id: "stage-03",
      num: "03",
      title: "Practitioner-Led Academy",
      tag: "Mentorship & QA",
      summary: "Studio practitioners bring live production workflows directly into our 11 courses.",
      subprocesses: ["Core Modules", "Code Reviews"],
      metric: "11 Career Tracks",
      icon: GraduationCap,
      tone: "orange",
    },
    {
      id: "stage-04",
      num: "04",
      title: "Applied Projects & Growth",
      tag: "Deploy & Scale",
      summary: "Learners ship real portfolios while client systems gain SEO, analytics, and support.",
      subprocesses: ["Capstone Deploy", "Analytics"],
      metric: "Live Outcomes",
      icon: Sparkles,
      tone: "orange",
    },
  ],
  output: {
    badge: "Final Output",
    title: "Studio Products & Career Talent",
    convergedText: "All stages converged",
    processingText: "Processing ecosystem...",
    ctas: [
      { label: "Explore Services", to: "/", hash: "services", variant: "primary" },
      { label: "Explore Courses", to: "/courses", variant: "yellow" },
    ],
  },
};

/**
 * Multi-Layer System Architecture Visualization for the About page (#operating-model).
 */
export function ReinforceWorkflow() {
  return <SystemWorkflowDiagram config={ABOUT_WORKFLOW_CONFIG} />;
}
