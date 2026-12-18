import {
  Bot,
  CloudCog,
  Code2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import aiLogo from "@/assets/imgs/tech/ai.svg";
import analyticsLogo from "@/assets/imgs/tech/google-analytics.svg";
import awsLogo from "@/assets/imgs/tech/aws.svg";
import azureLogo from "@/assets/imgs/tech/azure.svg";
import cssLogo from "@/assets/imgs/tech/css.svg";
import dockerLogo from "@/assets/imgs/tech/docker.svg";
import figmaLogo from "@/assets/imgs/tech/figma.svg";
import gcpLogo from "@/assets/imgs/tech/gcp.svg";
import githubActionsLogo from "@/assets/imgs/tech/github-actions.svg";
import htmlLogo from "@/assets/imgs/tech/html.svg";
import jsLogo from "@/assets/imgs/tech/javascript.svg";
import mailchimpLogo from "@/assets/imgs/tech/mailchimp.svg";
import metaLogo from "@/assets/imgs/tech/meta.svg";
import mlLogo from "@/assets/imgs/tech/machine-learning.svg";
import mongodbLogo from "@/assets/imgs/tech/mongodb.svg";
import n8nLogo from "@/assets/imgs/tech/n8n.svg";
import nextLogo from "@/assets/imgs/tech/nextjs.svg";
import nodeLogo from "@/assets/imgs/tech/nodejs.svg";
import phpLogo from "@/assets/imgs/tech/php.svg";
import pineconeLogo from "@/assets/imgs/tech/pinecone.svg";
import postgresqlLogo from "@/assets/imgs/tech/postgresql.svg";
import pythonLogo from "@/assets/imgs/tech/python.svg";
import reactLogo from "@/assets/imgs/tech/react.svg";
import redisLogo from "@/assets/imgs/tech/redis.svg";
import seoLogo from "@/assets/imgs/tech/seo.svg";
import shopifyLogo from "@/assets/imgs/tech/shopify.svg";
import tsLogo from "@/assets/imgs/tech/typescript.svg";
import wpLogo from "@/assets/imgs/tech/wordpress.svg";

import { aiServices } from "./aiServices";
import { cloudServices } from "./cloudServices";
import { marketingServices } from "./marketingServices";
import { webServices } from "./webServices";
import type {
  ServiceCategoryId,
  ServiceCategoryMeta,
  ServiceDetailData,
} from "./types";

export interface ServiceCategoryEntry extends ServiceCategoryMeta {
  icon: LucideIcon;
  tone: "cyan" | "blue" | "orange";
  services: ServiceDetailData[];
}

export const serviceCategories: ServiceCategoryEntry[] = [
  {
    id: "ai",
    num: "01",
    anchorId: "ai-solutions-automation",
    legacyHashIds: ["ai-integration"],
    name: "AI Solutions & Business Automation",
    shortTitle: "AI & Automation",
    shortDescription:
      "Build smarter business operations with practical AI applications, intelligent assistants and automated workflows.",
    icon: Bot,
    tone: "cyan",
    services: aiServices,
  },
  {
    id: "web",
    num: "02",
    anchorId: "website-application-development",
    legacyHashIds: ["web-development", "web-designing"],
    name: "Website & Application Development",
    shortTitle: "Web & Apps",
    shortDescription:
      "Create fast, modern and scalable digital platforms designed around business requirements and customer experiences.",
    icon: Code2,
    tone: "blue",
    services: webServices,
  },
  {
    id: "cloud",
    num: "03",
    anchorId: "cloud-software-integration",
    legacyHashIds: [],
    name: "Cloud, Software & Integration",
    shortTitle: "Cloud & Systems",
    shortDescription:
      "Connect your business systems, build reliable software and manage applications with flexible cloud solutions.",
    icon: CloudCog,
    tone: "cyan",
    services: cloudServices,
  },
  {
    id: "marketing",
    num: "04",
    anchorId: "digital-marketing-online-growth",
    legacyHashIds: ["digital-marketing"],
    name: "Digital Marketing & Online Growth",
    shortTitle: "Marketing & Growth",
    shortDescription:
      "Improve online visibility, reach relevant audiences and turn digital traffic into meaningful business opportunities.",
    icon: TrendingUp,
    tone: "orange",
    services: marketingServices,
  },
];

export const allServiceDetails: ServiceDetailData[] = [
  ...aiServices,
  ...webServices,
  ...cloudServices,
  ...marketingServices,
];

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  return allServiceDetails.find((item) => item.slug === slug);
}

