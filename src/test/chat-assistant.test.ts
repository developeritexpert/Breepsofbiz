import { describe, expect, it } from "vitest";
import { generateBotResponse } from "@/lib/chatbot-engine";
import {
  chatbotKnowledge,
  QUICK_SUGGESTIONS,
  WELCOME_MESSAGE,
} from "@/lib/chatbot-knowledge";

describe("Breep Sofbiz knowledge base", () => {
  it("contains structured business, service, course, pricing, and contact data", () => {
    expect(WELCOME_MESSAGE).toContain("Hey there!");
    expect(QUICK_SUGGESTIONS).toEqual([
      "Explore Our Services",
      "Web Development",
      "Graphic Design",
      "Explore Courses",
      "Contact Us",
    ]);
    expect(chatbotKnowledge.services).toHaveLength(4);
    expect(chatbotKnowledge.courses.length).toBeGreaterThanOrEqual(11);
    expect(chatbotKnowledge.contact.email).toBe("info@breepsofbiz.com");
  });
});

describe("Rule-based chatbot engine", () => {
  it("handles greetings naturally", () => {
    const res = generateBotResponse("Hi there!");
    expect(res.intent).toBe("greeting");
    expect(res.reply).toContain("Breep Sofbiz");
  });

  it("answers general company enquiries", () => {
    const res = generateBotResponse("What is Breep Sofbiz?");
    expect(res.intent).toBe("general");
    expect(res.reply).toContain("digital agency");
  });

  it("answers service overview and web development variations", () => {
    const overview = generateBotResponse("Explore Our Services");
    expect(overview.intent).toBe("services_overview");
    expect(overview.reply).toContain("AI Integration & Automation");
    expect(overview.reply).toContain("Web Development");

    const webDev = generateBotResponse("Can you build a custom business website?");
    expect(webDev.intent).toBe("web_development");
    expect(webDev.reply).toContain("React");
  });

  it("answers graphic design and branding queries", () => {
    const res = generateBotResponse("Can you help with branding and graphic design?");
    expect(res.intent).toBe("graphic_design");
    expect(res.reply).toContain("Web Designing");
    expect(res.reply).toContain("Graphic Designing");
  });

  it("answers course overview and specific course queries", () => {
    const overview = generateBotResponse("Tell me about your courses");
    expect(overview.intent).toBe("courses_overview");
    expect(overview.reply).toContain("Machine Learning");

    const ml = generateBotResponse("Tell me about the Machine Learning course");
    expect(ml.intent).toBe("course_specific");
    expect(ml.reply).toContain("Supervised learning");
    expect(ml.reply).toContain("/courses/machine-learning");
  });

  it("answers pricing questions without inventing prices", () => {
    const res = generateBotResponse("How much does a website cost?");
    expect(res.intent).toBe("pricing");
    expect(res.reply).toContain("does not publish fixed pricing");
    expect(res.reply).toContain("info@breepsofbiz.com");
  });

  it("retains conversation context for follow-up questions", () => {
    const first = generateBotResponse("Explore Courses");
    expect(first.intent).toBe("courses_overview");

    const followUp = generateBotResponse("What are the fees?", first.context);
    expect(followUp.intent).toBe("pricing");
    expect(followUp.reply).toContain("Course fees and upcoming batch schedules");

    const more = generateBotResponse("tell me more", first.context);
    expect(more.intent).toBe("courses_overview");
  });

  it("tolerates common misspellings", () => {
    expect(generateBotResponse("websit developmnt").intent).toBe("web_development");
    expect(generateBotResponse("grafic desgn").intent).toBe("graphic_design");
    expect(generateBotResponse("corses").intent).toBe("courses_overview");
    expect(generateBotResponse("pricng").intent).toBe("pricing");
    expect(generateBotResponse("contct").intent).toBe("contact");
  });

  it("answers contact enquiries with verified details", () => {
    const res = generateBotResponse("How can I contact you to get started?");
    expect(res.intent).toBe("contact");
    expect(res.reply).toContain("info@breepsofbiz.com");
    expect(res.reply).toContain("+91 76588 77402");
  });

  it("handles unknown questions gracefully with smart fallback", () => {
    const res = generateBotResponse("Do you sell flight tickets to Mars?");
    expect(res.intent).toBe("fallback");
    expect(res.reply).toContain("don't have verified information");
    expect(res.reply).toContain("info@breepsofbiz.com");
  });
});

