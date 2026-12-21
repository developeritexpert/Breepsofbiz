export interface ServiceAiPillar {
  title: string;
  description: string;
  tag: string;
}

export interface ServiceAiRelationEntry {
  badge: string;
  headline: string;
  accentWord: string;
  summary: string;
  pillars: readonly [ServiceAiPillar, ServiceAiPillar, ServiceAiPillar];
  guardrailNote: string;
}

const DEFAULT_AI_RELATION: ServiceAiRelationEntry = {
  badge: "AI + Engineering Synergy",
  headline: "How Practical AI Accelerates",
  accentWord: "Delivery & Operations",
  summary:
    "We embed dependable AI capabilities directly into software workflows—pairing deterministic system rules with structured reasoning so teams work faster with complete human control.",
  pillars: [
    {
      title: "Automated Triage & Routing",
      description:
        "Classify incoming data, extract key entities, and route tasks to the right team or system automatically.",
      tag: "Workflow Speed",
    },
    {
      title: "Knowledge & Search Assistants",
      description:
        "Surface accurate, source-cited answers from internal SOPs, catalogs, and project records in seconds.",
      tag: "Grounded RAG",
    },
    {
      title: "Structured Quality & Guardrails",
      description:
        "Enforce schema checks, confidence thresholds, and approval steps so outputs remain predictable in production.",
      tag: "Safe Execution",
    },
  ],
  guardrailNote:
    "Every AI integration includes strict input validation, fallback rules, and transparent audit logging.",
};

