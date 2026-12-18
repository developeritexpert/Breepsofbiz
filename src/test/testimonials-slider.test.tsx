import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Testimonials } from "@/components/home/Testimonials";
import { testimonials } from "@/data/testimonials";

describe("Testimonials slider", () => {
  beforeEach(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });

    if (typeof window.IntersectionObserver === "undefined") {
      class MockIntersectionObserver {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
      vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    }

    if (typeof window.ResizeObserver === "undefined") {
      class MockResizeObserver {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
      vi.stubGlobal("ResizeObserver", MockResizeObserver);
    }
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders all 10 client testimonials inside an accessible carousel slider", () => {
    render(<Testimonials />);

    expect(
      screen.getByRole("heading", { name: /what our clients say/i }),
    ).toBeInTheDocument();

    expect(testimonials).toHaveLength(10);
    for (const item of testimonials) {
      expect(screen.getByText(item.project)).toBeInTheDocument();
    }

    expect(
      screen.getByText(/Amazing and professional service/i),
    ).toBeInTheDocument();
    for (const item of testimonials) {
      expect(item.quote).not.toMatch(/\b(he|him|his|she|her|hers)\b/i);
    }
    expect(
      screen.getAllByRole("button", { name: /previous testimonial/i }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("button", { name: /next testimonial/i }).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByRole("tab")).toHaveLength(10);
  });
});
