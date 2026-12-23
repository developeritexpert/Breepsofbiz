import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  getProjectArchitectureConfig,
  projects,
  type Project,
} from "@/data/projects";
import { ProjectArchitectureStack } from "@/components/projects/ProjectArchitectureStack";

describe("Centralized Projects & Global Architecture Explorer", () => {
  it("retains only the 6 showcased projects and excludes removed dummy projects", () => {
    const ids = projects.map((p) => p.id);
    expect(ids).toEqual([
      "localio",
      "vertiqo-group",
      "beckn",
      "nicerx",
      "2adaddy",
      "mythology-tile",
    ]);

    for (const removedId of [
      "nova-commerce",
      "pulse-assist",
      "terra-studio",
      "metric-board",
      "bloom-growth",
      "docuflow",
      "learnly",
      "urban-eats",
    ]) {
      expect(ids).not.toContain(removedId);
    }
  });

  it("renders project-specific architecture and updates layer details on selection", () => {
    const nicerx = projects.find((p) => p.id === "nicerx")!;
    const config = getProjectArchitectureConfig(nicerx);

    render(<ProjectArchitectureStack config={config} />);

    expect(
      screen.getAllByText("NiceRx Telehealth Component Stack").length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("7-Layer Component Stack")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", {
        name: /^Layer 05: Interactive Calculators & Routing$/i,
      }),
    );

    expect(
      screen.getAllByRole("heading", { name: "Interactive Calculators & Routing" })
        .length,
    ).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("Height Range Slider")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Overview" }));
    expect(
      screen.getAllByText("NiceRx Telehealth Component Stack").length,
    ).toBeGreaterThanOrEqual(1);

    // Mobile accordion: tap row 05 to expand, then row 07 to switch (only one open at a time)
    const mobileRow05 = screen.getByRole("button", {
      name: /^05 Interactive Calculators & Routing$/i,
    });
    const mobileRow07 = screen.getByRole("button", {
      name: /^07 Responsive Patient Experience$/i,
    });

    expect(mobileRow05).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(mobileRow05);
    expect(mobileRow05).toHaveAttribute("aria-expanded", "true");
    expect(mobileRow07).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(mobileRow07);
    expect(mobileRow05).toHaveAttribute("aria-expanded", "false");
    expect(mobileRow07).toHaveAttribute("aria-expanded", "true");

    // Verify mobile rows are rendered in ascending numerical order (01 at top -> 07 at bottom)
    const mobileRowButtons = screen
      .getAllByRole("button")
      .filter((btn) => btn.hasAttribute("aria-expanded"));
    const mobileOrder = mobileRowButtons.map((btn) =>
      btn.textContent?.slice(0, 2),
    );
    expect(mobileOrder).toEqual(["01", "02", "03", "04", "05", "06", "07"]);
  });

  it("supports projects with a different number of architecture layers", () => {
    const customProject: Project = {
      id: "custom-4-layer",
      slug: "custom-4-layer",
      title: "Custom App",
      category: "Web Development",
      shortDescription: "Custom 4-stage web app.",
      description: "Custom 4-stage web app.",
      thumbnail: "/images/projects/localio-business-software.png",
      images: [],
      technologies: ["React", "TypeScript"],
      hue: "cyan",
      liveUrl: "https://example.com",
      projectOverview: {
        objective: "Test 4-layer dynamic fallback.",
        previewDomain: "example.com",
        highlights: ["Fast UI", "Modular design"],
        outcome: "Deployed cleanly.",
      },
      workflow: {
        architectureLayers: ["UI", "Logic", "Hosting"],
        steps: [
          { step: "01", title: "Scope", detail: "Define requirements.", artifact: "Spec" },
          { step: "02", title: "Design", detail: "Build UI.", artifact: "Figma" },
          { step: "03", title: "Build", detail: "Implement app.", artifact: "App" },
          { step: "04", title: "Launch", detail: "Deploy live.", artifact: "Live URL" },
        ],
      },
    };

    const config = getProjectArchitectureConfig(customProject);
    expect(config.layers).toHaveLength(4);

    render(<ProjectArchitectureStack config={config} />);
    expect(screen.getByText("4-Layer Component Stack")).toBeInTheDocument();
  });
});
