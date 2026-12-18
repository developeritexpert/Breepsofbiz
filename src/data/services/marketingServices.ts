import type { ServiceDetailData } from "./types";

const MKT_CAT_NAME = "Digital Marketing & Online Growth";
const MKT_CAT_SLUG = "digital-marketing-online-growth";

const DEFAULT_CTA = {
  heading: "Ready to Turn Your Idea Into a Working Solution?",
  description:
    "Let's discuss your requirements and find the right approach for your business.",
  buttonLabel: "Start Your Project",
};

export const marketingServices: ServiceDetailData[] = [
  {
    id: "search-engine-optimization",
    title: "Search Engine Optimization (SEO)",
    slug: "search-engine-optimization",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Earn durable organic visibility across high-intent search queries through technical site health, search architecture, and authoritative content.",
    heroHeading: "Technical & Intent-Led SEO Built for Sustainable Organic Demand",
    heroDescription:
      "We combine crawl diagnostics, clean site architecture, structured schema markup, and buyer-intent content hubs so qualified prospects find you naturally across Google Search.",
    heroVisual: "marketing-seo",
    heroHighlights: ["Technical Crawl & CWV Fixes", "Search Intent Clustering", "Search Console Attribution"],
    introduction: {
      whatItIs:
        "Search Engine Optimization aligns website crawlability, page speed, internal linking, and topical depth with what real buyers actually search across Google.",
      problemSolved:
        "Even great businesses stay invisible online when duplicate URLs, thin service pages, slow rendering, or unmapped keywords prevent search engines from ranking them.",
      whyBusinessesNeedIt:
        "Paid ads stop delivering leads the moment budget pauses; strong organic search builds compounding high-intent traffic month after month.",
      howBreepHelps:
        "Because Breep Sofbiz unites developers and SEO strategists, technical fixes (canonicals, schema JSON-LD, sitemaps, speed) ship directly in code alongside keyword strategy.",
    },
    capabilities: [
      { title: "Technical SEO & Indexability Audits", description: "Resolve redirect chains, canonical conflicts, orphan pages, and Core Web Vitals bottlenecks." },
      { title: "Keyword & Buyer Intent Mapping", description: "Map commercial, local, and comparison keywords cleanly onto dedicated landing pages." },
      { title: "On-Page Structure & Schema Markup", description: "Optimize titles, headings, internal anchor links, FAQ/Service/Organization JSON-LD." },
      { title: "Local SEO & Google Business Profiles", description: "Strengthen regional service visibility, location pages, and structured NAP citations." },
      { title: "Search Console & Attribution Reporting", description: "Track non-branded impressions, click-through improvements, and lead-assisting pages." },
    ],
    featuresBenefits: [
      { feature: "Engineering-backed technical fixes", benefit: "SEO recommendations are implemented cleanly in code—not abandoned in static spreadsheets.", outcomeMetric: "Clean indexation" },
      { feature: "Zero keyword cannibalization", benefit: "Every core topic maps cleanly to one authoritative page with focused search intent.", outcomeMetric: "Clearer ranking signals" },
      { feature: "Honest transparent metrics", benefit: "Reports track qualified organic clicks and actual inquiries instead of vanity rankings.", outcomeMetric: "Business-aligned reporting" },
      { feature: "White-hat sustainable methods", benefit: "Avoids risky spam tactics that trigger costly search core update drops.", outcomeMetric: "Long-term domain trust" },
    ],
    technologies: ["Google Search Console", "Google Analytics 4", "Semrush", "Ahrefs", "Google Tag Manager", "WordPress"],
    process: [
      { step: "01", title: "Technical Crawl & Benchmark", description: "Run full site crawls, Search Console checks, and competitor gap reviews." },
      { step: "02", title: "Keyword & Architecture Plan", description: "Structure hub-and-spoke service pages and editorial priorities." },
      { step: "03", title: "Technical & On-Page Implementation", description: "Deploy speed fixes, metadata, schema markup, and internal linking updates." },
      { step: "04", title: "Content & Authority Expansion", description: "Publish helpful buyer guides and high-intent commercial landing pages." },
      { step: "05", title: "Monthly Measurement & Iteration", description: "Refine titles, CTR, and topic depth based on live Search Console performance." },
    ],
    industries: [
      { industry: "Healthcare", useCase: "Local clinic visibility, treatment service pages, and practitioner trust signals." },
      { industry: "E-commerce", useCase: "Category taxonomy SEO, facet index rules, and product schema enrichment." },
      { industry: "Real Estate", useCase: "Location-specific neighborhood guides and high-intent project landing pages." },
      { industry: "Professional Services", useCase: "Regional B2B service pages and educational knowledge hubs winning inbound leads." },
    ],
    relatedServices: [
      "content-marketing",
      "conversion-rate-optimization",
      "website-redesign-modernization",
      "paid-advertising-management",
    ],
    faqs: [
      { q: "When do SEO efforts typically start showing measurable movement?", a: "Technical fixes help crawl health right away, while meaningful organic traffic and ranking shifts build steadily over consecutive months based on domain history and competition." },
      { q: "Can you fix technical SEO on React or custom websites?", a: "Yes—our team builds server-rendered TanStack Start / SSR routes, canonical links, dynamic sitemaps, and clean semantic HTML for JavaScript apps." },
      { q: "Do you handle both local and national/global SEO?", a: "Yes, we structure city-targeted local SEO alongside broader national or international content strategies." },
      { q: "How do we see what is improving each month?", a: "You receive clear Search Console and GA4 dashboards showing non-branded organic clicks, top growing queries, and form/call conversions." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Search Engine Optimization (SEO) — Breep Sofbiz",
    seoDescription: "Technical SEO, buyer-intent architecture, schema markup, and Search Console growth by Breep Sofbiz.",
  },
  {
    id: "social-media-marketing",
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Build consistent brand authority and engaged communities across LinkedIn, Instagram, and modern social platforms.",
    heroHeading: "Strategic Social Presence That Earns Attention & Brand Trust",
    heroDescription:
      "Move past random filler posts with structured content calendars, crisp visual templates, short-form storytelling, and clear performance analytics aligned with real business goals.",
    heroVisual: "marketing-growth",
    heroHighlights: ["Channel Content Calendars", "Branded Creative Systems", "Audience & Engagement Metrics"],
    introduction: {
      whatItIs:
        "Social media marketing builds ongoing audience trust, educates prospective buyers, and keeps your brand top-of-mind across the platforms where decision-makers and consumers spend time.",
      problemSolved:
        "Inconsistent posting, generic Canva stock quotes, and disconnected messaging fail to convert profile visitors into real conversations or trust.",
      whyBusinessesNeedIt:
        "Buyers routinely inspect a company's LinkedIn or Instagram activity before replying to outreach or booking a consultation—active clarity signals momentum and professionalism.",
      howBreepHelps:
        "Our designers and marketers build repeatable visual templates, industry-grounded post pillars, and structured monthly calendars tied cleanly back to website and funnel traffic.",
    },
    capabilities: [
      { title: "Channel Positioning & Content Pillars", description: "Align LinkedIn, Instagram, or X messaging around buyer questions and case outcomes." },
      { title: "Editorial Calendars & Copywriting", description: "Planned weekly carousels, educational breakdowns, founder posts, and product highlights." },
      { title: "Cohesive Visual Design Templates", description: "Branded Figma & graphic systems so every reel cover and carousel looks unmistakably yours." },
      { title: "Short-Form Video & Motion Prompts", description: "Structured hooks, scripts, and clean captions showcasing real products and tutorials." },
      { title: "Community & Profile Optimization", description: "Sharp bio positioning, link-in-bio funnels, and comment/DM engagement playbooks." },
    ],
    featuresBenefits: [
      { feature: "Predictable batch approvals", benefit: "Review and approve full upcoming calendars in advance rather than scrambling daily.", outcomeMetric: "Zero last-minute stress" },
      { feature: "Design-studio visual quality", benefit: "Carousels and creatives come from trained brand designers—never generic clipart.", outcomeMetric: "Elevated brand equity" },
      { feature: "Clear UTM attribution", benefit: "Tracks exact profile clicks, landing page visits, and leads generated from organic social.", outcomeMetric: "Visible funnel contribution" },
      { feature: "Consistent brand voice", benefit: "Maintains sharp tone whether targeting B2B founders on LinkedIn or consumers on Instagram.", outcomeMetric: "Stronger audience loyalty" },
    ],
    technologies: ["Meta Ads", "Google Analytics 4", "Figma", "Google Tag Manager", "Mailchimp"],
    process: [
      { step: "01", title: "Brand Voice & Audit", description: "Review existing profiles, audience fit, competitor activity, and top posts." },
      { step: "02", title: "Pillar & Visual Kit", description: "Establish 4–5 content pillars and reusable design templates in Figma." },
      { step: "03", title: "Calendar & Creative Production", description: "Draft monthly posts, carousels, captions, and calls-to-action for review." },
      { step: "04", title: "Scheduled Publishing", description: "Publish consistently across prime audience windows with clean UTM links." },
      { step: "05", title: "Monthly Insights Review", description: "Double down on high-save, high-click formats and retire flat themes." },
    ],
    industries: [
      { industry: "Education", useCase: "Showcasing student projects, instructor insights, and upcoming batch cohorts." },
      { industry: "E-commerce", useCase: "Product storytelling, customer styling features, and seasonal launch teasers." },
      { industry: "Travel & Hospitality", useCase: "Destination spotlights, guest experiences, and curated seasonal packages." },
      { industry: "Professional Services", useCase: "B2B LinkedIn authority, case study breakdowns, and hiring culture spotlights." },
    ],
    relatedServices: [
      "content-marketing",
      "paid-advertising-management",
      "marketing-funnel-development",
      "email-marketing-automation",
    ],
    faqs: [
      { q: "Which social platforms should our business prioritize?", a: "We recommend focusing where your buyers actually research—typically LinkedIn and YouTube/X for B2B services, and Instagram/Facebook/TikTok for D2C brands and academies." },
      { q: "Do we approve posts before they go live?", a: "Yes—you review planned copy and visuals ahead of publishing so messaging always reflects your brand accurately." },
      { q: "Can social content reuse insights from our blog or case studies?", a: "Absolutely! Turning strong articles, client wins, and product launches into multi-format carousels maximizes content value." },
      { q: "Do you handle paid social boosting alongside organic posts?", a: "Yes—high-performing organic posts can be amplified cleanly with targeted Meta or LinkedIn ad campaigns." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Social Media Marketing Services — Breep Sofbiz",
    seoDescription: "Build consistent B2B and D2C brand authority with custom visuals, content calendars, and social media strategy.",
  },
  {
    id: "paid-advertising-management",
    title: "Paid Advertising Management",
    slug: "paid-advertising-management",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Target high-intent search and social buyers across Google Ads and Meta Ads with clean conversion tracking and disciplined budget control.",
    heroHeading: "Disciplined Google & Meta Ad Campaigns Tied to Real Pipeline",
    heroDescription:
      "Stop burning ad spend on broad irrelevant clicks—we pair crisp campaign structure, accurate Tag Manager / CAPI tracking, and matched landing pages for accountable lead generation.",
    heroVisual: "marketing-growth",
    heroHighlights: ["Google Search & Meta Ads", "Server-Side & CAPI Tracking", "Ad-to-Landing-Page Alignment"],
    introduction: {
      whatItIs:
        "Paid advertising management designs, launches, tracks, and optimizes paid acquisition campaigns across Google Search, Display/YouTube, Meta (Instagram/Facebook), and LinkedIn.",
      problemSolved:
        "Businesses boost random posts or leave Google broad-match keywords unchecked, paying for irrelevant clicks while broken pixel tracking blinds optimization.",
      whyBusinessesNeedIt:
        "Well-structured paid campaigns put your offer immediately in front of active high-intent searchers and qualified lookalike audiences—scaling pipeline predictably.",
      howBreepHelps:
        "We fix attribution first in Google Tag Manager and GA4, separate branded vs non-branded search intent cleanly, build tailored landing pages, and prune wasted spend weekly.",
    },
    capabilities: [
      { title: "Google Search & Performance Max Structure", description: "Tight keyword grouping, active negative keyword lists, and compelling ad extensions." },
      { title: "Meta Ads Creative & Audience Testing", description: "Structured creative variants, retargeting pools, and interest/lookalike segmentation." },
      { title: "GA4, GTM & Conversion API Tracking", description: "Accurate form submission, booking, call, and purchase tracking without double-counting." },
      { title: "Landing Page Alignment Audits", description: "Match ad headlines cleanly to dedicated fast landing pages for stronger Quality Scores." },
      { title: "Weekly Spend & Bid Hygiene", description: "Trim non-converting search terms, pause fatigued creatives, and shift budget to winners." },
    ],
    featuresBenefits: [
      { feature: "Rigorous negative keyword hygiene", benefit: "Stops budget from leaking onto job-seeker, free-tool, or unrelated queries.", outcomeMetric: "Cleaner lead quality" },
      { feature: "Verified conversion attribution", benefit: "Bid algorithms optimize toward completed bookings and sales—not shallow pageviews.", outcomeMetric: "Accountable ROAS / CPA" },
      { feature: "Transparent account ownership", benefit: "Campaigns run strictly inside your own Google Ads and Meta Business Manager accounts.", outcomeMetric: "Full data ownership" },
      { feature: "Coordinated creative & landing tweaks", benefit: "In-house design & web devs fix page bottlenecks fast alongside campaign tweaks.", outcomeMetric: "Tighter feedback loop" },
    ],
    technologies: ["Google Ads", "Meta Ads", "Google Analytics 4", "Google Tag Manager", "Shopify"],
    process: [
      { step: "01", title: "Account & Tracking Audit", description: "Fix broken pixels, tag events, CRM conversion syncs, and historical waste." },
      { step: "02", title: "Campaign & Creative Blueprint", description: "Segment search intent, retargeting pools, ad copy angles, and visual variants." },
      { step: "03", title: "Launch & QA Verification", description: "Deploy campaigns cleanly with conversion firing checks and spend caps." },
      { step: "04", title: "Weekly Optimization", description: "Prune search terms, rotate creative tests, and tune bids against lead quality." },
      { step: "05", title: "Monthly Performance Review", description: "Report clear spend, leads, cost-per-lead, and next-month scaling priorities." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Catalog shopping campaigns, dynamic product retargeting, and seasonal sale pushes." },
      { industry: "Education", useCase: "Cohort batch enrollment search ads and local student retargeting funnels." },
      { industry: "Real Estate", useCase: "Geo-targeted project discovery ads driving site-visit inquiries cleanly." },
      { industry: "Healthcare", useCase: "Compliant local search campaigns capturing high-intent patient consultations." },
    ],
    relatedServices: [
      "conversion-rate-optimization",
      "marketing-funnel-development",
      "search-engine-optimization",
      "ai-powered-lead-management",
    ],
    faqs: [
      { q: "Do we pay ad spend directly to Google and Meta?", a: "Yes—your billing card connects directly inside your own ad accounts so you always retain complete visibility and ownership." },
      { q: "Why didn't our previous ads convert into real sales?", a: "Common culprits are broad uncleaned search terms, unverified conversion pixels tracking button clicks instead of qualified forms, or sending paid clicks to a generic homepage instead of a focused landing page." },
      { q: "Do you design ad creatives and landing pages too?", a: "Yes—our designers build crisp ad graphics/carousels and high-converting landing pages tailored cleanly to your campaign angle." },
      { q: "Can we integrate CRM deal outcomes back into Google/Meta Ads?", a: "Yes, offline conversion tracking feeds qualified lead stages back so ad algorithms learn which clicks become paying clients." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Paid Advertising Management (Google & Meta Ads) — Breep Sofbiz",
    seoDescription: "Accountable Google Ads and Meta Ads management backed by GA4/GTM tracking and conversion landing pages.",
  },
  {
    id: "content-marketing",
    title: "Content Marketing",
    slug: "content-marketing",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Attract and educate right-fit buyers with technical guides, customer case studies, and authoritative editorial assets built to rank and convert.",
    heroHeading: "Substantive Content Assets That Educate Buyers & Win Search",
    heroDescription:
      "Replace generic AI filler articles with clear, practical guides, comparison breakdowns, and solution walkthroughs engineered around what real customers evaluate before buying.",
    heroVisual: "marketing-seo",
    heroHighlights: ["Research-Backed Topic Clusters", "Case Studies & Guides", "Clear Conversion Bridges"],
    introduction: {
      whatItIs:
        "Content marketing develops valuable articles, product comparisons, buyer guides, and customer stories designed to answer real questions across every stage of research.",
      problemSolved:
        "Generic thin blog posts fail to rank in Google or earn reader respect, leaving sales teams answering the same pre-sale objections repeatedly.",
      whyBusinessesNeedIt:
        "Educational content builds trust before a prospect ever hops on a call, feeds organic SEO, and gives email/social campaigns substantial material to share.",
      howBreepHelps:
        "We interview your subject-matter experts, research high-intent topic gaps in Semrush/Ahrefs, and craft scannable, visually structured articles built cleanly inside your CMS.",
    },
    capabilities: [
      { title: "Topic Cluster & Editorial Roadmaps", description: "Map pillar guides and supporting articles around real product questions and search demand." },
      { title: "In-Depth Guides & Comparison Pages", description: "Help evaluators compare approaches honestly so your solution stands out naturally." },
      { title: "Client Case Studies & Proof Assets", description: "Document problem, approach, and real outcomes cleanly for sales decks and site trust." },
      { title: "Lead Magnets & Resource Downloads", description: "Checklists, ROI guides, and syllabus briefs capturing email subscribers ethically." },
      { title: "Existing Content Refresh & Pruning", description: "Upgrade outdated blog posts with clearer headings, visuals, and updated CTAs." },
    ],
    featuresBenefits: [
      { feature: "Genuine practitioner voice", benefit: "Reads with real domain clarity instead of repetitive surface-level buzzwords.", outcomeMetric: "Stronger buyer trust" },
      { feature: "Built-in internal linking paths", benefit: "Guides readers naturally from helpful articles onto relevant service or booking pages.", outcomeMetric: "Assisted conversions" },
      { feature: "Multi-channel repurposing", benefit: "Every flagship guide fuels email newsletters and social carousels cleanly.", outcomeMetric: "Compounding ROI" },
      { feature: "Scannable web formatting", benefit: "Uses structured subheadings, tables, and summaries designed for busy modern readers.", outcomeMetric: "Higher engagement time" },
    ],
    technologies: ["Google Search Console", "Semrush", "Ahrefs", "Google Analytics 4", "WordPress", "Mailchimp"],
    process: [
      { step: "01", title: "Audience & Objection Discovery", description: "Collect frequent sales questions, customer wins, and competitive angles." },
      { step: "02", title: "Editorial Plan", description: "Prioritize search-aligned topics and case studies by buyer intent." },
      { step: "03", title: "Research & Drafting", description: "Write structured, accurate drafts paired with custom diagrams or visuals." },
      { step: "04", title: "CMS Formatting & On-Page SEO", description: "Publish cleanly with semantic structure, metadata, and internal links." },
      { step: "05", title: "Performance Tracking", description: "Track scroll depth, organic traffic growth, and assisted inquiries in GA4." },
    ],
    industries: [
      { industry: "Professional Services", useCase: "Advisory guides, methodology breakdowns, and detailed client case studies." },
      { industry: "Education", useCase: "Career roadmaps, skill tutorials, and curriculum comparison guides." },
      { industry: "Finance", useCase: "Plain-English planning explainers, regulatory checklists, and client briefings." },
      { industry: "Manufacturing", useCase: "Application engineering guides and specification reference articles." },
    ],
    relatedServices: [
      "search-engine-optimization",
      "cms-website-development",
      "social-media-marketing",
      "email-marketing-automation",
    ],
    faqs: [
      { q: "How is your content different from generic copy-paste blogs?", a: "Every piece starts from your real offerings, client objections, and search intent—structured carefully with accurate details and clear visual formatting." },
      { q: "Can you refresh our existing older blog articles?", a: "Yes—updating, consolidating, and improving older articles with strong URL history often yields faster gains than starting solely from zero." },
      { q: "Do you publish directly inside our WordPress or CMS?", a: "Yes, we handle formatting, clean imagery, headings, meta tags, and internal links directly inside your CMS." },
      { q: "How does content support our sales team?", a: "Case studies and deep comparison guides act as pre-call reading links sales reps send prospects before discovery meetings." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Content Marketing Services — Breep Sofbiz",
    seoDescription: "Authoritative SEO guides, client case studies, and buyer-intent content strategies crafted by Breep Sofbiz.",
  },
  {
    id: "email-marketing-automation",
    title: "Email Marketing Automation",
    slug: "email-marketing-automation",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Design lifecycle welcome sequences, lead nurtures, abandoned-cart recoveries, and segmented newsletters with clean deliverability.",
    heroHeading: "Lifecycle Email Flows That Nurture Leads & Retain Customers",
    heroDescription:
      "Automate timely, relevant messages triggered by real customer actions—backed by proper SPF/DKIM/DMARC authentication, clean list segmentation, and responsive templates.",
    heroVisual: "marketing-growth",
    heroHighlights: ["SPF/DKIM/DMARC Deliverability", "Behavior-Triggered Flows", "Segmented List Hygiene"],
    introduction: {
      whatItIs:
        "Email marketing automation sends behavior-triggered welcome journeys, educational nurtures, abandoned cart reminders, and segmented updates automatically via platforms like Mailchimp, Klaviyo, or GoHighLevel.",
      problemSolved:
        "Leads subscribe and hear nothing for weeks until a generic mass blast hits Spam folders because domains lack proper authentication and list segmentation.",
      whyBusinessesNeedIt:
        "Email gives you an owned direct relationship with buyers—turning casual subscribers and past clients into repeat inquiries without paying again for clicks.",
      howBreepHelps:
        "We verify domain authentication first (SPF, DKIM, DMARC), build crisp mobile-friendly templates, segment audiences cleanly by interest, and wire trigger workflows.",
    },
    capabilities: [
      { title: "Deliverability & Domain Authentication", description: "Configure SPF, DKIM, DMARC, custom tracking domains, and list cleanup hygiene." },
      { title: "Welcome & Lead Nurture Sequences", description: "Introduce your expertise and guide new inquiries naturally toward discovery calls." },
      { title: "E-commerce Lifecycle Automations", description: "Abandoned cart recovery, post-purchase onboarding, and timely reorder reminders." },
      { title: "Clean Responsive HTML Templates", description: "Lightweight newsletter and announcement layouts rendering cleanly in Gmail & Outlook." },
      { title: "CRM & Tag Segmentation Syncs", description: "Tailor messaging dynamically based on service interest, batch category, or order history." },
    ],
    featuresBenefits: [
      { feature: "High inbox placement hygiene", benefit: "Proper DNS records and bounce suppression protect your sender reputation carefully.", outcomeMetric: "Stronger open rates" },
      { feature: "Right message at exact timing", benefit: "Behavior triggers follow up while a prospect's interest is still active.", outcomeMetric: "Higher click-to-call rates" },
      { feature: "Accessible mobile-first emails", benefit: "Single-column legible layouts with clear CTA buttons look sharp across dark/light apps.", outcomeMetric: "Clean mobile reading" },
      { feature: "Zero-bloat automation flows", benefit: "Easy-to-audit workflows with clear exit rules when leads book calls or purchase.", outcomeMetric: "Respectful frequency" },
    ],
    technologies: ["Mailchimp", "Shopify", "Google Analytics 4", "Node.js", "HTML", "CSS"],
    process: [
      { step: "01", title: "Deliverability & List Audit", description: "Check DNS SPF/DKIM/DMARC records, bounce health, and existing capture forms." },
      { step: "02", title: "Journey & Segment Architecture", description: "Map welcome, nurture, recovery, and re-engagement sequences with exit conditions." },
      { step: "03", title: "Template & Copy Production", description: "Design crisp reusable email templates and clear value-led messaging." },
      { step: "04", title: "Trigger & Inbox QA", description: "Test dynamic fields, unsubscribes, and rendering across Gmail, Apple Mail, and Outlook." },
      { step: "05", title: "Launch & Cohort Reporting", description: "Monitor opens, unsubscribes, click attribution, and refine subject lines." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Browse abandonment, cart recovery, VIP replenishment, and launch alerts." },
      { industry: "Education", useCase: "Course syllabus follow-ups, webinar reminders, and batch enrollment alerts." },
      { industry: "Real Estate", useCase: "Project construction milestones, new launch alerts, and buyer preference matching." },
      { industry: "Professional Services", useCase: "Curated monthly dispatches keeping B2B prospects engaged until budget opens." },
    ],
    relatedServices: [
      "marketing-funnel-development",
      "ai-powered-lead-management",
      "content-marketing",
      "ecommerce-website-development",
    ],
    faqs: [
      { q: "Why are our current emails landing in Promotions or Spam?", a: "Missing DMARC/DKIM alignment, uncleaned inactive contacts, or heavy image-only layouts commonly hurt inbox placement. Fixing DNS auth and text-balanced templates resolves this." },
      { q: "Which email platforms do you work with?", a: "We set up Mailchimp, Klaviyo, GoHighLevel, Brevo, HubSpot, and custom transactional pipelines via Node/Resend." },
      { q: "Will people stop getting sales nurtures once they book a call?", a: "Yes—clean goal-exit conditions move booked prospects smoothly out of automated sales sequences." },
      { q: "Can we connect website newsletter or lead forms directly?", a: "Yes—every site form tags contacts cleanly by topic or course/service interest right inside your email platform." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Email Marketing Automation — Breep Sofbiz",
    seoDescription: "Automate welcome flows, lead nurtures, cart recovery, and deliverability setup with Mailchimp, Klaviyo, and CRM workflows.",
  },
  {
    id: "conversion-rate-optimization",
    title: "Conversion Rate Optimization",
    slug: "conversion-rate-optimization",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Turn more existing website visitors into qualified leads and buyers through UX diagnostics, messaging clarity, and structured testing.",
    heroHeading: "Unlock More Revenue & Leads From Traffic You Already Earn",
    heroDescription:
      "Identify exactly where visitors hesitate or drop off using GA4 funnels, usability audits, speed fixes, form simplification, and disciplined A/B experiments.",
    heroVisual: "marketing-growth",
    heroHighlights: ["Funnel Drop-Off Diagnostics", "Messaging & CTA Hierarchy", "Friction-Free Mobile Forms"],
    introduction: {
      whatItIs:
        "Conversion Rate Optimization (CRO) systematically improves how effectively landing pages, product pages, and checkout/enquiry flows convert visitors into completed actions.",
      problemSolved:
        "Many businesses keep pouring money into more ads while leaky landing pages, confusing navigation, hidden trust proof, and 12-field forms waste 95% of visits.",
      whyBusinessesNeedIt:
        "Lifting conversion rate improves returns across EVERY acquisition channel simultaneously—making both SEO and paid advertising significantly more profitable.",
      howBreepHelps:
        "We analyze real user flow data, simplify visual friction, sharpen value propositions above the fold, and implement clean UX upgrades backed by measurement.",
    },
    capabilities: [
      { title: "Analytics & Funnel Drop-Off Audits", description: "Pinpoint exact exit steps across mobile vs desktop journeys in GA4 & Tag Manager." },
      { title: "Above-the-Fold Value Clarity", description: "Refine hero headlines, proof points, and clear primary CTAs so visitors act faster." },
      { title: "Form & Checkout Simplification", description: "Cut unnecessary input fields, clarify errors inline, and optimize mobile keyboards." },
      { title: "Trust & Objection Resolution", description: "Surface authentic client reviews, process clarity, and FAQs right where buyers hesitate." },
      { title: "Structured Variant Testing", description: "Test meaningful headline, layout, or offer hypotheses rather than trivial button colors." },
    ],
    featuresBenefits: [
      { feature: "Compounds existing traffic value", benefit: "Generates more pipeline or orders without needing proportional ad spend increases.", outcomeMetric: "Higher marketing leverage" },
      { feature: "Focus on real mobile bottlenecks", benefit: "Fixes small-screen CTA clipping, slow forms, and buried navigation on phones.", outcomeMetric: "Stronger mobile conversions" },
      { feature: "Evidence-guided prioritization", benefit: "Targets highest-traffic high-exit pages first for practical immediate impact.", outcomeMetric: "Smart resource focus" },
      { feature: "Direct dev & design execution", benefit: "Our UX designers and front-end devs ship clean improvements immediately.", outcomeMetric: "Zero handoff delays" },
    ],
    technologies: ["Google Analytics 4", "Google Tag Manager", "Figma", "React", "Shopify", "Google Ads"],
    process: [
      { step: "01", title: "Data & Heuristic Audit", description: "Inspect GA4 funnel exits, mobile screen recordings/layouts, and speed bottlenecks." },
      { step: "02", title: "Hypothesis Backlog", description: "Prioritize high-impact friction fixes by expected reach and ease of implementation." },
      { step: "03", title: "UX & Copy Redesign", description: "Design cleaner landing sections, concise forms, and stronger visual proof." },
      { step: "04", title: "Implementation & Event QA", description: "Deploy changes cleanly and verify micro-conversion and form submit tracking." },
      { step: "05", title: "Post-Release Measurement", description: "Evaluate conversion trends across clean time windows and plan the next iteration." },
    ],
    industries: [
      { industry: "E-commerce", useCase: "Product page clarity, mobile cart drawer flow, and checkout drop-off reduction." },
      { industry: "Finance", useCase: "Simplifying multi-step inquiry calculators and trust reassurance flows." },
      { industry: "Education", useCase: "Turning course page browsers cleanly into completed cohort syllabus enquiries." },
      { industry: "Healthcare", useCase: "Streamlining mobile patient appointment selection and contact forms." },
    ],
    relatedServices: [
      "marketing-funnel-development",
      "paid-advertising-management",
      "website-redesign-modernization",
      "business-website-development",
    ],
    faqs: [
      { q: "Do we need huge traffic volume to benefit from CRO?", a: "Formal statistical A/B split testing needs substantial monthly conversions, but heuristic UX diagnostics, speed fixes, and mobile form cleanup improve outcomes at any traffic level." },
      { q: "Where do conversions usually leak on service websites?", a: "Vague hero headlines, unclear next steps, slow mobile loads, missing real client proof near CTAs, and overly intimidating contact forms." },
      { q: "Will CRO hurt our organic SEO?", a: "Never when handled properly—clearer headings, faster load speeds, and better engagement actually complement SEO goals." },
      { q: "Can you optimize Shopify or GoHighLevel landing pages as well as React sites?", a: "Yes—our team works comfortably across React, WordPress, Webflow, Shopify, and GoHighLevel funnels." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Conversion Rate Optimization (CRO) — Breep Sofbiz",
    seoDescription: "Turn more website visitors into inquiries and customers with UX audits, form optimization, and GA4 funnel analytics.",
  },
  {
    id: "marketing-funnel-development",
    title: "Marketing Funnel Development",
    slug: "marketing-funnel-development",
    category: "marketing",
    categoryName: MKT_CAT_NAME,
    categorySlug: MKT_CAT_SLUG,
    shortDescription:
      "Design and launch high-converting landing pages, lead-capture quizzes, calendar bookings, and automated CRM follow-up funnels.",
    heroHeading: "Connected Landing Pages & Automated Sales Funnels Built to Convert",
    heroDescription:
      "We unite persuasive landing page design, GoHighLevel / custom booking flows, instant SMS/email follow-ups, and clean pipeline automation into one end-to-end acquisition system.",
    heroVisual: "marketing-growth",
    heroHighlights: ["Dedicated Ad Landing Pages", "GoHighLevel & CRM Pipelines", "Instant Calendar & Nurture Sync"],
    introduction: {
      whatItIs:
        "Marketing funnel development constructs focused multi-step customer journeys—taking prospects from targeted ad or campaign click cleanly through landing page education, qualification, booking/purchase, and CRM nurture.",
      problemSolved:
        "Sending paid campaigns straight to cluttered homepages leaves prospects confused with too many exit links and zero automated follow-up if they don't call immediately.",
      whyBusinessesNeedIt:
        "A dedicated funnel removes distractions, frames a crisp single offer with strong proof, captures partial/full intent cleanly, and triggers immediate follow-up.",
      howBreepHelps:
        "Breep Sofbiz crafts tailored landing page designs in Figma, builds them cleanly in GoHighLevel, Webflow, or React, and wires calendar booking, pipeline stages, and email/SMS automations.",
    },
    capabilities: [
      { title: "Dedicated Offer & Campaign Landing Pages", description: "Distraction-free messaging hierarchy matched cleanly to ad intent and mobile UX." },
      { title: "GoHighLevel & Custom Funnel Builds", description: "Multi-step opt-ins, booking embeds, pipeline stage triggers, and membership gates." },
      { title: "Interactive Qualification & Quiz Flows", description: "Engage prospects step by step while routing qualified leads straight to booking calendars." },
      { title: "Automated SMS & Email Follow-Ups", description: "Immediate confirmations, calendar reminders, and helpful pre-call resources." },
      { title: "Full Pixel, CAPI & CRM Attribution", description: "Clean visibility from initial ad click through booked call to closed revenue." },
    ],
    featuresBenefits: [
      { feature: "Single focused conversion goal", benefit: "Eliminates distracting header links so ad traffic stays oriented toward booking or ordering.", outcomeMetric: "Stronger opt-in rates" },
      { feature: "Connected CRM pipelines", benefit: "Every lead enters exact pipeline stages automatically with zero manual spreadsheet exporting.", outcomeMetric: "Clean sales follow-through" },
      { feature: "Sharp mobile speed & UX", benefit: "Custom responsive craft instead of glitchy pasted funnel builder templates.", outcomeMetric: "Fast ad landing loads" },
      { feature: "No-show reduction reminders", benefit: "Automated SMS/email touchpoints confirm calendar slots cleanly prior to discovery calls.", outcomeMetric: "Higher show-up rates" },
    ],
    technologies: ["Figma", "React", "Google Ads", "Meta Ads", "Google Tag Manager", "Mailchimp"],
    process: [
      { step: "01", title: "Offer & Journey Mapping", description: "Clarify campaign angle, target buyer objections, qualification questions, and pipeline." },
      { step: "02", title: "Copy & Wireframe Structure", description: "Outline persuasive headline flow, client testimonials, FAQs, and form progression." },
      { step: "03", title: "Landing UI & Funnel Build", description: "Build responsive pages in GoHighLevel, Webflow, or custom React alongside automation." },
      { step: "04", title: "End-to-End Dry Testing", description: "Test live form submissions, calendar webhooks, SMS/email reminders, and ad pixels." },
      { step: "05", title: "Campaign Launch & Optimization", description: "Monitor step-by-step completion metrics and iterate weak steps cleanly." },
    ],
    industries: [
      { industry: "Education", useCase: "Webinar registration funnels, syllabus download gates, and counselor booking flows." },
      { industry: "Finance", useCase: "Assessment intake funnels and advisor discovery consultation calendars." },
      { industry: "Healthcare", useCase: "Wellness clinic treatment campaigns connecting local ads to direct slot bookings." },
      { industry: "Real Estate", useCase: "Project brochure capture funnels routing verified buyers straight to site-visit scheduling." },
    ],
    relatedServices: [
      "conversion-rate-optimization",
      "paid-advertising-management",
      "email-marketing-automation",
      "ai-powered-lead-management",
    ],
    faqs: [
      { q: "Do you build funnels directly in GoHighLevel as well as custom code?", a: "Yes—our team builds clean custom-styled GoHighLevel funnels alongside calendar workflows, or custom React/Webflow landing pages wired into your CRM." },
      { q: "Can we connect booking calendars and automated reminders?", a: "Yes—round-robin or individual calendars, instant email/SMS confirmations, and pre-call reminders come smoothly integrated." },
      { q: "Will ad tracking pixels fire accurately across funnel steps?", a: "Yes. We configure GTM, GA4, Meta Pixel, and Google Ads conversion tags step-by-step with end-to-end verification." },
      { q: "Can you adapt one funnel template for multiple ad campaigns or services?", a: "Yes—we structure modular sections cleanly so headlines, testimonials, and offers can swap rapidly across campaigns." },
    ],
    cta: DEFAULT_CTA,
    seoTitle: "Marketing Funnel Development — Breep Sofbiz",
    seoDescription: "Build high-converting landing pages, GoHighLevel sales funnels, calendar workflows, and automated follow-ups with Breep Sofbiz.",
  },
];