export const serviceAiRelations: Record<string, ServiceAiRelationEntry> = {
  // === AI Solutions & Business Automation (8) ===
  "ai-workflow-automation": {
    badge: "AI Decision Layer",
    headline: "Intelligent Reasoning Inside Automated",
    accentWord: "Pipelines",
    summary:
      "Traditional automations break whenever inputs vary in format or wording. Adding an AI classification and extraction layer lets your workflows handle unstructured emails, PDFs, and messages reliably.",
    pillars: [
      {
        title: "Unstructured Input Parsing",
        description:
          "Convert free-text emails, chat inquiries, and attachments into validated JSON payloads ready for CRM or ERP APIs.",
        tag: "Schema Output",
      },
      {
        title: "Smart Branch & Priority Routing",
        description:
          "Evaluate sentiment, urgency, and account context dynamically instead of relying on brittle keyword rules.",
        tag: "Dynamic Logic",
      },
      {
        title: "Human-in-the-Loop Drafting",
        description:
          "Prepare suggested replies or follow-up actions and pause cleanly for one-click staff approval before dispatch.",
        tag: "Controlled Action",
      },
    ],
    guardrailNote:
      "Strict JSON validation and confidence thresholds route uncertain edge cases directly to human review.",
  },
  "custom-ai-chatbot-development": {
    badge: "Conversational Intelligence",
    headline: "Grounded Chatbots Backed by",
    accentWord: "Live Context",
    summary:
      "Modern chatbots move far beyond static decision trees. We pair language models with your verified docs, pricing rules, and CRM endpoints to answer complex questions accurately and book qualified leads.",
    pillars: [
      {
        title: "Verified Knowledge Retrieval",
        description:
          "Pull answers directly from indexed company documentation and product specs rather than ungrounded model guesses.",
        tag: "Zero Hallucination",
      },
      {
        title: "Multi-Turn Lead Qualification",
        description:
          "Ask concise follow-up questions to capture project scope, timeline, and contact details naturally in conversation.",
        tag: "Lead Capture",
      },
      {
        title: "Instant Team Handoff",
        description:
          "Summarize conversation history and push transcripts directly to Slack, email, or CRM when human intervention helps.",
        tag: "Warm Escalation",
      },
    ],
    guardrailNote:
      "Scoped prompt boundaries and refusal rules keep assistant responses strictly within approved brand topics.",
  },
  "ai-agent-development": {
    badge: "Multi-Step Autonomy",
    headline: "Tool-Using AI Agents With",
    accentWord: "Predictable Guardrails",
    summary:
      "AI agents bridge reasoning and execution by selecting approved tools, querying internal APIs, verifying intermediate outputs, and completing multi-step operational goals automatically.",
    pillars: [
      {
        title: "Structured Tool Invocation",
        description:
          "Allow agents to query databases, schedule tasks, and update tickets through strictly typed, permissioned API contracts.",
        tag: "Typed Tools",
      },
      {
        title: "Stateful Task Memory",
        description:
          "Maintain checkpointed progress across multi-step plans with retry recovery when external APIs rate-limit or fail.",
        tag: "LangGraph State",
      },
      {
        title: "Cost & Step Ceilings",
        description:
          "Cap recursion depth, token budgets, and external mutations so autonomous flows never spiral or run unchecked.",
        tag: "Bounded Ops",
      },
    ],
    guardrailNote:
      "Write-heavy or external customer actions pause behind explicit approval gates by default.",
  },
  "ai-voice-assistant-development": {
    badge: "Spoken Language AI",
    headline: "Low-Latency Voice Understanding &",
    accentWord: "Booking",
    summary:
      "AI connects real-time speech recognition, conversational reasoning, and natural text-to-speech synthesis so inbound callers receive immediate, helpful assistance around the clock.",
    pillars: [
      {
        title: "Streaming Turn Detection",
        description:
          "Handle natural pauses, clarifications, and polite interruptions cleanly without robotic multi-second delays.",
        tag: "Real-Time Audio",
      },
      {
        title: "Live Calendar & CRM Sync",
        description:
          "Check real availability windows during the call, confirm bookings, and log structured call notes immediately.",
        tag: "Instant Booking",
      },
      {
        title: "Fallback Call Transfer",
        description:
          "Detect frustrated callers or complex requests and route seamlessly to live staff with a spoken context brief.",
        tag: "Human Transfer",
      },
    ],
    guardrailNote:
      "All call transcripts and structured summaries are logged automatically with strict caller consent notices.",
  },
  "business-knowledge-assistants-rag": {
    badge: "Enterprise RAG",
    headline: "AI Retrieval Grounded in",
    accentWord: "Your Source Files",
    summary:
      "Instead of training custom models from scratch, Retrieval-Augmented Generation indexes your policies, manuals, and wikis so AI retrieves exact passages with inline citations.",
    pillars: [
      {
        title: "Hybrid Semantic + Keyword Search",
        description:
          "Combine vector embeddings with exact term matching so part codes, SKUs, and policy names always surface accurately.",
        tag: "High Recall",
      },
      {
        title: "Role-Based Document Access",
        description:
          "Enforce department and user permissions at query time so teams only see records they are authorized to read.",
        tag: "Permission Safe",
      },
      {
        title: "Verifiable Source Citations",
        description:
          "Attach clickable document names, page numbers, and sections beneath every AI-synthesized response.",
        tag: "Audit Trail",
      },
    ],
    guardrailNote:
      "Automated sync jobs re-index updated PDFs, Notion pages, and Drive folders so guidance never goes stale.",
  },
  "ai-powered-lead-management": {
    badge: "Intelligent Qualification",
    headline: "AI Scoring & Routing at",
    accentWord: "First Touch",
    summary:
      "AI interprets free-text inquiry forms, detects buying intent, enriches company signals, and routes priority prospects to the right sales owner within seconds.",
    pillars: [
      {
        title: "Intent & Fit Classification",
        description:
          "Evaluate inquiry details against your ideal customer profile rather than waiting hours for manual inbox sorting.",
        tag: "Instant Triage",
      },
      {
        title: "Personalized Follow-Up Drafts",
        description:
          "Generate tailored, context-aware email or WhatsApp acknowledgments reflecting the exact service requested.",
        tag: "Fast Response",
      },
      {
        title: "Clean CRM Field Mapping",
        description:
          "Normalize phone numbers, service tags, budget tiers, and source attribution straight into your pipeline.",
        tag: "Zero Manual Entry",
      },
    ],
    guardrailNote:
      "All qualification scores explain the exact criteria matched so sales reps can adjust rules anytime.",
  },
  "ai-document-processing": {
    badge: "Vision & Extraction AI",
    headline: "Turn Unstructured Files Into",
    accentWord: "Verified Records",
    summary:
      "Multimodal AI models read varied invoices, IDs, bills of lading, and intake packets—extracting nested tables and fields accurately without fragile coordinate templates.",
    pillars: [
      {
        title: "Layout-Agnostic Table Parsing",
        description:
          "Capture line items, tax breakdowns, and totals even when vendor templates shift columns or span multiple pages.",
        tag: "Multimodal OCR",
      },
      {
        title: "Cross-Field Math Checks",
        description:
          "Verify extracted subtotals, quantities, and purchase order numbers automatically against accounting rules.",
        tag: "Validation Layer",
      },
      {
        title: "Side-by-Side Exception Queue",
        description:
          "Highlight low-confidence fields alongside the original PDF snippet so finance teams resolve edge cases in seconds.",
        tag: "Review UI",
      },
    ],
    guardrailNote:
      "Sensitive documents are processed over encrypted pipelines with configurable retention and zero model training.",
  },
  "generative-ai-application-development": {
    badge: "AI-Native Products",
    headline: "Production Engineering Around",
    accentWord: "Foundation Models",
    summary:
      "Building an AI software product requires streaming UX, prompt evaluation harnesses, multi-model fallbacks, and usage metering wrapped in a dependable web interface.",
    pillars: [
      {
        title: "Streaming Responsive Interfaces",
        description:
          "Render tokens progressively with structured cards, artifacts, and interactive revision actions instead of blank loaders.",
        tag: "Fluid UX",
      },
      {
        title: "Model Router & Fallbacks",
        description:
          "Route simple tasks to fast, low-cost models and complex reasoning to frontier models with automatic failover.",
        tag: "Cost Control",
      },
      {
        title: "Workspace Usage & Guardrails",
        description:
          "Track token quotas per tenant, run automated regression checks, and filter unsafe inputs systematically.",
        tag: "SaaS Ready",
      },
    ],
    guardrailNote:
      "Evaluation suites verify prompt updates against benchmark test cases before shipping changes live.",
  },

  // === Website & Application Development (8) ===
  "business-website-development": {
    badge: "Smart Web Experience",
    headline: "How AI Turns Websites Into",
    accentWord: "24/7 Advisors",
    summary:
      "Modern business websites do more than display static brochures. Integrating lightweight AI search, conversational discovery, and smart inquiry routing turns passive visitors into qualified leads.",
    pillars: [
      {
        title: "Service-Aware Site Assistant",
        description:
          "Embed an on-brand assistant trained solely on your approved offerings to answer buyer questions anytime.",
        tag: "Instant Answers",
      },
      {
        title: "Intelligent Inquiry Triage",
        description:
          "Summarize contact form submissions, categorize project scope, and route high-priority enquiries immediately.",
        tag: "Faster Follow-Up",
      },
      {
        title: "AI-Ready Structured Markup",
        description:
          "Author clean semantic HTML and JSON-LD schema so both search engines and AI answer engines index your services cleanly.",
        tag: "GEO & SEO",
      },
    ],
    guardrailNote:
      "AI widgets load asynchronously after core page paint so Core Web Vitals stay fast on every device.",
  },
  "ecommerce-website-development": {
    badge: "AI-Assisted Commerce",
    headline: "How AI Lifts Discovery &",
    accentWord: "Basket Completion",
    summary:
      "AI enhances online storefronts by understanding natural buyer queries, recommending compatible products, answering sizing questions instantly, and personalizing cart-recovery journeys.",
    pillars: [
      {
        title: "Semantic Storefront Search",
        description:
          "Understand conversational shopper queries like use cases, materials, or occasion—even when exact SKU words differ.",
        tag: "Smart Catalog",
      },
      {
        title: "Pre-Purchase Sizing & Spec Copilot",
        description:
          "Resolve compatibility, shipping window, and return policy questions right on the product page to reduce hesitation.",
        tag: "Higher Conversion",
      },
      {
        title: "Automated Order & Return Support",
        description:
          "Provide instant shipment tracking lookup and structured return initiation without overloading support inboxes.",
        tag: "Post-Purchase AI",
      },
    ],
    guardrailNote:
      "Recommendations and stock answers pull directly from real inventory feeds so out-of-stock items are never promoted.",
  },
  "custom-web-application-development": {
    badge: "Embedded Intelligence",
    headline: "How AI Fits Inside",
    accentWord: "Custom Web Apps",
    summary:
      "Custom portals and operational dashboards become dramatically faster when AI assists data entry, generates executive summaries, and turns natural language questions into filtered views.",
    pillars: [
      {
        title: "Natural-Language Dashboard Filters",
        description:
          "Let staff ask plain questions over operational records without memorizing complex filter combinations.",
        tag: "Smart Querying",
      },
      {
        title: "Document & Form Auto-Fill",
        description:
          "Pre-populate multi-field workflows from uploaded files or notes while keeping users in full edit control.",
        tag: "Less Typing",
      },
      {
        title: "Automated Exception Summaries",
        description:
          "Condense daily activity logs, overdue approvals, and ticket threads into concise action briefs.",
        tag: "Ops Clarity",
      },
    ],
    guardrailNote:
      "Role-based permissions strictly govern what data any in-app AI helper can inspect or summarize.",
  },
  "saas-platform-development": {
    badge: "AI-Ready SaaS Core",
    headline: "Building Multi-Tenant AI Inside",
    accentWord: "SaaS Products",
    summary:
      "SaaS buyers increasingly expect embedded copilots, workflow automation, and smart reporting. We architect tenant-isolated AI pipelines and usage billing directly into your SaaS core.",
    pillars: [
      {
        title: "Tenant-Isolated Knowledge & Prompts",
        description:
          "Keep every customer workspace's embeddings, documents, and context strictly partitioned at the database level.",
        tag: "Data Isolation",
      },
      {
        title: "Token Metering & Plan Quotas",
        description:
          "Track AI usage per workspace tier cleanly for transparent credit limits, rate caps, and add-on monetization.",
        tag: "Usage Billing",
      },
      {
        title: "In-App Contextual Copilots",
        description:
          "Assist onboarding, template creation, and reporting directly inside the user's active screen state.",
        tag: "Higher Retention",
      },
    ],
    guardrailNote:
      "Asynchronous job queues isolate long-running AI tasks so dashboard responsiveness never stalls.",
  },
  "mobile-application-development": {
    badge: "Intelligent Mobile UX",
    headline: "How AI Enhances",
    accentWord: "Mobile Experiences",
    summary:
      "Mobile users expect minimal typing and immediate outcomes. AI voice input, smart camera scanning, and contextual push notifications make mobile workflows feel effortless.",
    pillars: [
      {
        title: "Voice-First Actions & Notes",
        description:
          "Allow field teams or consumers to dictate updates hands-free and convert speech cleanly into structured entries.",
        tag: "Voice UX",
      },
      {
        title: "Smart Camera & Scan Parsing",
        description:
          "Extract receipts, barcodes, forms, or labels directly from mobile photos with instant preview confirmation.",
        tag: "Vision Capture",
      },
      {
        title: "Personalised Sync & Digests",
        description:
          "Prioritize actionable alerts and concise mobile summaries instead of flooding users with noisy pings.",
        tag: "Signal Over Noise",
      },
    ],
    guardrailNote:
      "Heavy inference runs cleanly behind secure API gateways with offline queuing on patchy connections.",
  },
  "website-redesign-modernization": {
    badge: "Modernization + AI Readiness",
    headline: "Preparing Redesigned Sites for",
    accentWord: "AI Search & UX",
    summary:
      "Redesigning an outdated website is the ideal moment to upgrade both human UX and machine readability—adding semantic architecture, interactive AI concierge flows, and clean content schemas.",
    pillars: [
      {
        title: "AI Search & Citation Optimization",
        description:
          "Restructure headings, Q&A blocks, and schema markup so modern AI search assistants cite your brand accurately.",
        tag: "Future Visibility",
      },
      {
        title: "Smart Content Audit & Redirect Mapping",
        description:
          "Identify thin legacy pages, consolidate overlapping topics, and preserve hard-earned organic rankings during cutover.",
        tag: "SEO Equity",
      },
      {
        title: "Interactive Guided Discovery",
        description:
          "Replace buried PDFs and cluttered menus with fast filtering and conversational service matching.",
        tag: "Lower Bounce",
      },
    ],
    guardrailNote:
      "Every legacy URL and metadata rule is verified before launch so rankings transition smoothly.",
  },
  "api-third-party-integration": {
    badge: "Connected AI Plumbing",
    headline: "How APIs Enable",
    accentWord: "Real-Time AI Actions",
    summary:
      "AI systems are only as useful as the software they can read from and update. Clean third-party API integrations give AI agents secure, real-time access to payments, CRMs, and calendars.",
    pillars: [
      {
        title: "Reliable Webhook Ingestion",
        description:
          "Normalize noisy vendor webhook payloads so downstream AI classifiers and databases process clean events.",
        tag: "Event Integrity",
      },
      {
        title: "AI Gateway & Rate Control",
        description:
          "Centralize model keys, retry queues, and request caching across OpenAI, Anthropic, and SaaS providers.",
        tag: "Unified Gateway",
      },
      {
        title: "Normalized Record Stitching",
        description:
          "Unify customer profiles across Stripe, HubSpot, Shopify, and internal tools so AI assistants act on full context.",
        tag: "Unified Context",
      },
    ],
    guardrailNote:
      "API credentials remain strictly server-side behind signed webhooks and scoped access tokens.",
  },
  "cms-website-development": {
    badge: "Intelligent Publishing",
    headline: "How AI Speeds Up",
    accentWord: "CMS Editorial Workflows",
    summary:
      "Pairing structured CMS architectures with subtle AI tooling helps marketing and content teams draft metadata, suggest internal links, organize media, and serve semantic site search.",
    pillars: [
      {
        title: "Auto-Tagged Content & Search",
        description:
          "Index articles and landing pages with vector embeddings so visitors find relevant resources regardless of phrasing.",
        tag: "Smart Discovery",
      },
      {
        title: "Metadata & Schema Assistants",
        description:
          "Generate SEO titles, summaries, and alt-text suggestions inside the CMS draft flow for editor review.",
        tag: "Editorial Speed",
      },
      {
        title: "Multilingual Content Structuring",
        description:
          "Streamline localized draft preparation cleanly while preserving exact layout blocks and human editorial sign-off.",
        tag: "Global Ready",
      },
    ],
    guardrailNote:
      "Editors keep final publishing approval on every piece of copy, preserving brand tone and factual accuracy.",
  },

  // === Cloud, Software & Integration (8) ===
  "cloud-application-development": {
    badge: "Cloud-Native AI Scale",
    headline: "Architecting Cloud Backends Ready for",
    accentWord: "AI Workloads",
    summary:
      "AI features require event queues, streaming responses, and burst-ready compute. We engineer cloud-native applications that run core business logic and AI pipelines side by side.",
    pillars: [
      {
        title: "Async Worker & Queue Isolation",
        description:
          "Offload document indexing, batch enrichment, and long AI inference jobs to dedicated background workers.",
        tag: "Zero UI Lag",
      },
      {
        title: "Telemetry & Latency Monitoring",
        description:
          "Track API response times, model latency, and cost metrics across distributed cloud containers in real time.",
        tag: "Observability",
      },
      {
        title: "Edge Caching & Fast Delivery",
        description:
          "Serve repeatable responses and static interfaces globally with minimal latency and controlled compute spend.",
        tag: "Efficient Scale",
      },
    ],
    guardrailNote:
      "Infrastructure-as-code templates keep cloud secrets, VPC rules, and scaling policies reproducible.",
  },
  "cloud-migration-services": {
    badge: "Modernize for AI",
    headline: "Unlocking Legacy Data for",
    accentWord: "Modern AI Systems",
    summary:
      "Legacy servers trap valuable operational records behind slow firewalls and outdated runtimes. Migrating to modern cloud stacks unlocks API access, search indexing, and automation.",
    pillars: [
      {
        title: "Clean Data Extraction & Mapping",
        description:
          "Consolidate fragmented legacy tables into structured cloud databases ready for analytics and RAG search.",
        tag: "Clean Foundation",
      },
      {
        title: "Containerized Service Modernization",
        description:
          "Wrap or refactor legacy modules behind clean REST APIs so AI workflows can interact safely with historical data.",
        tag: "API Wrapper",
      },
      {
        title: "Zero-Surprise Cutover Verification",
        description:
          "Validate checksums, latency, and automated rollbacks before decommissioning older hosting hardware.",
        tag: "Safe Cutover",
      },
    ],
    guardrailNote:
      "Sensitive historical records follow strict encryption-in-transit and least-privilege IAM policies during migration.",
  },
  "business-software-development": {
    badge: "Operational Intelligence",
    headline: "How AI Reduces Friction in",
    accentWord: "Internal Software",
    summary:
      "Bespoke ERP consoles, scheduling tools, and portals perform even better when AI handles repetitive text entry, prepares daily shift summaries, and flags operational bottlenecks early.",
    pillars: [
      {
        title: "Guided Intake & Record Entry",
        description:
          "Parse incoming PDFs, emails, or inspection notes directly into structured database tables for staff sign-off.",
        tag: "Data Accuracy",
      },
      {
        title: "Conversational SOP Helpdesk",
        description:
          "Let staff ask policy or workflow questions inside the software instead of digging through shared folders.",
        tag: "Faster Onboarding",
      },
      {
        title: "Anomaly & Bottleneck Briefings",
        description:
          "Summarize overdue approvals, stock thresholds, or schedule conflicts automatically each morning.",
        tag: "Proactive Ops",
      },
    ],
    guardrailNote:
      "Deterministic business validations remain enforced at the database layer regardless of AI suggestions.",
  },
  "crm-erp-integration": {
    badge: "Synced Intelligence",
    headline: "How AI Keeps CRM & ERP",
    accentWord: "Data Clean",
    summary:
      "Connecting CRMs, billing tools, and ERPs often surfaces messy duplicates and mismatched labels. AI enriches records, resolves fuzzy matches, and summarizes account context automatically.",
    pillars: [
      {
        title: "Fuzzy Record Deduplication",
        description:
          "Detect matching companies and contacts even when abbreviations, formatting, or domains differ across systems.",
        tag: "Clean Records",
      },
      {
        title: "Automated Activity Summaries",
        description:
          "Condense support tickets and invoice milestones directly onto CRM account timelines for full team visibility.",
        tag: "Account Context",
      },
      {
        title: "Exception & Sync Triage",
        description:
          "Classify failed order syncs or missing tax IDs cleanly with suggested fixes for operations staff.",
        tag: "Resilient Sync",
      },
    ],
    guardrailNote:
      "Idempotency keys and human review thresholds prevent duplicate invoices or unintended CRM overwrites.",
  },
  "api-development-integration": {
    badge: "Agent-Ready APIs",
    headline: "Designing Clean APIs for Apps &",
    accentWord: "AI Tools",
    summary:
      "Well-documented, schema-strict APIs empower both frontend interfaces and modern AI tool-calling agents—making your core platform actions safely discoverable and testable.",
    pillars: [
      {
        title: "Strict OpenAPI & Schema Contracts",
        description:
          "Publish clear endpoint descriptions and input validators that AI function callers and partner apps parse reliably.",
        tag: "Tool Ready",
      },
      {
        title: "Rate Limiting & Token Guards",
        description:
          "Protect backend databases against bursty automated traffic using Redis sliding windows and scoped permissions.",
        tag: "Resilient Guard",
      },
      {
        title: "Streaming & Webhook Events",
        description:
          "Support real-time server-sent events for responsive AI interfaces alongside dependable outbound webhooks.",
        tag: "Live Delivery",
      },
    ],
    guardrailNote:
      "Every endpoint enforces authentication, schema validation, and least-privilege scopes before execution.",
  },
  "database-design-management": {
    badge: "Hybrid Vector + SQL",
    headline: "Powering Relational Queries &",
    accentWord: "Vector Search",
    summary:
      "Modern AI applications depend on clean, unified databases. Using PostgreSQL with pgvector or specialized vector stores alongside relational tables keeps answers fast, consistent, and permission-safe.",
    pillars: [
      {
        title: "Unified SQL + Embedding Storage",
        description:
          "Combine exact metadata filters and semantic vector similarity inside single transactional queries.",
        tag: "pgvector Ready",
      },
      {
        title: "Safe Read-Only Reporting",
        description:
          "Structure clean semantic views so natural-language BI assistants can query KPIs safely without touching raw PII.",
        tag: "Scoped Analytics",
      },
      {
        title: "Clean Migration & Indexing Pipelines",
        description:
          "Ensure embedding updates run smoothly in background queues without locking production read tables.",
        tag: "Zero Contention",
      },
    ],
    guardrailNote:
      "Row-level access policies and query timeouts protect database stability under any workload.",
  },
  "website-hosting-deployment": {
    badge: "Automated Release Ops",
    headline: "AI-Assisted Monitoring &",
    accentWord: "Deployment Safety",
    summary:
      "Zero-downtime hosting paired with intelligent log triage and automated release checks catches regressions, broken links, and latency spikes before customers experience them.",
    pillars: [
      {
        title: "Smart Error & Log Clustering",
        description:
          "Group noisy runtime stack traces into plain-language summaries and actionable root-cause pointers.",
        tag: "Faster Triage",
      },
      {
        title: "Automated Pre-Deploy Audits",
        description:
          "Run smoke checks, Core Web Vitals verification, and schema validations on every CI/CD pull request.",
        tag: "CI Guardrails",
      },
      {
        title: "Secure AI Env Governance",
        description:
          "Store model API keys and webhook secrets strictly in server-side runtime vaults with zero browser leakage.",
        tag: "Secret Safety",
      },
    ],
    guardrailNote:
      "Instant rollback snapshots remain ready for every production deployment across cloud regions.",
  },
  "software-maintenance-support": {
    badge: "Proactive Care",
    headline: "Faster Incident Triage With",
    accentWord: "AI Diagnostics",
    summary:
      "Ongoing engineering support moves faster when AI helps correlate alert logs, inspect dependency changelogs, and draft clear ticket updates—backed always by senior engineers who verify fixes.",
    pillars: [
      {
        title: "Rapid Root-Cause Narrowing",
        description:
          "Correlate deployment history, console errors, and traffic shifts cleanly when troubleshooting live regressions.",
        tag: "Quick Diagnosis",
      },
      {
        title: "Automated Regression Coverage",
        description:
          "Expand unit and integration test checks around critical user journeys whenever fixes ship.",
        tag: "Long-Term Quality",
      },
      {
        title: "Clear Release Notes & Handovers",
        description:
          "Deliver readable monthly health summaries covering uptime, security patches, and resolved items.",
        tag: "Transparent Care",
      },
    ],
    guardrailNote:
      "Senior developers review and test every production patch before deployment—never unverified auto-commits.",
  },

  // === Digital Marketing & Online Growth (7) ===
  "search-engine-optimization": {
    badge: "SEO + AI Search (GEO)",
    headline: "Ranking Across Google Search &",
    accentWord: "AI Answer Engines",
    summary:
      "Search visibility now spans traditional blue links and AI-generated answer summaries. Combining rock-solid technical SEO with clear structured entities helps both crawlers and AI assistants trust your site.",
    pillars: [
      {
        title: "Semantic Topic & Intent Clustering",
        description:
          "Map buyer questions into cohesive topic hubs rather than publishing fragmented, competing keyword pages.",
        tag: "Authority Hubs",
      },
      {
        title: "Machine-Readable Schema & Entities",
        description:
          "Deploy accurate structured data and clear Q&A formatting so search engines and LLMs cite your expertise reliably.",
        tag: "AI Citability",
      },
      {
        title: "Internal Link Gap Analysis",
        description:
          "Spot orphan content and strengthen contextual links across high-value service pages systematically.",
        tag: "Crawl Clarity",
      },
    ],
    guardrailNote:
      "We reject automated spam pages—every asset is human-edited for originality, expertise, and buyer utility.",
  },
  "social-media-marketing": {
    badge: "Smart Creative & Listening",
    headline: "How AI Supports Consistent",
    accentWord: "Social Presence",
    summary:
      "AI helps organize audience feedback, cluster trending topics in your industry, and adapt approved cornerstone posts cleanly across LinkedIn, Instagram, and YouTube Shorts.",
    pillars: [
      {
        title: "Audience Sentiment & Topic Discovery",
        description:
          "Spot recurring customer questions and comments to inspire content themes that solve real buyer doubts.",
        tag: "Audience Insight",
      },
      {
        title: "Multi-Format Content Repurposing",
        description:
          "Turn webinars, case studies, or product launches into platform-native carousels and short-form scripts faster.",
        tag: "Consistent Cadence",
      },
      {
        title: "Comment & DM Routing",
        description:
          "Flag urgent sales inquiries or support questions inside busy social inboxes for prompt human replies.",
        tag: "Zero Missed Leads",
      },
    ],
    guardrailNote:
      "Brand voice, visuals, and final captions always go through human creative curation before publishing.",
  },
  "paid-advertising-management": {
    badge: "Smart Bidding & Attribution",
    headline: "Feeding Cleaner Signals to",
    accentWord: "Ad Platforms",
    summary:
      "Modern Google and Meta ad algorithms rely on conversion quality signals. Connecting server-side conversions and AI lead scoring ensures ad spend chases qualified buyers, not empty clicks.",
    pillars: [
      {
        title: "Offline & CRM Conversion Sync",
        description:
          "Pass verified qualified-lead milestones back to Google and Meta so automated bidding prioritizes revenue quality.",
        tag: "Signal Quality",
      },
      {
        title: "Search Term & Negative Mining",
        description:
          "Cluster search term reports rapidly to spot wasted spend and surface profitable high-intent variations.",
        tag: "Lower CPA",
      },
      {
        title: "Structured Creative Testing",
        description:
          "Analyze hook performance across ad formats so creative refreshes build on proven messaging winners.",
        tag: "Creative ROI",
      },
    ],
    guardrailNote:
      "Strict budget caps, weekly search audits, and human campaign oversight protect ad spend efficiency.",
  },
  "content-marketing": {
    badge: "Research-Driven Content",
    headline: "Using AI Research Without",
    accentWord: "Generic Copy",
    summary:
      "Readers and search engines instantly tune out robotic filler. We use AI strictly for structural research, gap audits, and outline synthesis while human specialists craft original, authoritative articles.",
    pillars: [
      {
        title: "Competitive Coverage Audits",
        description:
          "Identify missing subtopics, technical examples, and buyer questions overlooked by existing top results.",
        tag: "Content Depth",
      },
      {
        title: "Practitioner Interview Synthesis",
        description:
          "Transform internal engineering notes and client project learnings into structured, readable guides.",
        tag: "Real Expertise",
      },
      {
        title: "Content Refresh Prioritization",
        description:
          "Highlight declining articles ready for updated screenshots, benchmarks, and internal links.",
        tag: "Compounding Traffic",
      },
    ],
    guardrailNote:
      "Every published piece is fact-checked and human-authored—free from generic fluff or duplicated phrasing.",
  },
  "email-marketing-automation": {
    badge: "Lifecycle Intelligence",
    headline: "Smarter Segmentation &",
    accentWord: "Lifecycle Timing",
    summary:
      "Combining CRM behavior signals with AI-assisted segmentation turns generic email blasts into helpful, timely check-ins tailored to each subscriber's stage.",
    pillars: [
      {
        title: "Behavioral Intent Segmentation",
        description:
          "Group leads automatically by viewed pages, downloaded guides, and engagement recency.",
        tag: "Targeted Sends",
      },
      {
        title: "Dynamic Subject & Copy Testing",
        description:
          "Compare clarity-focused messaging variations systematically while respecting strict deliverability rules.",
        tag: "Higher Opens",
      },
      {
        title: "Reply Intent Detection",
        description:
          "Automatically flag warm prospect replies inside automated sequences and alert your account owner.",
        tag: "Warm Handoff",
      },
    ],
    guardrailNote:
      "SPF, DKIM, DMARC compliance and clear opt-out hygiene protect sender reputation at every step.",
  },
  "conversion-rate-optimization": {
    badge: "Behavioral Analytics",
    headline: "Spotting Drop-Off Friction",
    accentWord: "Faster",
    summary:
      "CRO becomes sharper when AI helps cluster open-ended user survey feedback, exit polls, and session friction signals alongside quantitative funnel drop-off data.",
    pillars: [
      {
        title: "Survey & Feedback Theme Clustering",
        description:
          "Distill hundreds of visitor objections and chat transcripts into ranked messaging improvements.",
        tag: "Voice of Customer",
      },
      {
        title: "Hypothesis Prioritization",
        description:
          "Rank A/B test candidates objectively using traffic volume, friction severity, and implementation effort.",
        tag: "Test Velocity",
      },
      {
        title: "Personalized Clarity Checks",
        description:
          "Ensure value propositions, trust proofs, and CTAs stay concise above the fold across device sizes.",
        tag: "Cleaner UX",
      },
    ],
    guardrailNote:
      "Winning page changes are validated strictly with statistical confidence metrics rather than guesswork.",
  },
  "marketing-funnel-development": {
    badge: "Intelligent Funnels",
    headline: "Funnels Powered by Instant",
    accentWord: "AI Qualification",
    summary:
      "Static lead forms drop interested buyers into slow email queues. Pairing dedicated landing funnels with AI triage, instant calendar routing, and smart follow-ups converts more inquiries cleanly.",
    pillars: [
      {
        title: "Conversational Funnel Guidance",
        description:
          "Help uncertain visitors choose the right package or discovery track dynamically before booking.",
        tag: "Higher Completion",
      },
      {
        title: "Instant Calendar & CRM Sync",
        description:
          "Verify lead details, qualify fit, and present booking slots immediately upon submission.",
        tag: "Zero Wait Time",
      },
      {
        title: "Cross-Channel Follow-Up Flows",
        description:
          "Trigger tailored email, SMS, or WhatsApp reminders paired cleanly with conversion pixel tracking.",
        tag: "Closed-Loop Growth",
      },
    ],
    guardrailNote:
      "Every funnel step tracks attribution transparently from initial ad click through booked consultation.",
  },
};

export function getServiceAiRelation(slug: string): ServiceAiRelationEntry {
  return serviceAiRelations[slug] ?? DEFAULT_AI_RELATION;
}
