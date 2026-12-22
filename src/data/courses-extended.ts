import {
  Bot,
  Boxes,
  BrainCircuit,
  CloudCog,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  Layers,
  LineChart,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export interface CourseOverviewDetails {
  whyImportant: string;
  realWorldUses: string[];
  whyLearn: string;
  prerequisites: string[];
}

export interface CourseLearnItem {
  title: string;
  detail: string;
  kind: "Concept" | "Language" | "Framework" | "Tool" | "Practice";
}

export interface CourseDetailedModule {
  title: string;
  summary: string;
  topics: string[];
  tools: string[];
  exercise: string;
}

export interface CourseWorkflowStage {
  step: string;
  title: string;
  shortDesc: string;
  detail: string;
  deliverable: string;
  tone: "blue" | "cyan" | "orange";
}

export interface CourseProjectItem {
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  technologies: string[];
  skills: string[];
  outcome: string;
}

export interface CourseCareerInfo {
  roles: string[];
  industries: string[];
  directions: string[];
  expectedSkills: string[];
}

export interface CourseFaqItem {
  question: string;
  answer: string;
}

export interface CourseExtendedDetails {
  overviewDetails: CourseOverviewDetails;
  learnItems: CourseLearnItem[];
  detailedModules: CourseDetailedModule[];
  learningWorkflow: CourseWorkflowStage[];
  projects: CourseProjectItem[];
  careers: CourseCareerInfo;
  faqs: CourseFaqItem[];
}

export interface BaseCourseShape {
  slug: string;
  title: string;
  category: "Development" | "AI & Data" | "Design" | "Marketing" | "Cloud & DevOps";
  icon: LucideIcon;
  tone: "blue" | "orange" | "cyan";
  tagline: string;
  overview: string;
  learn: string[];
  modules: { title: string; topics: string }[];
  skills: string[];
  audience: string[];
  outcomes: string[];
}

export const ADVANCED_COURSES: BaseCourseShape[] = [
  // AI & Intelligent Technologies
  {
    slug: "generative-ai-llm-development",
    title: "Generative AI & LLM Development",
    category: "AI & Data",
    icon: Sparkles,
    tone: "cyan",
    tagline: "Design, fine-tune, and ship production applications powered by large language models.",
    overview: "Go beyond basic chat prompts to build reliable generative AI systems. Learn transformer fundamentals, structured outputs, prompt evaluation, fine-tuning workflows, and API orchestration with Python and TypeScript.",
    learn: [
      "Transformer architecture & tokenization mechanics",
      "Structured JSON outputs & function calling",
      "Prompt engineering & automated eval pipelines",
      "Fine-tuning open-weight models with LoRA",
      "Streaming LLM UX & latency optimization",
      "Guardrails, safety filtering & cost tracking",
    ],
    modules: [
      { title: "LLM Foundations", topics: "Transformers, attention, tokens, context windows" },
      { title: "Prompt & Eval Systems", topics: "Few-shot patterns, chain-of-thought, benchmark evals" },
      { title: "Structured APIs", topics: "Tool schemas, JSON mode, streaming responses" },
      { title: "Fine-Tuning & LoRA", topics: "Dataset curation, PEFT, LoRA adapters" },
      { title: "Multimodal Generation", topics: "Vision-language inputs, audio & image workflows" },
      { title: "Production Guardrails", topics: "Rate limiting, moderation, observability" },
    ],
    skills: ["Python", "OpenAI API", "Hugging Face", "PyTorch", "LoRA", "TypeScript"],
    audience: ["Software developers entering GenAI", "AI enthusiasts with Python basics", "Product engineers building LLM features"],
    outcomes: ["A production-ready LLM web application", "Automated prompt evaluation suite", "Hands-on experience fine-tuning an open model"],
  },
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    category: "AI & Data",
    icon: Bot,
    tone: "cyan",
    tagline: "Architect autonomous multi-step AI agents with tool use, memory, and orchestration.",
    overview: "Learn to engineer goal-driven AI agents that reason, call external APIs, retain long-term context, and collaborate in multi-agent workflows with human-in-the-loop checkpoints.",
    learn: [
      "Agentic reasoning loops (ReAct, Plan-and-Execute)",
      "Tool calling & external API integration",
      "Short-term & long-term agent memory",
      "Multi-agent delegation & state graphs",
      "Human-in-the-loop approval & error recovery",
      "Agent tracing, evaluation & deployment",
    ],
    modules: [
      { title: "Agent Foundations", topics: "AI & Python foundations, reasoning vs static prompts" },
      { title: "LLM & Prompt Core", topics: "System prompts, structured tool schemas" },
      { title: "Tool Calling & APIs", topics: "Web search, database queries, code execution" },
      { title: "Memory Architecture", topics: "Conversation buffers, episodic vector memory" },
      { title: "Multi-Agent Systems", topics: "LangGraph, supervisor-worker orchestration" },
      { title: "Deployment & Tracing", topics: "Guardrails, latency budgets, production monitoring" },
    ],
    skills: ["Python", "LangGraph", "Tool Calling", "Vector Memory", "FastAPI", "Observability"],
    audience: ["Python developers building automation", "AI engineers moving beyond chatbots", "Technical founders"],
    outcomes: ["A multi-tool autonomous research & task agent", "State-machine workflow with human approval", "Full trace logging & failure recovery"],
  },
  {
    slug: "ai-automation-no-code",
    title: "AI Automation & No-Code Development",
    category: "AI & Data",
    icon: Workflow,
    tone: "orange",
    tagline: "Automate business operations with AI workflows, webhooks, and no-code platforms.",
    overview: "Bridge AI models with everyday business tools without writing heavy boilerplate. Build reliable lead routing, document parsing, CRM sync, and internal assistant automations using Make, n8n, Zapier, and webhook APIs.",
    learn: [
      "Visual workflow design with n8n & Make",
      "Connecting LLMs to CRMs, Slack & email",
      "Webhooks, JSON payloads & REST APIs",
      "Automated document & invoice extraction",
      "Error handling, retries & rate limits",
      "Building client-ready automation portals",
    ],
    modules: [
      { title: "Automation Thinking", topics: "Triggers, actions, data mapping, ROI scoping" },
      { title: "No-Code Platforms", topics: "n8n, Make, Zapier architecture & webhooks" },
      { title: "AI Node Integration", topics: "Classification, summarization, structured extraction" },
      { title: "CRM & Ops Sync", topics: "HubSpot, Airtable, Notion, Google Workspace" },
      { title: "Reliability & Errors", topics: "Fallback branches, logging, retry queues" },
      { title: "Capstone Automation", topics: "End-to-end business workflow deployment" },
    ],
    skills: ["n8n", "Make", "Zapier", "Webhooks", "OpenAI API", "Airtable"],
    audience: ["Operations & business managers", "Freelancers offering automation services", "Product & marketing teams"],
    outcomes: ["3+ live business automation workflows", "Reusable webhook & AI extraction templates", "Confidence scoping client automations"],
  },
  {
    slug: "rag-vector-database-development",
    title: "RAG & Vector Database Development",
    category: "AI & Data",
    icon: Database,
    tone: "blue",
    tagline: "Build grounded knowledge assistants with embeddings, chunking, and hybrid search.",
    overview: "Eliminate hallucinations by connecting LLMs to private, up-to-date knowledge bases. Master document ingestion pipelines, semantic chunking, vector databases, hybrid retrieval, reranking, and citation verification.",
    learn: [
      "Text embeddings & semantic similarity search",
      "Document parsing & smart chunking strategies",
      "Vector databases (Pinecone, Qdrant, pgvector)",
      "Hybrid search (BM25 + dense vectors) & reranking",
      "Source citations & grounded answer generation",
      "RAG evaluation (faithfulness & recall metrics)",
    ],
    modules: [
      { title: "Embeddings & Vectors", topics: "Vector spaces, cosine similarity, embedding models" },
      { title: "Ingestion Pipelines", topics: "PDF/HTML parsing, metadata, semantic chunking" },
      { title: "Vector Databases", topics: "pgvector, Qdrant, Pinecone indexing & filters" },
      { title: "Hybrid Retrieval", topics: "Keyword + vector fusion, cross-encoder reranking" },
      { title: "Grounded Generation", topics: "Context packing, inline citations, fallbacks" },
      { title: "RAG Evaluation", topics: "Retrieval precision, RAGAS metrics, tuning" },
    ],
    skills: ["Python", "pgvector", "Qdrant", "Embeddings", "Hybrid Search", "RAGAS"],
    audience: ["Backend & AI engineers", "Developers building enterprise search", "Data engineers"],
    outcomes: ["A citation-backed enterprise knowledge assistant", "Benchmarking suite for retrieval accuracy", "Production ingestion & indexing pipeline"],
  },
  {
    slug: "mlops-ai-model-deployment",
    title: "MLOps & AI Model Deployment",
    category: "AI & Data",
    icon: Cpu,
    tone: "blue",
    tagline: "Package, serve, monitor, and scale machine learning and AI models in production.",
    overview: "Turn experimental notebooks into resilient production services. Learn experiment tracking, model registries, containerized inference APIs, GPU batching, CI/CD for ML, and drift monitoring.",
    learn: [
      "Experiment tracking & model versioning with MLflow",
      "Containerized inference servers with FastAPI & Docker",
      "Model quantization, ONNX & vLLM serving",
      "Automated ML training & evaluation pipelines",
      "Data drift & latency monitoring",
      "Cloud deployment & autoscaling strategies",
    ],
    modules: [
      { title: "MLOps Lifecycle", topics: "Reproducibility, data & model versioning" },
      { title: "Experiment Tracking", topics: "MLflow, Weights & Biases, model registry" },
      { title: "Inference Serving", topics: "FastAPI, ONNX Runtime, vLLM, batching" },
      { title: "Containers & CI/CD", topics: "Docker for ML, GitHub Actions, automated evals" },
      { title: "Cloud Deployment", topics: "Kubernetes inference, GPU scaling, caching" },
      { title: "Monitoring & Drift", topics: "Latency SLOs, feature drift, rollback pipelines" },
    ],
    skills: ["Docker", "MLflow", "FastAPI", "Kubernetes", "ONNX", "GitHub Actions"],
    audience: ["ML engineers moving models to production", "DevOps engineers supporting AI teams", "Data scientists"],
    outcomes: ["Automated model training & deployment pipeline", "Low-latency containerized inference API", "Live drift & performance dashboard"],
  },
  {
    slug: "computer-vision-deep-learning",
    title: "Computer Vision & Deep Learning",
    category: "AI & Data",
    icon: Eye,
    tone: "cyan",
    tagline: "Build image classification, object detection, and visual inspection systems with PyTorch.",
    overview: "Master deep learning for visual data. Learn convolutional neural networks, vision transformers, object detection with YOLO, image segmentation, and edge deployment for real-time camera streams.",
    learn: [
      "Image preprocessing & augmentation pipelines",
      "Convolutional Neural Networks (CNNs) in PyTorch",
      "Transfer learning & Vision Transformers (ViT)",
      "Real-time object detection with YOLO",
      "Semantic & instance segmentation",
      "Optimizing vision models for edge & APIs",
    ],
    modules: [
      { title: "Vision Foundations", topics: "Tensors, convolutions, OpenCV, augmentations" },
      { title: "CNNs & PyTorch", topics: "ResNet, training loops, loss functions" },
      { title: "Transfer Learning", topics: "Fine-tuning pretrained backbones & ViTs" },
      { title: "Object Detection", topics: "YOLO architecture, bounding boxes, mAP" },
      { title: "Segmentation", topics: "U-Net, masks, SAM workflows" },
      { title: "Real-Time Inference", topics: "ONNX export, webcam & API deployment" },
    ],
    skills: ["PyTorch", "OpenCV", "YOLO", "CNNs", "ONNX", "Python"],
    audience: ["ML learners specializing in vision", "Engineers building visual inspection tools", "Robotics & automation students"],
    outcomes: ["Real-time object detection application", "Custom-trained image classifier & segmenter", "Exported ONNX inference pipeline"],
  },

  // Advanced Software Development
  {
    slug: "full-stack-nextjs",
    title: "Full-Stack Development with Next.js",
    category: "Development",
    icon: Layers,
    tone: "blue",
    tagline: "Ship modern full-stack React applications with App Router, Server Actions, and PostgreSQL.",
    overview: "Master production full-stack engineering with Next.js and TypeScript. Build server-rendered pages, type-safe Server Actions, relational databases with Prisma/Drizzle, authentication, and edge-ready deployments.",
    learn: [
      "App Router, Server & Client Components",
      "Type-safe Server Actions & Route Handlers",
      "PostgreSQL schema design with Prisma/Drizzle",
      "Authentication, sessions & role-based access",
      "Caching, streaming SSR & Core Web Vitals",
      "End-to-end testing & Vercel/Docker deployment",
    ],
    modules: [
      { title: "Next.js Architecture", topics: "App Router, RSCs, layouts, metadata" },
      { title: "Data & Server Actions", topics: "Mutations, validation with Zod, streaming" },
      { title: "Database Engineering", topics: "PostgreSQL, Drizzle/Prisma, migrations" },
      { title: "Auth & Security", topics: "Sessions, OAuth, CSRF, RBAC middleware" },
      { title: "Performance & SEO", topics: "Caching strategies, image optimization, CWV" },
      { title: "Production Launch", topics: "Playwright tests, CI/CD, deployment" },
    ],
    skills: ["Next.js", "TypeScript", "React", "PostgreSQL", "Prisma", "Tailwind CSS"],
    audience: ["React developers going full-stack", "Frontend engineers building SaaS apps", "Web Development graduates"],
    outcomes: ["A multi-tenant full-stack Next.js SaaS app", "Type-safe database & auth architecture", "Production-optimized deployment"],
  },
  {
    slug: "backend-python-fastapi",
    title: "Backend Development with Python & FastAPI",
    category: "Development",
    icon: Server,
    tone: "cyan",
    tagline: "Build high-concurrency async APIs, microservices, and background workers with FastAPI.",
    overview: "Architect fast, well-documented Python backends ready for web apps and AI services. Cover async I/O, Pydantic validation, SQLAlchemy, Redis queues, JWT authentication, and automated API testing.",
    learn: [
      "Async Python & FastAPI dependency injection",
      "Strict request/response validation with Pydantic",
      "Relational modeling with SQLAlchemy & Alembic",
      "JWT authentication & rate-limiting middleware",
      "Background jobs with Celery / Redis",
      "Pytest suites, Docker & OpenAPI docs",
    ],
    modules: [
      { title: "FastAPI Core", topics: "Routing, async endpoints, OpenAPI schemas" },
      { title: "Pydantic & Validation", topics: "Models, settings, error handling" },
      { title: "Databases & ORM", topics: "PostgreSQL, async SQLAlchemy, Alembic" },
      { title: "Auth & Caching", topics: "JWT, OAuth2, Redis caching & rate limits" },
      { title: "Async Workers", topics: "Background tasks, queues, webhooks" },
      { title: "Testing & Deploy", topics: "Pytest, Docker Compose, production ASGI" },
    ],
    skills: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "Redis", "Docker"],
    audience: ["Python developers building APIs", "AI engineers needing production backends", "Backend learners"],
    outcomes: ["A high-performance REST API with OpenAPI docs", "Background worker & Redis caching pipeline", "Containerized deployment with Pytest coverage"],
  },
  {
    slug: "cloud-native-development",
    title: "Cloud-Native Development",
    category: "Cloud & DevOps",
    icon: CloudCog,
    tone: "cyan",
    tagline: "Design resilient microservices, containers, serverless functions, and event-driven systems.",
    overview: "Build software specifically architected for modern cloud environments. Learn twelve-factor principles, container orchestration, event buses, API gateways, distributed tracing, and resilient failover patterns.",
    learn: [
      "Twelve-factor app design & microservices",
      "Multi-stage Docker & Kubernetes workloads",
      "Event-driven messaging (Kafka / SQS)",
      "API gateways, service discovery & health probes",
      "Distributed tracing with OpenTelemetry",
      "Infrastructure as Code & zero-downtime rollouts",
    ],
    modules: [
      { title: "Cloud-Native Principles", topics: "Twelve-factor apps, stateless services" },
      { title: "Containers & K8s", topics: "Helm charts, probes, horizontal autoscaling" },
      { title: "Event-Driven Systems", topics: "Message queues, pub/sub, idempotency" },
      { title: "Serverless & Gateways", topics: "Cloud functions, routing, circuit breakers" },
      { title: "Observability", topics: "OpenTelemetry, structured logs, Prometheus" },
      { title: "Resilient Delivery", topics: "Canary deploys, Terraform, chaos testing" },
    ],
    skills: ["Kubernetes", "Docker", "Terraform", "OpenTelemetry", "Kafka", "AWS"],
    audience: ["Backend developers scaling systems", "Cloud & DevOps practitioners", "Platform engineers"],
    outcomes: ["An event-driven microservice architecture", "Kubernetes deployment with full observability", "Automated canary rollout workflow"],
  },
  {
    slug: "cybersecurity-ethical-hacking",
    title: "Cybersecurity & Ethical Hacking",
    category: "Cloud & DevOps",
    icon: ShieldCheck,
    tone: "orange",
    tagline: "Identify vulnerabilities, test web applications, and harden modern infrastructure.",
    overview: "Learn defensive and offensive security fundamentals in controlled lab environments. Explore network scanning, OWASP Top 10 web vulnerabilities, API security testing, Linux hardening, and incident reporting.",
    learn: [
      "Network reconnaissance & traffic analysis",
      "OWASP Top 10 web application vulnerabilities",
      "Authentication, session & API security testing",
      "Linux privilege escalation & hardening",
      "Secure coding & vulnerability remediation",
      "Writing actionable penetration test reports",
    ],
    modules: [
      { title: "Security Foundations", topics: "CIA triad, threat modeling, lab setup" },
      { title: "Network & Scanning", topics: "TCP/IP, Wireshark, Nmap enumeration" },
      { title: "Web App Security", topics: "SQLi, XSS, CSRF, broken access control" },
      { title: "API & Auth Testing", topics: "JWT flaws, IDOR, rate-limit bypasses" },
      { title: "System Hardening", topics: "Linux permissions, firewalls, SSH security" },
      { title: "Reporting & Defense", topics: "Remediation guides, responsible disclosure" },
    ],
    skills: ["OWASP Top 10", "Nmap", "Burp Suite", "Wireshark", "Linux Security", "Threat Modeling"],
    audience: ["Developers securing their applications", "Aspiring security analysts", "IT & network administrators"],
    outcomes: ["Hands-on vulnerability assessment report", "Hardened web & Linux lab environment", "Practical OWASP remediation skills"],
  },
  {
    slug: "blockchain-web3-development",
    title: "Blockchain & Web3 Development",
    category: "Development",
    icon: Boxes,
    tone: "blue",
    tagline: "Write, test, and deploy smart contracts and decentralized apps on EVM networks.",
    overview: "Understand decentralized ledger mechanics and build full-stack Web3 applications. Write Solidity smart contracts, test them thoroughly with Hardhat/Foundry, integrate wallet connections, and handle on-chain events.",
    learn: [
      "Blockchain consensus, gas & EVM architecture",
      "Smart contract engineering in Solidity",
      "Unit testing & fuzzing with Hardhat / Foundry",
      "ERC-20, ERC-721 & access-control patterns",
      "Connecting React frontends with wagmi & viem",
      "Smart contract security & testnet deployment",
    ],
    modules: [
      { title: "Web3 Foundations", topics: "Wallets, keys, transactions, EVM state" },
      { title: "Solidity Basics", topics: "Types, storage, modifiers, events" },
      { title: "Token Standards", topics: "ERC-20, ERC-721, OpenZeppelin contracts" },
      { title: "Testing & Security", topics: "Foundry/Hardhat tests, reentrancy guards" },
      { title: "Frontend Integration", topics: "wagmi, viem, wallet connect, ABI calls" },
      { title: "Testnet Launch", topics: "Verification, IPFS metadata, dApp deploy" },
    ],
    skills: ["Solidity", "Hardhat", "Foundry", "viem", "React", "Smart Contract Security"],
    audience: ["JavaScript/TypeScript developers", "Engineers exploring decentralized systems", "Full-stack builders"],
    outcomes: ["Audited & tested Solidity smart contract suite", "Full-stack dApp connected to EVM testnet", "Understanding of on-chain security patterns"],
  },
  {
    slug: "software-testing-test-automation",
    title: "Software Testing & Test Automation",
    category: "Development",
    icon: FileCheck2,
    tone: "cyan",
    tagline: "Build reliable unit, API, and end-to-end test suites that ship with confidence.",
    overview: "Eliminate regressions with modern QA engineering. Learn test strategy, unit & integration testing with Vitest/Jest, end-to-end browser automation with Playwright, API contract testing, and CI pipeline integration.",
    learn: [
      "Test pyramid strategy & defect reporting",
      "Unit & component testing with Vitest & Testing Library",
      "End-to-end browser automation with Playwright",
      "REST API testing with Postman & automated scripts",
      "Performance & accessibility testing basics",
      "Running parallel test suites in GitHub Actions",
    ],
    modules: [
      { title: "QA Foundations", topics: "Test plans, edge cases, bug lifecycle" },
      { title: "Unit & UI Testing", topics: "Vitest, mocks, React Testing Library" },
      { title: "Playwright E2E", topics: "Locators, fixtures, network interception" },
      { title: "API Automation", topics: "Schema assertions, auth flows, regression" },
      { title: "CI/CD Quality Gates", topics: "GitHub Actions, trace artifacts, flakiness" },
      { title: "Capstone Test Suite", topics: "Full automated suite for a live web app" },
    ],
    skills: ["Playwright", "Vitest", "TypeScript", "API Testing", "GitHub Actions", "QA Strategy"],
    audience: ["Manual testers moving to automation", "Frontend & full-stack developers", "Aspiring QA engineers"],
    outcomes: ["Complete E2E Playwright & unit test suite", "Automated CI quality gate pipeline", "Structured QA & bug reporting portfolio"],
  },

  // Data, Design & Business Technologies
  {
    slug: "ai-powered-digital-marketing",
    title: "AI-Powered Digital Marketing",
    category: "Marketing",
    icon: TrendingUp,
    tone: "orange",
    tagline: "Scale SEO, ad creatives, audience segmentation, and campaign analytics using AI tools.",
    overview: "Combine core performance marketing with modern AI workflows. Learn AI-assisted keyword clustering, conversion copywriting, ad creative testing, predictive audience insights, and automated campaign reporting.",
    learn: [
      "AI-assisted SEO research & topic clustering",
      "High-converting ad copy & creative variation workflows",
      "Automated email personalization & lifecycle flows",
      "Meta & Google Ads optimization with AI bidding",
      "GA4 analytics & automated performance summaries",
      "Brand voice consistency & ethical AI marketing",
    ],
    modules: [
      { title: "AI Marketing Strategy", topics: "Funnels, positioning, workflow mapping" },
      { title: "AI-Driven SEO", topics: "Search intent, semantic clusters, content briefs" },
      { title: "Ad Creative Systems", topics: "Copy hooks, visual variations, A/B testing" },
      { title: "Email & CRM Flows", topics: "Segmentation, automated nurture sequences" },
      { title: "Analytics & Attribution", topics: "GA4 insights, ROAS tracking, reporting" },
      { title: "Growth Capstone", topics: "Launch-ready AI-assisted campaign playbook" },
    ],
    skills: ["AI SEO", "Google Ads", "Meta Ads", "GA4", "Marketing Automation", "Prompting"],
    audience: ["Digital marketers upgrading to AI", "Founders & growth teams", "Marketing agency specialists"],
    outcomes: ["An AI-accelerated SEO & paid campaign playbook", "Reusable ad & email prompt systems", "Automated campaign reporting workflow"],
  },
  {
    slug: "ui-ux-design-ai-tools",
    title: "UI/UX Design with AI Tools",
    category: "Design",
    icon: Palette,
    tone: "orange",
    tagline: "Accelerate user research, wireframing, design systems, and prototyping in Figma with AI.",
    overview: "Learn how modern product designers pair human-centered UX thinking with AI tools. Speed up user journey synthesis, wireframe exploration, copy generation, and scalable Figma design systems without sacrificing craft.",
    learn: [
      "UX research synthesis & persona mapping with AI",
      "Rapid wireframing & layout exploration",
      "Figma variables, tokens & component systems",
      "Accessible contrast, typography & UX microcopy",
      "Interactive prototyping & usability testing",
      "Design-to-code handoff workflows",
    ],
    modules: [
      { title: "UX & Research AI", topics: "Interview synthesis, user flows, IA" },
      { title: "Rapid Wireframing", topics: "Concept generation, layout critique" },
      { title: "Visual Systems", topics: "Design tokens, color systems, typography" },
      { title: "Figma & AI Plugins", topics: "Auto layout, variants, smart microcopy" },
      { title: "Prototyping & Testing", topics: "Interactive flows, usability feedback" },
      { title: "Case Study Project", topics: "End-to-end product design portfolio piece" },
    ],
    skills: ["Figma", "Design Systems", "UX Research", "AI Prototyping", "Accessibility", "UI Design"],
    audience: ["Web & graphic designers", "Product builders & founders", "UX beginners wanting modern workflows"],
    outcomes: ["Complete Figma product design case study", "Tokenized reusable component library", "AI-assisted UX research & handoff workflow"],
  },
  {
    slug: "data-engineering-big-data",
    title: "Data Engineering & Big Data",
    category: "AI & Data",
    icon: Database,
    tone: "blue",
    tagline: "Build reliable ETL/ELT pipelines, data warehouses, and scalable processing workflows.",
    overview: "Architect the data backbone that powers analytics and AI. Learn SQL modeling, Python ETL pipelines, Apache Spark basics, dbt transformations, workflow orchestration, and cloud data warehouse design.",
    learn: [
      "Dimensional data modeling (star & snowflake schemas)",
      "Building Python ETL/ELT ingestion pipelines",
      "SQL transformations & data testing with dbt",
      "Distributed processing concepts with PySpark",
      "Workflow scheduling & orchestration",
      "Data quality, partitioning & cost optimization",
    ],
    modules: [
      { title: "Data Architecture", topics: "OLTP vs OLAP, data lakes, warehouses" },
      { title: "Advanced SQL", topics: "Window functions, CTEs, query tuning" },
      { title: "Python Ingestion", topics: "APIs, Parquet, incremental loads" },
      { title: "dbt Transformations", topics: "Models, lineage, schema tests" },
      { title: "Big Data & Spark", topics: "Distributed dataframes, partitioning" },
      { title: "Orchestration & QA", topics: "DAG pipelines, alerts, capstone warehouse" },
    ],
    skills: ["SQL", "Python", "dbt", "PySpark", "Data Modeling", "ETL Pipelines"],
    audience: ["Data analysts moving into engineering", "Backend developers working with data", "CS & IT graduates"],
    outcomes: ["Automated end-to-end ELT data warehouse", "Tested dbt transformation project", "Portfolio-ready data pipeline architecture"],
  },
  {
    slug: "business-intelligence",
    title: "Business Intelligence",
    category: "AI & Data",
    icon: LineChart,
    tone: "cyan",
    tagline: "Transform company metrics into executive Power BI dashboards and KPI systems.",
    overview: "Master the art and engineering of business reporting. Connect multiple data sources, model clean semantic layers, write DAX calculations, and design decision-focused Power BI & Tableau dashboards.",
    learn: [
      "Defining actionable KPIs & metric trees",
      "Data cleaning & shaping with Power Query",
      "Star-schema data modeling for BI",
      "Writing DAX measures & time-intelligence formulas",
      "Executive dashboard layout & visual storytelling",
      "Row-level security & scheduled refreshes",
    ],
    modules: [
      { title: "BI & KPI Strategy", topics: "Metric trees, stakeholder requirements" },
      { title: "Power Query & Prep", topics: "Connectors, cleaning, unpivoting" },
      { title: "Data Modeling", topics: "Fact/dimension tables, relationships" },
      { title: "DAX Mastery", topics: "CALCULATE, time intelligence, ratios" },
      { title: "Dashboard Design", topics: "Visual hierarchy, drill-throughs, UX" },
      { title: "Publishing & Governance", topics: "Workspaces, RLS, automated refresh" },
    ],
    skills: ["Power BI", "DAX", "Power Query", "SQL", "KPI Modeling", "Data Storytelling"],
    audience: ["Business & operations analysts", "Finance & marketing professionals", "Data Analytics graduates"],
    outcomes: ["Multi-page executive Power BI report", "Clean star-schema & DAX measure library", "Stakeholder-ready KPI presentation"],
  },
  {
    slug: "ai-powered-content-creation",
    title: "AI-Powered Content Creation",
    category: "Marketing",
    icon: Video,
    tone: "orange",
    tagline: "Produce brand-consistent written, visual, and short-form video content with AI workflows.",
    overview: "Build a modern creative production system using AI tools. Learn brand voice prompting, long-to-short content repurposing, AI image & thumbnail direction, scriptwriting, and editorial quality control.",
    learn: [
      "Structuring brand voice & style guides for AI",
      "Long-form article, newsletter & script workflows",
      "AI visual generation & art direction basics",
      "Short-form video scripting & repurposing pipelines",
      "Editorial fact-checking & originality standards",
      "Building a multi-channel content calendar",
    ],
    modules: [
      { title: "Creative Strategy", topics: "Content pillars, brand voice, audience hooks" },
      { title: "Writing Systems", topics: "Articles, social threads, structured prompts" },
      { title: "Visual & Design AI", topics: "Thumbnails, brand graphics, composition" },
      { title: "Video & Audio", topics: "Reels/Shorts scripts, captions, repurposing" },
      { title: "Quality & Ethics", topics: "Fact-checking, human editing, copyright" },
      { title: "Content Engine", topics: "30-day multi-channel production portfolio" },
    ],
    skills: ["Prompt Design", "Content Strategy", "Copywriting", "Visual Direction", "Video Scripting", "Canva"],
    audience: ["Content creators & social managers", "Freelance writers & marketers", "Founders building personal brands"],
    outcomes: ["A 30-day multi-channel content system", "Custom brand-voice prompt library", "Portfolio of written, visual & video assets"],
  },
];

