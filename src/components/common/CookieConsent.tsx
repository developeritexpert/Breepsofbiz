import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie, ShieldCheck, X } from "lucide-react";

export const COOKIE_CONSENT_STORAGE_KEY = "breep-cookie-consent-v1";
export const COOKIE_CONSENT_TTL_MS = 4 * 60 * 60 * 1000; // Re-appear after 4 hours on active session

export type CookieConsentChoice = "accepted" | "essential" | "dismissed";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setVisible(true);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function saveChoice(choice: CookieConsentChoice) {
    const now = Date.now();
    try {
      window.localStorage.setItem(
        COOKIE_CONSENT_STORAGE_KEY,
        JSON.stringify({
          choice,
          savedAt: now,
          expiresAt: now + COOKIE_CONSENT_TTL_MS,
        }),
      );
    } catch {
      // Ignore storage quota or private-mode restrictions cleanly
    }

    setVisible(false);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setVisible(true);
      timerRef.current = null;
    }, COOKIE_CONSENT_TTL_MS);
  }

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Cookie preferences"
      aria-live="polite"
      className="fixed bottom-[84px] left-4 right-4 z-40 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-[400px]"
    >
      <div className="rounded-2xl border border-[#DDE3E9] bg-white/95 p-4 text-[#1D1E20] shadow-[0_20px_50px_-20px_rgba(13,20,26,0.28)] backdrop-blur-md max-[767px]:rounded-[12px] sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#389EC2]/12 text-[#389EC2]">
              <Cookie className="size-4.5" />
            </span>
            <div>
              <span className="block text-sm font-bold leading-snug text-[#0D141A]">
                Cookies &amp; Privacy
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#389EC2]">
                <ShieldCheck className="size-3" /> Your Preferences
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => saveChoice("dismissed")}
            aria-label="Close cookie banner"
            className="grid size-8 shrink-0 place-items-center rounded-lg text-[#56585E] transition-colors hover:bg-[#F8FAFB] hover:text-[#1D1E20]"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#56585E]">
          We use essential cookies to keep navigation smooth and optional
          analytics to improve your experience. Review our{" "}
          <Link
            to="/privacy-policy"
            className="font-semibold text-[#389EC2] underline-offset-2 hover:underline"
          >
            Privacy Policy
          </Link>
          .
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => saveChoice("accepted")}
            className="flex-1 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#0D141A] hover:bg-[#0D141A]"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={() => saveChoice("essential")}
            className="flex-1 rounded-[100px] border border-[#DDE3E9] bg-[#F8FAFB] px-4 py-2 text-xs font-semibold text-[#1D1E20] transition-colors hover:border-[#389EC2] hover:bg-white hover:text-[#389EC2]"
          >
            Essential Only
          </button>
        </div>
      </div>
    </aside>
  );
}
