import type { Project } from "@/data/projects";

export interface LifecycleStage {
  num: string;
  title: string;
  summary: string;
  inputs: string;
  outputs: string;
  tone: "blue" | "cyan" | "orange";
}

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  detail: string;
  artifact: string;
}

export interface ProjectBlueprint {
  id: Project["id"];
  objective: string;
  previewDomain: string;
  /** Optional path to a real MP4 screen recording in /public/videos/projects/ */
  videoSrc?: string;
  /** Optional path to a WebM screen recording in /public/videos/projects/ */
  videoWebmSrc?: string;
  /** Optional live website URL when deployed */
  liveUrl?: string;
  highlights: [string, string];
  architectureLayers: [string, string, string];
  steps: ProjectWorkflowStep[];
  outcome: string;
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
    summary: "Engineer clean frontend, backend APIs, and AI automations.",
    inputs: "Design tokens · APIs",
    outputs: "Staging build",
    tone: "blue",
  },
  {
    num: "05",
    title: "QA & Live Launch",
    summary: "Test performance, accessibility, and analytics before launch.",
    inputs: "Audit · Tracking",
    outputs: "Production release",
    tone: "orange",
  },
];

export const PROJECT_BLUEPRINTS: Record<Project["id"], ProjectBlueprint> = {
  "nova-commerce": {
    id: "nova-commerce",
    objective: "Deliver sub-second product discovery and a frictionless single-page checkout.",
    previewDomain: "nova-commerce.breepsofbiz.com",
    highlights: ["Instant SKU & variant filtering", "One-page validated checkout"],
    architectureLayers: ["React Storefront", "Node.js Search & Cart API", "Shopify Inventory Sync"],
    steps: [
      { step: "01", title: "Catalog Indexing", detail: "Sync SKUs and variants from Shopify into fast search.", artifact: "Product index" },
      { step: "02", title: "Instant Filtering", detail: "Filter by category, price, and availability without reloads.", artifact: "Search UI" },
      { step: "03", title: "One-Page Checkout", detail: "Validate shipping and payment in a single streamlined view.", artifact: "Checkout flow" },
      { step: "04", title: "Order Confirmation", detail: "Trigger order webhook, receipt, and inventory update.", artifact: "Live order" },
    ],
    outcome: "Faster storefront navigation and reduced cart drop-off.",
  },
  "pulse-assist": {
    id: "pulse-assist",
    objective: "Resolve visitor questions instantly using verified company documentation.",
    previewDomain: "pulse-assist.breepsofbiz.com",
    highlights: ["Knowledge-base grounded replies", "Seamless team escalation"],
    architectureLayers: ["Chat Interface", "Python Retrieval Pipeline", "Verified Knowledge Base"],
    steps: [
      { step: "01", title: "Knowledge Ingestion", detail: "Structure FAQs, guides, and policies into clean chunks.", artifact: "KB store" },
      { step: "02", title: "Intent & Context", detail: "Match user queries and retain multi-turn conversation state.", artifact: "Query parser" },
      { step: "03", title: "Grounded Reply", detail: "Generate concise answers strictly from verified sources.", artifact: "Response API" },
      { step: "04", title: "Human Handoff", detail: "Route unanswered queries directly to the support team.", artifact: "Ticket / Email" },
    ],
    outcome: "24/7 accurate support with zero fabricated answers.",
  },
  "terra-studio": {
    id: "terra-studio",
    objective: "Present architectural work through editorial typography and calm visual pacing.",
    previewDomain: "terra-studio.breepsofbiz.com",
    highlights: ["Editorial case-study grid", "Consultation booking flow"],
    architectureLayers: ["Editorial Grid", "Figma Design System", "Responsive Media Gallery"],
    steps: [
      { step: "01", title: "Brand Direction", detail: "Establish typographic scale, spacing, and muted palette.", artifact: "Style guide" },
      { step: "02", title: "Portfolio Structure", detail: "Organize case studies by project type and spatial story.", artifact: "Information map" },
      { step: "03", title: "Interactive Previews", detail: "Build smooth gallery transitions and responsive layouts.", artifact: "Figma prototype" },
      { step: "04", title: "Enquiry Funnel", detail: "Connect project pages directly to consultation booking.", artifact: "Studio site" },
    ],
    outcome: "Cohesive digital presence tailored for high-value studio enquiries.",
  },
  "metric-board": {
    id: "metric-board",
    objective: "Turn raw operational metrics into real-time, role-scoped visual dashboards.",
    previewDomain: "metric-board.breepsofbiz.com",
    highlights: ["Role-based data access", "Live interactive trend charts"],
    architectureLayers: ["Role-Based Auth", "TypeScript Data Layer", "Interactive Chart Views"],
    steps: [
      { step: "01", title: "Metric Aggregation", detail: "Pull KPIs from APIs into typed, validated data models.", artifact: "Data schema" },
      { step: "02", title: "Access Control", detail: "Scope visible widgets and exports by team role.", artifact: "RBAC rules" },
      { step: "03", title: "Live Visualization", detail: "Render filterable trend charts and comparison tables.", artifact: "Chart UI" },
      { step: "04", title: "Scheduled Reports", detail: "Export clean summaries for weekly team reviews.", artifact: "Insight report" },
    ],
    outcome: "Clear decision-making without manual spreadsheet wrangling.",
  },
  "bloom-growth": {
    id: "bloom-growth",
    objective: "Grow organic search visibility and qualified leads for a local wellness brand.",
    previewDomain: "bloom-growth.breepsofbiz.com",
    highlights: ["Local search intent mapping", "Monthly conversion attribution"],
    architectureLayers: ["Keyword & Intent Map", "Content & On-Page SEO", "Analytics Attribution"],
    steps: [
      { step: "01", title: "Search Audit", detail: "Identify high-intent local keywords and content gaps.", artifact: "SEO audit" },
      { step: "02", title: "Page Optimization", detail: "Refine metadata, internal links, and landing copy.", artifact: "Optimized pages" },
      { step: "03", title: "Content Calendar", detail: "Publish helpful guides aligned with customer questions.", artifact: "Editorial plan" },
      { step: "04", title: "Conversion Tracking", detail: "Measure organic traffic, bookings, and ROI monthly.", artifact: "Growth report" },
    ],
    outcome: "Consistent organic discovery and measurable booking growth.",
  },
  docuflow: {
    id: "docuflow",
    objective: "Automate invoice data extraction and structured filing without manual entry.",
    previewDomain: "docuflow.breepsofbiz.com",
    highlights: ["Automated PDF field extraction", "Exception flagging & filing"],
    architectureLayers: ["Document Upload", "AI Extraction Engine", "Automated Filing & Alerts"],
    steps: [
      { step: "01", title: "Document Intake", detail: "Ingest PDF and scanned invoices from email or upload.", artifact: "Raw file" },
      { step: "02", title: "Field Extraction", detail: "Parse vendor, line items, totals, and tax dates.", artifact: "JSON payload" },
      { step: "03", title: "Validation Check", detail: "Flag mismatched totals or missing fields for review.", artifact: "Verified record" },
      { step: "04", title: "Auto Filing", detail: "Save structured records into accounting folders.", artifact: "Filed invoice" },
    ],
    outcome: "Hours of repetitive manual bookkeeping eliminated weekly.",
  },
  learnly: {
    id: "learnly",
    objective: "Guide learners through structured modules with clear visual progress.",
    previewDomain: "learnly.breepsofbiz.com",
    highlights: ["Modular track progression", "Standardized Figma UI system"],
    architectureLayers: ["Course Catalog", "Module Progress Tracker", "Design System UI"],
    steps: [
      { step: "01", title: "Curriculum Mapping", detail: "Break tracks into digestible lessons and milestones.", artifact: "Track outline" },
      { step: "02", title: "Component Library", detail: "Standardize cards, badges, and progress indicators.", artifact: "UI kit" },
      { step: "03", title: "Progress Flow", detail: "Highlight next actions and completed modules clearly.", artifact: "Learner view" },
      { step: "04", title: "Outcome Showcase", detail: "Surface completed projects and skills at track end.", artifact: "Portfolio view" },
    ],
    outcome: "Higher course completion through focused, distraction-free UI.",
  },
  "urban-eats": {
    id: "urban-eats",
    objective: "Drive launch-week footfall and online orders through targeted social campaigns.",
    previewDomain: "urban-eats.breepsofbiz.com",
    highlights: ["Geo-targeted launch creatives", "Weekly ROAS budget tuning"],
    architectureLayers: ["Creative Assets", "Meta Ads Funnel", "Performance Optimization"],
    steps: [
      { step: "01", title: "Audience Targeting", detail: "Define local dining segments and launch radius.", artifact: "Audience brief" },
      { step: "02", title: "Creative Variants", detail: "Produce short-form visuals and menu spotlight ads.", artifact: "Ad creatives" },
      { step: "03", title: "Campaign Launch", detail: "Run A/B tested ad sets across Instagram and Facebook.", artifact: "Live ads" },
      { step: "04", title: "Budget Tuning", detail: "Shift spend toward top-converting creatives weekly.", artifact: "ROAS summary" },
    ],
    outcome: "Strong launch awareness and measurable table/order conversions.",
  },
  localio: {
    id: "localio",
    objective: "Deliver a clean, responsive web experience accessible at localio.com/en-us.",
    previewDomain: "localio.com/en-us",
    liveUrl: "https://localio.com/en-us",
    highlights: ["Localized /en-us routing", "Responsive web architecture"],
    architectureLayers: ["Frontend UI", "Localized Routing", "Production Hosting"],
    steps: [
      { step: "01", title: "Structure & Routing", detail: "Organize localized routes and page hierarchy.", artifact: "Route map" },
      { step: "02", title: "Interface Design", detail: "Build clean, accessible layouts across viewports.", artifact: "UI system" },
      { step: "03", title: "Web Engineering", detail: "Implement responsive components and navigation.", artifact: "Web app" },
      { step: "04", title: "Live Deployment", detail: "Publish and serve the /en-us experience.", artifact: "Live site" },
    ],
    outcome: "Live, accessible web platform at localio.com/en-us.",
  },
  "vertiqo-group": {
    id: "vertiqo-group",
    objective: "Combine FAA Part 107 pilot preparation with structured business and niche startup guides.",
    previewDomain: "vertiqogrp.com",
    liveUrl: "https://vertiqogrp.com/",
    highlights: ["FAA Part 107 & Business Guide pathways", "Niche Guides, Pricing & Contact conversion flow"],
    architectureLayers: ["Digital Foundation & CMS", "Pages, Guides & Component System", "Conversion & Responsive Experience"],
    steps: [
      { step: "01", title: "Platform & Structure", detail: "Organize Homepage, FAA Part 107, Business Guide, Niche Guides, Pricing, and Contact routes.", artifact: "Site map" },
      { step: "02", title: "Component & Guide UI", detail: "Build reusable hero, navigation, guide cards, pricing, and CTA sections.", artifact: "UI system" },
      { step: "03", title: "Learning & Business Flow", detail: "Connect aviation test prep resources with commercial drone founder frameworks.", artifact: "Guide pathways" },
      { step: "04", title: "Enquiry & Launch", detail: "Route prospective pilots through pricing exploration and contact enquiries.", artifact: "Live site" },
    ],
    outcome: "Cohesive educational and entrepreneurial platform live at vertiqogrp.com.",
  },
  beckn: {
    id: "beckn",
    objective: "Turn books, fitness routines, and nutrition guides into actionable calendar-synced plans.",
    previewDomain: "beckn.com",
    liveUrl: "https://www.beckn.com/",
    highlights: ["Categorized plan discovery (Diet, Lifestyle, Books)", "Direct personal calendar sync & sharing"],
    architectureLayers: ["Plan Catalog & Categories", "Interactive Card & Navigation UI", "Calendar Sync & Membership Flow"],
    steps: [
      { step: "01", title: "Plan Categorization", detail: "Structure Diet & Nutrition, Lifestyle, and habit plans for quick discovery.", artifact: "Category index" },
      { step: "02", title: "Visual Plan Cards", detail: "Design illustrated plan cards with clear descriptions and sharing controls.", artifact: "Card UI system" },
      { step: "03", title: "Calendar Integration", detail: "Enable visitors to add short lessons, tips, and activities to personal calendars.", artifact: "Calendar flow" },
      { step: "04", title: "Membership Onboarding", detail: "Connect Explore Plans and Sign In / Get Started into a smooth onboarding path.", artifact: "Live platform" },
    ],
    outcome: "Actionable habit and schedule-planning platform live at beckn.com.",
  },
};
