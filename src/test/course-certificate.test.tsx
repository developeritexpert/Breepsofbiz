import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CourseCertificate } from "@/components/courses/CourseCertificate";
import { CourseHero } from "@/components/courses/CourseHero";
import { courses } from "@/data/courses";

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
    "@tanstack/react-router",
  );
  return {
    ...actual,
    Link: ({
      to,
      hash,
      children,
      ...rest
    }: {
      to?: string;
      hash?: string;
      children: React.ReactNode;
      [key: string]: unknown;
    }) => {
      const href = hash ? `${to || "#"}#${hash}` : to || "#";
      return (
        <a href={href} {...rest}>
          {children}
        </a>
      );
    },
  };
});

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

  it("renders dark CourseHero banner with h2 gradient heading and course-matched bottom-right artwork", () => {
    const devops = courses.find((c) => c.slug === "devops")!;
    const { container } = render(<CourseHero course={devops} />);

    const hero = container.querySelector("#course-hero");
    expect(hero?.className).toContain("bg-[#070d16]");

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.textContent).toContain("DevOps");
    expect(heading.querySelector(".text-gradient")).toBeTruthy();

    const artwork = screen.getByTestId("course-hero-artwork");
    expect(artwork.className).toContain("absolute");
    expect(artwork.className).toContain("bottom-0");
    expect(artwork.className).toContain("right-0");

    const img = screen.getByRole("img", { name: /DevOps course digital artwork/i });
    expect(img.getAttribute("src")).toBe("/images/courses/devops.jpg");
  });
});
