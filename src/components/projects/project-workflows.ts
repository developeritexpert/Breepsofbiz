/**
 * Generic lifecycle stages and compatibility re-exports from centralized src/data/projects.ts.
 */
export interface LifecycleStage {
  num: string;
  title: string;
  summary: string;
  inputs: string;
  outputs: string;
  tone: "blue" | "cyan" | "orange";
}

export const PROJECT_LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    num: "01",
    title: "Discovery & Scope",
    summary: "Align on business goals, user journeys, and technical constraints.",
    inputs: "Client brief · User goals",
    outputs: "Project roadmap · Spec",
    tone: "blue",
  },
  {
    num: "02",
    title: "System Architecture",
    summary: "Map data flows, integrations, and component boundaries.",
    inputs: "Feature spec · Stack",
    outputs: "Data & API blueprint",
    tone: "cyan",
  },
  {
    num: "03",
    title: "Design & Prototype",
    summary: "Craft responsive layouts, typography, and interactive flows.",
    inputs: "Wireframes · Brand kit",
    outputs: "Figma UI system",
    tone: "orange",
  },
  {
    num: "04",
    title: "Build & Integrate",
    summary: "Develop frontend, APIs, databases, and AI automation pipelines.",
    inputs: "UI specs · API contracts",
    outputs: "Production codebase",
    tone: "cyan",
  },
  {
    num: "05",
    title: "QA & Launch",
    summary: "Verify performance, accessibility, and deploy with monitoring.",
    inputs: "Test suite · CI/CD",
    outputs: "Live digital product",
    tone: "orange",
  },
];

export type {
  ProjectBlueprint,
  ProjectWorkflowStep,
} from "@/data/projects";
export { getProjectBlueprint } from "@/data/projects";
