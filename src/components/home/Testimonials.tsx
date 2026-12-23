import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

const AUTOPLAY_INTERVAL_MS = 5500;

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    handleSelect();
    api.on("select", handleSelect);
    api.on("reInit", handleSelect);

    return () => {
      api.off("select", handleSelect);
      api.off("reInit", handleSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused) return;

    const timer = window.setInterval(() => {
      api.scrollNext();
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [api, paused]);

  const activeNum = String(current + 1).padStart(2, "0");
  const totalNum = String(testimonials.length).padStart(2, "0");

  return (
    <section
      id="testimonials"
      className="bg-[#F7F9FB] py-12 lg:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-x">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> Testimonials
        </span>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2>What our clients say</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Verified feedback from real client projects across web platforms, sales funnels, automation, and custom tools.
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="mr-2 font-mono text-xs font-semibold text-muted-foreground tabular-nums">
              {activeNum} / {totalNum}
            </span>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Previous testimonial"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-white text-navy transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Next testimonial"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-white text-navy transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: true }}
          className="mt-8 lg:mt-10"
          aria-label="Client testimonials slider"
        >
          <CarouselContent className="-ml-5 items-stretch">
            {testimonials.map((t, i) => {
              const num = String(i + 1).padStart(2, "0");
              return (
                <CarouselItem
                  key={t.id}
                  className="basis-full pl-5 lg:basis-1/2 min-[1200px]:basis-1/3"
                >
                  <figure className="flex h-full flex-col justify-between rounded-xl border border-border bg-white p-5 transition-colors hover:border-primary/40 lg:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {/* <Quote className="size-5 shrink-0 text-accent" aria-hidden="true" /> */}
                          <div className="flex items-center gap-0.5 text-[var(--color-accent-orange)]" aria-label="5 out of 5 stars">
                            {Array.from({ length: 5 }, (_, sIdx) => (
                              <Star key={sIdx} className="size-3.5 fill-current" aria-hidden="true" />
                            ))}
                          </div>
                        </div>

                        <span className="mobile-r10 rounded-full border border-border bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                          {num} · {t.stack}
                        </span>
                      </div>

                      <blockquote className="mt-5 text-[14px] leading-relaxed text-navy min-[576px]:text-[15px]">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                    </div>

                    <figcaption className="mt-6 border-t border-border pt-4">
                      <span className="block text-sm font-semibold leading-snug text-navy">
                        {t.project}
                      </span>
                      <span className="mt-1 block font-mono text-xs text-primary">
                        Verified Client Review · {t.stack}
                      </span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>

        {/* Bottom pagination dots + mobile prev/next */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Testimonial slides">
            {testimonials.map((t, idx) => {
              const isActive = idx === current;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Go to testimonial ${idx + 1}: ${t.project}`}
                  onClick={() => api?.scrollTo(idx)}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-300",
                    isActive
                      ? "w-6 bg-primary"
                      : "w-2 bg-border hover:bg-primary/45",
                  )}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 sm:hidden">
            <span className="mr-1 font-mono text-xs font-semibold text-muted-foreground tabular-nums">
              {activeNum} / {totalNum}
            </span>
            <button
              type="button"
              onClick={() => api?.scrollPrev()}
              aria-label="Previous testimonial"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-white text-navy hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => api?.scrollNext()}
              aria-label="Next testimonial"
              className="grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-white text-navy hover:border-primary hover:text-primary"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
