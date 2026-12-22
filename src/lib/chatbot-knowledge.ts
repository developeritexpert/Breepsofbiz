import { courses } from "@/data/courses";
import { faqs } from "@/data/faqs";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export const WELCOME_MESSAGE = `Hey there! 👋 Welcome to Breep Sofbiz.

I'm your virtual assistant, here to help you explore our web development services, graphic design solutions, and courses.

What would you like to know today?`;

export const QUICK_SUGGESTIONS = [
  "Explore Our Services",
  "Web Development",
  "Graphic Design",
  "Explore Courses",
  "Contact Us",
] as const;

export const businessInfo = {
  name: "Breep Sofbiz",
  legalName: "Breep Sofbiz Private Limited",
  website: "https://breepsobiz.com/",
  tagline: "Digital agency and technology company",
  description:
    "Breep Sofbiz is a digital agency and technology company building websites, applications, AI automation and marketing — and training the next generation of digital talent.",
  focusAreas: [
    "Crafting unique websites",
    "Web Development Services",
    "Graphic & Web Design Expertise",
    "AI Integration & Automation",
    "Digital Marketing",
    "Practical Courses & Educational Offerings",
  ],
  process:
    "Every project begins with a discovery call to understand your goals, audience, and timeline, followed by a clear plan and proposal before any work starts.",
  timelines:
    "Most marketing websites launch in 2–4 weeks; custom web applications and AI systems follow weekly milestones with transparent check-ins.",
  postLaunchSupport:
    "Yes — Breep Sofbiz provides ongoing maintenance, updates, and support after launch so your website or application keeps running smoothly.",
} as const;

export const websiteLinks = {
  home: "/",
  services: "/#services",
  projects: "/projects",
  courses: "/courses",
  about: "/about",
  contact: "/contact",
} as const;

export const contact = {
  email: "info@breepsofbiz.com",
  phones: ["+91 76588 77402", "+91 99159 41692"],
  address:
    "Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055",
  contactPage: websiteLinks.contact,
} as const;

export const pricing = {
  servicesPolicy:
    "Breep Sofbiz does not publish fixed pricing packages on the website because every project is scoped to your goals, features, and timeline. After a quick discovery call, we share a clear plan and custom proposal.",
  coursesPolicy:
    "Course fees and upcoming batch schedules are shared directly upon enquiry. You can enquire from any course page (/courses) or reach out via /contact.",
} as const;

export const knowledgeServices = services.map((s) => ({
  id: s.id,
  num: s.num,
  title: s.title,
  short: s.short,
  description: s.description,
  features: s.features,
  tech: s.tech,
  path: websiteLinks.services,
}));

export const knowledgeCourses = courses.map((c) => ({
  slug: c.slug,
  title: c.title,
  category: c.category,
  summary: c.tagline,
  overview: c.overview,
  outcomes: c.outcomes,
  modules: c.modules,
  path: `/courses/${c.slug}`,
}));

export const knowledgeProjects = projects.map((p) => ({
  id: p.id,
  title: p.title,
  category: p.category,
  description: p.description,
  tags: p.technologies,
  path: websiteLinks.projects,
}));

export const knowledgeFaqs = faqs;

export const chatbotKnowledge = {
  businessInfo,
  services: knowledgeServices,
  courses: knowledgeCourses,
  projects: knowledgeProjects,
  pricing,
  faqs: knowledgeFaqs,
  contact,
  websiteLinks,
} as const;

/**
 * Formats the verified website knowledge base as a structured system prompt
 * for a server-side LLM API (e.g. /api/chat). Never expose secret API keys
 * in frontend code.
 */
export function buildAssistantSystemPrompt(): string {
  return [
    `You are the virtual assistant for ${businessInfo.name} (${businessInfo.legalName}).`,
    `Answer visitor questions concisely and accurately using ONLY the verified website knowledge below.`,
    `If an answer is not available in the knowledge base, say so politely and direct the visitor to ${contact.email}, ${contact.phones.join(" or ")}, or ${contact.contactPage}.`,
    `Do not invent services, courses, prices, or policies.`,
    ``,
    `WEBSITE KNOWLEDGE BASE (JSON):`,
    JSON.stringify(chatbotKnowledge),
  ].join("\n");
}