/**
 * Course icon overrides for navigation menus (falls back to course.icon).
 */
export const EXTENDED_COURSE_ICON_MAP: Record<string, LucideIcon> = {
  "generative-ai-llm-development": Sparkles,
  "ai-agent-development": Bot,
  "ai-automation-no-code": Workflow,
  "rag-vector-database-development": Database,
  "mlops-ai-model-deployment": Cpu,
  "computer-vision-deep-learning": Eye,
  "full-stack-nextjs": Layers,
  "backend-python-fastapi": Server,
  "cloud-native-development": CloudCog,
  "cybersecurity-ethical-hacking": ShieldCheck,
  "blockchain-web3-development": Boxes,
  "software-testing-test-automation": FileCheck2,
  "ai-powered-digital-marketing": TrendingUp,
  "ui-ux-design-ai-tools": Palette,
  "data-engineering-big-data": Database,
  "business-intelligence": LineChart,
  "ai-powered-content-creation": Video,
};

/**
 * Course-specific overrides for rich detail pages (overview, workflow stages, projects, FAQs).
 * All other courses seamlessly derive tailored details from their own verified modules, skills, and outcomes.
 */
export const COURSE_DETAIL_OVERRIDES: Partial<Record<string, Partial<CourseExtendedDetails>>> = {
  "ai-agent-development": {
    overviewDetails: {
      whyImportant:
        "Modern AI products are shifting from single-turn chat boxes to autonomous agents capable of planning multi-step tasks, querying live systems, and verifying their own outputs.",
      realWorldUses: [
        "Customer support triage agents that look up orders and trigger refunds",
        "Research & analyst assistants that gather, synthesize, and cite live sources",
        "Engineering & QA copilots that run checks and open structured summaries",
      ],
      whyLearn:
        "Mastering agentic loops, tool schemas, and memory management prepares you to build the next generation of practical AI software rather than fragile prompt wrappers.",
      prerequisites: [
        "Basic Python syntax and working with JSON",
        "Familiarity with REST APIs",
        "Curiosity about LLM prompting",
      ],
    },
    learningWorkflow: [
      { step: "01", title: "AI & Python Foundations", shortDesc: "Async Python, JSON & API setup", detail: "Set up clean Python environments, structured data models, and API keys.", deliverable: "Dev environment", tone: "blue" },
      { step: "02", title: "LLM Integration", shortDesc: "Chat completions & streaming", detail: "Connect reliably to language models with retries, timeouts, and token budgets.", deliverable: "LLM client wrapper", tone: "cyan" },
      { step: "03", title: "Prompt Engineering", shortDesc: "System roles & reasoning patterns", detail: "Craft deterministic system instructions and structured output schemas.", deliverable: "Prompt playbook", tone: "cyan" },
      { step: "04", title: "Agent Architecture", shortDesc: "ReAct & state-graph loops", detail: "Design observe-plan-act loops with clear termination conditions.", deliverable: "Agent state graph", tone: "orange" },
      { step: "05", title: "Tool Calling & Memory", shortDesc: "External APIs & vector recall", detail: "Equip agents with search, database tools, and persistent conversation memory.", deliverable: "Tool-enabled agent", tone: "blue" },
      { step: "06", title: "Workflow Automation", shortDesc: "Multi-agent handoffs & approvals", detail: "Coordinate specialized sub-agents with human-in-the-loop checkpoints.", deliverable: "Multi-agent flow", tone: "cyan" },
      { step: "07", title: "Practical Project Build", shortDesc: "End-to-end capstone system", detail: "Build a real research or operations agent backed by FastAPI.", deliverable: "Capstone agent", tone: "orange" },
      { step: "08", title: "Deployment & Optimization", shortDesc: "Tracing, evals & cost control", detail: "Add execution tracing, latency tuning, and safe production guardrails.", deliverable: "Live agent API", tone: "orange" },
    ],
  },
  "full-stack-nextjs": {
    overviewDetails: {
      whyImportant:
        "Next.js has become the industry standard for shipping fast, SEO-friendly full-stack React applications where UI, server mutations, and data fetching live in one cohesive TypeScript codebase.",
      realWorldUses: [
        "Multi-tenant SaaS dashboards and subscription platforms",
        "High-speed e-commerce storefronts with server-rendered product pages",
        "Content-rich web portals with instant navigation and strong Core Web Vitals",
      ],
      whyLearn:
        "Learning Server Components, Server Actions, and relational database modeling gives you the ability to take a full product from schema design to live deployment independently.",
      prerequisites: [
        "Solid HTML, CSS, and modern JavaScript",
        "Working knowledge of React components and hooks",
        "Basic Git workflow",
      ],
    },
    learningWorkflow: [
      { step: "01", title: "TypeScript & App Router", shortDesc: "File-based routes & layouts", detail: "Structure nested layouts, loading states, and strict TypeScript types.", deliverable: "App Router skeleton", tone: "blue" },
      { step: "02", title: "Server & Client UI", shortDesc: "RSC boundaries & streaming", detail: "Split server-rendered data views from interactive client components cleanly.", deliverable: "Hybrid UI system", tone: "cyan" },
      { step: "03", title: "Database & ORM", shortDesc: "PostgreSQL schemas & migrations", detail: "Model relational tables and type-safe queries using Prisma or Drizzle.", deliverable: "Typed DB layer", tone: "cyan" },
      { step: "04", title: "Server Actions & Forms", shortDesc: "Zod validation & mutations", detail: "Handle form submissions, optimistic UI, and server-side validation safely.", deliverable: "CRUD mutations", tone: "orange" },
      { step: "05", title: "Auth & Access Control", shortDesc: "Sessions & protected routes", detail: "Implement secure sign-in flows and role-based route protection.", deliverable: "Auth middleware", tone: "blue" },
      { step: "06", title: "Performance & Caching", shortDesc: "Revalidation & Core Web Vitals", detail: "Optimize images, bundle sizes, and cache invalidation paths.", deliverable: "Lighthouse audit", tone: "cyan" },
      { step: "07", title: "Testing & Deployment", shortDesc: "Playwright E2E & CI launch", detail: "Verify critical user flows and ship to production with confidence.", deliverable: "Live Next.js SaaS", tone: "orange" },
    ],
  },
};

