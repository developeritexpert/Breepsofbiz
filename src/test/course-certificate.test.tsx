import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CourseCertificate } from "@/components/courses/CourseCertificate";
import { courses } from "@/data/courses";

describe("CourseCertificate", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders certificate completion details, outcomes, skills, and preview specimen for a course", () => {
    const course = courses[0]!;
    render(<CourseCertificate course={course} />);

    expect(
      screen.getByRole("heading", {
        name: new RegExp(`Earn a verified ${course.title} certificate on completion`, "i"),
      }),
    ).toBeInTheDocument();

    expect(screen.getByText("Verified Credential ID")).toBeInTheDocument();
    expect(screen.getByText("Project & Assessment Backed")).toBeInTheDocument();
    expect(screen.getByText("LinkedIn & Portfolio Ready")).toBeInTheDocument();

    for (const skill of course.skills) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }
    for (const outcome of course.outcomes) {
      expect(screen.getByText(outcome)).toBeInTheDocument();
    }

    expect(screen.getByText("BSB-WD-2026")).toBeInTheDocument();
  });
});
