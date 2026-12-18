import type { ServiceDetailData } from "./types";

const CLOUD_CAT_NAME = "Cloud, Software & Integration";
const CLOUD_CAT_SLUG = "cloud-software-integration";

const DEFAULT_CTA = {
  heading: "Ready to Turn Your Idea Into a Working Solution?",
  description:
    "Let's discuss your requirements and find the right approach for your business.",
  buttonLabel: "Start Your Project",
};

export const cloudServices: ServiceDetailData[] = [
  {
    id: "cloud-application-development",
    title: "Cloud Application Development",
    slug: "cloud-application-development",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Design and deploy resilient cloud-native services on AWS, Google Cloud, or Azure built for uptime, security, and cost clarity.",
    heroHeading: "Resilient Cloud-Native Systems Built to Scale Without Surprises",
    heroDescription:
      "We architect containerized APIs, serverless workers, managed queues, and object storage workflows tuned for high availability and predictable infrastructure bills.",
    heroVisual: "cloud-infra",
    heroHighlights: ["Docker & Managed Cloud", "Serverless Workers & Queues", "Cost-Aware Auto-Scaling"],
    introduction: {
      whatItIs:
        "Cloud application development structures software into modular stateless services, managed databases, event queues, and isolated storage running natively across modern cloud providers.",
      problemSolved:
        "Single-server apps crash under seasonal traffic spikes, lock up while processing background files, and turn deployments into risky midnight checklists.",
      whyBusinessesNeedIt:
        "Cloud-native systems absorb traffic bursts gracefully, isolate failures cleanly, and let teams deploy multiple times a day without downtime.",
      howBreepHelps:
        "Breep Sofbiz selects right-sized cloud primitives on AWS, GCP, or Azure—avoiding over-engineered Kubernetes complexity when lean containers or serverless functions solve the need better.",
    },
    capabilities: [
      { title: "Containerized Service Architecture", description: "Package backends reliably in Docker with health checks and graceful shutdowns." },
      { title: "Async Job & Event Queues", description: "Offload emails, PDF generation, and heavy data syncs into monitored background queues." },
      { title: "Managed Storage & CDN Setup", description: "Signed URLs for private uploads alongside edge caching for fast global assets." },
      { title: "Auto-Scaling & Zero-Downtime Rollouts", description: "Blue-green or rolling deployments that handle traffic spikes automatically." },
      { title: "Centralized Logs & Alerting", description: "Structured request tracing, latency tracking, and actionable uptime alerts." },
    ],
    featuresBenefits: [
      { feature: "Pragmatic service sizing", benefit: "Starts with clean managed services rather than fragile over-complex cluster sprawl.", outcomeMetric: "Controlled monthly cloud bills" },
      { feature: "Asynchronous task separation", benefit: "Background processing bursts never stall user-facing web API responses.", outcomeMetric: "Consistent API speed" },
      { feature: "Environment parity via Docker", benefit: "Local development matches staging and production identically.", outcomeMetric: "Reliable deployments" },
      { feature: "Private VPC & secret hygiene", benefit: "Databases and internal workers sit off the public internet behind scoped IAM roles.", outcomeMetric: "Hardened cloud posture" },
    ],
    technologies: ["AWS", "Google Cloud", "Docker", "Node.js", "PostgreSQL", "Redis", "GitHub Actions"],
    process: [
      { step: "01", title: "Workload & Traffic Assessment", description: "Evaluate peak concurrency, storage volume, latency targets, and compliance scope." },
      { step: "02", title: "Cloud Blueprint", description: "Design VPC boundaries, compute tier, managed DBs, and cost guardrails." },
      { step: "03", title: "Infrastructure & Service Build", description: "Implement containerized services, queues, automated CI/CD, and IaC configs." },
      { step: "04", title: "Load & Failover Checks", description: "Test health recovery, queue retries, and zero-downtime deployment rollbacks." },
      { step: "05", title: "Observability & Handover", description: "Configure budget alerts, log dashboards, and operational runbooks." },
    ],
    industries: [
      { industry: "Finance", useCase: "Audit-ready transaction pipelines with encrypted backups and isolated environments." },
      { industry: "Healthcare", useCase: "Secure file ingestion, role-scoped storage, and monitored background workers." },
      { industry: "E-commerce", useCase: "High-concurrency campaign storefronts and inventory event processing queues." },
      { industry: "Logistics", useCase: "Real-time telemetry ingestion and fleet status tracking backends." },
    ],
    relatedServices: [
      "cloud-migration-services",
      "website-hosting-deployment",
      "saas-platform-development",
      "database-design-management",
    ],
    faqs: [
      { q: "Which cloud provider do you recommend: AWS, GCP, or Azure?", a: "Each has strong managed Postgres, containers, and object storage. We match your existing team credits, compliance rules, or SaaS stack—without locking you into proprietary traps." },
      { q: "Do we need Kubernetes on day one?", a: "Usually no. Managed containers or serverless runners cover 90% of workloads cleanly with far lower operational complexity until scale truly demands Kubernetes." },
      { q: "How do you control monthly cloud costs?", a: "Right-sized instances, cold storage archival, cache hits via Redis, and billing threshold alerts ensure zero surprise invoices." },
      { q: "Will our team receive full IAM and repo access?", a: "Yes—everything runs under your company's own cloud account with documented deployment pipelines." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Cloud Application Development — Breep Sofbiz",
    seoDescription: "Build scalable, cost-aware cloud-native applications on AWS, GCP, Docker, Node.js, PostgreSQL, and Redis.",
  },
  {
    id: "cloud-migration-services",
    title: "Cloud Migration Services",
    slug: "cloud-migration-services",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Move legacy VPS servers, shared hosting, and aging databases to managed modern cloud infrastructure without data loss or disruption.",
    heroHeading: "Zero-Panic Cloud Migrations From Legacy Servers to Managed Stacks",
    heroDescription:
      "Plan, test, and execute smooth transitions from brittle single servers or costly legacy hosts to clean, backed-up cloud environments with verified rollback plans.",
    heroVisual: "cloud-infra",
    heroHighlights: ["Minimal-Downtime Cutover", "Database & File Parity", "Tested Rollback Safeguards"],
    introduction: {
      whatItIs:
        "Cloud migration moves applications, file assets, cron tasks, DNS, and databases cleanly from aging hosting or on-premise machines onto structured modern cloud platforms.",
      problemSolved:
        "Manual unmanaged servers lack reproducible backups, suffer sudden hardware failures, and require scary undocumented SSH tweaks whenever traffic rises.",
      whyBusinessesNeedIt:
        "Upgrading cleanly to managed databases, automated backups, and CI/CD eliminates single points of failure before they cause costly outages.",
      howBreepHelps:
        "We inventory every hidden cron job, environment variable, SSL cert, and upload folder first—rehearse the full cutover on staging—and execute low-downtime DNS & data swaps.",
    },
    capabilities: [
      { title: "Legacy Stack & Dependency Audit", description: "Document OS packages, cron jobs, storage paths, DNS records, and SMTP relays." },
      { title: "Database Migration & Verification", description: "Export, transform, replicate, and row-count verify MySQL, PostgreSQL, or MongoDB data." },
      { title: "Containerization & IaC Packaging", description: "Wrap fragile manual setups into reproducible Docker builds for predictable hosting." },
      { title: "Staging Cutover Rehearsal", description: "Test live production traffic shapes safely on staging before touching public DNS." },
      { title: "Post-Migration Optimization", description: "Right-size compute, tune cache headers, and decommission redundant legacy billing." },
    ],
    featuresBenefits: [
      { feature: "Rehearsed rollback playbooks", benefit: "Every migration carries tested DNS and snapshot fallback plans for peace of mind.", outcomeMetric: "Low cutover risk" },
      { feature: "Automated snapshot backups", benefit: "Replaces fragile ad-hoc server copies with verified point-in-time recovery.", outcomeMetric: "Resilient data protection" },
      { feature: "Clean secret & env consolidation", benefit: "Untangles scattered server config files into auditable environment stores.", outcomeMetric: "Zero config drift" },
      { feature: "Noticeable performance uplift", benefit: "Faster SSD storage, CDN edge caching, and tuned DB indexing immediately improve load times.", outcomeMetric: "Snappier user experience" },
    ],
    technologies: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "PostgreSQL", "GitHub Actions"],
    process: [
      { step: "01", title: "Discovery Inventory", description: "Map servers, domains, SSL, mail routing, files, databases, and integrations." },
      { step: "02", title: "Target Cloud Provisioning", description: "Stand up managed DBs, object storage, containers, and secrets cleanly." },
      { step: "03", title: "Full Staging Rehearsal", description: "Clone data into staging and verify app functionality end to end." },
      { step: "04", title: "Timed Low-Traffic Cutover", description: "Sync incremental DB deltas and flip TTL-lowered DNS cleanly." },
      { step: "05", title: "Hypercare & Cleanup", description: "Monitor logs, latency, and SSL closely before retiring old hosts." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Moving busy stores off overloaded shared hosting before peak sale events." },
      { industry: "Education", useCase: "Migrating legacy PHP/MySQL student portals onto resilient managed containers." },
      { industry: "Manufacturing", useCase: "Transitioning local office inventory servers to secure accessible cloud networks." },
      { industry: "Professional Services", useCase: "Consolidating scattered client microsites into clean managed infrastructure." },
    ],
    relatedServices: [
      "cloud-application-development",
      "website-hosting-deployment",
      "database-design-management",
      "software-maintenance-support",
    ],
    faqs: [
      { q: "Will our website or business email go offline during migration?", a: "We leave MX email records untouched unless migrating mail explicitly, lower DNS TTLs ahead of time, and time cutovers carefully so interruptions stay brief or near-zero." },
      { q: "Can you migrate older PHP, Laravel, or WordPress apps too?", a: "Yes—we regularly containerize legacy PHP/MySQL stacks cleanly into modern AWS, DigitalOcean, or Google Cloud environments." },
      { q: "How do you verify no customer records were lost?", a: "We run row counts, schema checksums, upload inventory checks, and end-to-end staging tests prior to flipping live DNS." },
      { q: "What happens if something breaks right after cutover?", a: "We maintain synchronized old infrastructure on standby during the cutover window so rollback is immediate if needed." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Cloud Migration Services — Breep Sofbiz",
    seoDescription: "Safe, planned migrations from legacy servers and shared hosting onto AWS, GCP, Azure, and Docker by Breep Sofbiz.",
  },
  {
    id: "business-software-development",
    title: "Business Software Development",
    slug: "business-software-development",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Build bespoke internal ERPs, inventory trackers, billing consoles, and operational tools tailored specifically to your teams.",
    heroHeading: "Bespoke Business Software Fitted to Your Exact Operations",
    heroDescription:
      "Stop bending your operations around rigid SaaS subscriptions or brittle macros—we engineer dependable internal software built cleanly around how your staff actually work.",
    heroVisual: "web-platform",
    heroHighlights: ["Inventory & Order Consoles", "Approval & Billing Flows", "Full Reporting Exports"],
    introduction: {
      whatItIs:
        "Business software development creates private operational platforms covering quoting, inventory tracking, production scheduling, staff approvals, and executive reporting.",
      problemSolved:
        "Companies pay steep per-seat licensing fees for generic tools they only use 20% of—or juggle fragile spreadsheets across departments.",
      whyBusinessesNeedIt:
        "Custom operational software enforces business rules accurately, removes duplicate data entry, and scales with your company without escalating seat fees.",
      howBreepHelps:
        "We shadow key department workflows first, model clean relational data structures, and deliver intuitive role-tailored software teams adopt quickly without heavy training.",
    },
    capabilities: [
      { title: "Inventory, Procurement & Stock Control", description: "Track batches, warehouses, supplier POs, low-stock alerts, and audit movements." },
      { title: "Quoting, Invoicing & Approval Engines", description: "Role-tiered pricing rules, discount approvals, and formatted PDF quotes or invoices." },
      { title: "Production & Field Job Trackers", description: "Monitor work orders, technician assignments, SLAs, and completion checklists." },
      { title: "Custom KPI & Executive Reporting", description: "Exportable CSV/Excel summaries alongside clean real-time filterable analytics." },
      { title: "Legacy Spreadsheet Modernization", description: "Convert error-prone shared Excel workbooks into validated multi-user databases." },
    ],
    featuresBenefits: [
      { feature: "Zero per-seat SaaS inflation", benefit: "Add team members as your company grows without recurring per-user license penalties.", outcomeMetric: "Long-term cost savings" },
      { feature: "Validation at data entry", benefit: "Enforces mandatory fields, format rules, and inventory math automatically.", outcomeMetric: "Reliable company data" },
      { feature: "Activity logs & accountability", benefit: "Tracks who created, edited, or approved key financial or stock changes.", outcomeMetric: "Clear internal governance" },
      { feature: "Keyboard-friendly speed", benefit: "Designed specifically around high-volume daily operator speed and zero clutter.", outcomeMetric: "Faster daily execution" },
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "AWS"],
    process: [
      { step: "01", title: "Operational Shadowing", description: "Study how staff handle tasks, exceptions, spreadsheets, and approvals today." },
      { step: "02", title: "Data & Permissions Spec", description: "Design relational tables, approval matrices, and screen wireframes." },
      { step: "03", title: "Modular Build", description: "Ship core workflows early so staff test real daily scenarios quickly." },
      { step: "04", title: "Data Import & UAT", description: "Migrate clean historical CSV/Excel records and verify calculations side-by-side." },
      { step: "05", title: "Team Rollout & Support", description: "Provide role-based training guides and ongoing maintenance support." },
    ],
    industries: [
      { industry: "Manufacturing", useCase: "Bill-of-materials tracking, raw stock allocation, and floor QA logs." },
      { industry: "Logistics", useCase: "Warehouse dock scheduling, manifest reconciliation, and carrier settlements." },
      { industry: "Real Estate", useCase: "Developer unit inventory, installment schedules, and broker commission trackers." },
      { industry: "Healthcare", useCase: "Clinic consumables tracking, equipment maintenance logs, and roster shifts." },
    ],
    relatedServices: [
      "custom-web-application-development",
      "crm-erp-integration",
      "database-design-management",
      "software-maintenance-support",
    ],
    faqs: [
      { q: "Can we import our existing Excel data into the new system?", a: "Yes—we write cleanup and import scripts to migrate customers, products, vendors, and historical logs cleanly." },
      { q: "Does it work on office desktops and field tablets alike?", a: "Yes—every screen adapts responsively so warehouse or field staff can update jobs directly from tablets or phones." },
      { q: "Can you add custom PDF or Excel exports?", a: "Clean formatted invoices, work orders, GST/tax summaries, and raw CSV/XLSX exports come standard when needed." },
      { q: "Can the software connect to our accounting software?", a: "Yes—we integrate synced exports or direct APIs into accounting platforms so finance avoids double entry." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Business Software Development — Breep Sofbiz",
    seoDescription: "Custom internal software, inventory consoles, workflow portals, and ERP tooling engineered for growing businesses.",
  },
  {
    id: "crm-erp-integration",
    title: "CRM & ERP Integration",
    slug: "crm-erp-integration",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Eliminate data silos by syncing leads, invoices, stock levels, and customer lifecycles cleanly between CRM, ERP, and accounting tools.",
    heroHeading: "Unify Sales CRM, Operations ERP & Billing Into One Synced Flow",
    heroDescription:
      "Connect HubSpot, GoHighLevel, Salesforce, or Zoho cleanly with your ERP, billing, and storefront—so sales reps and finance always look at the same live customer truth.",
    heroVisual: "cloud-integration",
    heroHighlights: ["Bi-Directional Field Mapping", "Conflict & Deduplication Rules", "Retry-Safe Sync Queues"],
    introduction: {
      whatItIs:
        "CRM and ERP integration automates reliable data exchange between front-office sales/marketing platforms and back-office inventory, fulfillment, and accounting software.",
      problemSolved:
        "Sales closes a deal in the CRM, then operations manually re-types client addresses into billing/ERP while stock updates never reach account managers.",
      whyBusinessesNeedIt:
        "Accurate two-way syncing prevents overselling out-of-stock SKUs, eliminates invoicing mistakes, and gives leadership clear end-to-end revenue visibility.",
      howBreepHelps:
        "We design conflict-resolution rules, idempotent webhooks, deduplication matching, and clear error notifications so data stays consistent even across complex schemas.",
    },
    capabilities: [
      { title: "Two-Way Contact & Account Sync", description: "Match records cleanly by stable IDs/emails and resolve competing field updates safely." },
      { title: "Quote-to-Order & Invoice Bridges", description: "Automatically generate draft invoices or sales orders in ERP the moment deals mark Won." },
      { title: "Live Inventory & Pricing Feeds", description: "Surface warehouse stock availability and tier pricing directly inside CRM or sales portals." },
      { title: "Historical Backfill & Deduplication", description: "Clean messy duplicate records before enabling ongoing real-time synchronization." },
      { title: "Sync Health Console & Alerts", description: "Immediate notifications and replay controls whenever a record fails schema validation." },
    ],
    featuresBenefits: [
      { feature: "Idempotent sync logic", benefit: "Retries never create duplicate invoices, contacts, or duplicate order rows.", outcomeMetric: "Clean financial records" },
      { feature: "Custom transformation rules", benefit: "Maps differing tax codes, currency formats, and custom CRM fields accurately.", outcomeMetric: "Zero manual formatting" },
      { feature: "Delta & batch efficiency", benefit: "Syncs only changed records smoothly to respect strict vendor API rate caps.", outcomeMetric: "Reliable throughput" },
      { feature: "Full audit trail", benefit: "Trace exactly when and why any customer record synced between systems.", outcomeMetric: "Clear troubleshooting" },
    ],
    technologies: ["Node.js", "Python", "PostgreSQL", "Redis", "AWS", "GitHub Actions"],
    process: [
      { step: "01", title: "Schema & Source-of-Truth Mapping", description: "Decide which system owns each field (e.g., CRM owns stage, ERP owns credit status)." },
      { step: "02", title: "Data Hygiene Audit", description: "Identify duplicates, invalid emails, and mismatched product SKUs upfront." },
      { step: "03", title: "Middleware & Queue Build", description: "Implement transformation workers, retry queues, and dead-letter logging." },
      { step: "04", title: "Sandbox Reconciliation", description: "Verify sample deal-to-invoice flows and failure recoveries cleanly in staging." },
      { step: "05", title: "Controlled Sync Launch", description: "Run initial backfill cleanly and enable ongoing live webhook/poll syncing." },
    ],
    industries: [
      { industry: "Manufacturing", useCase: "Connecting field sales CRMs directly with ERP stock allocation and dispatch schedules." },
      { industry: "E-commerce", useCase: "Syncing multi-channel Shopify/marketplace orders into ERP inventory and accounting." },
      { industry: "Healthcare", useCase: "Unifying intake CRM calendars smoothly with practice management / EHR scheduling." },
      { industry: "Finance", useCase: "Keeping client onboarding pipelines aligned with billing and advisory systems." },
    ],
    relatedServices: [
      "api-development-integration",
      "ai-powered-lead-management",
      "ai-workflow-automation",
      "business-software-development",
    ],
    faqs: [
      { q: "Can you integrate custom in-house databases with GoHighLevel or HubSpot?", a: "Yes—we build custom sync bridges using official APIs, webhooks, and Postgres/Redis queues whenever off-the-shelf Zapier rules fall short." },
      { q: "How do you prevent infinite sync loops in two-way integrations?", a: "We attach origin timestamps, content hashes, or dedicated service actors so updates triggered by sync workers never re-trigger endless ping-pong events." },
      { q: "What happens if the ERP goes down for maintenance?", a: "Messages sit safely in retry queues with exponential backoff and drain automatically once the ERP comes back online." },
      { q: "Can you clean duplicate contacts before turning on live sync?", a: "Yes, running a deduplication and SKU mapping script upfront prevents replicating messy historical data." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "CRM & ERP Integration Services — Breep Sofbiz",
    seoDescription: "Eliminate silos with reliable two-way CRM, ERP, billing, and inventory integrations built by Breep Sofbiz.",
  },
  {
    id: "api-development-integration",
    title: "API Development & Integration",
    slug: "api-development-integration",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Design fast, well-documented REST and webhook backends connecting web apps, mobile apps, and external partner ecosystems.",
    heroHeading: "Clean, Versioned APIs Built for Speed, Security & Partners",
    heroDescription:
      "Whether exposing public partner endpoints or powering internal web and mobile apps, we engineer schema-validated, rate-limited APIs with clear OpenAPI documentation.",
    heroVisual: "cloud-integration",
    heroHighlights: ["OpenAPI / Swagger Docs", "Scoped Token Auth & Rate Limits", "Automated Integration Tests"],
    introduction: {
      whatItIs:
        "API development builds the secure server layer responsible for validating requests, enforcing permissions, orchestrating data queries, and emitting reliable webhook events.",
      problemSolved:
        "Undocumented ad-hoc endpoints break mobile clients on small schema changes, expose sensitive internal fields, and choke under unthrottled requests.",
      whyBusinessesNeedIt:
        "Well-structured, versioned APIs let web, mobile, AI agents, and third-party partners integrate smoothly without constant coordination bottlenecks.",
      howBreepHelps:
        "We build typed Node.js/TypeScript or Python/FastAPI APIs with strict input validation, Redis rate limiting, clean pagination, and interactive OpenAPI documentation.",
    },
    capabilities: [
      { title: "RESTful & Webhook API Design", description: "Consistent resource conventions, clear HTTP status semantics, and versioned endpoints." },
      { title: "Authentication & API Key Management", description: "JWT/OAuth flows, scoped tenant keys, hashing, and clean key rotation." },
      { title: "Input Validation & Error Contracts", description: "Zod/Pydantic schemas giving consumers helpful, predictable validation errors." },
      { title: "Caching & Rate-Limiting Layers", description: "Protect databases cleanly with Redis caching and per-tenant request throttling." },
      { title: "Interactive OpenAPI Docs", description: "Live Swagger/OpenAPI specifications so partner engineers integrate cleanly on day one." },
    ],
    featuresBenefits: [
      { feature: "Explicit schema contracts", benefit: "Frontend, mobile, and partner teams build in parallel confidently against locked specs.", outcomeMetric: "Faster parallel delivery" },
      { feature: "Cursor & indexed pagination", benefit: "List endpoints remain fast whether returning 50 or 5,000,000 records.", outcomeMetric: "Consistent sub-100ms p95" },
      { feature: "Automated integration suites", benefit: "Contract tests catch accidental breaking response changes before deployment.", outcomeMetric: "Zero silent regressions" },
      { feature: "Signed webhook delivery", benefit: "Partners receive HMAC-verified event payloads with automatic retry backoff.", outcomeMetric: "Trustworthy event feeds" },
    ],
    technologies: ["Node.js", "Python", "PostgreSQL", "Redis", "Docker", "GitHub Actions"],
    process: [
      { step: "01", title: "Contract & Auth Spec", description: "Define endpoints, payload schemas, auth scopes, and webhook events upfront." },
      { step: "02", title: "Database & Cache Design", description: "Align indexed queries and Redis caching strategies with expected traffic." },
      { step: "03", title: "Core Service Engineering", description: "Implement validated routes, rate limits, middleware, and error logging." },
      { step: "04", title: "Contract & Load Testing", description: "Verify edge cases, unauthorized access guards, and burst traffic stability." },
      { step: "05", title: "Docs & Versioned Release", description: "Publish OpenAPI specs alongside automated CI/CD checks." },
    ],
    industries: [
      { industry: "Finance", useCase: "Partner onboarding APIs, ledger query gateways, and webhook reconciliation." },
      { industry: "Logistics", useCase: "Tracking status feeds, dispatch webhook APIs, and warehouse scan endpoints." },
      { industry: "E-commerce", useCase: "Unified product catalog, pricing, and inventory APIs across web and mobile." },
      { industry: "Healthcare", useCase: "Authenticated patient portal backends and structured appointment APIs." },
    ],
    relatedServices: [
      "api-third-party-integration",
      "crm-erp-integration",
      "cloud-application-development",
      "database-design-management",
    ],
    faqs: [
      { q: "Should we build our backend API in Node.js or Python?", a: "Node.js/TypeScript excels for unified JS full-stack teams and high-I/O JSON APIs; Python/FastAPI shines alongside AI workflows, RAG pipelines, or heavy data tooling." },
      { q: "How do you version APIs so old mobile apps don't crash?", a: "We use explicit path versioning (e.g., `/v1/`) and additive non-breaking changes paired with clear deprecation headers." },
      { q: "Can you document APIs for external partner developers?", a: "Yes—OpenAPI/Swagger interactive specs plus example cURL payloads come built cleanly alongside code." },
      { q: "How do you protect APIs against abusive traffic?", a: "Scoped auth tokens, Redis sliding-window rate limits, strict payload size limits, and WAF/CDN rules safeguard endpoints." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "API Development & Integration — Breep Sofbiz",
    seoDescription: "Engineer secure, documented REST APIs and webhook platforms using Node.js, Python, PostgreSQL, and Redis.",
  },
  {
    id: "database-design-management",
    title: "Database Design & Management",
    slug: "database-design-management",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Architect clean schemas, fix slow SQL queries, automate zero-downtime migrations, and protect business data with verified backups.",
    heroHeading: "Fast, Reliable Data Foundations Without Query Bottlenecks",
    heroDescription:
      "We structure normalized PostgreSQL, MySQL, MongoDB, and Redis data layers—resolving N+1 slowdowns, locking incidents, and messy legacy tables before they stall product growth.",
    heroVisual: "cloud-infra",
    heroHighlights: ["Query & Index Tuning", "Zero-Downtime Migrations", "Verified Point-in-Time Backups"],
    introduction: {
      whatItIs:
        "Database design and management covers schema normalization, composite indexing, query execution plan tuning, caching tiers, and automated disaster-recovery testing.",
      problemSolved:
        "Dashboards that took 200ms at launch crawl to 12 seconds as tables pass hundreds of thousands of rows—leaving teams guessing why servers spike to 100% CPU.",
      whyBusinessesNeedIt:
        "Database corruption or missing indexes bring an entire business to a halt. Clean modeling and backup discipline safeguard both speed and business continuity.",
      howBreepHelps:
        "Breep Sofbiz analyzes EXPLAIN ANALYZE plans, designs clean relational/document models, sets up Redis caching for hot reads, and automates tested backups.",
    },
    capabilities: [
      { title: "Clean Schema & Normalization", description: "Eliminate redundant anomalies while supporting fast reporting queries and multi-tenant isolation." },
      { title: "Slow Query & Index Diagnostics", description: "Profile EXPLAIN plans, fix N+1 ORM loops, and add targeted composite/partial indexes." },
      { title: "Safe Schema Migrations", description: "Multi-step additive migrations that deploy cleanly without locking live user traffic." },
      { title: "Redis Caching & Read Replicas", description: "Offload expensive dashboard aggregations and frequent session lookups cleanly." },
      { title: "Automated Backups & Restore Drills", description: "Configure point-in-time recovery plus periodic automated restore verification." },
    ],
    featuresBenefits: [
      { feature: "Data-backed index tuning", benefit: "Replaces full sequential table scans with surgical index lookups.", outcomeMetric: "Dramatically faster loads" },
      { feature: "Foreign key & constraint hygiene", benefit: "Prevents orphan records and subtle reporting discrepancies at the database layer.", outcomeMetric: "Trusted analytics" },
      { feature: "Connection pooling & optimization", benefit: "Handles high serverless or concurrent worker counts smoothly without exhausting connections.", outcomeMetric: "Stable under bursts" },
      { feature: "Tested disaster recovery", benefit: "Know for certain your backups actually restore cleanly before an incident ever occurs.", outcomeMetric: "Guaranteed continuity" },
    ],
    technologies: ["PostgreSQL", "Redis", "AWS", "Google Cloud", "Docker", "Node.js"],
    process: [
      { step: "01", title: "Telemetry & Slow Query Audit", description: "Inspect slow query logs, index hit ratios, bloat, and connection saturation." },
      { step: "02", title: "Schema & Index Plan", description: "Design clean migrations, composite indexes, and cache invalidation rules." },
      { step: "03", title: "Staging Benchmark", description: "Compare query plans before and after changes against realistic data volume." },
      { step: "04", title: "Non-Blocking Rollout", description: "Apply concurrent index builds and safe schema updates cleanly." },
      { step: "05", title: "Monitoring & Backup Checks", description: "Enable query dashboards, storage alerts, and automated backup verification." },
    ],
    industries: [
      { industry: "Finance", useCase: "Immutable transaction ledgers, reconciliation integrity, and fast statement queries." },
      { industry: "E-commerce", useCase: "High-concurrency catalog search indexes, variant filtering, and cart/order locks." },
      { industry: "Logistics", useCase: "Time-series location logs, route histories, and shipment search indexing." },
      { industry: "Education", useCase: "Multi-cohort progress tables, attendance histories, and analytics dashboards." },
    ],
    relatedServices: [
      "cloud-application-development",
      "cloud-migration-services",
      "api-development-integration",
      "business-software-development",
    ],
    faqs: [
      { q: "Can you speed up our existing slow database without rebuilding the whole app?", a: "Yes—in most cases fixing missing indexes, N+1 ORM queries, and adding selective Redis caching resolves sluggish dashboards quickly." },
      { q: "Do you work with PostgreSQL, MySQL, and MongoDB?", a: "Yes. We work across PostgreSQL (our default recommendation for structured business data), MySQL/MariaDB (common in PHP/WordPress), MongoDB, and Redis." },
      { q: "Will adding indexes or running migrations cause downtime?", a: "No—we use concurrent indexing and expand-and-contract migration patterns so live traffic continues unblocked." },
      { q: "How often are automated backups tested?", a: "We configure daily snapshots plus point-in-time logs and set up scheduled restore checks on isolated staging instances." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Database Design & Management — Breep Sofbiz",
    seoDescription: "PostgreSQL, MySQL, MongoDB, and Redis schema architecture, slow-query tuning, migrations, and backup reliability.",
  },
  {
    id: "website-hosting-deployment",
    title: "Website Hosting & Deployment",
    slug: "website-hosting-deployment",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Fast, automated CI/CD pipelines, SSL, edge caching, and reliable cloud/edge hosting setups that eliminate risky manual FTP uploads.",
    heroHeading: "Automated CI/CD & Edge Hosting Built for Effortless Releases",
    heroDescription:
      "Ship updates confidently with preview branches, zero-downtime deployments, strict SSL/DNS configuration, global CDN caching, and instant one-click rollbacks.",
    heroVisual: "cloud-infra",
    heroHighlights: ["GitHub Actions CI/CD", "Edge CDN & Auto-SSL", "Staging Preview Environments"],
    introduction: {
      whatItIs:
        "Website hosting and deployment configures automated build pipelines, global edge distribution, DNS/SSL security, and staging workflows so every commit ships cleanly.",
      problemSolved:
        "Uploading zip files manually via FTP or SSH leads to mismatched builds, broken cache headers, expired SSL certificates, and nervous release Fridays.",
      whyBusinessesNeedIt:
        "Clean automated deployments catch build/type errors before users ever see them and deliver fast global page speeds via edge CDN networks.",
      howBreepHelps:
        "Breep Sofbiz sets up reproducible GitHub Actions CI/CD workflows, configures Vercel/Cloudflare/AWS hosting cleanly, and secures DNS/SSL/cache rules.",
    },
    capabilities: [
      { title: "Automated CI/CD Pipelines", description: "Run typechecks, linting, unit tests, and production builds automatically on every push." },
      { title: "Branch Staging Previews", description: "Review design and copy updates on live preview URLs before merging to production." },
      { title: "Edge CDN & Cache Header Tuning", description: "Configure stale-while-revalidate, immutable asset caching, and instant purges." },
      { title: "DNS, SSL & Security Headers", description: "Set up HSTS, CSP baselines, CAA records, and zero-lapse TLS renewals cleanly." },
      { title: "Uptime Checks & Instant Rollbacks", description: "Monitor endpoints globally with instant rollback to previous immutable builds." },
    ],
    featuresBenefits: [
      { feature: "Immutable deployment artifacts", benefit: "Rolling back a faulty release takes seconds with zero leftover server files.", outcomeMetric: "Stress-free launches" },
      { feature: "Pre-merge test gating", benefit: "Broken builds are stopped automatically in CI before reaching customers.", outcomeMetric: "Higher site reliability" },
      { feature: "Edge asset distribution", benefit: "Static JS, CSS, and images serve quickly from nearby edge locations worldwide.", outcomeMetric: "Faster global TTFB" },
      { feature: "Zero-FTP security", benefit: "Removes fragile shared passwords and manual server patching risks.", outcomeMetric: "Cleaner access control" },
    ],
    technologies: ["GitHub Actions", "AWS", "Google Cloud", "Docker", "Node.js", "React"],
    process: [
      { step: "01", title: "Hosting & DNS Audit", description: "Review domain registrar, current traffic patterns, build scripts, and SSL setup." },
      { step: "02", title: "Pipeline Configuration", description: "Write clean GitHub Actions workflows for checks, builds, and environment secrets." },
      { step: "03", title: "Edge & DNS Setup", description: "Configure CDN rules, caching headers, redirects, and SSL automation." },
      { step: "04", title: "Staging Dry Run", description: "Verify preview deploys, webhook notifications, and rollback triggers." },
      { step: "05", title: "Production Switch & Monitoring", description: "Enable live traffic, uptime alerts, and clear team release documentation." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "High-speed campaign storefronts with global edge caching and instant rollbacks." },
      { industry: "Media & Entertainment", useCase: "High-traffic content hubs protected behind edge CDN caching." },
      { industry: "Education", useCase: "Enrollment and result-day traffic scaling without crashed portals." },
      { industry: "Professional Services", useCase: "Fast, low-maintenance multi-region websites with strict SSL uptime." },
    ],
    relatedServices: [
      "cloud-migration-services",
      "cloud-application-development",
      "software-maintenance-support",
      "business-website-development",
    ],
    faqs: [
      { q: "Which hosting platforms do you configure?", a: "We deploy to AWS, Google Cloud, Azure, Cloudflare Pages/Workers, Vercel, DigitalOcean, and managed VPS setups depending on your architecture." },
      { q: "Will our team still control the domain and hosting accounts?", a: "Yes—all DNS registrars, GitHub orgs, and hosting accounts remain cleanly owned by your company." },
      { q: "Can we test updates on a staging link before customers see them?", a: "Yes. Every pull request or staging branch generates an isolated preview URL for sign-off." },
      { q: "Do you set up monitoring so we know immediately if a site goes down?", a: "Yes—uptime probes and SSL/build failure notifications alert your team right away." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Website Hosting & Deployment — Breep Sofbiz",
    seoDescription: "Automated CI/CD pipelines, edge CDN caching, SSL hardening, and reliable hosting setups by Breep Sofbiz.",
  },
  {
    id: "software-maintenance-support",
    title: "Software Maintenance & Support",
    slug: "software-maintenance-support",
    category: "cloud",
    categoryName: CLOUD_CAT_NAME,
    categorySlug: CLOUD_CAT_SLUG,
    shortDescription:
      "Proactive security patches, dependency upgrades, bug fixes, performance tuning, and dependable ongoing technical care.",
    heroHeading: "Dependable Ongoing Engineering Care So Systems Stay Healthy",
    heroDescription:
      "Keep websites, custom apps, WordPress setups, and API integrations fast, patched, backed up, and evolving cleanly without needing to hire full-time infrastructure staff.",
    heroVisual: "cloud-infra",
    heroHighlights: ["Security & Dependency Patches", "Proactive Error Triage", "Dedicated Monthly Retainers"],
    introduction: {
      whatItIs:
        "Software maintenance provides structured post-launch engineering coverage: runtime monitoring, security/dependency patching, bug fixes, small enhancements, and verified backups.",
      problemSolved:
        "After initial launch, frameworks age, third-party APIs deprecate endpoints, SSL/plugins conflict, and urgent glitches hit right when original freelancers vanish.",
      whyBusinessesNeedIt:
        "Software is a living asset—consistent small maintenance prevents accumulated technical debt from causing sudden downtime or expensive emergency rebuilds.",
      howBreepHelps:
        "Breep Sofbiz assigns a team familiar with your codebase to review errors, apply tested dependency/security updates in staging first, and resolve change requests promptly.",
    },
    capabilities: [
      { title: "Scheduled Security & Runtime Updates", description: "Apply tested Node, Python, PHP, CMS, and package patches on staging before production." },
      { title: "Runtime Error & Crash Monitoring", description: "Catch unhandled exceptions, broken forms, or slow API endpoints proactively." },
      { title: "Database & Upload Backup Hygiene", description: "Monitor backup completion daily and perform periodic recovery verifications." },
      { title: "Third-Party API Deprecation Fixes", description: "Update Stripe, Meta, Google, or CRM connectors cleanly when vendors change versions." },
      { title: "Incremental Feature Enhancements", description: "Dedicated engineering hours each month for UI tweaks, new sections, or workflow refinements." },
    ],
    featuresBenefits: [
      { feature: "Staging-first patch verification", benefit: "Updates never break live checkout or lead forms unexpectedly.", outcomeMetric: "Consistent site stability" },
      { feature: "Clear changelog transparency", benefit: "Monthly summaries showing every patch, check, backup, and task completed.", outcomeMetric: "Visible accountability" },
      { feature: "Familiar responsive engineers", benefit: "No explaining your whole architecture from scratch every time a small bug surfaces.", outcomeMetric: "Fast resolution" },
      { feature: "Continuous speed checks", benefit: "Monitors bundle bloat and database growth over time so speed doesn't decay.", outcomeMetric: "Sustained performance" },
    ],
    technologies: ["React", "Node.js", "Python", "WordPress", "Docker", "PostgreSQL", "GitHub Actions"],
    process: [
      { step: "01", title: "Codebase & Risk Onboarding", description: "Audit repositories, hosting, error logs, backup state, and third-party webhooks." },
      { step: "02", title: "Staging & Monitoring Setup", description: "Ensure staging mirrors production and runtime alerts route to our engineering desk." },
      { step: "03", title: "Baseline Cleanup", description: "Resolve urgent backlog warnings, stale dependencies, and missing backups upfront." },
      { step: "04", title: "Monthly Maintenance Cadence", description: "Scheduled patch windows, uptime checks, and queued improvement tickets." },
      { step: "05", title: "Quarterly Health Reviews", description: "Share stack insights, cost optimization ideas, and upcoming roadmap readiness." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Ongoing checkout stability, plugin/theme compatibility, and sale-day monitoring." },
      { industry: "Healthcare", useCase: "Dependable clinic portal uptime, regular security patches, and verified backups." },
      { industry: "Real Estate", useCase: "Keeping multi-site listing feeds, CRM forms, and maps continuously operational." },
      { industry: "Education", useCase: "Steady LMS portal maintenance, batch updates, and peak admission monitoring." },
    ],
    relatedServices: [
      "website-hosting-deployment",
      "cloud-migration-services",
      "website-redesign-modernization",
      "database-design-management",
    ],
    faqs: [
      { q: "Can you maintain a codebase or website built by a previous agency?", a: "Yes—our onboarding audit reviews your repository, server health, and credentials cleanly before taking over ongoing maintenance." },
      { q: "How are updates tested before touching our live site?", a: "Every dependency bump, WordPress update, or code fix goes through staging verification and smoke checks prior to production rollout." },
      { q: "Can unused monthly hours roll into small feature improvements?", a: "Depending on your plan scope, maintenance coverage includes proactive health upkeep plus flexible engineering hours for UI updates and workflow enhancements." },
      { q: "Do you handle both front-end fixes and server/database issues?", a: "Yes—our team handles everything from UI regressions and form fixes to API logs, server storage, and SSL renewals." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Software Maintenance & Support — Breep Sofbiz",
    seoDescription: "Dependable ongoing maintenance, security patching, backup verification, and engineering support for websites and apps.",
  },
];
