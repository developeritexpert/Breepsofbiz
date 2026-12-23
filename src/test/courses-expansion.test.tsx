import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { courses, getCourseDetail } from "@/data/courses";
import { CourseCurriculumSection } from "@/components/courses/CourseCurriculumSection";
import { CourseFaqSection } from "@/components/courses/CourseFaqSection";
import { CourseLearningWorkflow } from "@/components/courses/CourseLearningWorkflow";
import { CourseStudentTracker } from "@/components/courses/CourseStudentTracker";

describe("Expanded Course Catalog & Course Detail Sections", () => {
  it("contains all 28 courses (11 original + 17 advanced) with unique slugs", () => {
    expect(courses).toHaveLength(28);
    const slugs = new Set(courses.map((c) => c.slug));
    expect(slugs.size).toBe(28);

    for (const slug of [
      "web-development",
      "generative-ai-llm-development",
      "ai-agent-development",
      "full-stack-nextjs",
      "backend-python-fastapi",
      "cybersecurity-ethical-hacking",
      "business-intelligence",
      "ai-powered-content-creation",
    ]) {
      expect(slugs.has(slug)).toBe(true);
    }
  });

  it("provides course-specific learning workflow, curriculum, projects, careers, and FAQs for every course", () => {
    for (const course of courses) {
      const detail = getCourseDetail(course);
      expect(detail.overviewDetails.whyImportant.length).toBeGreaterThan(20);
      expect(detail.learnItems.length).toBeGreaterThanOrEqual(4);
      expect(detail.detailedModules.length).toBeGreaterThanOrEqual(5);
      expect(detail.learningWorkflow.length).toBeGreaterThanOrEqual(6);
      expect(detail.projects.length).toBe(3);
      expect(detail.careers.roles.length).toBeGreaterThanOrEqual(3);
      expect(detail.faqs.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("renders interactive CourseLearningWorkflow, CourseCurriculumSection, and CourseFaqSection", () => {
    const agentCourse = courses.find((c) => c.slug === "ai-agent-development")!;
    const detail = getCourseDetail(agentCourse);

    render(
      <>
        <CourseCurriculumSection modules={detail.detailedModules} />
        <CourseLearningWorkflow
          courseTitle={agentCourse.title}
          stages={detail.learningWorkflow}
        />
        <CourseFaqSection
          courseTitle={agentCourse.title}
          faqs={detail.faqs}
        />
      </>,
    );

    expect(
      screen.getByText(/How AI Agent Development Progresses from Foundations to Launch/i),
    ).toBeInTheDocument();

    const stage04 = screen.getByRole("button", { name: /STAGE 04/i });
    fireEvent.click(stage04);
    expect(screen.getByText(/Active Stage 04 · Agent Architecture/i)).toBeInTheDocument();

    const faqBtn = screen.getByRole("button", {
      name: /Are programming fundamentals required\?/i,
    });
    fireEvent.click(faqBtn);
    expect(faqBtn).toHaveAttribute("aria-expanded", "true");
  }, 15000);

  it("tracks student module & project completion interactively with CourseStudentTracker", () => {
    window.localStorage.clear();
    const course = courses.find((c) => c.slug === "web-development")!;
    const detail = getCourseDetail(course);

    render(<CourseStudentTracker course={course} details={detail} />);

    const tracker = screen.getByTestId("course-student-tracker");
    expect(tracker.textContent).toContain("Not Started");
    expect(tracker.textContent).toContain("0%");

    const firstModuleBox = screen.getByRole("checkbox", { name: /MODULE 01/i });
    fireEvent.click(firstModuleBox);
    expect(firstModuleBox).toHaveAttribute("aria-checked", "true");
    expect(tracker.textContent).toContain("In Progress");

    const markAllBtn = screen.getByRole("button", { name: /Mark All Complete/i });
    fireEvent.click(markAllBtn);
    expect(tracker.textContent).toContain("100%");
    expect(tracker.textContent).toContain("Certificate Ready");

    const resetBtn = screen.getByRole("button", { name: /Reset/i });
    fireEvent.click(resetBtn);
    expect(tracker.textContent).toContain("0%");
  });
});
