export type ProjectGalleryItem = {
  src: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  category: "Web Development" | "Web Design" | "AI & Automation" | "Digital Marketing";
  description: string;
  tags: string[];
  hue: "blue" | "orange" | "cyan" | "navy";
  image?: string;
  gallery?: ProjectGalleryItem[];
};

// Sample concept projects — replace with real client work.
export const projects: Project[] = [
  {
    id: "localio",
    title: "Localio",
    category: "Web Development",
    description: "A live web platform at localio.com/en-us.",
    tags: ["Web Platform", "Localization", "UI/UX"],
    hue: "cyan",
    image: "/images/projects/localio-business-software.png",
    gallery: [
      { src: "/images/projects/localio-business-software.png", label: "Business Software" },
      { src: "/images/projects/localio-web-hosting.png", label: "Web Hosting" },
    ],
  },
  {
    id: "vertiqo-group",
    title: "Vertiqo Group",
    category: "Web Development",
    description: "An educational and business guidance platform for drone pilots transitioning into commercial founders.",
    tags: ["Web Platform", "FAA Part 107", "Business Guides"],
    hue: "cyan",
    image: "/images/projects/vertiqo-group.jpg",
    gallery: [
      { src: "/images/projects/vertiqo-group.jpg", label: "Homepage" },
      { src: "/images/projects/vertiqo-faa-107.jpg", label: "FAA Part 107" },
    ],
  },
  {
    id: "beckn",
    title: "Beckn",
    category: "Web Development",
    description: "A personal growth and habit-planning platform syncing short lessons, fitness routines, and nutrition plans directly to your calendar.",
    tags: ["Web Platform", "Calendar Sync", "Habit Plans"],
    hue: "blue",
    image: "/images/projects/beckn-home.jpg",
    gallery: [
      { src: "/images/projects/beckn-home.jpg", label: "Homepage" },
      { src: "/images/projects/beckn-diet-nutrition.jpg", label: "Diet & Nutrition" },
      { src: "/images/projects/beckn-lifestyle.jpg", label: "Lifestyle" },
    ],
  },
  { id: "nova-commerce", title: "Nova Commerce", category: "Web Development", description: "A concept headless storefront with fast product search and a one-page checkout.", tags: ["React", "Shopify", "Node.js"], hue: "blue", image: "/images/projects/nova-commerce.jpg" },
  { id: "pulse-assist", title: "Pulse Assist", category: "AI & Automation", description: "A concept support assistant that answers questions from a company knowledge base.", tags: ["Python", "AI", "API"], hue: "cyan", image: "/images/projects/pulse-assist.jpg" },
  { id: "terra-studio", title: "Terra Studio", category: "Web Design", description: "A concept brand site for an architecture studio with editorial layouts.", tags: ["Figma", "UI/UX", "Editorial"], hue: "orange", image: "/images/projects/terra-studio.jpg" },
  { id: "metric-board", title: "Metric Board", category: "Web Development", description: "A concept analytics dashboard with live charts and role-based access.", tags: ["React", "TypeScript", "Charts"], hue: "navy", image: "/images/projects/metric-board.jpg" },
  { id: "bloom-growth", title: "Bloom Growth", category: "Digital Marketing", description: "A concept SEO and content strategy for a local wellness brand.", tags: ["SEO", "Content", "Analytics"], hue: "orange", image: "/images/projects/bloom-growth.jpg" },
  { id: "docuflow", title: "DocuFlow", category: "AI & Automation", description: "A concept invoice-reading workflow that files documents automatically.", tags: ["AI", "Automation", "Python"], hue: "blue", image: "/images/projects/docuflow.jpg" },
  { id: "learnly", title: "Learnly", category: "Web Design", description: "A concept learning platform interface with clear course progress.", tags: ["Figma", "Design System"], hue: "cyan", image: "/images/projects/learnly.jpg" },
  { id: "urban-eats", title: "Urban Eats", category: "Digital Marketing", description: "A concept social campaign for a restaurant group launch.", tags: ["Meta Ads", "Social", "Creative"], hue: "navy", image: "/images/projects/urban-eats.jpg" },
];

export const projectCategories = ["All", "Web Development", "Web Design", "AI & Automation", "Digital Marketing"] as const;
