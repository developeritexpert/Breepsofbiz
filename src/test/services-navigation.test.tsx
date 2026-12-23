import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DesktopCoursesMegaMenu } from "@/components/navigation/DesktopCoursesMegaMenu";
import { DesktopMegaMenu } from "@/components/navigation/DesktopMegaMenu";
import { MobileServicesMenu } from "@/components/navigation/MobileServicesMenu";
import { ChatWidget } from "@/components/common/ChatWidget";
import { Footer } from "@/components/common/Footer";
import { CoursesShowcase } from "@/components/courses/CoursesShowcase";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { ServiceAiRelation } from "@/components/services/detail/ServiceAiRelation";
import { ServiceCapabilities } from "@/components/services/detail/ServiceCapabilities";
import { ServiceCTA } from "@/components/services/detail/ServiceCTA";
import { ServiceFAQ } from "@/components/services/detail/ServiceFAQ";
import { ServiceHero } from "@/components/services/detail/ServiceHero";
import { ServiceIndustries } from "@/components/services/detail/ServiceIndustries";
import { ServiceIntro } from "@/components/services/detail/ServiceIntro";
import { ServiceTechnologies } from "@/components/services/detail/ServiceTechnologies";
import { ServiceWorkflowSection } from "@/components/services/detail/ServiceWorkflowSection";
import { serviceAiRelations } from "@/data/services/serviceAiRelations";
import {
  allServiceDetails,
  getRelatedServices,
  getServiceBySlug,
  serviceCategories,
} from "@/data/services/servicesIndex";
import { routeTree } from "@/routeTree.gen";

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
    "@tanstack/react-router",
  );
  return {
    ...actual,
    Link: ({
      to,
      params,
      hash,
      children,
      activeProps: _activeProps,
      activeOptions: _activeOptions,
      ...rest
    }: {
      to?: string;
      params?: { slug?: string };
      hash?: string;
      children: React.ReactNode;
      activeProps?: unknown;
      activeOptions?: unknown;
      [key: string]: unknown;
    }) => {
      const resolvedHref =
        typeof to === "string" && params?.slug
          ? to.replace("$slug", params.slug)
          : to || "#";
      const fullHref = hash ? `${resolvedHref}#${hash}` : resolvedHref;
      return (
        <a href={fullHref} {...rest}>
          {children}
        </a>
      );
    },
    useRouterState: ({ select }: { select: (s: { location: { pathname: string } }) => string }) =>
      select({ location: { pathname: "/" } }),
  };
});

describe("Services data integrity", () => {
  it("contains exactly 4 service categories and 31 unique services", () => {
    expect(serviceCategories.map((c) => c.name)).toEqual([
      "AI Solutions & Business Automation",
      "Website & Application Development",
      "Cloud, Software & Integration",
      "Digital Marketing & Online Growth",
    ]);

    expect(allServiceDetails).toHaveLength(31);

    const slugs = new Set(allServiceDetails.map((s) => s.slug));
    const ids = new Set(allServiceDetails.map((s) => s.id));
    expect(slugs.size).toBe(31);
    expect(ids.size).toBe(31);

    for (const service of allServiceDetails) {
      expect(service.seoTitle.length).toBeGreaterThan(10);
      expect(service.seoDescription.length).toBeGreaterThan(30);
      expect(service.capabilities.length).toBeGreaterThanOrEqual(4);
      expect(service.faqs.length).toBeGreaterThanOrEqual(4);
      expect(service.technologies.length).toBeGreaterThanOrEqual(4);
      expect(service.industries.length).toBeGreaterThanOrEqual(4);
      expect(getRelatedServices(service).length).toBeGreaterThanOrEqual(3);
      expect(getServiceBySlug(service.slug)?.title).toBe(service.title);
    }
  });
});

