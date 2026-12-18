export type Project = {
  id: string;
  title: string;
  category: "Web Development" | "Web Design" | "AI & Automation" | "Digital Marketing";
  description: string;
  tags: string[];
  hue: "blue" | "orange" | "cyan" | "navy";
  image?: string;
};

// Sample concept projects — replace with real client work.
export const projects: Project[] = [
  { id: "localio", title: "Localio", category: "Web Development", description: "A live web platform at localio.com/en-us.", tags: ["Web Platform", "Localization", "UI/UX"], hue: "cyan" },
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