const ROLE_BY_CATEGORY: Record<BaseCourseShape["category"], string[]> = {
  "AI & Data": ["AI Application Developer", "Machine Learning Engineer", "Data & Analytics Specialist", "Automation Engineer"],
  Development: ["Full-Stack Developer", "Backend Engineer", "Software Engineer", "QA Automation Engineer"],
  Design: ["UI/UX Designer", "Product Designer", "Design Systems Specialist", "Visual & Brand Designer"],
  Marketing: ["Digital Marketing Specialist", "Performance Marketer", "SEO & Growth Strategist", "Content Strategist"],
  "Cloud & DevOps": ["Cloud Engineer", "DevOps Engineer", "Site Reliability Specialist", "Application Security Analyst"],
};

const INDUSTRIES_BY_CATEGORY: Record<BaseCourseShape["category"], string[]> = {
  "AI & Data": ["SaaS & AI Startups", "FinTech & Healthcare", "E-Commerce & Retail", "Enterprise Operations"],
  Development: ["Software Agencies", "SaaS Product Teams", "E-Commerce Platforms", "FinTech & EdTech"],
  Design: ["Digital Product Studios", "SaaS Companies", "Creative Agencies", "E-Commerce Brands"],
  Marketing: ["D2C & E-Commerce Brands", "B2B SaaS Growth Teams", "Digital Agencies", "Media & Publishing"],
  "Cloud & DevOps": ["Cloud-First Startups", "Enterprise IT", "Managed Hosting & SaaS", "Security-Critical Platforms"],
};