export function getCategoryById(id: ServiceCategoryId): ServiceCategoryEntry | undefined {
  return serviceCategories.find((cat) => cat.id === id);
}

export function getRelatedServices(service: ServiceDetailData): ServiceDetailData[] {
  const mapped = service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDetailData => Boolean(item && item.slug !== service.slug));

  if (mapped.length >= 3) {
    return mapped.slice(0, 4);
  }

  const fallback = allServiceDetails.filter(
    (item) =>
      item.category === service.category &&
      item.slug !== service.slug &&
      !mapped.some((existing) => existing.slug === item.slug),
  );

  return [...mapped, ...fallback].slice(0, 4);
}

export interface TechBadgeInfo {
  name: string;
  icon?: string;
  shortCode: string;
  categoryHint: string;
}

const TECH_ICON_MAP: Record<string, { icon?: string; shortCode: string; categoryHint: string }> = {
  Python: { icon: pythonLogo, shortCode: "PY", categoryHint: "Backend & AI Runtime" },
  "OpenAI API": { icon: aiLogo, shortCode: "OA", categoryHint: "Foundation Models" },
  "Anthropic API": { icon: aiLogo, shortCode: "AN", categoryHint: "Reasoning Models" },
  LangChain: { icon: mlLogo, shortCode: "LC", categoryHint: "LLM Orchestration" },
  LangGraph: { icon: mlLogo, shortCode: "LG", categoryHint: "Stateful Agent Graphs" },
  LlamaIndex: { icon: mlLogo, shortCode: "LI", categoryHint: "Data & RAG Indexing" },
  n8n: { icon: n8nLogo, shortCode: "n8n", categoryHint: "Workflow Engine" },
  Pinecone: { icon: pineconeLogo, shortCode: "PC", categoryHint: "Vector Database" },
  PostgreSQL: { icon: postgresqlLogo, shortCode: "PG", categoryHint: "Relational Database" },
  FastAPI: { icon: pythonLogo, shortCode: "FA", categoryHint: "Async Python API" },
  React: { icon: reactLogo, shortCode: "RE", categoryHint: "Component Interface" },
  JavaScript: { icon: jsLogo, shortCode: "JS", categoryHint: "Interactive Web Logic" },
  TypeScript: { icon: tsLogo, shortCode: "TS", categoryHint: "Type-Safe Engineering" },
  "Next.js": { icon: nextLogo, shortCode: "NX", categoryHint: "Full-Stack Framework" },
  "Node.js": { icon: nodeLogo, shortCode: "ND", categoryHint: "Server Runtime" },
  PHP: { icon: phpLogo, shortCode: "PHP", categoryHint: "Server Scripting" },
  WordPress: { icon: wpLogo, shortCode: "WP", categoryHint: "Editorial CMS" },
  Shopify: { icon: shopifyLogo, shortCode: "SH", categoryHint: "Commerce Platform" },
  MongoDB: { icon: mongodbLogo, shortCode: "MG", categoryHint: "Document Database" },
  HTML: { icon: htmlLogo, shortCode: "HTML", categoryHint: "Semantic Markup" },
  CSS: { icon: cssLogo, shortCode: "CSS", categoryHint: "Responsive Layout" },
  Figma: { icon: figmaLogo, shortCode: "FG", categoryHint: "UI Design System" },
  AWS: { icon: awsLogo, shortCode: "AWS", categoryHint: "Cloud Infrastructure" },
  "Google Cloud": { icon: gcpLogo, shortCode: "GCP", categoryHint: "Cloud Platform" },
  "Microsoft Azure": { icon: azureLogo, shortCode: "AZ", categoryHint: "Enterprise Cloud" },
  Docker: { icon: dockerLogo, shortCode: "DK", categoryHint: "Containerization" },
  "GitHub Actions": { icon: githubActionsLogo, shortCode: "CI", categoryHint: "Automated CI/CD" },
  Redis: { icon: redisLogo, shortCode: "RD", categoryHint: "In-Memory Cache & Queues" },
  "Google Analytics 4": { icon: analyticsLogo, shortCode: "GA4", categoryHint: "Event Analytics" },
  "Google Search Console": { icon: seoLogo, shortCode: "GSC", categoryHint: "Search Diagnostics" },
  "Google Ads": { icon: seoLogo, shortCode: "GADS", categoryHint: "Search & PMax" },
  "Meta Ads": { icon: metaLogo, shortCode: "META", categoryHint: "Social Acquisition" },
  "Google Tag Manager": { icon: analyticsLogo, shortCode: "GTM", categoryHint: "Tag Governance" },
  Semrush: { icon: seoLogo, shortCode: "SR", categoryHint: "Keyword & Audit Suite" },
  Ahrefs: { icon: seoLogo, shortCode: "AH", categoryHint: "Authority & Gap Research" },
  Mailchimp: { icon: mailchimpLogo, shortCode: "MC", categoryHint: "Lifecycle Automation" },
};

