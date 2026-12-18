import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DesktopMegaMenu } from "@/components/navigation/DesktopMegaMenu";
import { MobileServicesMenu } from "@/components/navigation/MobileServicesMenu";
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
  it("matches /services and all 31 dynamic /services/$slug routes", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });

    const overviewMatches = router.matchRoutes("/services");
    expect(overviewMatches.at(-1)?.routeId).not.toBe(rootRouteId);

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
