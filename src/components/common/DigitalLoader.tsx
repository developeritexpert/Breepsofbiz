import { useEffect, useLayoutEffect, useState } from "react";
import logoImg from "@/assets/imgs/breep-sofbiz-logo-final-YNqyGGNOK8hQ0D3M.avif";

const MIN_DISPLAY_MS = 1100;
const MAX_RESOURCE_WAIT_MS = 750;
const LIFT_DURATION_MS = 780;
const SAFETY_TIMEOUT_MS = 3500;

let hasPlayedThisLoad = false;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface DigitalLoaderProps {
  /** Play once per full page load (client-side SPA route navigation won't replay it). */
  oncePerSession?: boolean;
}

/**
 * Full-screen digital preloader with centered brand logo and vertical lift-up exit reveal.
 */
export function DigitalLoader({ oncePerSession = true }: DigitalLoaderProps) {
  const [phase, setPhase] = useState<"loading" | "lifting" | "done">("loading");

  // Skip synchronously before paint if already played during this full page load
  useIsomorphicLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (oncePerSession && hasPlayedThisLoad) {
      setPhase("done");
    }
  }, [oncePerSession]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (oncePerSession && hasPlayedThisLoad) return;

    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const prevHtmlOverflow = htmlEl.style.overflow;
    const prevBodyOverflow = bodyEl.style.overflow;
    htmlEl.style.overflow = "hidden";
    bodyEl.style.overflow = "hidden";

    const restoreScroll = () => {
      htmlEl.style.overflow = prevHtmlOverflow;
      bodyEl.style.overflow = prevBodyOverflow;
    };

    let cancelled = false;
    let loadHandler: (() => void) | undefined;
    let waitTimer = 0;
    let liftTimer = 0;
    let doneTimer = 0;

    const finishLoader = () => {
      if (cancelled) return;
      if (oncePerSession) {
        hasPlayedThisLoad = true;
      }
      restoreScroll();
      setPhase("done");
    };

    // Fail-safe so slow resources or interrupted timers can never trap the page
    const safetyTimer = window.setTimeout(finishLoader, SAFETY_TIMEOUT_MS);

    const readyPromise = new Promise<void>((resolve) => {
      if (document.readyState === "complete") {
        resolve();
        return;
      }
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        if (loadHandler) {
          window.removeEventListener("load", loadHandler);
          loadHandler = undefined;
        }
        resolve();
      };
      loadHandler = done;
      window.addEventListener("load", done, { once: true });
      waitTimer = window.setTimeout(done, MAX_RESOURCE_WAIT_MS);
    });

    const minDisplayPromise = new Promise<void>((resolve) => {
      liftTimer = window.setTimeout(resolve, MIN_DISPLAY_MS);
    });

    void Promise.all([readyPromise, minDisplayPromise]).then(() => {
      if (cancelled) return;
      setPhase("lifting");
      doneTimer = window.setTimeout(finishLoader, LIFT_DURATION_MS + 40);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      window.clearTimeout(waitTimer);
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
      if (loadHandler) {
        window.removeEventListener("load", loadHandler);
      }
      restoreScroll();
    };
  }, [oncePerSession]);

  if (phase === "done") return null;

  const isLifting = phase === "lifting";

  return (
    <div
      aria-hidden="true"
      data-loader-phase={phase}
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#070d16] text-white select-none will-change-transform ${
        isLifting ? "pointer-events-none" : "pointer-events-auto"
      }`}
      style={{
        transform: isLifting ? "translate3d(0, -104%, 0)" : "translate3d(0, 0, 0)",
        transition: `transform ${LIFT_DURATION_MS}ms cubic-bezier(0.77, 0, 0.175, 1)`,
        boxShadow: isLifting ? "0 24px 70px -10px rgba(2, 8, 20, 0.9)" : "none",
      }}
    >
      {/* Digital Ambient Radial Glows & Dotted Blueprint Grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 52% at 50% 48%, rgba(56,158,194,0.2), transparent 68%), radial-gradient(40% 45% at 80% 80%, rgba(247,156,35,0.12), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Centered Digital Brand Stage */}
      <div
        className="relative z-10 flex w-full max-w-[248px] flex-col items-center px-4 transition-all duration-400 sm:max-w-[276px] sm:px-5 min-[992px]:max-w-[340px] min-[992px]:px-6"
        style={{
          opacity: isLifting ? 0 : 1,
          transform: isLifting ? "translate3d(0, -18px, 0) scale(0.98)" : "translate3d(0, 0, 0)",
        }}
      >
        {/* Digital Corner Framing + Brand Logo */}
        <div className="dl-logo-in relative flex items-center justify-center px-5 py-3.5 min-[992px]:px-7 min-[992px]:py-5">
          <span className="pointer-events-none absolute left-0 top-0 size-3 border-l-2 border-t-2 border-[#5BC9DF]/80" />
          <span className="pointer-events-none absolute right-0 top-0 size-3 border-r-2 border-t-2 border-[#5BC9DF]/80" />
          <span className="pointer-events-none absolute bottom-0 left-0 size-3 border-b-2 border-l-2 border-[#F79C23]/80" />
          <span className="pointer-events-none absolute bottom-0 right-0 size-3 border-b-2 border-r-2 border-[#F79C23]/80" />

          <img
            src={logoImg}
            alt="Breep Sofbiz"
            loading="eager"
            decoding="sync"
            className="relative z-10 h-9 w-auto object-contain sm:h-10 min-[992px]:h-14"
          />
        </div>

        {/* Sleek Digital Progress Track */}
        <div className="mt-5 w-full">
          <div className="relative h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="dl-bar-fill h-full w-full rounded-full"
              style={{
                background: "linear-gradient(90deg, #389EC2 0%, #5BC9DF 55%, #F79C23 100%)",
              }}
            />
            <div
              className="dl-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
              }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 whitespace-nowrap font-mono text-[8px] font-semibold uppercase tracking-[0.07em] text-white/60 sm:text-[9px] sm:tracking-[0.11em] min-[992px]:text-[10px] min-[992px]:tracking-[0.18em]">
            <span className="inline-flex items-center gap-1 sm:gap-1.5">
              <span className="size-1.5 animate-pulse rounded-full bg-[#5BC9DF]" />
              {isLifting ? "Launching" : "Initializing"}
            </span>
            <span className="text-[#5BC9DF]">Digital · AI · Studio</span>
          </div>
        </div>
      </div>

      {/* Glowing Bottom Shutter Edge visible as the Loader Lifts Up */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, #389EC2 30%, #5BC9DF 50%, #F79C23 72%, transparent 95%)",
          boxShadow: "0 0 22px 2px rgba(91, 201, 223, 0.45)",
        }}
      />
    </div>
  );
}
