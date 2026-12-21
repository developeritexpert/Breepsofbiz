import { chatbotKnowledge } from "./chatbot-knowledge";

export type IntentId =
  | "greeting"
  | "thanks"
  | "general"
  | "services_overview"
  | "web_development"
  | "graphic_design"
  | "ai_automation"
  | "digital_marketing"
  | "courses_overview"
  | "course_specific"
  | "pricing"
  | "timeline"
  | "projects"
  | "contact"
  | "faq"
  | "fallback";

export interface ChatContextState {
  lastIntent?: IntentId | undefined;
  lastCourseSlug?: string | undefined;
}

export interface BotResponse {
  reply: string;
  intent: IntentId;
  context: ChatContextState;
  suggestions?: string[];
}

interface IntentDefinition {
  id: Exclude<IntentId, "course_specific" | "faq" | "fallback">;
  phrases: string[];
  keywords: string[];
  contextParents?: IntentId[];
  contextWeight?: number;
  buildReply: (ctx: ChatContextState) => { reply: string; suggestions?: string[] };
}

/* ---------- text normalization & fuzzy matching ---------- */

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(normalized: string): string[] {
  return normalized ? normalized.split(" ") : [];
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const prev = Array.from({ length: n + 1 }, (_, i) => i);
  const curr = new Array<number>(n + 1).fill(0);

  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        (prev[j] ?? 0) + 1,
        (curr[j - 1] ?? 0) + 1,
        (prev[j - 1] ?? 0) + cost,
      );
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j] ?? 0;
  }

  return prev[n] ?? 0;
}

function isFuzzyTokenMatch(token: string, target: string): boolean {
  if (token === target) return true;
  if (token.length < 4 || target.length < 4) return false;
  if (Math.abs(token.length - target.length) > 2) return false;
  const maxDist = target.length >= 7 ? 2 : 1;
  return levenshtein(token, target) <= maxDist;
}

/* ---------- intent definitions ---------- */

