import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  COOKIE_CONSENT_STORAGE_KEY,
  COOKIE_CONSENT_TTL_MS,
  CookieConsent,
} from "@/components/common/CookieConsent";

vi.mock("@tanstack/react-router", async () => {
  const actual = await vi.importActual<typeof import("@tanstack/react-router")>(
    "@tanstack/react-router",
  );
  return {
    ...actual,
    Link: ({
      to,
      children,
      ...rest
    }: {
      to?: string;
      children: React.ReactNode;
      [key: string]: unknown;
    }) => (
      <a href={to || "#"} {...rest}>
        {children}
      </a>
    ),
  };
});

describe("CookieConsent", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("appears on every mount/reload, hides on accept, and reappears after 4 hours in an active session", () => {
    vi.useFakeTimers();

    try {
      const { unmount } = render(<CookieConsent />);

      expect(
        screen.getByRole("dialog", { name: /Cookie preferences/i }),
      ).toBeTruthy();

      fireEvent.click(screen.getByRole("button", { name: /Accept All/i }));

      expect(
        screen.queryByRole("dialog", { name: /Cookie preferences/i }),
      ).toBeNull();
      expect(
        window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY),
      ).toBeTruthy();

      // Advance 4 hours -> reappears automatically in same session
      act(() => {
        vi.advanceTimersByTime(COOKIE_CONSENT_TTL_MS + 10);
      });
      expect(
        screen.getByRole("dialog", { name: /Cookie preferences/i }),
      ).toBeTruthy();

      // Dismiss again, unmount (simulating page reload), and remount -> appears on reload
      fireEvent.click(screen.getByRole("button", { name: /Essential Only/i }));
      expect(
        screen.queryByRole("dialog", { name: /Cookie preferences/i }),
      ).toBeNull();
      unmount();

      render(<CookieConsent />);
      expect(
        screen.getByRole("dialog", { name: /Cookie preferences/i }),
      ).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