/**
 * Generates complete, course-specific detail data for any course (existing 11 or new 17)
 * using its own verified modules, skills, outcomes, and optional overrides.
 */
export function buildCourseExtendedDetails(course: BaseCourseShape): CourseExtendedDetails {
  const override = COURSE_DETAIL_OVERRIDES[course.slug];

  const overviewDetails: CourseOverviewDetails = override?.overviewDetails ?? {
    whyImportant: `${course.title} equips builders with practical workflows used across modern ${course.category.toLowerCase()} teams—turning foundational concepts into repeatable production habits.`,
    realWorldUses: course.outcomes.map((o) => o),
    whyLearn: `Instead of isolated theory, this track connects ${course.skills.slice(0, 3).join(", ")} directly to real deliverables you can demonstrate to teams and clients.`,
    prerequisites:
      course.audience.length > 0
        ? [`Designed for: ${course.audience[0]}`, "Willingness to complete hands-on weekly exercises"]
        : ["Basic computer literacy and curiosity to build"],
  };

  const kinds: CourseLearnItem["kind"][] = ["Concept", "Language", "Framework", "Tool", "Practice"];
  const learnItems: CourseLearnItem[] =
    override?.learnItems ??
    course.learn.map((item, idx) => ({
      title: item,
      detail: `Applied hands-on practice using ${course.skills[idx % course.skills.length] ?? course.title}.`,
      kind: kinds[idx % kinds.length]!,
    }));

  const detailedModules: CourseDetailedModule[] =
    override?.detailedModules ??
    course.modules.map((m, idx) => {
      const topicList = m.topics
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
      const toolSlice = course.skills.slice(
        idx % course.skills.length,
        (idx % course.skills.length) + 3,
      );
      return {
        title: m.title,
        summary: `Focused module covering ${m.topics.toLowerCase()} with guided implementation.`,
        topics: topicList,
        tools: toolSlice.length > 0 ? toolSlice : course.skills.slice(0, 2),
        exercise: `Hands-on lab: apply ${m.title.toLowerCase()} concepts to build a working milestone.`,
      };
    });

  const tones: CourseWorkflowStage["tone"][] = ["blue", "cyan", "orange"];
  const learningWorkflow: CourseWorkflowStage[] =
    override?.learningWorkflow ?? [
      ...course.modules.map((m, idx) => ({
        step: String(idx + 1).padStart(2, "0"),
        title: m.title,
        shortDesc: m.topics,
        detail: `Master ${m.topics.toLowerCase()} through structured lessons and guided practice.`,
        deliverable: `Module ${idx + 1} milestone`,
        tone: tones[idx % tones.length]!,
      })),
      {
        step: String(course.modules.length + 1).padStart(2, "0"),
        title: "Final Capstone & Review",
        shortDesc: course.outcomes[0] ?? "Complete production project",
        detail: `Combine ${course.skills.join(", ")} into a polished portfolio deliverable reviewed by mentors.`,
        deliverable: course.outcomes[0] ?? "Portfolio capstone",
        tone: "orange",
      },
    ];

  const projects: CourseProjectItem[] = override?.projects ?? [
    {
      title: `${course.title} Starter Build`,
      level: "Beginner",
      description: `Apply core ${course.modules[0]?.title.toLowerCase() ?? "foundational"} techniques in a focused, guided mini-project.`,
      technologies: course.skills.slice(0, 2),
      skills: course.learn.slice(0, 2),
      outcome: `Working baseline implementation demonstrating ${course.skills[0] ?? "core"} fundamentals.`,
    },
    {
      title: `Interactive ${course.title} System`,
      level: "Intermediate",
      description: `Connect ${course.modules[2]?.title.toLowerCase() ?? "core workflows"} and ${course.modules[3]?.title.toLowerCase() ?? "architecture"} into a multi-step application.`,
      technologies: course.skills.slice(0, 4),
      skills: course.learn.slice(2, 4),
      outcome: course.outcomes[1] ?? `Structured multi-feature ${course.title.toLowerCase()} project.`,
    },
    {
      title: `${course.title} Production Capstone`,
      level: "Advanced",
      description: `Design, build, test, and ship an end-to-end capstone showcasing full ${course.title.toLowerCase()} mastery.`,
      technologies: course.skills,
      skills: course.learn.slice(-2),
      outcome: course.outcomes[0] ?? `Deployed ${course.title.toLowerCase()} portfolio project.`,
    },
  ];

  const careers: CourseCareerInfo = override?.careers ?? {
    roles: ROLE_BY_CATEGORY[course.category],
    industries: INDUSTRIES_BY_CATEGORY[course.category],
    directions: course.audience,
    expectedSkills: course.skills,
  };

  const faqs: CourseFaqItem[] = override?.faqs ?? [
    {
      question: `Who should take the ${course.title} course?`,
      answer: `This course is ideal for ${course.audience.join(", ").toLowerCase()}.`,
    },
    {
      question: "Are programming fundamentals required?",
      answer:
        course.category === "Design" || course.category === "Marketing"
          ? "No prior coding experience is required. We guide you step by step through the tools and workflows."
          : "Basic familiarity with logic or introductory coding helps, though the early modules establish the core foundations clearly.",
    },
    {
      question: "What tools and technologies will be used?",
      answer: `You will work hands-on with ${course.skills.join(", ")} across guided exercises and project milestones.`,
    },
    {
      question: "What practical projects will learners complete?",
      answer: `Learners complete progressive beginner, intermediate, and capstone builds—culminating in: ${course.outcomes[0] ?? "a complete portfolio project"}.`,
    },
    {
      question: "What skills will learners have after completion?",
      answer: `Graduates gain practical proficiency in ${course.learn.slice(0, 4).join(", ").toLowerCase()}, backed by portfolio-ready work.`,
    },
    {
      question: "What are the recommended prerequisites?",
      answer: overviewDetails.prerequisites.join("; ") + ".",
    },
  ];

  return {
    overviewDetails,
    learnItems,
    detailedModules,
    learningWorkflow,
    projects,
    careers,
    faqs,
  };
}
