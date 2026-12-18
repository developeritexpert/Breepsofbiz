import type { ServiceDetailData } from "./types";

const AI_CAT_NAME = "AI Solutions & Business Automation";
const AI_CAT_SLUG = "ai-solutions-automation";

const DEFAULT_CTA = {
  heading: "Ready to Turn Your Idea Into a Working Solution?",
  description:
    "Let's discuss your requirements and find the right approach for your business.",
  buttonLabel: "Start Your Project",
};

export const aiServices: ServiceDetailData[] = [
  {
    id: "ai-workflow-automation",
    title: "AI Workflow Automation",
    slug: "ai-workflow-automation",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Replace repetitive manual handoffs with intelligent, trigger-driven pipelines across your apps and internal tools.",
    heroHeading: "Intelligent Workflows That Eliminate Repetitive Busywork",
    heroDescription:
      "We connect CRMs, inboxes, spreadsheets, ERPs, and AI decision steps into reliable multi-stage automations with human-in-the-loop approvals and clear audit logs.",
    heroVisual: "ai-workflow",
    heroHighlights: ["Trigger & Webhook Pipelines", "Human Approval Gates", "Error Retries & Audit Logs"],
    introduction: {
      whatItIs:
        "AI workflow automation combines deterministic system integrations (APIs, webhooks, scheduled jobs) with reasoning steps powered by modern language models to triage inputs, enrich records, and execute multi-app actions automatically.",
      problemSolved:
        "Teams waste hours copying customer details between forms, email threads, billing systems, and spreadsheets—introducing human error, slow response times, and operational bottlenecks.",
      whyBusinessesNeedIt:
        "As inquiry volume grows, adding headcount just to route tickets or update databases slows margins. Automated workflows scale operations cleanly without sacrificing oversight.",
      howBreepHelps:
        "Breep Sofbiz audits your existing standard operating procedures, maps decision branches, builds resilient n8n or custom Python/Node.js pipelines, and wires fallback checks so exceptions go straight to your team.",
    },
    capabilities: [
      {
        title: "Cross-Platform Workflow Orchestration",
        description:
          "Connect CRM, helpdesk, Slack, Notion, Google Workspace, and billing APIs into unified event pipelines.",
      },
      {
        title: "AI Classification & Triage",
        description:
          "Automatically categorize incoming requests, extract structured intent, and route tasks by urgency or department.",
      },
      {
        title: "Automated Draft & Approval Flows",
        description:
          "Generate contextual responses or summary reports and pause cleanly for one-click human sign-off before sending.",
      },
      {
        title: "Scheduled Data Sync & Enrichment",
        description:
          "Clean, normalize, and enrich customer or inventory records between disconnected business systems on schedule.",
      },
      {
        title: "Monitoring, Logging & Fallback Rules",
        description:
          "Track every automation run with retry queues, webhook verification, and instant alerts when an external API changes.",
      },
    ],
    featuresBenefits: [
      {
        feature: "Structured JSON validation at every AI step",
        benefit: "Prevents malformed outputs from breaking downstream databases or CRM updates.",
        outcomeMetric: "Consistent downstream data",
      },
      {
        feature: "Hybrid deterministic + LLM branching",
        benefit: "Uses lightweight rules for routine paths and AI only where unstructured reasoning is needed.",
        outcomeMetric: "Controlled API usage",
      },
      {
        feature: "Full run history & human override controls",
        benefit: "Operations teams can inspect inputs, outputs, and re-run failed tasks without engineer intervention.",
        outcomeMetric: "Transparent auditability",
      },
      {
        feature: "Modular webhook architecture",
        benefit: "New tools or departments plug into existing flows without rebuilding the whole stack.",
        outcomeMetric: "Future-ready extensibility",
      },
    ],
    technologies: ["Python", "n8n", "OpenAI API", "Node.js", "PostgreSQL"],
    process: [
      { step: "01", title: "Process Audit", description: "Map existing manual tasks, triggers, edge cases, and systems involved." },
      { step: "02", title: "Architecture & Guardrails", description: "Design data schemas, fallback rules, and human approval checkpoints." },
      { step: "03", title: "Pipeline Build", description: "Implement integrations, prompts, structured outputs, and error handling." },
      { step: "04", title: "Shadow Testing", description: "Validate accuracy against historical data before enabling live actions." },
      { step: "05", title: "Deployment & Monitoring", description: "Ship to production with logging dashboards and ongoing maintenance." },
    ],
    industries: [
      { industry: "Healthcare", useCase: "Patient intake routing, referral triage, and appointment reminder coordination." },
      { industry: "Real Estate", useCase: "Automated portal lead enrichment, viewing scheduling, and contract checklist updates." },
      { industry: "E-commerce", useCase: "Order exception handling, return classification, and supplier restock notifications." },
      { industry: "Professional Services", useCase: "Client onboarding checklists, proposal generation drafts, and timesheet summaries." },
      { industry: "Logistics", useCase: "Shipment status extraction from carrier emails into dispatch dashboards." },
    ],
    relatedServices: [
      "ai-agent-development",
      "ai-voice-assistant-development",
      "ai-powered-lead-management",
      "custom-ai-chatbot-development",
    ],
    faqs: [
      {
        q: "Which tools can you integrate into an AI workflow?",
        a: "Any system with an API, webhook, or database connection—including HubSpot, GoHighLevel, Salesforce, Zoho, Slack, Google Workspace, Shopify, PostgreSQL, and custom internal backends.",
      },
      {
        q: "Should we use n8n or custom code?",
        a: "We recommend n8n when your team wants visual inspection and rapid iteration across standard SaaS tools, and custom Node.js or Python services when complex business logic, heavy data volume, or strict compliance is required.",
      },
      {
        q: "What happens if the AI makes an uncertain decision?",
        a: "We configure confidence thresholds and schema validators so ambiguous items route directly to a Slack or email approval queue rather than triggering automatic external actions.",
      },
      {
        q: "How is project scope and timeline estimated?",
        a: "Scope depends on the number of systems, edge cases, and approval steps involved. After a discovery walkthrough of your current workflow, we share a clear implementation plan and staged milestones.",
      },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "AI Workflow Automation Services — Breep Sofbiz",
    seoDescription:
      "Automate repetitive cross-app workflows with AI decision steps, structured validation, n8n, Python, and Node.js integrations by Breep Sofbiz.",
  },
  {
    id: "custom-ai-chatbot-development",
    title: "Custom AI Chatbot Development",
    slug: "custom-ai-chatbot-development",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Deploy brand-aligned AI assistants across web, WhatsApp, and support portals grounded in your verified business content.",
    heroHeading: "Custom AI Chatbots Grounded in Your Real Business Knowledge",
    heroDescription:
      "Go beyond scripted button trees with conversational assistants that answer nuanced questions, qualify visitors, capture context, and hand off seamlessly to human agents.",
    heroVisual: "ai-chat",
    heroHighlights: ["Website & Portal Embeds", "Verified Source Grounding", "Live Human Escalation"],
    introduction: {
      whatItIs:
        "Custom AI chatbot development creates tailored conversational interfaces trained on your product documentation, pricing policies, FAQs, and live APIs—not generic off-the-shelf widgets.",
      problemSolved:
        "Static chatbots frustrate visitors when questions fall outside rigid scripts, while unguarded AI models risk inventing inaccurate policies or pricing.",
      whyBusinessesNeedIt:
        "Modern visitors expect immediate, accurate answers after hours across both desktop and mobile before committing to a purchase or discovery call.",
      howBreepHelps:
        "We design brand-matched UI widgets, pair retrieval grounding with strict system guardrails, connect CRM/booking tools, and include conversation analytics so you can see every topic customers ask about.",
    },
    capabilities: [
      { title: "Website Chatbot Integration", description: "Lightweight, fast-loading chat interfaces styled cleanly to match your site's design system." },
      { title: "Custom Knowledge-Based Chatbots", description: "Answers strictly grounded in your docs, catalogs, and policies with fallback boundaries." },
      { title: "Customer Support Automation", description: "Resolve common order, onboarding, or troubleshooting questions and summarize tickets for staff." },
      { title: "Lead Qualification Chatbots", description: "Collect project scope, budget fit, and contact details conversationally before booking." },
      { title: "Multi-Channel Chatbot Integration", description: "Connect the same verified brain across web widgets, WhatsApp, or internal Slack channels." },
      { title: "AI Assistant Maintenance", description: "Ongoing prompt evaluation, knowledge refresh pipelines, and model updates as offerings evolve." },
    ],
    featuresBenefits: [
      { feature: "Topic & tone guardrails", benefit: "Keeps the bot focused strictly on your business domain and off irrelevant topics.", outcomeMetric: "On-brand responses" },
      { feature: "Live calendar & CRM booking handoff", benefit: "Moves qualified visitors from chat straight into scheduled discovery calls.", outcomeMetric: "Frictionless lead capture" },
      { feature: "Escalation with full transcript", benefit: "Human agents pick up seamlessly without asking customers to repeat themselves.", outcomeMetric: "Smoother support handoffs" },
      { feature: "Conversation gap analytics", benefit: "Highlights unanswered customer questions so your FAQ and knowledge base improve continuously.", outcomeMetric: "Actionable insights" },
    ],
    technologies: ["OpenAI API", "Anthropic API", "LangChain", "React", "TypeScript", "PostgreSQL"],
    process: [
      { step: "01", title: "Conversation Audit", description: "Review top support tickets, sales questions, and brand tone guidelines." },
      { step: "02", title: "Knowledge Structuring", description: "Clean and chunk documentation, product data, and fallback escalation rules." },
      { step: "03", title: "Assistant & UI Build", description: "Build the backend orchestration, streaming widget, and CRM webhook triggers." },
      { step: "04", title: "Adversarial QA", description: "Test edge cases, off-topic prompts, mobile UX, and handoff reliability." },
      { step: "05", title: "Launch & Tuning", description: "Monitor early transcripts and refine retrieval coverage cleanly." },
    ],
    industries: [
      { industry: "Education", useCase: "Course discovery assistants answering syllabus, batch timing, and admissions queries." },
      { industry: "E-commerce", useCase: "Guided product sizing, compatibility checks, and instant order status lookups." },
      { industry: "Healthcare", useCase: "Pre-visit clinic FAQ guidance, department routing, and non-clinical scheduling help." },
      { industry: "Real Estate", useCase: "Property preference capture, neighborhood Q&A, and viewing booking." },
    ],
    relatedServices: [
      "business-knowledge-assistants-rag",
      "ai-powered-lead-management",
      "ai-agent-development",
      "ai-workflow-automation",
    ],
    faqs: [
      { q: "How do you stop the chatbot from making things up?", a: "We restrict responses using retrieval grounding against your approved content, explicit refusal rules when information is missing, and automated evaluation suites." },
      { q: "Can it integrate with our existing CRM or live chat tool?", a: "Yes. We can push captured leads, tags, and transcripts directly into CRMs, email inboxes, helpdesks, or calendar booking links." },
      { q: "How do we update the bot when our prices or services change?", a: "We set up simple document sync workflows or database updates so you can refresh knowledge sources without touching code." },
      { q: "Can we deploy on both our website and messaging apps?", a: "Yes, we design shared backend APIs so a single verified assistant powers your web chat alongside supported messaging channels." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Custom AI Chatbot Development — Breep Sofbiz",
    seoDescription: "Build custom, grounded AI chatbots for customer support, lead qualification, and website integration with Breep Sofbiz.",
  },
  {
    id: "ai-agent-development",
    title: "AI Agent Development",
    slug: "ai-agent-development",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Build multi-step autonomous agents capable of researching, calling tools, verifying results, and coordinating tasks safely.",
    heroHeading: "Tool-Using AI Agents Built With Predictable Guardrails",
    heroDescription:
      "We architect LangGraph and custom agent systems that plan subtasks, query internal APIs, synthesize multi-source data, and pause cleanly for human approval on high-impact actions.",
    heroVisual: "ai-agent",
    heroHighlights: ["Multi-Step Tool Execution", "Deterministic State Graphs", "Permission & Spend Limits"],
    introduction: {
      whatItIs:
        "Unlike single-turn prompt wrappers, AI agents inspect a goal, break it into discrete steps, invoke databases or third-party APIs safely, verify outputs, and iterate until completion.",
      problemSolved:
        "Complex operational tasks—such as vendor comparison, account research, or multi-system reconciliations—cannot be solved with a single static prompt or rigid script.",
      whyBusinessesNeedIt:
        "Focused internal agents compress hours of analyst preparation into minutes while keeping decision authority firmly in your team's hands.",
      howBreepHelps:
        "We design bounded state-machine agent architectures with strict tool permissions, step budgets, structured logging, and evaluation harnesses before deploying to your team.",
    },
    capabilities: [
      { title: "Research & Synthesis Agents", description: "Gather, cross-check, and summarize multi-source internal or approved web records into structured briefs." },
      { title: "Operations & Back-Office Agents", description: "Execute multi-step database updates, ticket diagnostics, and reporting workflows with validation." },
      { title: "Tool & Function Calling Architecture", description: "Expose clean, typed internal API actions with role-scoped permissions and parameter checks." },
      { title: "Human-in-the-Loop Checkpoints", description: "Pause workflows for explicit team approval before emails, invoices, or external mutations fire." },
      { title: "Agent Evaluation & Observability", description: "Trace every reasoning step, token spend, latency metric, and tool failure in real time." },
    ],
    featuresBenefits: [
      { feature: "State-graph workflow control", benefit: "Eliminates runaway loops by bounding transitions and max step counts.", outcomeMetric: "Predictable execution" },
      { feature: "Scoped read/write tool permissions", benefit: "Ensures agents can never invoke sensitive endpoints without authorization.", outcomeMetric: "Enterprise-grade safety" },
      { feature: "Step-by-step execution traces", benefit: "Engineers and operators can inspect exactly why an agent took every action.", outcomeMetric: "Full debuggability" },
      { feature: "Model-agnostic orchestration", benefit: "Switch underlying models cleanly across subtasks to optimize speed and quality.", outcomeMetric: "Flexible cost control" },
    ],
    technologies: ["Python", "LangGraph", "LangChain", "OpenAI API", "Anthropic API", "FastAPI", "PostgreSQL"],
    process: [
      { step: "01", title: "Task Decomposition", description: "Define exact goal boundaries, tool inputs, and actions needing approval." },
      { step: "02", title: "Graph & Tool Design", description: "Build typed tool wrappers and bounded state transitions in LangGraph." },
      { step: "03", title: "Evaluation Dataset", description: "Create realistic scenario tests covering happy paths and failure recovery." },
      { step: "04", title: "Sandbox Trials", description: "Run dry-run simulations with internal operators reviewing drafted actions." },
      { step: "05", title: "Controlled Rollout", description: "Deploy with step limits, trace logging, and iterative refinement." },
    ],
    industries: [
      { industry: "Finance", useCase: "Automated due-diligence document prep, compliance checklist drafting, and variance briefs." },
      { industry: "Professional Services", useCase: "Proposal research preparation, SOW alignment checks, and CRM account briefs." },
      { industry: "Logistics", useCase: "Exception diagnosis across carrier delays and proactive customer notification drafts." },
      { industry: "E-commerce", useCase: "Catalog QA checks, marketplace attribute mapping, and merchandising briefs." },
    ],
    relatedServices: [
      "ai-workflow-automation",
      "business-knowledge-assistants-rag",
      "ai-document-processing",
      "generative-ai-application-development",
    ],
    faqs: [
      { q: "How do you prevent AI agents from taking unintended actions?", a: "Every write or external action is gated behind schema checks, strict permission scopes, max-iteration caps, and optional human approval prompts." },
      { q: "When do we need an AI agent instead of a workflow automation?", a: "Use workflow automation when steps are known in advance. Use an agent when the sequence depends dynamically on what the system discovers along the way." },
      { q: "Can agents integrate with proprietary internal databases?", a: "Yes. We wrap your internal services in authenticated FastAPI or Node endpoints with strict read/write boundaries." },
      { q: "How are token costs kept under control?", a: "We pair concise context passing, step limits, caching, and lightweight models for classification alongside frontier models only where reasoning requires it." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "AI Agent Development — Breep Sofbiz",
    seoDescription: "Custom multi-step AI agent development using LangGraph, Python, FastAPI, and OpenAI/Anthropic APIs with built-in guardrails.",
  },
  {
    id: "ai-voice-assistant-development",
    title: "AI Voice Assistant Development",
    slug: "ai-voice-assistant-development",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Build natural, low-latency voice agents for inbound call handling, appointment scheduling, and spoken customer workflows.",
    heroHeading: "Natural Voice Assistants for Inbound Support & Booking",
    heroDescription:
      "Handle routine phone inquiries, verify caller details, check live calendar availability, and warm-transfer complex calls to your team with full spoken context summaries.",
    heroVisual: "ai-voice",
    heroHighlights: ["Low-Latency Speech Pipeline", "Live Calendar Booking", "Warm Human Transfer"],
    introduction: {
      whatItIs:
        "AI voice assistant development combines speech recognition, fast conversational reasoning, natural text-to-speech, and telephony APIs to deliver responsive voice interactions.",
      problemSolved:
        "Missed phone calls, long hold queues, and repetitive appointment rescheduling drain staff time and cost businesses high-intent callers.",
      whyBusinessesNeedIt:
        "Phone and voice channels remain primary touchpoints across service businesses—24/7 natural voice handling ensures callers never hit an unanswered line.",
      howBreepHelps:
        "We design clear call scripts with interruption handling, connect calendar/CRM APIs for real actions during calls, and enforce clean escalation to staff when empathy or judgment is required.",
    },
    capabilities: [
      { title: "Inbound Reception & Triage", description: "Answer common caller questions, capture callback details, and route urgent inquiries immediately." },
      { title: "Appointment Booking & Reminders", description: "Check live slot availability and confirm, reschedule, or cancel bookings over voice." },
      { title: "CRM Call Logging & Summaries", description: "Transcribe calls, extract structured intent tags, and push clean notes into your CRM automatically." },
      { title: "Warm Transfer & Escalation Rules", description: "Hand live callers smoothly to human representatives alongside a brief summary." },
      { title: "Multilingual & Accent Robustness", description: "Configure clear speech profiles, custom business vocabularies, and calm pacing." },
    ],
    featuresBenefits: [
      { feature: "Natural barge-in & interruption handling", benefit: "Callers can speak naturally without waiting for long robotic monologues to finish.", outcomeMetric: "Fluid conversations" },
      { feature: "Real-time API execution mid-call", benefit: "Books calendars or looks up order statuses while the customer is still on the line.", outcomeMetric: "First-call resolution" },
      { feature: "Explicit call disclosure & consent flows", benefit: "Clearly identifies automated assistance and supports opt-out to human support.", outcomeMetric: "Trustworthy caller UX" },
      { feature: "Structured post-call analytics", benefit: "Every call creates a searchable transcript and action item inside your dashboard.", outcomeMetric: "Zero lost details" },
    ],
    technologies: ["Python", "FastAPI", "OpenAI API", "Node.js", "PostgreSQL"],
    process: [
      { step: "01", title: "Call Flow Mapping", description: "Identify high-frequency inbound intents, compliance disclosures, and transfer triggers." },
      { step: "02", title: "Prompt & Voice Tuning", description: "Shape concise spoken phrasing, pronunciation lists, and calm conversational pacing." },
      { step: "03", title: "Telephony & API Wiring", description: "Connect voice streaming, calendar/CRM lookups, and call recording logs." },
      { step: "04", title: "Latency & Edge Testing", description: "Test noisy environments, interruptions, accents, and live transfer fallbacks." },
      { step: "05", title: "Phased Go-Live", description: "Roll out after-hours or overflow lines first, then expand based on caller feedback." },
    ],
    industries: [
      { industry: "Healthcare", useCase: "Clinic reception overflow handling, appointment confirmations, and hours/location Q&A." },
      { industry: "Real Estate", useCase: "Property listing inquiries, buyer pre-qualification, and agent callback scheduling." },
      { industry: "Travel & Hospitality", useCase: "Booking confirmations, check-in guidance, and concierge FAQ support." },
      { industry: "Professional Services", useCase: "After-hours consultation booking and intake routing for clinics or firms." },
    ],
    relatedServices: [
      "custom-ai-chatbot-development",
      "ai-powered-lead-management",
      "ai-workflow-automation",
      "ai-agent-development",
    ],
    faqs: [
      { q: "Can the voice assistant transfer a call to a human mid-conversation?", a: "Yes. Whenever a caller asks for a specialist or hits a configured escalation topic, the system transfers the call with full context notes." },
      { q: "How fast does the voice assistant respond?", a: "We optimize streaming transcription, concise prompt design, and low-latency endpoints so pauses feel natural during back-and-forth speech." },
      { q: "Will callers know they are speaking with an automated assistant?", a: "Yes—we design transparent greetings and consent workflows tailored to your business and local communication standards." },
      { q: "Does it log calls back into our CRM?", a: "Every call can log recordings, structured transcripts, caller intent, and booked appointment details directly into your CRM or database." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "AI Voice Assistant Development — Breep Sofbiz",
    seoDescription: "Build natural, responsive AI voice assistants for inbound call triage, appointment scheduling, and CRM integration.",
  },
  {
    id: "business-knowledge-assistants-rag",
    title: "Business Knowledge Assistants (RAG)",
    slug: "business-knowledge-assistants-rag",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Turn internal manuals, PDFs, SOPs, and project archives into a permission-aware search and Q&A workspace with citations.",
    heroHeading: "Trusted Internal Answers With Source Citations Every Time",
    heroDescription:
      "We build Retrieval-Augmented Generation (RAG) assistants connected to your Notion, Drive, PDFs, and databases—delivering instant, cited answers scoped strictly by user permissions.",
    heroVisual: "ai-rag",
    heroHighlights: ["Inline Source Citations", "Role-Based Access Control", "Hybrid Vector + Keyword Search"],
    introduction: {
      whatItIs:
        "Business Knowledge Assistants (RAG) retrieve relevant snippets from your company's indexed policies, engineering specs, and documents in real time before generating a cited answer.",
      problemSolved:
        "Critical knowledge is buried across folders, wikis, Slack threads, and long PDFs, forcing employees to interrupt senior staff or spend hours hunting for accurate policies.",
      whyBusinessesNeedIt:
        "Generic public AI chatbots don't know your proprietary processes and expose confidentiality risks. A private RAG assistant unlocks internal knowledge safely.",
      howBreepHelps:
        "Breep Sofbiz builds custom chunking, metadata tagging, hybrid vector + keyword retrieval in Pinecone/PostgreSQL, and citation verification—ensuring employees see the exact source page behind every answer.",
    },
    capabilities: [
      { title: "Document Ingestion & Sync Pipelines", description: "Automatically index updates from PDFs, DOCX, Notion, Confluence, Google Drive, and databases." },
      { title: "Hybrid Semantic & Keyword Search", description: "Combine embeddings with exact SKU, policy code, and clause matching for high retrieval precision." },
      { title: "Citation & Source Verification", description: "Link every statement back to its exact source file, section title, and page reference." },
      { title: "Permission-Scoped Access Filters", description: "Respect department roles so finance, HR, and operations only retrieve authorized records." },
      { title: "Domain-Specific Evaluation Suites", description: "Measure retrieval accuracy and answer faithfulness across real employee test queries." },
    ],
    featuresBenefits: [
      { feature: "Verifiable page & document links", benefit: "Teams never blindly trust an answer—they click directly into the source document.", outcomeMetric: "Zero blind guessing" },
      { feature: "Incremental re-indexing", benefit: "New policy versions replace outdated chunks cleanly so old guidance never leaks back.", outcomeMetric: "Always-fresh answers" },
      { feature: "Zero training on your private data", benefit: "Uses isolated enterprise APIs and dedicated vector indexes inside your infrastructure.", outcomeMetric: "Confidential data stays private" },
      { feature: "Custom web portal or Slack interface", benefit: "Meets employees inside the workspace tools they already open every morning.", outcomeMetric: "High team adoption" },
    ],
    technologies: ["Python", "LlamaIndex", "LangChain", "OpenAI API", "Anthropic API", "Pinecone", "PostgreSQL"],
    process: [
      { step: "01", title: "Corpus & Access Audit", description: "Inventory document formats, update cadence, and role-level visibility rules." },
      { step: "02", title: "Chunking & Indexing Strategy", description: "Design table-aware parsing, metadata tags, and hybrid search indexing." },
      { step: "03", title: "Retrieval & UI Build", description: "Implement RAG pipelines, citation formatting, and search/chat UI." },
      { step: "04", title: "Retrieval Benchmarking", description: "Test real team queries against golden Q&A pairs for precision and grounding." },
      { step: "05", title: "Sync Automation & Handoff", description: "Deploy scheduled sync jobs alongside usage analytics dashboards." },
    ],
    industries: [
      { industry: "Healthcare", useCase: "Fast, cited lookup across clinical SOPs, onboarding guides, and equipment manuals." },
      { industry: "Manufacturing", useCase: "Floor technician assistants querying maintenance schematics, safety protocols, and part specs." },
      { industry: "Finance", useCase: "Cited internal guidance across compliance handbooks, underwriting checklists, and audit docs." },
      { industry: "Education", useCase: "Faculty and student study companions grounded strictly in approved course syllabi." },
    ],
    relatedServices: [
      "custom-ai-chatbot-development",
      "ai-document-processing",
      "ai-agent-development",
      "database-design-management",
    ],
    faqs: [
      { q: "Why not just paste PDFs into a generic chat tool?", a: "Generic chat tools hit context limits, lack permission controls, don't sync automatically when files change, and cannot enforce strict inline citations across thousands of pages." },
      { q: "Can our RAG assistant read tables and scanned PDFs cleanly?", a: "Yes. We build layout-aware extraction and OCR preprocessing so structured tables, schedules, and multi-column PDFs remain accurate during retrieval." },
      { q: "How do you restrict confidential HR or finance files?", a: "Access control metadata is attached to every indexed chunk and filtered deterministically at query time based on the authenticated user's role." },
      { q: "Where can our knowledge assistant live?", a: "It can run as a standalone internal React web app, inside your existing portal, or connected to Slack or Microsoft Teams." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Business Knowledge Assistants (RAG) — Breep Sofbiz",
    seoDescription: "Build private, permission-aware RAG knowledge assistants with source citations using LlamaIndex, Pinecone, PostgreSQL, and Python.",
  },
  {
    id: "ai-powered-lead-management",
    title: "AI-Powered Lead Management",
    slug: "ai-powered-lead-management",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Qualify inbound inquiries, enrich lead context, draft personalized follow-ups, and route hot prospects automatically.",
    heroHeading: "Respond Faster & Qualify Leads Without Manual Sorting",
    heroDescription:
      "Turn raw contact forms, DMs, and ad leads into clean, prioritized CRM records with instant tailored follow-ups and automated rep routing.",
    heroVisual: "ai-workflow",
    heroHighlights: ["Instant Lead Qualification", "CRM Enrichment & Scoring", "Smart Rep Routing"],
    introduction: {
      whatItIs:
        "AI-powered lead management automates the critical minutes between an inquiry arriving and your sales team starting a well-informed conversation.",
      problemSolved:
        "Sales reps waste time manually researching vague form submissions, chasing low-fit inquiries, or letting warm prospects go cold over weekends.",
      whyBusinessesNeedIt:
        "Speed and relevance determine conversion rates on high-intent traffic—structured qualification keeps top prospects engaged while keeping your pipeline clean.",
      howBreepHelps:
        "We connect web forms, landing pages, and ad funnels to intelligent qualification steps, CRM field normalization, calendar routing, and rep notification digests.",
    },
    capabilities: [
      { title: "Conversational Intake & Qualification", description: "Capture project type, timeline, and service fit without overwhelming prospects with long forms." },
      { title: "Inbound Lead Enrichment & Scoring", description: "Standardize company notes, summarize inquiry intent, and flag high-priority deals cleanly." },
      { title: "Instant Follow-Up Drafting", description: "Prepare tailored email or WhatsApp responses referencing the exact service the prospect asked about." },
      { title: "Territory & Specialist Routing", description: "Assign leads automatically to the right account manager, calendar, or pipeline stage." },
      { title: "Re-Engagement & Nurture Triggers", description: "Spot stalled conversations in your CRM and suggest timely, context-aware check-ins." },
    ],
    featuresBenefits: [
      { feature: "Clean structured CRM fields", benefit: "Eliminates messy free-text notes with consistent tags, categories, and intent labels.", outcomeMetric: "Cleaner sales pipelines" },
      { feature: "Around-the-clock initial response", benefit: "Prospects receive helpful next steps and booking links immediately after inquiring.", outcomeMetric: "Zero cold leads" },
      { feature: "Unified multi-channel capture", benefit: "Consolidates website forms, ads, chatbots, and email inquiries in one pipeline.", outcomeMetric: "Single source of truth" },
      { feature: "Rep digest notifications", benefit: "Sends sales teams concise Slack or email briefs instead of raw form dumps.", outcomeMetric: "Faster call prep" },
    ],
    technologies: ["OpenAI API", "n8n", "Node.js", "PostgreSQL", "TypeScript"],
    process: [
      { step: "01", title: "Funnel & CRM Review", description: "Examine lead sources, qualification criteria, and existing CRM stages." },
      { step: "02", title: "Scoring & Routing Rules", description: "Define clear service tags, priority logic, and human takeover triggers." },
      { step: "03", title: "Automation Build", description: "Wire form webhooks, AI summarization, CRM syncs, and booking calendars." },
      { step: "04", title: "Quality Review", description: "Verify tone of drafted follow-ups and test routing rules across sample leads." },
      { step: "05", title: "Go-Live & Refinement", description: "Track conversion stages and adjust scoring weights based on closed deals." },
    ],
    industries: [
      { industry: "Real Estate", useCase: "Buyer/renter qualification across portal leads and automated agent viewing bookings." },
      { industry: "Education", useCase: "Student course counseling intake, batch matching, and follow-up scheduling." },
      { industry: "Professional Services", useCase: "Discovery call screening, service categorization, and brief generation for partners." },
      { industry: "Finance", useCase: "Advisor inquiry intake routing tailored by wealth, tax, or business service need." },
    ],
    relatedServices: [
      "custom-ai-chatbot-development",
      "marketing-funnel-development",
      "crm-erp-integration",
      "ai-workflow-automation",
    ],
    faqs: [
      { q: "Will AI send emails automatically without our review?", a: "That is completely your choice—we can configure immediate helpful acknowledgments alongside rep-reviewed drafts for custom proposals." },
      { q: "Does this work with GoHighLevel, HubSpot, or Zoho?", a: "Yes, we integrate directly with popular CRMs via official APIs and webhooks, or connect to your custom backend." },
      { q: "Can it distinguish spam from genuine prospects?", a: "Yes. Classification rules combined with validation checks filter out obvious spam before it clutters your sales pipeline." },
      { q: "How do we measure if lead routing is helping?", a: "We track lead response times, qualification completion, and booked discovery call stages directly inside your CRM reports." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "AI-Powered Lead Management — Breep Sofbiz",
    seoDescription: "Automate lead qualification, CRM enrichment, tailored follow-ups, and specialist routing with AI workflows from Breep Sofbiz.",
  },
  {
    id: "ai-document-processing",
    title: "AI Document Processing",
    slug: "ai-document-processing",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Extract structured line items, validate clauses, and sync data cleanly from invoices, receipts, forms, and PDFs.",
    heroHeading: "Turn Unstructured PDFs & Forms Into Clean Structured Data",
    heroDescription:
      "Replace manual invoice entry and document checking with automated OCR, schema-enforced AI extraction, confidence flagging, and direct ERP/database syncing.",
    heroVisual: "ai-rag",
    heroHighlights: ["Layout-Aware OCR Extraction", "Strict JSON Schema Checks", "Exception Review Queue"],
    introduction: {
      whatItIs:
        "AI document processing combines vision/OCR parsing with language models and validation rules to pull accurate fields and line items from messy PDFs, scans, and email attachments.",
      problemSolved:
        "Template-only OCR breaks whenever a vendor changes invoice layout, forcing finance or operations teams back into manual spreadsheet typing.",
      whyBusinessesNeedIt:
        "High-volume paperwork slows billing cycles, vendor payouts, onboarding verification, and compliance checks while introducing costly transcription errors.",
      howBreepHelps:
        "We build resilient ingestion pipelines with Pydantic/Zod validation, cross-field math checks (subtotal + tax = total), confidence scoring, and a clean review queue for edge cases.",
    },
    capabilities: [
      { title: "Multi-Format Parsing & OCR", description: "Handle native PDFs, scanned images, receipts, email attachments, and tabular spreadsheets." },
      { title: "Invoice & PO Line-Item Extraction", description: "Capture vendor info, tax IDs, SKUs, quantities, unit prices, and totals into structured schemas." },
      { title: "Contract & Application Triage", description: "Highlight key dates, renewal terms, missing signatures, or non-standard clauses for quick review." },
      { title: "Cross-Field Validation Checks", description: "Automatically verify totals, currency formats, and mandatory fields before posting records." },
      { title: "Review Dashboard & ERP Sync", description: "Approve clean matches automatically and route flagged fields side-by-side next to the original scan." },
    ],
    featuresBenefits: [
      { feature: "Layout-independent extraction", benefit: "Adapts naturally across varying supplier templates without brittle coordinate boxes.", outcomeMetric: "Minimal template upkeep" },
      { feature: "Automated arithmetic verification", benefit: "Catches OCR misreads immediately if extracted line items fail total checks.", outcomeMetric: "High data integrity" },
      { feature: "Side-by-side human review UI", benefit: "Reviewers verify low-confidence fields in seconds rather than re-typing whole forms.", outcomeMetric: "Focused operator effort" },
      { feature: "Direct export to accounting or DB", benefit: "Pushes verified records straight into PostgreSQL, ERPs, or billing pipelines.", outcomeMetric: "End-to-end flow" },
    ],
    technologies: ["Python", "FastAPI", "OpenAI API", "Anthropic API", "PostgreSQL", "React"],
    process: [
      { step: "01", title: "Sample Collection", description: "Inspect 20–50 representative documents including poor scans and unusual edge formats." },
      { step: "02", title: "Target Schema Definition", description: "Lock exact output fields, math validations, and exception triggers." },
      { step: "03", title: "Extraction Engine Build", description: "Implement OCR preprocessing, multimodal AI parsing, and schema checks." },
      { step: "04", title: "Accuracy Benchmarking", description: "Measure field-level precision against manually verified ground-truth documents." },
      { step: "05", title: "Review Queue & Integration", description: "Connect the approval interface and downstream ERP/database webhooks." },
    ],
    industries: [
      { industry: "Finance", useCase: "Accounts payable invoice extraction, bank statement categorization, and tax form checks." },
      { industry: "Logistics", useCase: "Bills of lading, customs declarations, and delivery note digitization." },
      { industry: "Healthcare", useCase: "Insurance card verification, intake form digitization, and lab referral extraction." },
      { industry: "Real Estate", useCase: "Lease abstraction, key renewal date extraction, and inspection summary parsing." },
    ],
    relatedServices: [
      "business-knowledge-assistants-rag",
      "ai-workflow-automation",
      "crm-erp-integration",
      "database-design-management",
    ],
    faqs: [
      { q: "Can it process handwritten notes or skewed mobile phone scans?", a: "Modern multimodal vision models combined with image preprocessing handle tilted scans well, and low-legibility fields automatically trigger human review." },
      { q: "How do you guarantee extracted numbers are accurate?", a: "We pair extraction with programmatic validation rules—such as verifying tax percentages, date formats, and line-item sum equality—before anything posts." },
      { q: "Do documents get stored permanently on third-party AI servers?", a: "No. We configure zero-data-retention enterprise API settings and store files strictly in your controlled cloud storage and database." },
      { q: "Can extracted data sync straight to QuickBooks, Xero, or custom software?", a: "Yes, verified JSON outputs can post directly to accounting APIs, ERPs, or internal databases." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "AI Document Processing Services — Breep Sofbiz",
    seoDescription: "Automate data extraction and validation from invoices, PDFs, forms, and scans using Python, FastAPI, and multimodal AI.",
  },
  {
    id: "generative-ai-application-development",
    title: "Generative AI Application Development",
    slug: "generative-ai-application-development",
    category: "ai",
    categoryName: AI_CAT_NAME,
    categorySlug: AI_CAT_SLUG,
    shortDescription:
      "Design and launch full-stack AI-native SaaS products, interactive copilots, and domain-specific content workflows.",
    heroHeading: "End-to-End AI Products Built for Real-World Scale",
    heroDescription:
      "From streaming React UIs and prompt orchestration to auth, usage metering, and evaluation pipelines—we turn generative AI concepts into dependable production applications.",
    heroVisual: "ai-agent",
    heroHighlights: ["Streaming Product UX", "Prompt Versioning & Evals", "Usage Quotas & Multi-Tenant Auth"],
    introduction: {
      whatItIs:
        "Generative AI application development spans full-stack product engineering tailored specifically around LLM streaming UX, background jobs, vector storage, billing quotas, and prompt management.",
      problemSolved:
        "Turning an AI prototype into a real product often stalls over slow responses, messy markdown outputs, unpredictable API bills, and inconsistent quality across users.",
      whyBusinessesNeedIt:
        "Whether launching a commercial AI SaaS product or a bespoke internal copilot, users judge reliability and interface clarity just as heavily as model intelligence.",
      howBreepHelps:
        "Breep Sofbiz builds complete full-stack AI apps using React/TypeScript frontends, Python/FastAPI or Node.js backends, streaming UI patterns, rate limiting, and clean evaluation telemetry.",
    },
    capabilities: [
      { title: "Interactive Copilot & Canvas UIs", description: "Streaming token output, inline regeneration, version history, and human editing workflows." },
      { title: "Multi-Model Orchestration Backend", description: "Route tasks dynamically across OpenAI, Anthropic, or open-weight models with fallback resilience." },
      { title: "Prompt Management & Evaluation", description: "Version prompts cleanly, log user feedback, and run regression evals before releases." },
      { title: "Tenant Quotas, Auth & Billing", description: "Role-based access control, usage metering, rate limits, and Stripe subscription integration." },
      { title: "Background Job & Webhook Queues", description: "Process long-running generation batches reliably without blocking user interfaces." },
    ],
    featuresBenefits: [
      { feature: "Responsive streaming UI", benefit: "Eliminates dead loading spinners with immediate progressive output and clean cancellation.", outcomeMetric: "Snappy user experience" },
      { feature: "Per-tenant cost & rate controls", benefit: "Prevents abuse and keeps unit economics healthy as user usage scales.", outcomeMetric: "Predictable margins" },
      { feature: "Structured artifacts & export", benefit: "Users export clean PDFs, spreadsheets, or formatted drafts—not walls of raw chat text.", outcomeMetric: "Practical workflow fit" },
      { feature: "Full ownership of IP & codebase", benefit: "Clean, documented TypeScript and Python repositories deployable on your own cloud.", outcomeMetric: "Zero vendor lock-in" },
    ],
    technologies: ["React", "TypeScript", "Python", "FastAPI", "OpenAI API", "Anthropic API", "LangChain", "PostgreSQL"],
    process: [
      { step: "01", title: "Product & UX Discovery", description: "Define user workflows, prompt inputs, output formats, and monetization or team roles." },
      { step: "02", title: "System & Model Prototype", description: "Validate prompt quality and structured output schemas against real test inputs." },
      { step: "03", title: "Full-Stack App Build", description: "Implement frontend workspace, auth, API orchestration, streaming, and billing." },
      { step: "04", title: "Eval & Load Testing", description: "Benchmark output consistency, error fallbacks, and rate-limit behavior." },
      { step: "05", title: "Production Launch & Iteration", description: "Ship telemetry dashboards and iterate using real usage feedback." },
    ],
    industries: [
      { industry: "Education", useCase: "Adaptive quiz generators, interactive study copilots, and rubric-guided feedback tools." },
      { industry: "Media & Entertainment", useCase: "Editorial research desks, script structuring aids, and multi-format content repurposing." },
      { industry: "E-commerce", useCase: "Automated SEO product copy tools, attribute normalization, and merchandising assistants." },
      { industry: "Professional Services", useCase: "Bespoke client portal copilots, proposal workspaces, and automated brief builders." },
    ],
    relatedServices: [
      "saas-platform-development",
      "ai-agent-development",
      "business-knowledge-assistants-rag",
      "custom-web-application-development",
    ],
    faqs: [
      { q: "Can you build both the AI backend and the web frontend?", a: "Yes—our team handles UI/UX design in Figma, React/TypeScript frontend development, FastAPI/Node.js orchestration, and cloud deployment." },
      { q: "Which AI model providers do you support?", a: "We work across OpenAI, Anthropic, and compatible endpoints, architecting clean abstractions so you can switch or combine models easily." },
      { q: "How do you prevent unexpected API bills?", a: "We implement token budgeting, user rate limits, caching for repeated queries, and usage dashboards from day one." },
      { q: "Do we own the full source code?", a: "Yes, everything is built in standard frameworks inside your repository with complete code ownership." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Generative AI Application Development — Breep Sofbiz",
    seoDescription: "Full-stack generative AI SaaS and copilot development with React, TypeScript, Python, FastAPI, OpenAI, and Anthropic APIs.",
  },
];