export function getTechBadgeInfo(name: string): TechBadgeInfo {
  const entry = TECH_ICON_MAP[name];
  if (entry) {
    return { name, ...entry };
  }
  return {
    name,
    shortCode: name.slice(0, 3).toUpperCase(),
    categoryHint: "Production Stack",
  };
}

export const serviceOverviewWhy = [
  {
    title: "Business-focused development",
    description:
      "Every technical decision starts from operational clarity, revenue goals, and customer convenience—not novelty tools.",
  },
  {
    title: "Practical technology selection",
    description:
      "We choose proven, maintainable stacks sized appropriately to your stage instead of over-engineering simple workflows.",
  },
  {
    title: "Scalable solutions",
    description:
      "Modular codebases, clean schemas, and API-first integrations let your platform expand cleanly as demand grows.",
  },
  {
    title: "User-friendly experiences",
    description:
      "Fast page loads, legible typography, and intuitive workflows ensure customers and internal teams adopt tools easily.",
  },
  {
    title: "Ongoing technical support",
    description:
      "Dedicated post-launch maintenance, monitoring, security patches, and incremental enhancements keep systems healthy.",
  },
] as const;

export const serviceOverviewProcess = [
  {
    num: "01",
    title: "Understand Your Requirements",
    description:
      "Map business objectives, current bottlenecks, existing tools, and success criteria before scoping implementation.",
  },
  {
    num: "02",
    title: "Plan the Right Solution",
    description:
      "Select practical architecture, design wireframes, lock integrations, and outline transparent delivery milestones.",
  },
  {
    num: "03",
    title: "Design & Develop",
    description:
      "Build responsive interfaces, APIs, workflows, and content cleanly with regular staging previews along the way.",
  },
  {
    num: "04",
    title: "Test & Refine",
    description:
      "Verify cross-device usability, edge cases, integrations, tracking pixels, security rules, and performance speed.",
  },
  {
    num: "05",
    title: "Launch & Support",
    description:
      "Execute smooth cutovers with zero surprises, monitor early production metrics, and provide continuous post-launch care.",
  },
] as const;

export const serviceOverviewIndustries = [
  {
    name: "Healthcare",
    focus: "Patient intake portals, clinic scheduling workflows, RAG SOP assistants, and compliant patient acquisition.",
  },
  {
    name: "Education & E-learning",
    focus: "Cohort portals, syllabus search copilots, automated admissions funnels, and curriculum websites.",
  },
  {
    name: "Retail & E-commerce",
    focus: "Fast Shopify/custom storefronts, ERP inventory sync, cart-recovery flows, and shopping campaigns.",
  },
  {
    name: "Real Estate",
    focus: "Project showcase websites, automated portal lead routing, CRM workflows, and site-visit booking funnels.",
  },
  {
    name: "Finance & Fintech",
    focus: "Client advisory portals, automated invoice/document processing, secure APIs, and conversion-focused UX.",
  },
  {
    name: "Manufacturing",
    focus: "Internal ERP/BOM consoles, distributor ordering portals, and field maintenance knowledge assistants.",
  },
  {
    name: "Professional Services",
    focus: "Authoritative corporate websites, client workspaces, proposal automation, and LinkedIn/SEO demand growth.",
  },
  {
    name: "Travel & Hospitality",
    focus: "Live availability integrations, multilingual CMS sites, concierge voice/chat assistants, and direct bookings.",
  },
] as const;
