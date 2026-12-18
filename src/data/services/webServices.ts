import type { ServiceDetailData } from "./types";

const WEB_CAT_NAME = "Website & Application Development";
const WEB_CAT_SLUG = "website-application-development";

const DEFAULT_CTA = {
  heading: "Ready to Turn Your Idea Into a Working Solution?",
  description:
    "Let's discuss your requirements and find the right approach for your business.",
  buttonLabel: "Start Your Project",
};

export const webServices: ServiceDetailData[] = [
  {
    id: "business-website-development",
    title: "Business Website Development",
    slug: "business-website-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Fast, conversion-focused corporate and service websites engineered for clarity, SEO strength, and effortless updates.",
    heroHeading: "High-Performance Websites That Earn Trust & Drive Enquiries",
    heroDescription:
      "We design and engineer fast-loading, mobile-first business websites with clean typography, clear messaging hierarchy, technical SEO foundations, and smooth analytics tracking.",
    heroVisual: "web-platform",
    heroHighlights: ["Mobile-First Architecture", "Technical SEO Ready", "CRM & Lead Capture Forms"],
    introduction: {
      whatItIs:
        "Business website development combines brand storytelling, conversion-oriented UX layout, and fast front-end engineering so prospects immediately understand what you offer and how to get started.",
      problemSolved:
        "Bloated templates and slow page builders create sluggish mobile load times, confusing navigation, and low visitor-to-lead conversion rates.",
      whyBusinessesNeedIt:
        "Your website is often the first proof of your company's quality. Clear structure, fast rendering, and accessible mobile layouts directly lift trust and inbound inquiries.",
      howBreepHelps:
        "Breep Sofbiz plans page hierarchy around customer questions, builds responsive interfaces in modern React or clean WordPress/CMS setups, wires lead forms to your CRM, and optimizes Core Web Vitals.",
    },
    capabilities: [
      { title: "Conversion-Focused UI Architecture", description: "Custom layouts tailored to your buyer journey instead of generic multi-purpose themes." },
      { title: "Responsive Multi-Device Craft", description: "Tested cleanly across small smartphones, tablets, laptops, and high-DPI desktops." },
      { title: "Technical SEO & Schema Setup", description: "Clean semantic HTML, structured metadata, fast asset delivery, and XML sitemaps." },
      { title: "Lead Forms, Booking & Analytics", description: "Spam-protected forms synced directly to email notifications, calendars, CRMs, and GA4." },
      { title: "Easy Content Updating", description: "Modular page blocks so your team can update copy, case studies, or openings smoothly." },
    ],
    featuresBenefits: [
      { feature: "Lightweight code & optimized assets", benefit: "Pages feel snappy on mobile cellular networks and meet Core Web Vitals standards.", outcomeMetric: "Stronger search visibility" },
      { feature: "Accessible navigation & contrast", benefit: "Keyboard-friendly menus, semantic landmarks, and clear mobile drawers serve every visitor.", outcomeMetric: "Broader audience reach" },
      { feature: "Zero plugin bloat", benefit: "Avoids fragile third-party add-ons that break updates or slow down rendering.", outcomeMetric: "Lower maintenance overhead" },
      { feature: "Clean tracking instrumentation", benefit: "Know exactly which landing pages and CTAs turn visitors into booked calls.", outcomeMetric: "Measurable ROI" },
    ],
    technologies: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Google Analytics 4"],
    process: [
      { step: "01", title: "Discovery & Sitemap", description: "Clarify positioning, target audience, page structure, and conversion goals." },
      { step: "02", title: "Copy & Wireframes", description: "Plan scannable sections, proof blocks, and clear CTA placement before styling." },
      { step: "03", title: "UI Design & Build", description: "Develop responsive components, subtle transitions, and interactive elements." },
      { step: "04", title: "QA & Speed Tuning", description: "Verify forms, cross-browser rendering, accessibility, and SEO tags." },
      { step: "05", title: "Launch & Support", description: "Deploy to production with SSL, analytics verification, and post-launch care." },
    ],
    industries: [
      { industry: "Professional Services", useCase: "Consultancies, agencies, legal/tax firms, and B2B advisors converting high-value briefs." },
      { industry: "Healthcare", useCase: "Clinics and multi-specialty centers showcasing practitioners, services, and booking flows." },
      { industry: "Real Estate", useCase: "Developers and brokerages highlighting projects, floor plans, and site-visit inquiries." },
      { industry: "Education", useCase: "Academies, training institutes, and cohort programs showcasing syllabi and admissions." },
    ],
    relatedServices: [
      "website-redesign-modernization",
      "cms-website-development",
      "search-engine-optimization",
      "conversion-rate-optimization",
    ],
    faqs: [
      { q: "Should we build our business website in React or WordPress?", a: "If your team publishes frequent blog posts and landing pages independently, a lean CMS setup fits best; if you want maximum speed, custom interactive UX, and minimal upkeep, React is ideal." },
      { q: "Can you integrate our CRM, WhatsApp, or booking calendar?", a: "Yes—forms, click-to-call, calendar embeds, and CRM webhooks come built right into the launch scope." },
      { q: "Will the website be SEO-friendly out of the box?", a: "Every site includes clean heading hierarchy, fast performance, unique page meta tags, Open Graph cards, and search-engine-ready structure." },
      { q: "Do you handle hosting and post-launch updates?", a: "Yes, we deploy cleanly to modern cloud/edge hosting and offer ongoing support plans if you want our team to handle updates." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Business Website Development — Breep Sofbiz",
    seoDescription: "Custom, fast-loading business websites designed for clarity, SEO strength, and lead generation by Breep Sofbiz.",
  },
  {
    id: "ecommerce-website-development",
    title: "E-commerce Website Development",
    slug: "ecommerce-website-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Build high-converting storefronts on Shopify, WooCommerce, or custom React stacks with fast checkout and inventory integrations.",
    heroHeading: "Fast Online Storefronts Engineered for Effortless Buying",
    heroDescription:
      "From crisp product filtering and mobile thumb-friendly carts to payment gateways, shipping zones, and ERP/inventory sync—we build stores customers love buying from.",
    heroVisual: "web-commerce",
    heroHighlights: ["Shopify & Custom Storefronts", "Payment & Tax Automation", "Inventory & Order Webhooks"],
    introduction: {
      whatItIs:
        "E-commerce development creates complete digital storefronts covering catalog discovery, variant selection, secure checkout, tax/shipping calculation, and post-purchase order management.",
      problemSolved:
        "Slow product pages, clunky mobile carts, confusing shipping surprises, and disconnected stock counts cause high cart abandonment before payment.",
      whyBusinessesNeedIt:
        "Online shoppers decide within seconds whether a brand feels legitimate and easy to order from—speed and checkout simplicity directly lift average order value and repeat purchases.",
      howBreepHelps:
        "Breep Sofbiz builds tailored Shopify themes, WooCommerce stores, or headless React storefronts integrated with trusted payment gateways, coupon rules, and live inventory updates.",
    },
    capabilities: [
      { title: "Shopify & WooCommerce Builds", description: "Custom storefront layouts built cleanly without heavy conflicting theme apps." },
      { title: "Headless & Custom Storefronts", description: "Sub-second React storefronts backed by commerce APIs for brands needing full UI control." },
      { title: "Smart Catalog Filtering & Variants", description: "Instant search, swatch/size selectors, bundle builders, and clear stock indicators." },
      { title: "Payment, GST/Tax & Shipping Setup", description: "Configure Stripe, Razorpay, PayPal, local wallets, and zone-based shipping rates reliably." },
      { title: "CRM, Email & ERP Sync", description: "Connect abandoned-cart flows, loyalty tags, invoicing, and warehouse inventory hooks." },
    ],
    featuresBenefits: [
      { feature: "Mobile-first product & cart UX", benefit: "Smooth thumb-friendly variant selection and slide-out cart drawer boost mobile completions.", outcomeMetric: "Lower cart drop-off" },
      { feature: "Clean product schema & URLs", benefit: "Rich product structured data helps listings appear accurately across Google Shopping and Search.", outcomeMetric: "Organic product discovery" },
      { feature: "Automated transactional triggers", benefit: "Order confirmations, invoice triggers, and tracking updates flow smoothly without manual work.", outcomeMetric: "Cleaner fulfillment" },
      { feature: "Performance-tuned images", benefit: "Responsive WebP/AVIF imagery keeps category grids crisp while loading rapidly.", outcomeMetric: "Fast browsing speed" },
    ],
    technologies: ["Shopify", "WordPress", "React", "TypeScript", "Node.js", "PostgreSQL"],
    process: [
      { step: "01", title: "Catalog & Checkout Audit", description: "Map SKU complexity, variants, shipping regions, tax rules, and payment methods." },
      { step: "02", title: "Storefront UX Design", description: "Design collection filters, product galleries, cart drawer, and trust signals." },
      { step: "03", title: "Store & Integration Build", description: "Configure theme/custom UI, payment gateways, and ERP/email webhooks." },
      { step: "04", title: "Order Sandbox Testing", description: "Verify sandbox transactions, refunds, taxes, coupon edge cases, and mobile checkout." },
      { step: "05", title: "Launch & Growth Tracking", description: "Enable GA4 e-commerce events, Meta pixel tracking, and ongoing store support." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Direct-to-consumer apparel, cosmetics, home goods, electronics, and lifestyle stores." },
      { industry: "Manufacturing", useCase: "B2B wholesale ordering portals with tiered pricing and bulk SKU reorder sheets." },
      { industry: "Healthcare", useCase: "Compliant wellness, supplement, and pharmacy storefronts with subscription options." },
      { industry: "Food & Retail", useCase: "Local multi-branch pickup, delivery slots, and custom pack builders." },
    ],
    relatedServices: [
      "conversion-rate-optimization",
      "paid-advertising-management",
      "api-third-party-integration",
      "website-redesign-modernization",
    ],
    faqs: [
      { q: "Should we launch on Shopify, WooCommerce, or custom React?", a: "Shopify is unbeatable for rapid D2C operations and reliable hosted checkout; WooCommerce shines when WordPress content marketing is central; headless React suits bespoke catalogs or multi-vendor portals." },
      { q: "Can you migrate products and customers from an older store?", a: "Yes—we preserve SKU catalogs, customer accounts (with clean migration flows), SEO redirects, and order archives." },
      { q: "Which payment gateways do you support?", a: "We integrate Stripe, Razorpay, PayPal, Cashfree, and regional bank gateways cleanly in both sandbox and live environments." },
      { q: "Will e-commerce events be tracked in Google Analytics and Meta Ads?", a: "Yes, view-item, add-to-cart, begin-checkout, and purchase events are cleanly wired for attribution accuracy." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "E-commerce Website Development — Breep Sofbiz",
    seoDescription: "Launch fast, conversion-focused Shopify, WooCommerce, and custom React online stores engineered by Breep Sofbiz.",
  },
  {
    id: "custom-web-application-development",
    title: "Custom Web Application Development",
    slug: "custom-web-application-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Engineer bespoke client portals, internal operations dashboards, booking systems, and interactive web platforms.",
    heroHeading: "Tailored Web Applications Built Around Your Exact Workflows",
    heroDescription:
      "When off-the-shelf tools force clumsy workarounds, we build fast, maintainable React + Node.js/Python web applications fitted cleanly to your data, permissions, and users.",
    heroVisual: "web-platform",
    heroHighlights: ["Role-Based Dashboards", "Clean API & Database Core", "Maintainable TypeScript Stack"],
    introduction: {
      whatItIs:
        "Custom web application development produces interactive browser-based software—such as customer portals, project trackers, calculators, marketplaces, and analytics consoles—tailored to proprietary business logic.",
      problemSolved:
        "Teams outgrow giant spreadsheets and stitched-together SaaS tools, running into permission leaks, manual data duplication, and inflexible reporting.",
      whyBusinessesNeedIt:
        "Purpose-built software unifies data in one secure place, simplifies complex employee or client workflows, and becomes a lasting competitive asset.",
      howBreepHelps:
        "Breep Sofbiz handles product architecture, interactive UX design, frontend state management, backend REST/RPC APIs, relational databases, and automated testing.",
    },
    capabilities: [
      { title: "Client & Partner Portals", description: "Authenticated workspaces for deliverables, invoices, support requests, and status tracking." },
      { title: "Internal Operations Dashboards", description: "Filterable data tables, batch actions, role permissions, and visual KPI views." },
      { title: "Booking, Scheduling & Dispatch Apps", description: "Availability rules, multi-resource calendars, notifications, and timezone accuracy." },
      { title: "Interactive Builders & Calculators", description: "Complex quoting tools, custom configurators, and instant PDF/proposal exports." },
      { title: "Automated Testing & Maintainability", description: "Type-safe schemas, end-to-end validation, and clean documentation for smooth long-term growth." },
    ],
    featuresBenefits: [
      { feature: "End-to-end TypeScript safety", benefit: "Catches schema mismatches before production so features stay reliable as your app grows.", outcomeMetric: "Fewer production bugs" },
      { feature: "Granular role-based access", benefit: "Admins, staff, and external customers only view and modify permitted records.", outcomeMetric: "Stronger data security" },
      { feature: "Responsive modern interface", benefit: "Snappy client-side state updates without jarring full-page reloads.", outcomeMetric: "Higher team productivity" },
      { feature: "Clean API-first backend", benefit: "Same backend powers your web portal, partner webhooks, and future mobile apps cleanly.", outcomeMetric: "Built for longevity" },
    ],
    technologies: ["React", "TypeScript", "JavaScript", "Node.js", "PostgreSQL", "MongoDB"],
    process: [
      { step: "01", title: "Workflow & Data Modeling", description: "Define user roles, entity relationships, edge cases, and integration boundaries." },
      { step: "02", title: "UI Prototypes", description: "Validate screen layouts and complex interactions early in clickable prototypes." },
      { step: "03", title: "Iterative Engineering", description: "Ship frontend modules alongside database migrations and APIs in weekly increments." },
      { step: "04", title: "Integration & Security QA", description: "Test permissions, input validation, responsive layouts, and concurrency edge cases." },
      { step: "05", title: "Production Release", description: "Deploy with monitoring, backups, and ongoing feature roadmap support." },
    ],
    industries: [
      { industry: "Logistics", useCase: "Fleet dispatch boards, shipment milestone tracking, and carrier billing portals." },
      { industry: "Healthcare", useCase: "Patient onboarding portals, appointment schedulers, and practitioner workspaces." },
      { industry: "Real Estate", useCase: "Property management portals, tenant maintenance tickets, and rent dashboards." },
      { industry: "Education", useCase: "Cohort LMS portals, assignment grading dashboards, and certificate verification." },
    ],
    relatedServices: [
      "saas-platform-development",
      "business-software-development",
      "api-development-integration",
      "database-design-management",
    ],
    faqs: [
      { q: "Can you integrate our new web app with legacy tools?", a: "Yes—we connect via REST APIs, webhooks, CSV imports, or sync workers so existing systems keep running smoothly during transition." },
      { q: "How do you manage authentication and user roles?", a: "We implement hardened session or JWT authentication paired with role- and permission-checked backend guards on every endpoint." },
      { q: "Can we start with an MVP and expand modules over time?", a: "Absolutely. We architect modular vertical slices so core workflows ship quickly and additional modules slot in cleanly later." },
      { q: "Will our team be able to maintain the codebase later?", a: "Yes—clean TypeScript, modular component boundaries, and clear setup docs ensure any React/Node developer can onboard rapidly." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Custom Web Application Development — Breep Sofbiz",
    seoDescription: "Build tailored web portals, operations dashboards, and custom React + Node.js applications with Breep Sofbiz.",
  },
  {
    id: "saas-platform-development",
    title: "SaaS Platform Development",
    slug: "saas-platform-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Take multi-tenant SaaS products from architecture to market with subscription billing, team workspaces, and scalable APIs.",
    heroHeading: "Multi-Tenant SaaS Platforms Engineered From Zero to Scale",
    heroDescription:
      "We help founders and product teams build complete SaaS platforms—spanning workspace tenancy, Stripe subscriptions, onboarding flows, analytics, and resilient cloud backends.",
    heroVisual: "web-platform",
    heroHighlights: ["Multi-Tenant Isolation", "Stripe Billing & Plans", "Team Invites & Audit Trails"],
    introduction: {
      whatItIs:
        "SaaS platform development combines core product functionality with essential SaaS infrastructure: organization workspaces, subscription tiers, metered billing, onboarding, and admin consoles.",
      problemSolved:
        "Founders lose months reinventing auth, billing webhooks, role invites, and tenant data isolation before writing the features customers actually pay for.",
      whyBusinessesNeedIt:
        "Clean multi-tenant foundations keep customer data strictly separated, support self-serve upgrades smoothly, and prevent expensive rewrites at 1,000+ active accounts.",
      howBreepHelps:
        "Breep Sofbiz architects tested React/TypeScript frontends, tenant-scoped PostgreSQL schemas, Stripe/billing webhooks, and intuitive onboarding journeys ready for paying subscribers.",
    },
    capabilities: [
      { title: "Multi-Tenant Organization Model", description: "Workspaces, team member invitations, role hierarchy, and scoped tenant data isolation." },
      { title: "Subscription & Metered Billing", description: "Stripe checkout, customer portal, plan upgrades, trial expirations, and invoice webhooks." },
      { title: "Self-Serve Onboarding UX", description: "Guided setup checklists, sample templates, and frictionless time-to-first-value flows." },
      { title: "Public API & Webhook Keys", description: "Developer-friendly API tokens, webhook delivery logs, and documentation for B2B buyers." },
      { title: "Super-Admin Operations Console", description: "Account diagnostics, feature flags, plan overrides, and health metrics." },
    ],
    featuresBenefits: [
      { feature: "Strict tenant query scoping", benefit: "Prevents cross-account data leaks with database-enforced workspace boundaries.", outcomeMetric: "Customer trust" },
      { feature: "Idempotent billing webhooks", benefit: "Handles retries, upgrades, failed cards, and cancellations without synced state bugs.", outcomeMetric: "Clean recurring revenue" },
      { feature: "Modular feature-flag architecture", benefit: "Roll out tiers, add-ons, or beta features cleanly per workspace plan.", outcomeMetric: "Flexible pricing tiers" },
      { feature: "Responsive web UI across devices", benefit: "Customers manage dashboards effortlessly from desktops or phones on the go.", outcomeMetric: "Higher retention" },
    ],
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS", "Docker"],
    process: [
      { step: "01", title: "MVP Scope & Plan Matrix", description: "Lock core value workflows, tenant roles, and pricing tier boundaries." },
      { step: "02", title: "Multi-Tenant Schema & UX", description: "Design Figma product flows alongside isolated relational database schemas." },
      { step: "03", title: "Core Product + Billing Build", description: "Develop application workspaces, Stripe billing hooks, and admin controls." },
      { step: "04", title: "Security & Edge QA", description: "Test tenant isolation, webhook retries, invite links, and mobile views." },
      { step: "05", title: "Launch & Growth Iterations", description: "Ship telemetry, onboarding analytics, and continuous v2 improvements." },
    ],
    industries: [
      { industry: "Finance", useCase: "B2B invoicing, expense workflow, and client financial reporting platforms." },
      { industry: "Education", useCase: "Cohort management SaaS, school portals, and assessment platforms." },
      { industry: "Healthcare", useCase: "Multi-clinic practice scheduling and wellness tracking platforms." },
      { industry: "Professional Services", useCase: "White-label agency client portals, CRM add-ons, and project tracking products." },
    ],
    relatedServices: [
      "custom-web-application-development",
      "generative-ai-application-development",
      "cloud-application-development",
      "database-design-management",
    ],
    faqs: [
      { q: "Can you build a SaaS MVP first and help scale it later?", a: "Yes—our modular multi-tenant architecture launches fast for early adopters without cutting corners that would force a later rewrite." },
      { q: "Which payment providers can handle SaaS subscriptions?", a: "We integrate Stripe cleanly for global cards, trials, seats, and self-serve billing portals, or regional gateways where needed." },
      { q: "How do you handle team roles and invitations?", a: "Workspaces support Owner, Admin, Member, and custom permissions with expiring signed invite links." },
      { q: "Can we add AI features inside our SaaS product?", a: "Yes—our web and AI teams collaborate natively to ship scoped AI copilots, smart search, or automated workflows inside your SaaS." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "SaaS Platform Development — Breep Sofbiz",
    seoDescription: "Launch scalable multi-tenant SaaS platforms with Stripe subscriptions, workspace permissions, React, Node.js, and PostgreSQL.",
  },
  {
    id: "mobile-application-development",
    title: "Mobile Application Development",
    slug: "mobile-application-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Build cross-platform iOS and Android apps with native performance, push notifications, offline caching, and clean store releases.",
    heroHeading: "Smooth Cross-Platform iOS & Android Apps From One Codebase",
    heroDescription:
      "Deliver polished mobile experiences with React Native—featuring crisp native navigation, offline resilience, biometric login, push alerts, and guided App Store / Play Store deployment.",
    heroVisual: "web-mobile",
    heroHighlights: ["Single iOS + Android Codebase", "Push Alerts & Offline Sync", "App Store & Play Store Launch"],
    introduction: {
      whatItIs:
        "Cross-platform mobile application development creates responsive iOS and Android apps sharing core UI and business logic while tapping natively into device hardware and OS notifications.",
      problemSolved:
        "Maintaining two separate iOS and Android engineering teams doubles development cost and creates drifting feature parity.",
      whyBusinessesNeedIt:
        "Dedicated mobile apps excel when users need camera capture, instant push alerts, field/offline reliability, or daily thumb-ready loyalty access.",
      howBreepHelps:
        "Breep Sofbiz designs platform-appropriate mobile navigation, develops shared React Native / TypeScript codebases, integrates secure APIs, and navigates Apple/Google store reviews.",
    },
    capabilities: [
      { title: "Cross-Platform React Native UI", description: "Fluid 60fps transitions, gesture navigation, and adaptive iOS/Android layout polish." },
      { title: "Push Notifications & Deep Links", description: "Timely order updates, chat alerts, and universal links routing straight to exact screens." },
      { title: "Camera, GPS & Biometrics", description: "Barcode/QR scanning, document uploads, geolocation check-ins, and Face ID / fingerprint auth." },
      { title: "Offline Queue & Local Sync", description: "Keep field teams productive cleanly when cellular connections drop temporarily." },
      { title: "Store Build & Release Support", description: "Provision certificates, store screenshots, privacy manifests, and staged rollouts." },
    ],
    featuresBenefits: [
      { feature: "Shared TypeScript codebase", benefit: "Ship new features to iOS and Android simultaneously at controlled cost.", outcomeMetric: "Unified release cadence" },
      { feature: "Resilient local caching", benefit: "Screens open immediately with cached state while fresh API updates hydrate quietly.", outcomeMetric: "Responsive feel" },
      { feature: "Over-the-air minor updates", benefit: "Deliver rapid UI fixes cleanly alongside full binary releases when needed.", outcomeMetric: "Faster bug turnaround" },
      { feature: "Consistent design system", benefit: "Shares visual identity cleanly with your web app and brand guidelines.", outcomeMetric: "Cohesive brand UX" },
    ],
    technologies: ["React", "JavaScript", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
    process: [
      { step: "01", title: "Mobile UX Flow", description: "Map core user journeys, navigation tabs, and required device permissions." },
      { step: "02", title: "Interactive Prototypes", description: "Validate ergonomics and screen hierarchy on physical iOS and Android devices." },
      { step: "03", title: "App & API Development", description: "Build mobile modules, local persistence, push pipelines, and API endpoints." },
      { step: "04", title: "Device Matrix QA", description: "Test battery behavior, notifications, permissions, and varying screen ratios." },
      { step: "05", title: "Store Submission", description: "Prepare App Store Connect and Google Play Console builds cleanly through approval." },
    ],
    industries: [
      { industry: "Healthcare", useCase: "Patient companion apps, appointment reminders, and medication adherence checklists." },
      { industry: "E-commerce", useCase: "Loyal shopper mobile stores with instant restock alerts and one-tap reorders." },
      { industry: "Logistics", useCase: "Driver dispatch apps, barcode proof-of-delivery photos, and route updates." },
      { industry: "Education", useCase: "Student mobile companion apps for schedules, lessons, and cohort announcements." },
    ],
    relatedServices: [
      "custom-web-application-development",
      "api-third-party-integration",
      "saas-platform-development",
      "cloud-application-development",
    ],
    faqs: [
      { q: "Do we need separate teams for iOS and Android?", a: "No. Using React Native, one shared codebase targets both App Store and Google Play while preserving native navigation feel." },
      { q: "Can the mobile app connect to our existing website database?", a: "Yes. We build or connect clean REST/GraphQL endpoints so users, orders, and notifications stay unified between web and mobile." },
      { q: "Do you handle App Store and Play Store submission?", a: "Yes, we assist through developer account verification, build signing, review guidelines, and release checklists." },
      { q: "Can the app work temporarily without internet?", a: "Yes—we use local storage caching and sync queues for field or travel workflows with intermittent coverage." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Mobile Application Development — Breep Sofbiz",
    seoDescription: "Build high-performing cross-platform iOS and Android mobile apps with React Native, TypeScript, and Node.js.",
  },
  {
    id: "website-redesign-modernization",
    title: "Website Redesign & Modernization",
    slug: "website-redesign-modernization",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Refresh dated layouts, slow legacy templates, and confusing navigation into sharp modern web experiences without losing SEO equity.",
    heroHeading: "Modernize Design, Speed & Conversion Without Losing SEO Equity",
    heroDescription:
      "Turn an aging or underperforming site into a clean, trustworthy, mobile-first platform—preserving your top-ranking URLs, redirects, and historical content cleanly.",
    heroVisual: "web-platform",
    heroHighlights: ["Visual & UX Overhaul", "SEO Redirect Preservation", "Core Web Vitals Speedup"],
    introduction: {
      whatItIs:
        "Website redesign and modernization reimagines outdated visual identity, broken mobile responsiveness, and bloated front-end code while safely migrating valuable content and search rankings.",
      problemSolved:
        "Dated layouts, sluggish page loads, and cramped mobile screens silently erode buyer confidence even when your actual product or service is top-notch.",
      whyBusinessesNeedIt:
        "Rebuilding without a migration plan risks tanking organic search traffic due to broken URLs; a disciplined modernization upgrades UX and preserves hard-earned SEO authority.",
      howBreepHelps:
        "We audit current analytics and top URLs first, design a crisp contemporary UI system in Figma, rebuild lean responsive pages, and map clean 301 redirects for launch day.",
    },
    capabilities: [
      { title: "UI Refresh & Brand Alignment", description: "Update typography, spacing, color hierarchy, and modern component clarity." },
      { title: "Mobile & Tablet Usability Fix", description: "Eliminate pinched text, overlapping cards, and awkward horizontal scrolling." },
      { title: "Speed & Core Web Vitals Cleanup", description: "Strip unused scripts, optimize media, and speed up Time to Interactive cleanly." },
      { title: "Zero-Loss SEO Migration", description: "Audit existing ranking URLs, build 301 redirect maps, and migrate clean schema tags." },
      { title: "Conversion Path Restructuring", description: "Streamline navigation menus and place crisp CTAs along real decision points." },
    ],
    featuresBenefits: [
      { feature: "Preserved search rankings", benefit: "301 redirect maps and URL parity protect organic Google traffic through launch.", outcomeMetric: "Safe transition" },
      { feature: "Dramatically cleaner mobile UX", benefit: "Captures mobile visitors cleanly with readable copy and comfortable tap targets.", outcomeMetric: "Lower bounce rates" },
      { feature: "Refreshed credibility", benefit: "Modern visual craft communicates quality immediately to discerning buyers.", outcomeMetric: "Stronger brand impression" },
      { feature: "Easier ongoing editing", benefit: "Replaces messy legacy builders with clean, predictable component structure.", outcomeMetric: "Simpler updates" },
    ],
    technologies: ["React", "TypeScript", "WordPress", "JavaScript", "HTML", "CSS", "Google Search Console"],
    process: [
      { step: "01", title: "Audit & SEO Crawl", description: "Inventory existing URLs, top-performing pages, analytics drop-offs, and speed issues." },
      { step: "02", title: "Design Direction", description: "Craft clean desktop and mobile Figma concepts aligned with your updated brand." },
      { step: "03", title: "Modern Rebuild", description: "Develop fast responsive templates, forms, and cleaned-up content modules." },
      { step: "04", title: "Staging & Redirect QA", description: "Verify every old link redirects properly and every page checks clean on mobile." },
      { step: "05", title: "Controlled Switchover", description: "Launch cleanly, submit updated sitemaps to Search Console, and monitor indexing." },
    ],
    industries: [
      { industry: "Professional Services", useCase: "Established firms upgrading 5–10 year old brochure sites into modern lead engines." },
      { industry: "Manufacturing", useCase: "Industrial suppliers transforming dense static catalogs into scannable product hubs." },
      { industry: "E-commerce", useCase: "Merchants replacing clunky legacy themes with faster product discovery UX." },
      { industry: "Real Estate", useCase: "Brokerages upgrading dated listing templates to sleek responsive showcases." },
    ],
    relatedServices: [
      "business-website-development",
      "conversion-rate-optimization",
      "search-engine-optimization",
      "cms-website-development",
    ],
    faqs: [
      { q: "Will a redesign hurt our Google search rankings?", a: "Not when managed carefully. We crawl all indexed URLs beforehand, keep high-performing slugs or wire exact 301 redirects, and upgrade page speed and semantic HTML." },
      { q: "Can we keep our existing blog posts and case studies?", a: "Yes—all historical articles, imagery, and metadata migrate cleanly into the redesigned layout." },
      { q: "Can you redesign an existing WordPress site without switching away from WordPress?", a: "Yes. We can rebuild clean custom WordPress Gutenberg blocks or migrate to a modern React setup depending on your editorial needs." },
      { q: "Do we see the new design before code begins?", a: "Yes. We review key page layouts across desktop and mobile first so you approve the visual direction early." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Website Redesign & Modernization — Breep Sofbiz",
    seoDescription: "Upgrade dated websites into fast, mobile-first modern platforms while protecting SEO rankings and URLs.",
  },
  {
    id: "api-third-party-integration",
    title: "API & Third-Party Integration",
    slug: "api-third-party-integration",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Connect payment gateways, CRMs, maps, identity providers, and SaaS APIs cleanly into your website or web app.",
    heroHeading: "Reliable Third-Party Integrations Built Inside Your Product",
    heroDescription:
      "Eliminate manual copy-pasting and brittle plugins by connecting Stripe, GoHighLevel, HubSpot, calendars, maps, and third-party REST/GraphQL APIs directly with proper error handling.",
    heroVisual: "cloud-integration",
    heroHighlights: ["Payments, Calendars & Maps", "Signed Webhook Verification", "Retry Queues & Fallbacks"],
    introduction: {
      whatItIs:
        "API and third-party integration wires external software platforms directly into your website or web app using authenticated server-side requests, OAuth tokens, and verified webhooks.",
      problemSolved:
        "Unreliable plug-and-play widgets fail silently during traffic spikes, leak API keys in client code, or drop orders when third-party servers hiccup.",
      whyBusinessesNeedIt:
        "Seamless connections let payments clear, bookings update calendars, and customer records sync automatically—giving users a unified product experience.",
      howBreepHelps:
        "Breep Sofbiz handles server-side credential security, OAuth refresh flows, webhook signature checks, pagination, rate-limit handling, and fallback logging.",
    },
    capabilities: [
      { title: "Payment & Subscription Gateways", description: "Server-verified checkouts, refunds, and webhook reconciliation with Stripe, Razorpay, or PayPal." },
      { title: "CRM & Booking Syncs", description: "Push site leads, tags, and appointments straight into HubSpot, GoHighLevel, Zoho, or Calendly." },
      { title: "Auth, SSO & Identity APIs", description: "OAuth 2.0 logins, magic links, SMS/email OTPs, and verification webhooks." },
      { title: "Maps, Shipping & SMS Providers", description: "Address autocomplete, live shipping quotes, Twilio messaging, and transactional emails." },
      { title: "Legacy Endpoint Wrapping", description: "Bridge older SOAP/XML or sluggish vendor feeds behind a clean, cached REST layer." },
    ],
    featuresBenefits: [
      { feature: "Keys kept strictly server-side", benefit: "API secrets never touch browser JavaScript or expose customer accounts.", outcomeMetric: "Secure credential hygiene" },
      { feature: "Rate-limit & backoff handling", benefit: "Handles third-party throttling cleanly without crashing user checkouts or sync jobs.", outcomeMetric: "Dependable uptime" },
      { feature: "Signed webhook validation", benefit: "Confirms every incoming payment or status webhook genuinely originated from the provider.", outcomeMetric: "Tamper-proof events" },
      { feature: "Clear dead-letter logs", benefit: "Inspect and replay any failed webhook payload cleanly without losing customer orders.", outcomeMetric: "Zero lost transactions" },
    ],
    technologies: ["Node.js", "TypeScript", "Python", "React", "PostgreSQL", "GitHub Actions"],
    process: [
      { step: "01", title: "API Spec Review", description: "Inspect provider rate limits, auth model, payload schemas, and sandbox accounts." },
      { step: "02", title: "Data Mapping", description: "Align external fields cleanly with your internal models and failure fallbacks." },
      { step: "03", title: "Server & Client Wiring", description: "Build server-side proxy endpoints, webhook handlers, and responsive UI states." },
      { step: "04", title: "Sandbox & Edge QA", description: "Test expired tokens, duplicate webhooks, network timeouts, and partial failures." },
      { step: "05", title: "Production Monitoring", description: "Go live with alert notifications on failed syncs or API deprecations." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Connecting storefronts to regional couriers, ERP inventory, and payment gateways." },
      { industry: "Travel & Hospitality", useCase: "Live availability calendars, payment deposits, and channel manager APIs." },
      { industry: "Real Estate", useCase: "MLS/portal listing feeds, interactive maps, and CRM inquiry syncs." },
      { industry: "Finance", useCase: "Payment verification, invoicing webhooks, and KYC onboarding connectors." },
    ],
    relatedServices: [
      "api-development-integration",
      "crm-erp-integration",
      "custom-web-application-development",
      "ecommerce-website-development",
    ],
    faqs: [
      { q: "Can you fix an existing broken integration on our website?", a: "Yes—we regularly diagnose silently failing webhooks, expired OAuth flows, or rate-limited sync scripts and stabilize them cleanly." },
      { q: "Are our third-party API keys safe?", a: "Always. All secret keys live in protected server environments—never bundled into public browser code." },
      { q: "What if the external API has slow response times?", a: "We pair smart caching with asynchronous queues so slow external endpoints never freeze the user interface." },
      { q: "Can you connect platforms that only provide documentation without an official SDK?", a: "Yes—we write typed custom HTTP clients directly against REST, GraphQL, or SOAP documentation." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "API & Third-Party Integration Services — Breep Sofbiz",
    seoDescription: "Safely connect payment gateways, CRMs, calendars, shipping providers, and SaaS APIs into your website or web app.",
  },
  {
    id: "cms-website-development",
    title: "CMS Website Development",
    slug: "cms-website-development",
    category: "web",
    categoryName: WEB_CAT_NAME,
    categorySlug: WEB_CAT_SLUG,
    shortDescription:
      "Flexible, fast WordPress, Gutenberg, or headless CMS platforms empowering marketing teams to publish without touching code.",
    heroHeading: "Editorial CMS Platforms Built for Effortless Publishing",
    heroDescription:
      "Publish blog posts, case studies, landing pages, and regional variations easily using clean custom blocks, structured content types, and fast page performance.",
    heroVisual: "web-platform",
    heroHighlights: ["Custom Gutenberg & Headless Blocks", "Multilingual & SEO Ready", "Zero Bloated Page Builders"],
    introduction: {
      whatItIs:
        "CMS website development gives non-technical teams structured control over text, media, landing pages, and articles inside a clean, guarded editing workspace.",
      problemSolved:
        "Heavy drag-and-drop page builders produce sluggish code and let accidental edits break page layouts, while hard-coded HTML forces teams to call developers for typo fixes.",
      whyBusinessesNeedIt:
        "Marketing, HR, and editorial teams move fastest when they can launch campaigns and publish SEO articles independently inside brand-safe layout blocks.",
      howBreepHelps:
        "We build clean WordPress Gutenberg block systems, Webflow CMS builds, or headless CMS pipelines paired with React—giving editors creative autonomy without breaking design consistency.",
    },
    capabilities: [
      { title: "Lean WordPress Gutenberg Builds", description: "Custom block patterns and ACF/post types without heavy sluggish page builders." },
      { title: "Webflow & Visual CMS Setups", description: "Clean Webflow collections, dynamic templates, and editorial training for marketing teams." },
      { title: "Headless CMS + React Frontends", description: "Combine Sanity, Strapi, or Contentful editing with blazingly fast React delivery." },
      { title: "Multilingual Content Architecture", description: "Manage localized service pages, hreflang SEO tags, and regional variants cleanly." },
      { title: "Role Permissions & Media Optimization", description: "Draft/publish approvals, automatic image compression, and backup policies." },
    ],
    featuresBenefits: [
      { feature: "Design-locked custom blocks", benefit: "Editors update headlines, imagery, and layouts freely without distorting spacing or brand fonts.", outcomeMetric: "Consistent visual craft" },
      { feature: "Clean editorial workflows", benefit: "Draft previews, scheduled publishing, and category filtering right out of the box.", outcomeMetric: "Faster campaign launches" },
      { feature: "Lean plugin footprint", benefit: "Eliminates fragile third-party plugin conflicts and simplifies security updates.", outcomeMetric: "Higher site stability" },
      { feature: "Built-in SEO metadata controls", benefit: "Editors manage custom titles, descriptions, slugs, and social cards per post effortlessly.", outcomeMetric: "Stronger content SEO" },
    ],
    technologies: ["WordPress", "PHP", "React", "TypeScript", "JavaScript", "HTML", "CSS"],
    process: [
      { step: "01", title: "Content Modeling", description: "Define post types, categories, authors, reusable sections, and multilingual needs." },
      { step: "02", title: "Editor UX & Theme Design", description: "Design modular page blocks and clean preview layouts in Figma." },
      { step: "03", title: "CMS & Block Engineering", description: "Develop custom blocks, dynamic collections, and caching/CDN configuration." },
      { step: "04", title: "Editorial Walkthrough", description: "Train your team hands-on with sample content publishing and media guidelines." },
      { step: "05", title: "Launch & Hardening", description: "Deploy with automated backups, role permissions, and maintenance coverage." },
    ],
    industries: [
      { industry: "Media & Entertainment", useCase: "High-volume editorial magazines, author portals, and multi-topic publishing desks." },
      { industry: "Education", useCase: "Program catalogs, campus event updates, faculty directories, and study guides." },
      { industry: "Travel & Hospitality", useCase: "Destination guides, itinerary collections, and seasonal offer landing pages." },
      { industry: "Professional Services", useCase: "Thought-leadership blogs, searchable case study libraries, and careers hubs." },
    ],
    relatedServices: [
      "business-website-development",
      "website-redesign-modernization",
      "content-marketing",
      "search-engine-optimization",
    ],
    faqs: [
      { q: "Is WordPress still fast if built cleanly?", a: "Yes! WordPress only becomes slow when overloaded with heavy themes and dozens of plugins. Custom lightweight Gutenberg builds consistently achieve fast load scores." },
      { q: "When should we choose a headless CMS vs standard WordPress?", a: "Choose WordPress or Webflow for marketing-led teams wanting quick previews and familiar editing; choose headless CMS + React when content powers multiple web/mobile apps simultaneously." },
      { q: "Can you clean up an existing slow WordPress site?", a: "Yes—we regularly replace bloated page builders, remove redundant plugins, add object caching, and optimize media cleanly." },
      { q: "Do you provide training for our content editors?", a: "Every CMS build includes clear documentation and live walkthroughs so your team feels confident publishing on day one." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "CMS Website Development — Breep Sofbiz",
    seoDescription: "Build fast, manageable WordPress Gutenberg, Webflow, and headless CMS websites tailored for marketing teams.",
  },
];