describe("Services routes", () => {
  it("does not expose /services index route and matches all 31 dynamic /services/$slug routes", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    const overviewMatches = router.matchRoutes("/services");
    expect(overviewMatches.at(-1)?.routeId).not.toBe("/services/");

    for (const service of allServiceDetails) {
      const detailMatches = router.matchRoutes(`/services/${service.slug}`);
      expect(detailMatches.at(-1)?.routeId).toBe("/services/$slug");
    }
  });
});

describe("DesktopMegaMenu", () => {
  it("opens on trigger interaction, switches categories, and closes on Escape", () => {
    render(
      <DesktopMegaMenu
        linkClass="nav-link"
        activeClass={{ className: "is-active" }}
      />,
    );

    const toggle = screen.getByRole("button", {
      name: /Toggle Services mega menu/i,
    });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByText("AI Workflow Automation")).toBeTruthy();
    expect(screen.getByText("Have a Project in Mind?")).toBeTruthy();

    const marketingBtn = screen.getByRole("tab", {
      name: /Digital Marketing & Online Growth/i,
    });
    fireEvent.click(marketingBtn);
    expect(screen.getByText("Search Engine Optimization (SEO)")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("MobileServicesMenu", () => {
  it("expands Services categories and opens individual service links", () => {
    const onNavigate = vi.fn();
    render(<MobileServicesMenu onNavigate={onNavigate} />);

    const expandServicesBtn = screen.getByRole("button", {
      name: /expand services categories/i,
    });
    fireEvent.click(expandServicesBtn);

    const webCatBtn = screen.getByRole("button", {
      name: /Website & Application Development/i,
    });
    fireEvent.click(webCatBtn);

    const saasLink = screen.getByRole("link", {
      name: /SaaS Platform Development/i,
    });
    expect(saasLink.getAttribute("href")).toBe(
      "/services/saas-platform-development",
    );

    fireEvent.click(saasLink);
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });
});

describe("ServicesShowcase tabination", () => {
  it("switches across all 4 menu service categories and links to individual service pages", () => {
    render(<ServicesShowcase />);

    // Default first tab (AI Solutions & Business Automation)
    const firstTab = screen.getByRole("tab", {
      name: /AI Solutions & Business Automation/i,
    });
    expect(firstTab.getAttribute("aria-selected")).toBe("true");
    expect(
      screen.getByText(serviceCategories[0]!.shortDescription),
    ).toBeTruthy();

    const workflowLink = screen.getByRole("link", {
      name: /AI Workflow Automation/i,
    });
    expect(workflowLink.getAttribute("href")).toBe(
      "/services/ai-workflow-automation",
    );

    // Switch to Cloud, Software & Integration tab
    const cloudTab = screen.getByRole("tab", {
      name: /Cloud, Software & Integration/i,
    });
    fireEvent.click(cloudTab);
    expect(cloudTab.getAttribute("aria-selected")).toBe("true");
    expect(cloudTab.className).toContain("bg-white");
    expect(cloudTab.className).toContain("border-[#389EC2]");
    expect(
      screen.getByText(serviceCategories[2]!.shortDescription),
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /Cloud Application Development/i }),
    ).toBeTruthy();
  });

  it("autoplays to the next tab cleanly over time", () => {
    vi.useFakeTimers();
    try {
      render(<ServicesShowcase />);

      const firstTab = screen.getByRole("tab", {
        name: /AI Solutions & Business Automation/i,
      });
      const secondTab = screen.getByRole("tab", {
        name: /Website & Application Development/i,
      });

      expect(firstTab.getAttribute("aria-selected")).toBe("true");

      act(() => {
        vi.advanceTimersByTime(4600);
      });

      expect(secondTab.getAttribute("aria-selected")).toBe("true");
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("ChatWidget mini AI robo", () => {
  it("cycles Orb -> Robo -> Raised Hand & Bubble -> Bubble exits -> Robo exits -> Orb and opens dialog", () => {
    vi.useFakeTimers();

    try {
      render(<ChatWidget />);

      const orb = screen.getByTestId("chat-orb-stage");
      const robo = screen.getByTestId("chat-robo-stage");
      const bubble = screen.getByTestId("chat-robo-bubble");
      const arm = screen.getByTestId("chat-robo-arm");

      // Phase 1: Orb visible, robo & bubble hidden
      expect(orb.style.opacity).toBe("1");
      expect(robo.style.opacity).toBe("0");
      expect(bubble.style.opacity).toBe("0");

      // Phase 2: Orb disappears, robo appears
      act(() => {
        vi.advanceTimersByTime(1600);
      });
      expect(orb.style.opacity).toBe("0");
      expect(robo.style.opacity).toBe("1");
      expect(bubble.style.opacity).toBe("0");

      // Phase 3: Robo raises hand and bubble appears
      act(() => {
        vi.advanceTimersByTime(450);
      });
      expect(robo.style.opacity).toBe("1");
      expect(bubble.style.opacity).toBe("1");
      expect(arm.style.transform).toContain("rotate(102deg)");

      // Clicking visible bubble opens dialog
      fireEvent.click(bubble);
      expect(
        screen.getByRole("dialog", { name: /Breep AI Assistant/i }),
      ).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("ServiceHero & detail sections", () => {
  it("renders full-width dark banner, h2 heading with gradient text, and bottom-right absolute service image", () => {
    const sample = getServiceBySlug("ecommerce-website-development")!;
    const { container } = render(<ServiceHero service={sample} />);

    const section = container.querySelector("#service-hero");
    expect(section?.className).toContain("bg-[#070d16]");

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.textContent).toContain("Fast Online Storefronts");
    expect(heading.querySelector(".text-gradient")).toBeTruthy();

    const artwork = screen.getByTestId("service-hero-artwork");
    expect(artwork.className).toContain("absolute");
    expect(artwork.className).toContain("bottom-0");
    expect(artwork.className).toContain("right-0");

    const digitalImg = screen.getByRole("img", {
      name: /E-commerce Website Development digital architecture illustration/i,
    });
    expect(digitalImg.getAttribute("src")).toBe("/images/services/web-commerce.jpg");
  });

  it("provides service-specific AI integration explanations for every single service", () => {
    for (const service of allServiceDetails) {
      expect(serviceAiRelations[service.slug]).toBeTruthy();
      expect(serviceAiRelations[service.slug]!.pillars).toHaveLength(3);
    }
  });

  it("renders Multi-Layer System Architecture intro, AI relation, technologies, animated workflow, transparent sectors/capabilities/FAQ, and simple contact redirect CTA", () => {
    const sample = getServiceBySlug("search-engine-optimization")!;
    const { container } = render(
      <>
        <ServiceIntro service={sample} />
        <ServiceCapabilities service={sample} />
        <ServiceAiRelation service={sample} />
        <ServiceTechnologies service={sample} />
        <ServiceWorkflowSection service={sample} />
        <ServiceIndustries service={sample} />
        <ServiceFAQ service={sample} />
        <ServiceCTA service={sample} />
      </>,
    );

    expect(screen.getByText(/01 · Service Introduction & Architecture/i)).toBeTruthy();
    expect(screen.getAllByText("What It Is").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("The Problem It Solves").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("Why Businesses Need It").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("How Breep Sofbiz Helps").length).toBeGreaterThanOrEqual(1);

    expect(screen.getByText(/SEO \+ AI Search/i)).toBeTruthy();
    expect(screen.getByText(/05 · Technologies We Use/i)).toBeTruthy();
    expect(screen.getByText(/06 · Animated Delivery Workflow/i)).toBeTruthy();
    expect(screen.getByText(/07 · Used in Sectors/i)).toBeTruthy();

    expect(container.querySelector("#what-we-offer")?.className).not.toContain("bg-[#F8FAFB]");
    expect(container.querySelector("#industries-served")?.className).not.toContain("bg-[#F8FAFB]");
    expect(container.querySelector("#service-faq")?.className).not.toContain("bg-[#F8FAFB]");
    expect(container.querySelector("#service-overview .min-\\[1600px\\]\\:grid-cols-4")).toBeTruthy();
    expect(container.querySelector("#animated-workflow .lg\\:grid-cols-3")).toBeTruthy();
    expect(container.querySelector("#animated-workflow .min-\\[1600px\\]\\:grid-cols-5")).toBeTruthy();

    const contactCta = screen.getByRole("link", {
      name: new RegExp(sample.cta.buttonLabel, "i"),
    });
    expect(contactCta.getAttribute("href")).toBe("/contact");
  });
});

describe("Footer layout", () => {
  it("renders 10 trending courses in one column with View Courses button and Get in touch last column", () => {
    render(<Footer />);

    const coursesCol = screen.getByTestId("footer-courses-list");
    expect(coursesCol.querySelectorAll("a")).toHaveLength(10);

    const viewCoursesBtn = screen.getByRole("link", { name: /View Courses/i });
    expect(viewCoursesBtn.getAttribute("href")).toBe("/courses");

    const contactCol = screen.getByTestId("footer-get-in-touch");
    expect(contactCol.textContent).toContain("Get in touch");
    expect(contactCol.textContent).toContain("info@breepsofbiz.com");
  });
});

describe("DesktopCoursesMegaMenu categorized layout", () => {
  it("fits within 100vh and divides courses into categories like Services", () => {
    render(
      <DesktopCoursesMegaMenu
        linkClass="nav-link"
        activeClass={{ className: "is-active" }}
        open={true}
      />,
    );

    const region = screen.getByRole("region", { name: /Courses menu/i });
    expect(region.innerHTML).toContain("max-h-[calc(100vh-88px)]");

    const aiTab = screen.getByRole("tab", { name: /AI & Data/i });
    expect(aiTab.getAttribute("aria-selected")).toBe("true");
    expect(aiTab.textContent).not.toMatch(/\d/);
    const grid = screen.getByTestId("desktop-courses-grid");
    expect(grid.className).toContain("sm:grid-cols-2");
    expect(grid.querySelectorAll("a")).toHaveLength(11);

    const devTab = screen.getByRole("tab", { name: /Development/i });
    fireEvent.click(devTab);
    expect(devTab.getAttribute("aria-selected")).toBe("true");
    expect(screen.getByTestId("desktop-courses-grid").querySelectorAll("a")).toHaveLength(7);
    expect(screen.getByText(/Backend Development with Python & FastAPI/i)).toBeTruthy();
  });
});

describe("CoursesShowcase 28-course track explorer", () => {
  it("renders live spotlight, student tracker bar, and groups all 28 courses cleanly by category", () => {
    window.localStorage.clear();
    render(<CoursesShowcase />);

    expect(screen.getByTestId("student-course-tracker-bar")).toBeTruthy();
    expect(screen.getByTestId("course-live-spotlight")).toBeTruthy();
    const matrix = screen.getByTestId("courses-grouped-matrix");
    expect(matrix.querySelectorAll("a[data-course-slug]")).toHaveLength(28);

    const modCheckbox = screen.getByRole("checkbox", { name: /Mark Web foundations complete/i });
    fireEvent.click(modCheckbox);
    expect(screen.getByTestId("student-course-tracker-bar").textContent).toContain(
      "1 of 28 tracks started",
    );

    const searchInput = screen.getByRole("searchbox", {
      name: /Search courses or skills/i,
    });
    fireEvent.change(searchInput, { target: { value: "FastAPI" } });

    const filteredGrid = screen.getByTestId("courses-filtered-grid");
    expect(filteredGrid.querySelectorAll("a[data-course-slug]")).toHaveLength(3);
    expect(
      screen.getByRole("link", { name: /Backend Development with Python & FastAPI/i }),
    ).toBeTruthy();
  });
});