const INTENTS: IntentDefinition[] = [
  {
    id: "greeting",
    phrases: ["good morning", "good afternoon", "good evening", "hey there", "hi there"],
    keywords: ["hi", "hello", "hey", "greetings", "namaste"],
    buildReply: () => ({
      reply:
        "Hello! 👋 I'm Breep AI, your virtual assistant for Breep Sofbiz.\n\nI can help you with our web development services, graphic & web design, AI automation, digital marketing, training courses, or contact details. What would you like to explore?",
      suggestions: ["Explore Our Services", "Explore Courses", "Contact Us"],
    }),
  },
  {
    id: "thanks",
    phrases: ["thank you", "thanks a lot", "appreciate it"],
    keywords: ["thanks", "thank", "bye", "goodbye", "cheers"],
    buildReply: () => ({
      reply:
        "You're very welcome! If you'd like to discuss a project or enquire about a course, feel free to reach us at info@breepsofbiz.com or +91 76588 77402 anytime.",
    }),
  },
  {
    id: "general",
    phrases: [
      "what is breep sofbiz",
      "tell me about your company",
      "tell me about breep",
      "about your business",
      "what do you do",
      "who are you",
    ],
    keywords: ["company", "business", "agency", "about", "breep", "sofbiz", "overview"],
    buildReply: () => ({
      reply: `${chatbotKnowledge.businessInfo.description}\n\nWe focus on ${chatbotKnowledge.businessInfo.focusAreas.slice(0, 4).join(", ")}, and practical training courses. Visit ${chatbotKnowledge.websiteLinks.about} to learn more about our team.`,
      suggestions: ["Explore Our Services", "Explore Courses", "Contact Us"],
    }),
  },
  {
    id: "services_overview",
    phrases: [
      "explore our services",
      "what services do you offer",
      "services you provide",
      "your solutions",
      "your offerings",
    ],
    keywords: ["services", "service", "solutions", "offerings", "offer", "build", "work"],
    buildReply: () => {
      const list = chatbotKnowledge.services
        .map((s) => `• ${s.title} — ${s.short}`)
        .join("\n");
      return {
        reply: `Here are the core services we offer at Breep Sofbiz:\n\n${list}\n\nYou can explore them in detail at ${chatbotKnowledge.websiteLinks.services}. Which one would you like to know more about?`,
        suggestions: ["Web Development", "Graphic Design", "Contact Us"],
      };
    },
  },
  {
    id: "web_development",
    phrases: [
      "web development",
      "business website",
      "custom website",
      "custom websites",
      "web application",
      "ecommerce store",
      "redesign my website",
    ],
    keywords: [
      "website",
      "websites",
      "webapp",
      "development",
      "developer",
      "react",
      "nodejs",
      "wordpress",
      "shopify",
      "ecommerce",
      "php",
      "cms",
      "redesign",
    ],
    buildReply: () => {
      const webDev = chatbotKnowledge.services.find((s) => s.id === "web-development");
      if (!webDev) {
        return { reply: `We build fast, secure, and scalable websites and web applications. Visit ${chatbotKnowledge.websiteLinks.services} for details.` };
      }
      return {
        reply: `${webDev.title}: ${webDev.description}\n\nKey capabilities: ${webDev.features.join(", ")}.\nTechnologies: ${webDev.tech.join(", ")}.\n\n${chatbotKnowledge.businessInfo.timelines}`,
        suggestions: ["Graphic Design", "Contact Us"],
      };
    },
  },
  {
    id: "graphic_design",
    phrases: [
      "graphic design",
      "web designing",
      "brand identity",
      "branding services",
      "design solutions",
      "ui ux",
    ],
    keywords: [
      "graphic",
      "design",
      "designing",
      "branding",
      "brand",
      "logo",
      "logos",
      "figma",
      "ui",
      "ux",
      "wireframe",
      "photoshop",
      "illustrator",
    ],
    buildReply: () => {
      const webDesign = chatbotKnowledge.services.find((s) => s.id === "web-designing");
      const graphicCourse = chatbotKnowledge.courses.find((c) => c.slug === "graphic-designing");
      return {
        reply: `We offer brand-led design through our ${webDesign?.title ?? "Web Designing"} service: ${webDesign?.description ?? ""}\n\nDesign capabilities: ${webDesign?.features.join(", ") ?? "UI/UX design, Wireframes & prototypes, Design systems, Responsive layouts"}.\n\nWe also teach hands-on Graphic Designing (Photoshop, Illustrator, Branding & Logo design, Layouts) — see ${graphicCourse?.path ?? "/courses/graphic-designing"} or ${chatbotKnowledge.websiteLinks.services}.`,
        suggestions: ["Web Development", "Explore Courses", "Contact Us"],
      };
    },
  },
  {
    id: "ai_automation",
    phrases: ["ai integration", "ai automation", "workflow automation", "ai chatbots"],
    keywords: ["ai", "automation", "chatbot", "chatbots", "workflow", "workflows", "openai", "langchain"],
    buildReply: () => {
      const ai = chatbotKnowledge.services.find((s) => s.id === "ai-integration");
      return {
        reply: `${ai?.title ?? "AI Integration & Automation"}: ${ai?.description ?? ""}\n\nFeatures: ${ai?.features.join(", ") ?? ""}.\nTech stack: ${ai?.tech.join(", ") ?? ""}.`,
        suggestions: ["Explore Our Services", "Contact Us"],
      };
    },
  },
  {
    id: "digital_marketing",
    phrases: ["digital marketing", "paid ads", "social media marketing", "seo services"],
    keywords: ["marketing", "seo", "ads", "social", "analytics", "campaigns", "growth"],
    buildReply: () => {
      const mkt = chatbotKnowledge.services.find((s) => s.id === "digital-marketing");
      return {
        reply: `${mkt?.title ?? "Digital Marketing"}: ${mkt?.description ?? ""}\n\nFocus areas: ${mkt?.features.join(", ") ?? ""}.`,
        suggestions: ["Explore Our Services", "Contact Us"],
      };
    },
  },
  {
    id: "courses_overview",
    phrases: [
      "explore courses",
      "what courses do you offer",
      "tell me about your courses",
      "how can i enroll",
      "training programs",
      "upcoming batch",
    ],
    keywords: [
      "course",
      "courses",
      "training",
      "learn",
      "enroll",
      "enrollment",
      "batch",
      "batches",
      "program",
      "programs",
      "syllabus",
      "modules",
    ],
    contextParents: ["courses_overview", "course_specific"],
    contextWeight: 2,
    buildReply: () => {
      const titles = chatbotKnowledge.courses.map((c) => c.title).join(", ");
      return {
        reply: `Breep Sofbiz offers ${chatbotKnowledge.courses.length} practical training courses:\n${titles}.\n\nTo enroll or check current batch details, open any course on ${chatbotKnowledge.websiteLinks.courses} and use the enquiry button, or message us via ${chatbotKnowledge.websiteLinks.contact}.`,
        suggestions: ["Web Development", "Graphic Design", "Contact Us"],
      };
    },
  },
  {
    id: "pricing",
    phrases: [
      "how much does",
      "website cost",
      "service charges",
      "course fee",
      "course fees",
      "course prices",
      "pricing options",
    ],
    keywords: ["price", "prices", "pricing", "cost", "costs", "fee", "fees", "charges", "quote", "budget", "package", "packages"],
    contextParents: ["courses_overview", "course_specific", "web_development", "graphic_design", "services_overview"],
    contextWeight: 2,
    buildReply: (ctx) => {
      if (ctx.lastIntent === "courses_overview" || ctx.lastIntent === "course_specific") {
        return {
          reply: `${chatbotKnowledge.pricing.coursesPolicy}\n\nYou can email ${chatbotKnowledge.contact.email} or call ${chatbotKnowledge.contact.phones[0]} for current fee and batch details.`,
          suggestions: ["Explore Courses", "Contact Us"],
        };
      }
      return {
        reply: `${chatbotKnowledge.pricing.servicesPolicy}\n\n${chatbotKnowledge.pricing.coursesPolicy}\n\nReach out at ${chatbotKnowledge.contact.email} or ${chatbotKnowledge.websiteLinks.contact} for a tailored quote.`,
        suggestions: ["Contact Us", "Explore Our Services"],
      };
    },
  },
  {
    id: "timeline",
    phrases: ["how long", "how fast", "delivery time", "turnaround time", "when can"],
    keywords: ["timeline", "timelines", "duration", "weeks", "launch", "support", "maintenance"],
    contextParents: ["web_development", "services_overview", "general"],
    contextWeight: 2,
    buildReply: () => ({
      reply: `${chatbotKnowledge.businessInfo.timelines}\n\n${chatbotKnowledge.businessInfo.postLaunchSupport}`,
      suggestions: ["Contact Us", "Explore Our Services"],
    }),
  },
  {
    id: "projects",
    phrases: ["your work", "sample projects", "case studies", "past work"],
    keywords: ["project", "projects", "portfolio", "samples", "examples"],
    buildReply: () => {
      const sampleList = chatbotKnowledge.projects
        .slice(0, 4)
        .map((p) => `• ${p.title} (${p.category}) — ${p.description}`)
        .join("\n");
      return {
        reply: `Here are a few concept projects showcased on our site:\n\n${sampleList}\n\nView all concept projects at ${chatbotKnowledge.websiteLinks.projects}.`,
        suggestions: ["Explore Our Services", "Contact Us"],
      };
    },
  },
  {
    id: "contact",
    phrases: [
      "contact us",
      "how can i contact",
      "how can i get started",
      "start a project",
      "discuss a project",
      "discovery call",
      "where are you located",
    ],
    keywords: [
      "contact",
      "email",
      "phone",
      "call",
      "address",
      "location",
      "office",
      "reach",
      "start",
      "started",
      "started",
      "book",
      "mohali",
      "punjab",
    ],
    contextParents: ["services_overview", "web_development", "graphic_design", "courses_overview", "pricing"],
    contextWeight: 2,
    buildReply: () => ({
      reply: `You can reach Breep Sofbiz through any of these channels:\n\n• Email: ${chatbotKnowledge.contact.email}\n• Phone: ${chatbotKnowledge.contact.phones.join(" / ")}\n• Office: ${chatbotKnowledge.contact.address}\n• Contact page: ${chatbotKnowledge.contact.contactPage}\n\n${chatbotKnowledge.businessInfo.process}`,
    }),
  },
];

