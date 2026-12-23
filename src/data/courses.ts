import { Code2, Brain, Megaphone, PenTool, Cpu, BarChart3, Smartphone, FileCode, Brush, Cloud, Workflow, type LucideIcon } from "lucide-react";
import {
  ADVANCED_COURSES,
  buildCourseExtendedDetails,
  type CourseExtendedDetails,
} from "@/data/courses-extended";

export type Course = {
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
};

export const courses: Course[] = [
  {
    slug: "web-development", title: "Web Development", category: "Development", icon: Code2, tone: "blue",
    tagline: "Build real websites and web apps from the first line of HTML to deployment.",
    overview: "A hands-on path through front-end and back-end development. You'll write semantic HTML, style with modern CSS, add interactivity with JavaScript, build interfaces in React and connect them to a Node.js API and database.",
    learn: ["Structure pages with semantic HTML", "Create responsive layouts with Flexbox and CSS Grid", "Write modern JavaScript", "Build component-based UIs in React", "Create REST APIs with Node.js", "Deploy a project online"],
    modules: [
      { title: "Web foundations", topics: "How the web works, HTML5, accessibility basics" },
      { title: "Modern CSS", topics: "Layouts, responsive design, animations" },
      { title: "JavaScript essentials", topics: "DOM, events, async code, fetch" },
      { title: "React", topics: "Components, state, routing, forms" },
      { title: "Back end with Node.js", topics: "Express, REST APIs, databases" },
      { title: "Capstone project", topics: "Plan, build and deploy a full-stack app" },
    ],
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Git"],
    audience: ["Beginners starting a tech career", "Designers who want to code", "Professionals switching to development"],
    outcomes: ["A deployed full-stack portfolio project", "Confidence reading and writing production-style code", "A clear workflow with Git"],
  },
  {
    slug: "artificial-intelligence", title: "Artificial Intelligence", category: "AI & Data", icon: Brain, tone: "cyan",
    tagline: "Understand how AI works and build useful tools with modern models.",
    overview: "Explore the ideas behind artificial intelligence and learn to apply them. You'll work with Python, understand search and reasoning, use large language models through APIs and design prompts and small AI-powered applications.",
    learn: ["Core AI concepts and history", "Python for AI", "Problem solving with search algorithms", "Working with large language model APIs", "Prompt design and evaluation", "Responsible and ethical AI"],
    modules: [
      { title: "Introduction to AI", topics: "Types of AI, real-world uses, limits" },
      { title: "Python for AI", topics: "Syntax, NumPy, working with data" },
      { title: "Search & reasoning", topics: "Graph search, heuristics, logic" },
      { title: "Language models", topics: "Tokens, prompts, APIs, embeddings" },
      { title: "Building AI apps", topics: "Chatbots, retrieval, simple agents" },
      { title: "AI ethics", topics: "Bias, privacy, safe deployment" },
    ],
    skills: ["Python", "Prompt engineering", "LLM APIs", "Embeddings", "Problem solving"],
    audience: ["Students curious about AI", "Developers adding AI to products", "Business teams exploring automation"],
    outcomes: ["A working AI assistant project", "Ability to judge where AI helps and where it doesn't", "Foundation for machine learning study"],
  },
  {
    slug: "digital-marketing", title: "Digital Marketing", category: "Marketing", icon: Megaphone, tone: "orange",
    tagline: "Plan, run and measure campaigns that bring real customers.",
    overview: "Learn the full digital marketing toolkit: search engine optimisation, content, social media, paid advertising, email and analytics. Each module ends with a practical task on a sample brand.",
    learn: ["Build a marketing strategy around goals", "Optimise websites for search", "Create content calendars", "Run social media and paid campaigns", "Set up email marketing", "Measure results in Google Analytics"],
    modules: [
      { title: "Marketing fundamentals", topics: "Audience, funnels, positioning" },
      { title: "SEO", topics: "Keywords, on-page, technical SEO, links" },
      { title: "Content & social", topics: "Storytelling, calendars, platforms" },
      { title: "Paid advertising", topics: "Google Ads, Meta Ads, budgets" },
      { title: "Email marketing", topics: "Lists, automation, copywriting" },
      { title: "Analytics", topics: "Tracking, reports, optimisation" },
    ],
    skills: ["SEO", "Google Ads", "Meta Ads", "Content strategy", "Google Analytics"],
    audience: ["Business owners", "Aspiring marketers", "Freelancers and creators"],
    outcomes: ["A complete campaign plan for a sample brand", "Ability to read and act on marketing data", "A portfolio of marketing work"],
  },
  {
    slug: "web-designing", title: "Web Designing", category: "Design", icon: PenTool, tone: "orange",
    tagline: "Design beautiful, usable websites in Figma.",
    overview: "Learn how great websites are designed. Cover visual design principles, typography, colour, layout and user experience, then create wireframes, high-fidelity mockups and interactive prototypes in Figma.",
    learn: ["Visual design principles", "Typography and colour systems", "User research basics", "Wireframing and prototyping", "Responsive design thinking", "Design hand-off to developers"],
    modules: [
      { title: "Design principles", topics: "Hierarchy, contrast, spacing, balance" },
      { title: "Typography & colour", topics: "Type pairing, palettes, accessibility" },
      { title: "UX foundations", topics: "Personas, user flows, information architecture" },
      { title: "Figma mastery", topics: "Frames, auto layout, components" },
      { title: "Prototyping", topics: "Interactions, transitions, testing" },
      { title: "Portfolio project", topics: "Design a complete multi-page website" },
    ],
    skills: ["Figma", "UI design", "UX research", "Prototyping", "Design systems"],
    audience: ["Creative beginners", "Graphic designers moving to web", "Developers improving their design eye"],
    outcomes: ["A polished website design case study", "A reusable component library", "Confidence presenting design decisions"],
  },
  {
    slug: "machine-learning", title: "Machine Learning", category: "AI & Data", icon: Cpu, tone: "cyan",
    tagline: "Train models that learn from data and make predictions.",
    overview: "Go from data to trained model. You'll prepare datasets, apply supervised and unsupervised learning, evaluate models properly and get an introduction to neural networks using scikit-learn and TensorFlow.",
    learn: ["Prepare and clean data", "Regression and classification", "Clustering and dimensionality reduction", "Model evaluation and tuning", "Neural network basics", "Deploy a simple model"],
    modules: [
      { title: "ML foundations", topics: "Types of learning, workflow, maths refresher" },
      { title: "Data preparation", topics: "Pandas, feature engineering, scaling" },
      { title: "Supervised learning", topics: "Linear models, trees, ensembles" },
      { title: "Unsupervised learning", topics: "K-means, PCA" },
      { title: "Deep learning intro", topics: "Neural networks with TensorFlow" },
      { title: "Model deployment", topics: "Saving models, serving predictions" },
    ],
    skills: ["Python", "Pandas", "scikit-learn", "TensorFlow", "Model evaluation"],
    audience: ["Learners with basic Python", "Data analysts levelling up", "Developers entering AI"],
    outcomes: ["Several trained and evaluated models", "An end-to-end ML project", "Understanding of when models can be trusted"],
  },
  {
    slug: "data-analytics", title: "Data Analytics", category: "AI & Data", icon: BarChart3, tone: "blue",
    tagline: "Turn raw data into clear answers and dashboards.",
    overview: "Learn to collect, clean, analyse and present data. Work with Excel, SQL and Python, then tell clear stories with dashboards in Power BI so decisions are backed by evidence.",
    learn: ["Spreadsheet analysis in Excel", "Query databases with SQL", "Analyse data with Python", "Statistics for analysts", "Build dashboards in Power BI", "Present insights clearly"],
    modules: [
      { title: "Excel for analysis", topics: "Formulas, pivot tables, charts" },
      { title: "SQL", topics: "Queries, joins, aggregation" },
      { title: "Python analytics", topics: "Pandas, visualisation" },
      { title: "Statistics", topics: "Distributions, sampling, testing" },
      { title: "Dashboards", topics: "Power BI, data models, visuals" },
      { title: "Data storytelling", topics: "Reports, presentations, case study" },
    ],
    skills: ["Excel", "SQL", "Python", "Power BI", "Statistics"],
    audience: ["Graduates entering analytics", "Professionals working with reports", "Business owners tracking performance"],
    outcomes: ["An interactive business dashboard", "A data analysis case study", "Comfort with SQL and Python"],
  },
  {
    slug: "mobile-app-development", title: "Mobile App Development", category: "Development", icon: Smartphone, tone: "blue",
    tagline: "Build cross-platform apps for Android and iOS.",
    overview: "Create mobile apps with React Native from a single codebase. Learn navigation, device features, working with APIs, storing data and preparing apps for the stores.",
    learn: ["Mobile UI with React Native", "Navigation patterns", "Using device features like camera and location", "Connecting to APIs", "Local storage and state", "Preparing store releases"],
    modules: [
      { title: "Mobile fundamentals", topics: "Platforms, design guidelines, setup" },
      { title: "React Native basics", topics: "Components, styling, layout" },
      { title: "Navigation", topics: "Stacks, tabs, deep links" },
      { title: "Data & APIs", topics: "Fetching, caching, storage" },
      { title: "Device features", topics: "Camera, location, notifications" },
      { title: "Publishing", topics: "Builds, testing, store submission" },
    ],
    skills: ["React Native", "JavaScript", "Mobile UI", "REST APIs", "App publishing"],
    audience: ["Web developers going mobile", "Students with JavaScript basics", "Founders prototyping app ideas"],
    outcomes: ["A complete cross-platform app", "Understanding of the release process", "A mobile portfolio piece"],
  },
  {
    slug: "php-development", title: "PHP Development", category: "Development", icon: FileCode, tone: "cyan",
    tagline: "Power dynamic websites with PHP, MySQL and Laravel.",
    overview: "Learn server-side development with PHP. Build dynamic pages, work with MySQL databases, handle forms and sessions securely, then structure larger applications with the Laravel framework.",
    learn: ["PHP syntax and logic", "Forms, sessions and authentication", "MySQL database design", "Object-oriented PHP", "Laravel MVC", "Building WordPress themes basics"],
    modules: [
      { title: "PHP basics", topics: "Variables, functions, arrays" },
      { title: "Dynamic websites", topics: "Forms, sessions, file uploads" },
      { title: "MySQL", topics: "Tables, queries, relationships" },
      { title: "OOP in PHP", topics: "Classes, namespaces, Composer" },
      { title: "Laravel", topics: "Routing, Eloquent, Blade, auth" },
      { title: "Project", topics: "Build a complete CRUD web application" },
    ],
    skills: ["PHP", "MySQL", "Laravel", "OOP", "Security basics"],
    audience: ["Aspiring back-end developers", "Front-end developers going full-stack", "WordPress users wanting more control"],
    outcomes: ["A database-driven web application", "Secure form and login handling", "Working knowledge of Laravel"],
  },
  {
    slug: "graphic-designing", title: "Graphic Designing", category: "Design", icon: Brush, tone: "orange",
    tagline: "Create logos, posters and social graphics that stand out.",
    overview: "Master the tools and ideas behind strong visual communication. Learn Photoshop, Illustrator and Canva while building brand identities, print layouts and social media creatives.",
    learn: ["Design theory and composition", "Photo editing in Photoshop", "Vector art in Illustrator", "Logo and brand identity design", "Print and social layouts", "Preparing files for clients"],
    modules: [
      { title: "Design theory", topics: "Composition, colour, typography" },
      { title: "Photoshop", topics: "Layers, retouching, compositing" },
      { title: "Illustrator", topics: "Vectors, shapes, icons" },
      { title: "Branding", topics: "Logos, brand guidelines" },
      { title: "Layouts", topics: "Posters, brochures, social posts" },
      { title: "Portfolio", topics: "Present your best work" },
    ],
    skills: ["Photoshop", "Illustrator", "Canva", "Branding", "Typography"],
    audience: ["Creative beginners", "Social media managers", "Small business owners"],
    outcomes: ["A brand identity project", "A varied design portfolio", "Professional file preparation habits"],
  },
  {
    slug: "cloud-computing", title: "Cloud Computing", category: "Cloud & DevOps", icon: Cloud, tone: "cyan",
    tagline: "Run applications on the cloud with confidence.",
    overview: "Understand cloud fundamentals and work hands-on with core services: virtual machines, storage, databases, networking and security. Learn to design reliable, cost-aware cloud setups.",
    learn: ["Cloud models and providers", "Compute and virtual machines", "Storage and databases", "Networking and security", "Serverless basics", "Monitoring and cost control"],
    modules: [
      { title: "Cloud fundamentals", topics: "IaaS, PaaS, SaaS, regions" },
      { title: "Compute", topics: "Virtual machines, scaling" },
      { title: "Storage & databases", topics: "Object storage, managed databases" },
      { title: "Networking", topics: "VPCs, load balancers, DNS" },
      { title: "Security", topics: "Identity, access, encryption" },
      { title: "Serverless & cost", topics: "Functions, monitoring, budgets" },
    ],
    skills: ["AWS", "Azure basics", "Linux", "Networking", "Cloud security"],
    audience: ["IT professionals", "Developers deploying apps", "Students preparing for cloud roles"],
    outcomes: ["A deployed cloud architecture", "Understanding of cloud costs", "Foundation for cloud certifications"],
  },
  {
    slug: "devops", title: "DevOps", category: "Cloud & DevOps", icon: Workflow, tone: "blue",
    tagline: "Ship software faster with automation and reliable pipelines.",
    overview: "Learn the culture and tools that connect development and operations. Automate builds and tests with CI/CD, package apps in Docker, orchestrate with Kubernetes and manage infrastructure as code.",
    learn: ["DevOps culture and practices", "Linux and shell scripting", "Git workflows", "CI/CD pipelines", "Docker and Kubernetes", "Infrastructure as code and monitoring"],
    modules: [
      { title: "DevOps foundations", topics: "Culture, lifecycle, metrics" },
      { title: "Linux & scripting", topics: "Shell, permissions, automation" },
      { title: "CI/CD", topics: "GitHub Actions, Jenkins, testing" },
      { title: "Containers", topics: "Docker images, compose" },
      { title: "Kubernetes", topics: "Pods, services, deployments" },
      { title: "IaC & monitoring", topics: "Terraform, logging, alerts" },
    ],
    skills: ["Linux", "Docker", "Kubernetes", "CI/CD", "Terraform"],
    audience: ["Developers wanting to deploy better", "System administrators", "Cloud learners"],
    outcomes: ["An automated deployment pipeline", "A containerised application", "Practical infrastructure-as-code skills"],
  },
  ...ADVANCED_COURSES,
];

export const courseCategories = ["All", "Development", "AI & Data", "Design", "Marketing", "Cloud & DevOps"] as const;

export function getCourseDetail(course: Course): CourseExtendedDetails {
  return buildCourseExtendedDetails(course);
}

export type { CourseExtendedDetails };
