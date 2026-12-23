import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectGalleryItem } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Smooth crossfade screenshot slideshow with autoplay, hover pause,
 * prev/next controls, and pagination dots.
 */
export function ProjectScreenshotSlideshow({
  title,
  slides,
  onSlideAreaClick,
  intervalMs = 3800,
}: {
  title: string;
  slides: ProjectGalleryItem[];
  onSlideAreaClick?: () => void;
  intervalMs?: number;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
  }, [title, slides.length]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, slides.length, intervalMs]);

  const goPrev = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[activeIdx] ?? slides[0];

  return (
    <div
      className="relative h-full w-full select-none overflow-hidden bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onClick={onSlideAreaClick}
    >
      {/* Stacked Crossfade Images (zero layout shift) */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIdx;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={`${title} — ${slide.label}`}
            loading={idx === 0 ? "eager" : "lazy"}
            decoding="async"
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 block h-full w-full object-contain object-top transition-opacity duration-700 ease-out motion-reduce:transition-none",
              isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0",
            )}
          />
        );
      })}

      {/* Prev / Next Controls */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label={`Previous ${title} screenshot`}
            className="absolute left-2.5 top-1/2 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/55 text-white/90 backdrop-blur-xs transition-colors hover:bg-black/80 hover:text-white"
          >
            <ChevronLeft className="size-4" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label={`Next ${title} screenshot`}
            className="absolute right-2.5 top-1/2 z-20 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-white/20 bg-black/55 text-white/90 backdrop-blur-xs transition-colors hover:bg-black/80 hover:text-white"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Bottom Label + Pagination Dots */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2"
          >
            {currentSlide && (
              <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-xs">
                {currentSlide.label}
              </span>
            )}

            <div
              className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1.5 backdrop-blur-xs"
              role="tablist"
              aria-label={`${title} screenshots`}
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.label} screenshot`}
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                      isActive
                        ? "w-5 bg-[#5BC9DF]"
                        : "w-1.5 bg-white/45 hover:bg-white/80",
                    )}
                  />
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
