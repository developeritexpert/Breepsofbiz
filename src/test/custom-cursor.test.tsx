import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CustomCursor } from "@/components/common/CustomCursor";

function mockMatchMedia(matches: boolean) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

describe("CustomCursor", () => {
  afterEach(() => {
    cleanup();
    document.documentElement.classList.remove("has-custom-cursor");
    vi.restoreAllMocks();
  });

  it("renders dot, outer circle, and spawns expanding fading trail circles on movement", () => {
    mockMatchMedia(true);

    const { unmount } = render(
      <div>
        <button type="button">Explore</button>
        <CustomCursor />
      </div>,
    );

    const overlay = screen.getByTestId("custom-spiral-cursor");
    expect(overlay).toBeInTheDocument();
    expect(screen.getByTestId("custom-cursor-dot")).toBeInTheDocument();
    expect(screen.getByTestId("custom-cursor-ring")).toBeInTheDocument();
    expect(overlay.querySelectorAll("[data-cursor-trail='circle']").length).toBeGreaterThan(0);

    act(() => {
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 160, clientY: 220, bubbles: true }),
      );
      fireEvent(
        window,
        new MouseEvent("pointermove", { clientX: 210, clientY: 250, bubbles: true }),
      );
    });

    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(true);

    const ringInner = screen.getByTestId("custom-cursor-ring").firstChild as HTMLElement;
    expect(ringInner.style.transform).toBe("scale(1)");

    // Hovering an interactive button scales the outer circle up
    const btn = screen.getByRole("button", { name: "Explore" });
    act(() => {
      fireEvent(
        btn,
        new MouseEvent("pointermove", { clientX: 230, clientY: 260, bubbles: true }),
      );
    });

    expect(ringInner.style.transform).toBe("scale(1.35)");

    unmount();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });

  it("does not render on coarse-pointer mobile/touch devices", () => {
    mockMatchMedia(false);

    render(<CustomCursor />);
    expect(screen.queryByTestId("custom-spiral-cursor")).toBeNull();
    expect(document.documentElement.classList.contains("has-custom-cursor")).toBe(false);
  });
});
