import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/**
 * Registers GSAP ScrollTrigger once on the client and applies clean,
 * reduced-motion-safe reveal and stagger animations inside a container ref.
 * - Elements marked `[data-gsap-reveal]` animate into view smoothly on scroll.
 * - Groups marked `[data-gsap-stagger]` stagger their `[data-gsap-item]` children.
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(depsKey?: string) {
  const containerRef = useRef<T>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === "undefined") return;

    const reducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    if (!registered) {
      gsap.registerPlugin(ScrollTrigger);
      registered = true;
    }

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]", root);
      revealEls.forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });

      const staggerGroups = gsap.utils.toArray<HTMLElement>("[data-gsap-stagger]", root);
      staggerGroups.forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>("[data-gsap-item]", group);
        if (items.length === 0) return;

        gsap.from(items, {
          y: 18,
          opacity: 0,
          duration: 0.52,
          stagger: 0.065,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, [depsKey]);

  return containerRef;
}