/* ---------- course & FAQ matching ---------- */

function findMatchingCourse(normalized: string, tokens: string[]) {
  let bestCourse: (typeof chatbotKnowledge.courses)[number] | null = null;
  let bestScore = 0;

  for (const course of chatbotKnowledge.courses) {
    const titleNorm = normalizeText(course.title);
    const catNorm = normalizeText(course.category);
    const moduleWords = normalizeText(
      course.modules.map((m) => `${m.title} ${m.topics}`).join(" "),
    ).split(" ");

    let score = 0;
    if (normalized.includes(titleNorm)) score += 10;

    const titleTokens = titleNorm.split(" ");
    for (const tok of tokens) {
      if (tok.length < 3) continue;
      if (titleTokens.some((tt) => isFuzzyTokenMatch(tok, tt))) score += 4;
      else if (catNorm.includes(tok)) score += 2;
      else if (moduleWords.some((mw) => mw.length >= 4 && isFuzzyTokenMatch(tok, mw))) score += 1;
    }

    if (score > bestScore) {
      bestScore = score;
      bestCourse = course;
    }
  }

  // Require strong match to avoid hijacking general "Web Development" service queries
  // unless "course" / "learn" / "training" / "syllabus" is mentioned or it's a course-only topic.
  return bestScore >= 6 ? { course: bestCourse, score: bestScore } : null;
}

