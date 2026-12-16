import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DigitalLoader } from "@/components/common/DigitalLoader";

describe("DigitalLoader", () => {
  beforeEach(() => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  });

  afterEach(() => {
    vi.useRealTimers();
    cleanup();
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  });

  it("renders centered logo, locks scroll, lifts upward on close, and unlocks scroll", async () => {
    vi.useFakeTimers();

    const { container } = render(<DigitalLoader />);
    const logo = screen.getByAltText("Breep Sofbiz");
    expect(logo).toBeInTheDocument();
    expect(document.documentElement.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).toBe("hidden");

    const overlay = container.firstChild as HTMLElement;
    expect(overlay).toHaveAttribute("data-loader-phase", "loading");
    expect(overlay.style.transform).toBe("translate3d(0, 0, 0)");

    // Advance past MIN_DISPLAY_MS (1100ms) -> transitions into lifting phase
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1150);
    });

    expect(overlay).toHaveAttribute("data-loader-phase", "lifting");
    expect(overlay.style.transform).toBe("translate3d(0, -104%, 0)");

    // Advance past LIFT_DURATION_MS + buffer (820ms) -> unmounts and restores scroll
    await act(async () => {
      await vi.advanceTimersByTimeAsync(850);
    });

    expect(container.firstChild).toBeNull();
    expect(document.documentElement.style.overflow).toBe("");
    expect(document.body.style.overflow).toBe("");
  });

  it("plays once per full page session and skips subsequent mounts in the same session", () => {
    const second = render(<DigitalLoader />);
    expect(second.container.firstChild).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });
});
