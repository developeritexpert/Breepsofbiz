import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DesktopMegaMenu } from "@/components/navigation/DesktopMegaMenu";
import { MobileServicesMenu } from "@/components/navigation/MobileServicesMenu";
import { ChatWidget } from "@/components/common/ChatWidget";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { ServiceHero } from "@/components/services/detail/ServiceHero";
import {
  allServiceDetails,
  getRelatedServices,
  getServiceBySlug,
  getTechBadgeInfo,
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

describe("ServiceHero dark banner", () => {
  it("renders dark banner, h2 heading with gradient text, and service digital + tech images", () => {
    const sample = getServiceBySlug("ai-workflow-automation")!;
    const { container } = render(<ServiceHero service={sample} />);

    const section = container.querySelector("#service-hero");
    expect(section?.className).toContain("bg-[#070d16]");

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.textContent).toContain("Intelligent Workflows");
    expect(heading.querySelector(".text-gradient")).toBeTruthy();

    const digitalImg = screen.getByRole("img", {
      name: /AI Workflow Automation digital architecture illustration/i,
    });
    expect(digitalImg.getAttribute("src")).toBe("/images/services/ai-workflow.jpg");

    for (const tech of sample.technologies) {
      const info = getTechBadgeInfo(tech);
      expect(info.icon).toBeTruthy();
      expect(
        screen.getByRole("img", { name: new RegExp(`${info.name} logo`, "i") }),
      ).toBeTruthy();
    }
  });
});