/* ---------- main engine ---------- */

export function generateBotResponse(
  rawInput: string,
  context: ChatContextState = {},
): BotResponse {
  const normalized = normalizeText(rawInput);
  const tokens = tokenize(normalized);

  if (tokens.length === 0) {
    return {
      reply: "Please type a question so I can help you explore Breep Sofbiz.",
      intent: "fallback",
      context,
      suggestions: [...chatbotKnowledge.services.slice(0, 2).map((s) => s.title), "Explore Courses"],
    };
  }

  // 1. Score all registered intents
  const scores = new Map<IntentDefinition["id"], number>();

  for (const intent of INTENTS) {
    let score = 0;

    for (const phrase of intent.phrases) {
      if (normalized.includes(phrase)) {
        score += 7;
      }
    }

    for (const tok of tokens) {
      for (const kw of intent.keywords) {
        if (tok === kw) {
          score += 3;
          break;
        }
        if (isFuzzyTokenMatch(tok, kw)) {
          score += 2;
          break;
        }
      }
    }

    if (
      score > 0 &&
      intent.contextParents &&
      context.lastIntent &&
      intent.contextParents.includes(context.lastIntent)
    ) {
      score += intent.contextWeight ?? 2;
    }

    scores.set(intent.id, score);
  }

  // 2. Check specific course match (e.g. "Python course", "Machine Learning", "DevOps", "Cloud Computing")
  const hasCourseCue = tokens.some((t) =>
    ["course", "courses", "learn", "training", "syllabus", "module", "modules", "enroll", "fee", "fees"].some(
      (kw) => isFuzzyTokenMatch(t, kw),
    ),
  );
  const courseMatch = findMatchingCourse(normalized, tokens);

  if (courseMatch?.course) {
    const isAlsoServiceTitle =
      courseMatch.course.slug === "web-development" ||
      courseMatch.course.slug === "web-designing" ||
      courseMatch.course.slug === "graphic-designing" ||
      courseMatch.course.slug === "digital-marketing";

    if (!isAlsoServiceTitle || hasCourseCue || context.lastIntent === "courses_overview" || context.lastIntent === "course_specific") {
      const c = courseMatch.course;
      const moduleNames = c.modules.map((m) => m.title).join(", ");
      return {
        reply: `${c.title} (${c.category}): ${c.summary}\n\nModules include: ${moduleNames}.\n\nYou can view full details and enquire at ${c.path} or email ${chatbotKnowledge.contact.email}.`,
        intent: "course_specific",
        context: { lastIntent: "course_specific", lastCourseSlug: c.slug },
        suggestions: ["Explore Courses", "Contact Us"],
      };
    }
  }

  // 3. Handle follow-up "tell me more" / "details" using previous context
  if (
    tokens.length <= 4 &&
    tokens.some((t) => ["more", "details", "detail", "explain"].includes(t)) &&
    context.lastIntent
  ) {
    const prevIntent = INTENTS.find((it) => it.id === context.lastIntent);
    if (prevIntent) {
      const built = prevIntent.buildReply(context);
      return {
        reply: built.reply,
        intent: prevIntent.id,
        context: { lastIntent: prevIntent.id, lastCourseSlug: context.lastCourseSlug },
        ...(built.suggestions ? { suggestions: built.suggestions } : {}),
      };
    }
  }

  // 4. Pick highest-scoring intent
  let bestIntent: IntentDefinition | null = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    const s = scores.get(intent.id) ?? 0;
    if (s > bestScore) {
      bestScore = s;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore >= 2) {
    const built = bestIntent.buildReply(context);
    return {
      reply: built.reply,
      intent: bestIntent.id,
      context: { lastIntent: bestIntent.id },
      ...(built.suggestions ? { suggestions: built.suggestions } : {}),
    };
  }

  // 5. Smart fallback for unrecognized / out-of-scope questions
  return {
    reply: `I don't have verified information about that on the Breep Sofbiz website.\n\nYou can reach our team directly at ${chatbotKnowledge.contact.email}, call ${chatbotKnowledge.contact.phones[0]}, or visit ${chatbotKnowledge.contact.contactPage} — or try one of the quick topics below!`,
    intent: "fallback",
    context,
    suggestions: ["Explore Our Services", "Explore Courses", "Contact Us"],
  };
}
