export type ProjectGalleryItem = {
  src: string;
  label: string;
};

export type ProjectCategory =
  | "SaaS & Platforms"
  | "Web Development"
  | "Healthcare"
  | "E-Commerce"
  | "Web Design"
  | "AI & Automation"
  | "Digital Marketing"
  | (string & {});

export interface ProjectWorkflowStep {
  step: string;
  title: string;
  detail: string;
  artifact: string;
}

export interface ProjectStackLayer {
  num: string;
  id: string;
  title: string;
  shortLabel: string;
  role: string;
  summary: string;
  responsibilities?: string[];
  components: string[];
  technologies?: string[];
  connectionNote: string;
  tone: "teal" | "cyan" | "orange";
  artVariant:
    | "viewport"
    | "funnel"
    | "network"
    | "modules"
    | "ui"
    | "sitemap"
    | "foundation";
}

export interface ProjectArchitectureStack {
  heading: string;
  overviewTitle: string;
  overviewSummary: string;
  pillars: string[];
  layers: ProjectStackLayer[];
}

export interface ProjectOverview {
  objective: string;
  previewDomain: string;
  highlights: [string, string];
  outcome: string;
  videoSrc?: string | undefined;
  videoWebmSrc?: string | undefined;
}

export interface ProjectWorkflow {
  architectureLayers: [string, string, string];
  steps: ProjectWorkflowStep[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  description: string;
  thumbnail: string;
  images: ProjectGalleryItem[];
  technologies: string[];
  hue: "blue" | "orange" | "cyan" | "navy";
  liveUrl: string;
  projectOverview: ProjectOverview;
  architectureStack?: ProjectArchitectureStack;
  workflow: ProjectWorkflow;
}

export interface ProjectBlueprint {
  id: string;
  objective: string;
  previewDomain: string;
  videoSrc?: string | undefined;
  videoWebmSrc?: string | undefined;
  liveUrl?: string | undefined;
  highlights: [string, string];
  architectureLayers: [string, string, string];
  steps: ProjectWorkflowStep[];
  outcome: string;
}

export interface ProjectArchitectureConfig extends ProjectArchitectureStack {
  id: string;
  domain: string;
  liveUrl: string;
}

/**
 * Centralized portfolio projects list.
 * Add a project here to automatically display it on the Projects page,
 * Home Featured Projects, category filters, and workflow/architecture modals.
 * Remove an object from this array to remove it everywhere.
 */
export const projects: Project[] = [
  {
    id: "localio",
    slug: "localio",
    title: "Localio",
    category: "SaaS & Platforms",
    shortDescription:
      "Digital products and services discovery platform with category filtering and user ratings.",
    description:
      "A digital products and services discovery platform with category filtering, comparison tools, and user ratings at localio.com/en-us.",
    thumbnail: "/images/projects/localio-business-software.png",
    images: [
      {
        src: "/images/projects/localio-business-software.png",
        label: "Business Software",
      },
      {
        src: "/images/projects/localio-web-hosting.png",
        label: "Web Hosting",
      },
    ],
    technologies: ["Software Directory", "Filtering & Search", "Reviews"],
    hue: "cyan",
    liveUrl: "https://localio.com/en-us",
    projectOverview: {
      objective:
        "Deliver a clean, responsive web experience accessible at localio.com/en-us.",
      previewDomain: "localio.com/en-us",
      highlights: [
        "Localized /en-us routing",
        "Responsive web architecture",
      ],
      outcome: "Live, accessible web platform at localio.com/en-us.",
    },
    architectureStack: {
      heading: "Localio Exploded 3D Architecture",
      overviewTitle: "Localio Directory Component Stack",
      overviewSummary:
        "7-layer software & service directory architecture combining category navigation, multi-facet filtering, real user rating cards, and localized /en-us routing.",
      pillars: [
        "01–03 Platform & UI",
        "04–06 Filters & Ratings",
        "07 Responsive Directory",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-directory",
          title: "Responsive Directory Layout",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "Adaptive two-column filter & listing experience",
          summary:
            "Maintains scannable vendor cards, rating badges, and search controls across desktop and smaller viewports.",
          components: [
            "2-Col Directory Grid",
            "Collapsible Filter Drawer",
            "Responsive Search Bar",
          ],
          connectionNote:
            "Keeps product comparisons readable on every device.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "review-profile-funnel",
          title: "Profile & Review Conversion",
          shortLabel: "Profile & Reviews · Write Review",
          role: "Vendor profile exploration & user-generated reviews",
          summary:
            "Routes buyers to vendor Profile & Reviews pages while inviting verified users to Write a Review or Sign In.",
          components: [
            "Profile & Reviews CTA",
            "Write Review Button",
            "User Sign-In",
            "Compare Checkbox",
          ],
          connectionNote:
            "Connects directory listings to detailed vendor evaluations.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "facet-search-network",
          title: "Faceted Search & Filtering",
          shortLabel: "User Rating · Price Range · Features",
          role: "Multi-facet directory filtering & sorting",
          summary:
            "Coordinates User Rating filters (4+, 3+), Category checkboxes, Price Range slider ($0–$699), Features list, and Highest Rated sort.",
          components: [
            "Global Search Input",
            "Star Rating Filter",
            "Price Range Slider",
            "Sort Dropdown",
          ],
          connectionNote:
            "Updates the 480+ listing feed dynamically from sidebar controls.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "directory-listings",
          title: "Vendor Listings & Editorial Guides",
          shortLabel: "Business Software · Web Hosting",
          role: "Categorized vendor profiles & buyer guides",
          summary:
            "Pairs editorial category introductions with ranked vendor cards displaying 5.0 star ratings, summaries, and comparison toggles.",
          components: [
            "Category Intro Block",
            "Vendor Rating Card",
            "User Avatar Trust Box",
            "Compare Toggle",
          ],
          connectionNote:
            "Delivers structured software and hosting data to directory routes.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "directory-ui-kit",
          title: "Directory UI Component System",
          shortLabel: "Blue Header · Category Strip · Cards",
          role: "Consistent SaaS marketplace UI primitives",
          summary:
            "Uses a clean navy-blue header with integrated search, horizontal sub-category bar, and crisp bordered vendor cards.",
          components: [
            "Brand Search Header",
            "Sub-Nav Category Bar",
            "Filter Sidebar Panel",
            "Listing Card",
          ],
          connectionNote:
            "Standardizes layout across Business Software, Web Hosting, and SEO.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "localized-routes",
          title: "Localized Route Architecture",
          shortLabel: "/en-us · Software · Hosting · AI Tools",
          role: "Localized /en-us category & vertical routing",
          summary:
            "Organizes /en-us verticals including Web Hosting, Website Builders, SEO, AI Tools, Business Software, and Security & Privacy.",
          components: [
            "/en-us Base",
            "Business Software",
            "Web Hosting",
            "Website Builders",
            "SEO",
            "AI Tools",
          ],
          connectionNote:
            "Maps regionalized catalog verticals onto clean URLs.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "directory-core",
          title: "Directory Platform Core",
          shortLabel: "Listing Index · Review Engine · Hosting",
          role: "Search indexing, ratings aggregation & localized delivery",
          summary:
            "Underlying web platform indexing hundreds of software/hosting providers, user ratings, and localized /en-us pages.",
          components: [
            "Directory Index",
            "Ratings Aggregator",
            "Auth & Reviews",
            "Production Hosting",
          ],
          connectionNote:
            "Powers all filtering, comparison, and category layers above.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Frontend UI",
        "Localized Routing",
        "Production Hosting",
      ],
      steps: [
        {
          step: "01",
          title: "Structure & Routing",
          detail: "Organize localized routes and page hierarchy.",
          artifact: "Route map",
        },
        {
          step: "02",
          title: "Interface Design",
          detail: "Build clean, accessible layouts across viewports.",
          artifact: "UI system",
        },
        {
          step: "03",
          title: "Web Engineering",
          detail: "Implement responsive components and navigation.",
          artifact: "Web app",
        },
        {
          step: "04",
          title: "Live Deployment",
          detail: "Publish and serve the /en-us experience.",
          artifact: "Live site",
        },
      ],
    },
  },
  {
    id: "vertiqo-group",
    slug: "vertiqo-group",
    title: "Vertiqo Group",
    category: "Web Development",
    shortDescription:
      "Educational and business guidance platform for drone pilots transitioning into commercial founders.",
    description:
      "An educational and business guidance platform for drone pilots transitioning into commercial founders.",
    thumbnail: "/images/projects/vertiqo-group.jpg",
    images: [
      { src: "/images/projects/vertiqo-group.jpg", label: "Homepage" },
      { src: "/images/projects/vertiqo-faa-107.jpg", label: "FAA Part 107" },
    ],
    technologies: ["Web Platform", "FAA Part 107", "Business Guides"],
    hue: "cyan",
    liveUrl: "https://vertiqogrp.com/",
    projectOverview: {
      objective:
        "Combine FAA Part 107 pilot preparation with structured business and niche startup guides.",
      previewDomain: "vertiqogrp.com",
      highlights: [
        "FAA Part 107 & Business Guide pathways",
        "Niche Guides, Pricing & Contact conversion flow",
      ],
      outcome:
        "Cohesive educational and entrepreneurial platform live at vertiqogrp.com.",
    },
    architectureStack: {
      heading: "Vertiqo Exploded 3D Architecture",
      overviewTitle: "Vertiqo Group Web Architecture",
      overviewSummary:
        "Exploded view of how vertiqogrp.com layers its digital foundation, 6 core routes, reusable UI components, and FAA Part 107 & business guides into a responsive conversion journey.",
      pillars: [
        "01–03 Foundation & UI",
        "04–06 Training & Funnel",
        "07 Responsive Delivery",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-experience",
          title: "Responsive Experience",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "Multi-device presentation & viewport adaptation",
          summary:
            "Adapts layout grids, typography, and touch-friendly navigation cleanly across desktop monitors, tablets, and mobile devices.",
          components: [
            "Desktop Viewports",
            "Tablet Breakpoints",
            "Mobile Navigation",
          ],
          connectionNote:
            "Delivers every page and guide consistently across screen sizes.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "conversion-journey",
          title: "Conversion Journey",
          shortLabel: "Programs · Pricing · Contact",
          role: "Prospective pilot onboarding & enquiry flow",
          summary:
            "Guides prospective drone pilots from exploring training programs and pricing options to submitting enquiries.",
          components: [
            "Program Exploration",
            "Pricing Review",
            "Contact Enquiries",
          ],
          connectionNote:
            "Connects Learning & Business Resources to direct enquiries.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "interaction-network",
          title: "Interaction Network",
          shortLabel: "Menus · CTAs · Forms",
          role: "Navigation routing & interactive user controls",
          summary:
            "Coordinates top-level navigation, route transitions, interactive guide links, and contact form submission.",
          components: [
            "Primary Navigation",
            "Interactive CTAs",
            "Contact Forms",
          ],
          connectionNote:
            "Links Component System UI elements to Conversion Journey.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "learning-business-resources",
          title: "Learning & Business Resources",
          shortLabel: "FAA Part 107 · Founder Guides",
          role: "Domain education & drone entrepreneurship curriculum",
          summary:
            "Core educational and entrepreneurial content covering FAA Part 107 preparation alongside commercial drone business frameworks.",
          components: [
            "FAA Part 107 Prep",
            "Drone Business Guidance",
            "Niche Strategy",
          ],
          connectionNote:
            "Powers Page & Content Structure with specialized domain material.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "component-system",
          title: "Component System",
          shortLabel: "Header · Hero · Guides · Footer",
          role: "Reusable interface patterns & layout primitives",
          summary:
            "Reusable UI building blocks shared across the site for visual consistency and clear information hierarchy.",
          components: [
            "Header & Nav",
            "Hero & Content Blocks",
            "Guide & CTA Sections",
            "Footer",
          ],
          connectionNote:
            "Renders Page & Content Structure with uniform styling.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "page-content-structure",
          title: "Page & Content Structure",
          shortLabel: "6 Core Website Routes",
          role: "Information architecture & top-level site map",
          summary:
            "Organizes Vertiqo Group's core destinations into a clear, discoverable multi-page information architecture.",
          components: [
            "Homepage",
            "FAA Part 107",
            "Business Guide",
            "Niche Guides",
            "Pricing",
            "Contact",
          ],
          connectionNote:
            "Built atop the Digital Foundation and surfaced through Component System.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "digital-foundation",
          title: "Digital Foundation",
          shortLabel: "Platform · Hosting · CMS · Assets",
          role: "Core web runtime, hosting & media delivery",
          summary:
            "Underlying web platform, hosting infrastructure, content management, and media assets supporting vertiqogrp.com.",
          components: [
            "Web Platform",
            "Production Hosting",
            "CMS & Content",
            "Media Assets",
          ],
          connectionNote:
            "Supports all upper application, content, and interaction layers.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Digital Foundation & CMS",
        "Pages, Guides & Component System",
        "Conversion & Responsive Experience",
      ],
      steps: [
        {
          step: "01",
          title: "Platform & Structure",
          detail:
            "Organize Homepage, FAA Part 107, Business Guide, Niche Guides, Pricing, and Contact routes.",
          artifact: "Site map",
        },
        {
          step: "02",
          title: "Component & Guide UI",
          detail:
            "Build reusable hero, navigation, guide cards, pricing, and CTA sections.",
          artifact: "UI system",
        },
        {
          step: "03",
          title: "Learning & Business Flow",
          detail:
            "Connect aviation test prep resources with commercial drone founder frameworks.",
          artifact: "Guide pathways",
        },
        {
          step: "04",
          title: "Enquiry & Launch",
          detail:
            "Route prospective pilots through pricing exploration and contact enquiries.",
          artifact: "Live site",
        },
      ],
    },
  },
  {
    id: "beckn",
    slug: "beckn",
    title: "Beckn",
    category: "SaaS & Platforms",
    shortDescription:
      "Personal growth and habit-planning platform syncing lessons, fitness, and nutrition plans to calendars.",
    description:
      "A personal growth and habit-planning platform syncing short lessons, fitness routines, and nutrition plans directly to your calendar.",
    thumbnail: "/images/projects/beckn-home.jpg",
    images: [
      { src: "/images/projects/beckn-home.jpg", label: "Homepage" },
      {
        src: "/images/projects/beckn-diet-nutrition.jpg",
        label: "Diet & Nutrition",
      },
      { src: "/images/projects/beckn-lifestyle.jpg", label: "Lifestyle" },
    ],
    technologies: ["Web Platform", "Calendar Sync", "Habit Plans"],
    hue: "blue",
    liveUrl: "https://www.beckn.com/",
    projectOverview: {
      objective:
        "Turn books, fitness routines, and nutrition guides into actionable calendar-synced plans.",
      previewDomain: "beckn.com",
      highlights: [
        "Categorized plan discovery (Diet, Lifestyle, Books)",
        "Direct personal calendar sync & sharing",
      ],
      outcome:
        "Actionable habit and schedule-planning platform live at beckn.com.",
    },
    architectureStack: {
      heading: "Beckn Exploded 3D Architecture",
      overviewTitle: "Beckn Calendar-Plan Component Stack",
      overviewSummary:
        "7-layer habit & learning platform architecture turning books, fitness routines, and nutrition guides into calendar-synced actionable plans.",
      pillars: [
        "01–03 Plan UI & Routes",
        "04–06 Calendar & Share",
        "07 Responsive Experience",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-plans",
          title: "Responsive Plan Experience",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "Clean card grids & navigation across all devices",
          summary:
            "Adapts horizontal plan carousels, 4-column category grids, and 3-step onboarding cleanly across desktop and mobile.",
          components: [
            "Responsive Card Grid",
            "Scrollable Plan Strip",
            "Mobile Nav Menu",
          ],
          connectionNote:
            "Makes plan discovery and calendar sync effortless on any screen.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "calendar-membership",
          title: "Calendar Sync & Membership",
          shortLabel: "Explore Plans · Get Started · Share",
          role: "Calendar event syncing & user onboarding",
          summary:
            "Guides visitors from browsing plans to syncing events onto their personal calendar, sharing with friends, or joining a membership.",
          components: [
            "Explore Calendar Plans",
            "Get Started CTA",
            "Share Action",
            "Sign In Flow",
          ],
          connectionNote:
            "Converts plan discovery into scheduled daily habits.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "plan-interactions",
          title: "Navigation & Plan Discovery",
          shortLabel: "Explore Plans Dropdown · Category Links",
          role: "Category switching & interactive plan selection",
          summary:
            "Coordinates the Explore Plans dropdown, Memberships navigation, and category-level plan filtering.",
          components: [
            "Explore Plans Menu",
            "Category Icon Header",
            "Share Trigger",
            "Card Hover States",
          ],
          connectionNote:
            "Links header navigation to Diet & Nutrition and Lifestyle catalogs.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "plan-content-library",
          title: "Curated Plan Library",
          shortLabel: "Books · Diet & Nutrition · Lifestyle",
          role: "Structured lessons, routines & nutrition schedules",
          summary:
            "Houses illustrated plan cards covering Atomic Habits, Sheet Pan Meals, 4 Weeks of Keto, Gratitude Journaling, and Personal Finance.",
          components: [
            "Book Summary Plans",
            "Diet & Nutrition Plans",
            "Lifestyle & Finance",
            "3-Step How-To",
          ],
          connectionNote:
            "Populates category pages with actionable calendar-ready modules.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "beckn-ui-system",
          title: "Illustrated UI Component System",
          shortLabel: "Ribbon Logo · Soft Gradient Hero · Cards",
          role: "Playful editorial cards & category badges",
          summary:
            "Pairs the signature blue BECKN ribbon logo with soft gradient category headers and illustrated rounded plan cards.",
          components: [
            "BECKN Ribbon Header",
            "Category Hero Banner",
            "Illustrated Plan Card",
            "3-Column Step Row",
          ],
          connectionNote:
            "Creates a cohesive, approachable visual identity across every route.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "plan-routes",
          title: "Category & Plan Routes",
          shortLabel: "Home · Diet & Nutrition · Lifestyle",
          role: "Multi-category habit & schedule site map",
          summary:
            "Organizes Homepage, /plan-categories/diet-and-nutrition, /plan-categories/lifestyle, Memberships, and onboarding routes.",
          components: [
            "Homepage",
            "Diet & Nutrition",
            "Lifestyle",
            "Book Plans",
            "Memberships",
            "Sign In",
          ],
          connectionNote:
            "Routes visitors cleanly from broad discovery to specific plan categories.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "calendar-platform-core",
          title: "Platform & Calendar Core",
          shortLabel: "Calendar Engine · Auth · Illustrations",
          role: "Schedule generation, user accounts & custom artwork",
          summary:
            "Underlying web platform managing calendar feed generation, membership state, and custom vector illustrations.",
          components: [
            "Web Platform",
            "Calendar Sync API",
            "Membership Auth",
            "Vector Assets",
          ],
          connectionNote:
            "Powers all plan catalogs, sharing, and calendar-sync flows above.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Plan Catalog & Categories",
        "Interactive Card & Navigation UI",
        "Calendar Sync & Membership Flow",
      ],
      steps: [
        {
          step: "01",
          title: "Plan Categorization",
          detail:
            "Structure Diet & Nutrition, Lifestyle, and habit plans for quick discovery.",
          artifact: "Category index",
        },
        {
          step: "02",
          title: "Visual Plan Cards",
          detail:
            "Design illustrated plan cards with clear descriptions and sharing controls.",
          artifact: "Card UI system",
        },
        {
          step: "03",
          title: "Calendar Integration",
          detail:
            "Enable visitors to add short lessons, tips, and activities to personal calendars.",
          artifact: "Calendar flow",
        },
        {
          step: "04",
          title: "Membership Onboarding",
          detail:
            "Connect Explore Plans and Sign In / Get Started into a smooth onboarding path.",
          artifact: "Live platform",
        },
      ],
    },
  },
  {
    id: "nicerx",
    slug: "nicerx",
    title: "NiceRx",
    category: "Healthcare",
    shortDescription:
      "Personalized telehealth platform for GLP-1 weight loss, longevity, and strength plans.",
    description:
      "A personalized telehealth platform offering GLP-1 weight loss, longevity, and strength plans with interactive eligibility assessment and licensed provider review.",
    thumbnail: "/images/projects/nicerx-home.jpg",
    images: [
      { src: "/images/projects/nicerx-home.jpg", label: "Homepage" },
      {
        src: "/images/projects/nicerx-eligibility.png",
        label: "Eligibility & BMI Check",
      },
      {
        src: "/images/projects/nicerx-longevity.jpg",
        label: "NAD+ Longevity Kit",
      },
    ],
    technologies: ["Telehealth", "Eligibility Calculator", "Patient Flow"],
    hue: "cyan",
    liveUrl: "https://www.nicerx.com/",
    projectOverview: {
      objective:
        "Streamline personalized telehealth onboarding for GLP-1 weight loss, longevity, and strength plans.",
      previewDomain: "nicerx.com",
      highlights: [
        "Interactive BMI & weight loss eligibility estimator",
        "Licensed clinician review & discreet pharmacy fulfillment",
      ],
      outcome:
        "Accessible, conversion-focused telehealth platform live at nicerx.com.",
    },
    architectureStack: {
      heading: "NiceRx Exploded 3D Architecture",
      overviewTitle: "NiceRx Telehealth Component Stack",
      overviewSummary:
        "7-layer telehealth architecture connecting treatment discovery, interactive BMI eligibility sliders, clinician assessment routing, and pharmacy fulfillment.",
      pillars: [
        "01–03 Foundation & UI",
        "04–06 Eligibility & Care",
        "07 Responsive Delivery",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-care",
          title: "Responsive Patient Experience",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "Adaptive layout across patient assessment & treatment pages",
          summary:
            "Ensures sticky Start Assessment bars, interactive sliders, and trust badges remain effortless across mobile and desktop screens.",
          components: [
            "Sticky Assessment Bar",
            "Responsive Grid",
            "Mobile Drawer Nav",
          ],
          connectionNote:
            "Delivers every assessment and treatment flow cleanly on all devices.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "assessment-conversion",
          title: "Assessment & Care Funnel",
          shortLabel: "4-Min Intake · Pricing · Sign In",
          role: "Patient intake conversion & plan selection",
          summary:
            "Routes visitors from transparent monthly plan pricing ($128–$149/mo) into the 4-minute clinical assessment.",
          components: [
            "Start Assessment CTA",
            "Plan Pricing Badges",
            "Patient Sign-In",
          ],
          connectionNote:
            "Connects Eligibility Check outputs directly to clinician intake.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "interactive-calculators",
          title: "Interactive Calculators & Routing",
          shortLabel: "BMI Sliders · Weight Estimator",
          role: "Real-time eligibility & weight-loss estimation",
          summary:
            "Interactive height and weight range sliders compute live BMI (e.g. 33.4) and projected GLP-1 weight loss estimates.",
          components: [
            "Height Range Slider",
            "Weight Range Slider",
            "Live BMI Readout",
            "Result CTA",
          ],
          connectionNote:
            "Links interactive UI controls to treatment qualification.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "clinical-content",
          title: "Treatment & Fulfillment Modules",
          shortLabel: "GLP-1 · NAD+ Longevity · Strength",
          role: "Specialized care programs & pharmacy kit guidance",
          summary:
            "Structured program pages detailing licensed clinician review, temperature-controlled shipping, and step-by-step injection guides.",
          components: [
            "Treatment Overview Cards",
            "Discreet Kit Breakdown",
            "Trustpilot Strip",
            "FAQ Accordion",
          ],
          connectionNote:
            "Powers treatment detail pages with verified clinical workflow steps.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "ui-component-system",
          title: "UI Component System",
          shortLabel: "Navbar · Hero · Trust Strip · Cards",
          role: "Consistent healthcare design language & primitives",
          summary:
            "Reusable promo announcement bar, dropdown header navigation, split hero blocks, and 4-column trust feature strips.",
          components: [
            "Promo Top Bar",
            "Mega Dropdown Nav",
            "Split Media Hero",
            "4-Col Trust Row",
          ],
          connectionNote:
            "Renders all treatment and landing pages with uniform visual hierarchy.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "route-architecture",
          title: "Page & Route Structure",
          shortLabel: "Weight Loss · Longevity · Strength · Pricing",
          role: "Multi-program telehealth site map",
          summary:
            "Organizes Weight Loss, Longevity (NAD+), Strength, How It Works, Pricing, and Learn resources into clear patient pathways.",
          components: [
            "Homepage",
            "Weight Loss Hub",
            "Longevity / NAD+",
            "Strength Plans",
            "How It Works",
            "Pricing",
          ],
          connectionNote:
            "Built atop the core platform and surfaced via the UI Component System.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "telehealth-foundation",
          title: "Platform & Clinical Foundation",
          shortLabel: "Web Platform · Pharmacy Partners · Assets",
          role: "Core hosting, media delivery & compliance structure",
          summary:
            "Underlying web runtime, high-resolution product/clinical imagery, and state-licensed provider & pharmacy partner integration.",
          components: [
            "Web Runtime",
            "CDN Media Assets",
            "Assessment State",
            "Pharmacy Network",
          ],
          connectionNote:
            "Supports every upper clinical, interactive, and presentation layer.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Treatment Navigation & Hero",
        "Interactive Eligibility Calculator",
        "Clinician Review & Fulfillment",
      ],
      steps: [
        {
          step: "01",
          title: "Program Discovery",
          detail:
            "Present Weight Loss, Longevity, and Strength plans with transparent monthly pricing.",
          artifact: "Service catalog",
        },
        {
          step: "02",
          title: "Eligibility Check",
          detail:
            "Provide interactive height/weight sliders calculating live BMI and weight-loss estimates.",
          artifact: "BMI calculator",
        },
        {
          step: "03",
          title: "Provider Assessment",
          detail:
            "Route patients into a ~4-minute assessment reviewed by state-licensed clinicians.",
          artifact: "Assessment flow",
        },
        {
          step: "04",
          title: "Pharmacy Delivery",
          detail:
            "Coordinate temperature-controlled shipping with step-by-step medication guides.",
          artifact: "Care delivery",
        },
      ],
    },
  },
  {
    id: "2adaddy",
    slug: "2adaddy",
    title: "2A Daddy",
    category: "E-Commerce",
    shortDescription:
      "Specialty e-commerce storefront with suppressor catalogs, wall decor, and dealer lookup.",
    description:
      "A specialty e-commerce storefront featuring suppressor catalogs, wall decor collections, dealer locator, and streamlined order flows.",
    thumbnail: "/images/projects/2adaddy-home.jpg",
    images: [
      { src: "/images/projects/2adaddy-home.jpg", label: "Homepage" },
      {
        src: "/images/projects/2adaddy-wall-decor.jpg",
        label: "Wall Decor Catalog",
      },
    ],
    technologies: ["E-Commerce", "Product Catalog", "Dealer Locator"],
    hue: "orange",
    liveUrl: "https://2adaddy.com/",
    projectOverview: {
      objective:
        "Deliver a bold specialty e-commerce storefront with catalog browsing, dealer lookup, and clear buying guidance.",
      previewDomain: "2adaddy.com",
      highlights: [
        "Category-driven storefront (Suppressors, Merch, Wall Decor)",
        "Integrated search, cart, and Find a Dealer locator",
      ],
      outcome:
        "High-impact specialty e-commerce platform live at 2adaddy.com.",
    },
    architectureStack: {
      heading: "2A Daddy Exploded 3D Architecture",
      overviewTitle: "2A Daddy E-Commerce Component Stack",
      overviewSummary:
        "7-layer specialty e-commerce architecture combining high-contrast promo headers, product catalog grids, buying process guides, and dealer lookup.",
      pillars: [
        "01–03 Storefront & UI",
        "04–06 Catalog & Dealer",
        "07 Responsive Checkout",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-storefront",
          title: "Responsive Storefront",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "Adaptive shopping & catalog browsing across viewports",
          summary:
            "Scales full-bleed hero typography, 4-column product grids, and header search cleanly from desktop to mobile devices.",
          components: [
            "Responsive Product Grid",
            "Mobile Menu Drawer",
            "Adaptive Hero Banner",
          ],
          connectionNote:
            "Delivers consistent browsing and ordering across all screen sizes.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "dealer-checkout-funnel",
          title: "Dealer & Order Conversion",
          shortLabel: "Order Now · Find a Dealer · Cart",
          role: "Direct purchase & FFL dealer fulfillment routing",
          summary:
            "Connects product detail views to persistent cart drawer, customer accounts, and the Find a Dealer locator.",
          components: [
            "Order Now CTA",
            "Find a Dealer Button",
            "Cart Counter & Drawer",
            "Account Portal",
          ],
          connectionNote:
            "Bridges product discovery with compliant dealer fulfillment.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "store-interactions",
          title: "Search & Navigation Network",
          shortLabel: "Live Search · Category Dropdowns",
          role: "Fast catalog search & multi-category routing",
          summary:
            "Coordinates top-bar pill search, Suppressors/Shop All/2A Merch dropdowns, and breadcrumb navigation.",
          components: [
            "Pill Search Bar",
            "Category Dropdowns",
            "Breadcrumb Trail",
            "Quick View Triggers",
          ],
          connectionNote:
            "Links header navigation directly to filtered product grids.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "catalog-merchandising",
          title: "Catalog & Buying Process",
          shortLabel: "Suppressors · Wall Decor · Merch",
          role: "Product merchandising, pricing & compliance education",
          summary:
            "Displays Was/Now discount pricing badges, high-contrast View Details buttons, and step-by-step Buying Process guides.",
          components: [
            "Product Pricing Cards",
            "Was/Now Discount Tags",
            "Buying Process Guide",
            "Blog Content",
          ],
          connectionNote:
            "Populates category pages with structured product and compliance data.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "storefront-ui-kit",
          title: "Storefront UI Components",
          shortLabel: "Promo Bar · Dark Header · Product Cards",
          role: "Reusable e-commerce visual blocks & dark-accent styling",
          summary:
            "Combines the red announcement bar, 2AD logo header, full-bleed hero overlay, and uniform 4-column product cards.",
          components: [
            "Red Promo Banner",
            "2AD Brand Header",
            "Full-Bleed Hero",
            "4-Col Product Card",
          ],
          connectionNote:
            "Maintains bold visual consistency across storefront and category routes.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "store-routes",
          title: "Storefront Route Architecture",
          shortLabel: "Home · Suppressors · Wall Decor · Blog",
          role: "Top-level e-commerce information architecture",
          summary:
            "Organizes Homepage, Suppressors, Shop All, 2A Merch, Wall Decor, About, Buying Process, and Blog routes.",
          components: [
            "Homepage",
            "Suppressors",
            "Wall Decor",
            "2A Merch",
            "Buying Process",
            "Dealer Lookup",
          ],
          connectionNote:
            "Maps catalog collections onto clean, shareable storefront URLs.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "ecommerce-core",
          title: "E-Commerce Platform Core",
          shortLabel: "Catalog Engine · Cart State · Media",
          role: "Underlying store runtime, inventory & asset hosting",
          summary:
            "Powers product inventory, pricing rules, session cart persistence, and high-resolution photography across 2adaddy.com.",
          components: [
            "Storefront Engine",
            "Product Database",
            "Cart & Session State",
            "CDN Imagery",
          ],
          connectionNote:
            "Supports all catalog, search, and checkout layers above.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Storefront Header & Search",
        "Product & Wall Decor Grids",
        "Dealer & Checkout Routing",
      ],
      steps: [
        {
          step: "01",
          title: "Brand & Hero",
          detail:
            "Establish high-contrast hero messaging, promo banner, and primary Order Now CTA.",
          artifact: "Storefront hero",
        },
        {
          step: "02",
          title: "Catalog Architecture",
          detail:
            "Organize Suppressors, Shop All, 2A Merch, and Wall Decor with clear pricing badges.",
          artifact: "Product grid",
        },
        {
          step: "03",
          title: "Buying & Dealer Flow",
          detail:
            "Integrate Buying Process education and a dedicated Find a Dealer lookup.",
          artifact: "Dealer locator",
        },
        {
          step: "04",
          title: "Cart & Order UX",
          detail:
            "Connect product detail views to persistent cart and customer account flows.",
          artifact: "Live store",
        },
      ],
    },
  },
  {
    id: "mythology-tile",
    slug: "mythology-tile",
    title: "Mythology Tile",
    category: "E-Commerce",
    shortDescription:
      "Wholesale architectural marble and mosaic tile storefront with login-gated dealer pricing.",
    description:
      "A wholesale architectural marble and mosaic tile storefront with curated collections, availability filtering, and login-gated dealer pricing.",
    thumbnail: "/images/projects/mythology-tile-home.jpg",
    images: [
      { src: "/images/projects/mythology-tile-home.jpg", label: "Homepage" },
      {
        src: "/images/projects/mythology-tile-collections.jpg",
        label: "Featured Collections",
      },
      {
        src: "/images/projects/mythology-tile-products.jpg",
        label: "All Products Catalog",
      },
    ],
    technologies: ["B2B Storefront", "Wholesale Catalog", "Dealer Portal"],
    hue: "navy",
    liveUrl: "https://www.mythologytile.com/",
    projectOverview: {
      objective:
        "Showcase luxury architectural marble and mosaic tile collections with B2B wholesale dealer gating.",
      previewDomain: "mythologytile.com",
      highlights: [
        "Curated collections & engraved marble showcase",
        "In-stock filtering & login-gated wholesale pricing",
      ],
      outcome:
        "Refined B2B architectural tile storefront live at mythologytile.com.",
    },
    architectureStack: {
      heading: "Mythology Tile Exploded 3D Architecture",
      overviewTitle: "Mythology Tile B2B Component Stack",
      overviewSummary:
        "7-layer architectural tile storefront uniting editorial collection showcases, availability-filtered product grids, and login-gated wholesale dealer pricing.",
      pillars: [
        "01–03 Editorial & UI",
        "04–06 Catalog & B2B Gate",
        "07 Responsive Showcase",
      ],
      layers: [
        {
          num: "07",
          id: "responsive-gallery",
          title: "Responsive Gallery Experience",
          shortLabel: "Desktop · Tablet · Mobile",
          role: "High-detail tile photography across all screen sizes",
          summary:
            "Adapts full-bleed architectural room scenes, 5-tile mosaic collages, and 4-column product grids cleanly for dealers on any device.",
          components: [
            "Full-Bleed Hero Scaling",
            "Responsive Collage Grid",
            "Adaptive Filter Sidebar",
          ],
          connectionNote:
            "Preserves fine marble texture detail on desktop, tablet, and mobile.",
          tone: "cyan",
          artVariant: "viewport",
        },
        {
          num: "06",
          id: "dealer-b2b-funnel",
          title: "Dealer Onboarding & B2B Pricing",
          shortLabel: "Login to View Price · Become a Dealer",
          role: "Wholesale pricing gate & trade account conversion",
          summary:
            "Replaces public prices with 'Login to View Price' badges and routes trade buyers into account sign-in or Become a Dealer applications.",
          components: [
            "Login-to-View-Price Gate",
            "Become a Dealer CTA",
            "Trade Account Icon",
            "Cart Drawer",
          ],
          connectionNote:
            "Connects wholesale catalog browsing with B2B dealer authentication.",
          tone: "orange",
          artVariant: "funnel",
        },
        {
          num: "05",
          id: "catalog-controls",
          title: "Filtering & View Controls",
          shortLabel: "In Stock Filter · Sort · Grid/List",
          role: "Client-side catalog filtering, sorting & layout switching",
          summary:
            "Coordinates In Stock (47) / Out of Stock (0) facets, Display-per-page selectors, alphabetical sorting, and grid/list toggles.",
          components: [
            "Availability Checkboxes",
            "Sort Dropdown",
            "Page Size Selector",
            "Grid/List Toggle",
          ],
          connectionNote:
            "Drives real-time product grid updates inside All Products.",
          tone: "teal",
          artVariant: "network",
        },
        {
          num: "04",
          id: "collections-merchandising",
          title: "Collections & Product Catalog",
          shortLabel: "Engraved Marble · Mosaic Series",
          role: "Curated architectural tile collections & SKU metadata",
          summary:
            "Showcases signature Engraved Art Marble collections alongside detailed SKU cards with finish, pattern, and material descriptions.",
          components: [
            "Engraved Marble Feature",
            "Collection Collage",
            "SKU Detail Cards",
            "FAQ & Contact",
          ],
          connectionNote:
            "Supplies structured tile SKU data to the filterable catalog.",
          tone: "orange",
          artVariant: "modules",
        },
        {
          num: "03",
          id: "luxury-ui-system",
          title: "Editorial UI Component System",
          shortLabel: "Centered Logo Nav · Collage · Product Tiles",
          role: "Minimal luxury design system & typography",
          summary:
            "Pairs a centered serif Mythology Tile wordmark header with minimalist white product cards and subtle hover transitions.",
          components: [
            "Centered Serif Header",
            "Floating View Products CTA",
            "Mosaic Collage Block",
            "Minimal SKU Card",
          ],
          connectionNote:
            "Delivers a cohesive luxury showroom aesthetic across all pages.",
          tone: "cyan",
          artVariant: "ui",
        },
        {
          num: "02",
          id: "b2b-site-routes",
          title: "Collection & Catalog Routes",
          shortLabel: "Home · Products · Collections · Dealer",
          role: "Storefront & wholesale route hierarchy",
          summary:
            "Structures Home, Products (/collections/all), Featured Collections, FAQ, Contact Us, and Become a Dealer destinations.",
          components: [
            "Homepage",
            "All Products",
            "Featured Collections",
            "Product Detail",
            "FAQ",
            "Dealer Portal",
          ],
          connectionNote:
            "Organizes 47+ architectural tile SKUs into intuitive browsing paths.",
          tone: "teal",
          artVariant: "sitemap",
        },
        {
          num: "01",
          id: "wholesale-platform",
          title: "Storefront & Inventory Core",
          shortLabel: "E-Commerce Engine · SKU Inventory · CDN",
          role: "Product database, stock tracking & image delivery",
          summary:
            "Underlying e-commerce platform managing real-time stock counts, B2B customer sessions, and high-resolution tile photography.",
          components: [
            "Storefront Runtime",
            "Inventory Sync",
            "B2B Auth State",
            "Media CDN",
          ],
          connectionNote:
            "Powers every collection, filter, and dealer-gated route above.",
          tone: "cyan",
          artVariant: "foundation",
        },
      ],
    },
    workflow: {
      architectureLayers: [
        "Editorial Hero & Collections",
        "Filterable Product Catalog",
        "Dealer Portal & Wholesale Pricing",
      ],
      steps: [
        {
          step: "01",
          title: "Visual Showcase",
          detail:
            "Pair full-bleed architectural photography with clean top-level collection links.",
          artifact: "Hero & nav",
        },
        {
          step: "02",
          title: "Collection Grids",
          detail:
            "Highlight Engraved Art Marble and specialty mosaic series with direct CTAs.",
          artifact: "Collection tiles",
        },
        {
          step: "03",
          title: "Catalog Filtering",
          detail:
            "Enable availability filters, alphabetical sorting, and grid/list view toggles.",
          artifact: "Filterable grid",
        },
        {
          step: "04",
          title: "Dealer Gating",
          detail:
            "Gate wholesale pricing behind dealer login and Become a Dealer onboarding.",
          artifact: "B2B portal",
        },
      ],
    },
  },
];

/**
 * Dynamically derived category tabs from the centralized projects array.
 */
export const projectCategories: string[] = [
  "All",
  ...Array.from(new Set(projects.map((p) => p.category))),
];

/**
 * Helper to look up a project by id or slug.
 */
export function getProjectByIdOrSlug(idOrSlug: string): Project | undefined {
  return projects.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

/**
 * Normalizes a project's overview and workflow fields into a blueprint
 * so adding a new project object automatically populates modals and previews.
 */
export function getProjectBlueprint(project: Project): ProjectBlueprint {
  return {
    id: project.id,
    objective: project.projectOverview.objective,
    previewDomain: project.projectOverview.previewDomain,
    videoSrc: project.projectOverview.videoSrc,
    videoWebmSrc: project.projectOverview.videoWebmSrc,
    liveUrl: project.liveUrl,
    highlights: project.projectOverview.highlights,
    architectureLayers: project.workflow.architectureLayers,
    steps: project.workflow.steps,
    outcome: project.projectOverview.outcome,
  };
}

/**
 * Returns the exploded 3D architecture config for any project.
 * Uses `project.architectureStack` when defined, or synthesizes layers from
 * `project.workflow` and `project.technologies` so every project works globally.
 */
export function getProjectArchitectureConfig(
  project: Project,
): ProjectArchitectureConfig {
  if (project.architectureStack) {
    return {
      ...project.architectureStack,
      id: project.id,
      domain: project.projectOverview.previewDomain,
      liveUrl: project.liveUrl,
    };
  }

  const variants: ProjectStackLayer["artVariant"][] = [
    "viewport",
    "funnel",
    "ui",
    "foundation",
  ];
  const tones: ProjectStackLayer["tone"][] = ["cyan", "orange", "teal"];
  const total = project.workflow.steps.length;

  const layers: ProjectStackLayer[] = [...project.workflow.steps]
    .reverse()
    .map((s, idx) => ({
      num: s.step,
      id: `${project.id}-step-${s.step}`,
      title: s.title,
      shortLabel: s.artifact,
      role: `${project.category} · Stage ${s.step}`,
      summary: s.detail,
      components: [s.artifact],
      technologies: idx === total - 1 ? project.technologies : [],
      connectionNote:
        idx < total - 1
          ? `Feeds into Stage ${project.workflow.steps[total - 1 - idx]?.step ?? ""}`
          : "Foundation stage supporting upper workflow layers.",
      tone: tones[idx % tones.length]!,
      artVariant: variants[idx % variants.length]!,
    }));

  return {
    id: project.id,
    heading: `${project.title} Exploded 3D Architecture`,
    domain: project.projectOverview.previewDomain,
    liveUrl: project.liveUrl,
    overviewTitle: `${project.title} System Architecture`,
    overviewSummary: project.projectOverview.objective,
    pillars: [...project.workflow.architectureLayers],
    layers,
  };
}
