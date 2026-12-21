import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { serviceCategories } from "@/data/services/servicesIndex";
import type { ServiceCategoryId } from "@/data/services/types";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 4500;

const toneAccent: Record<string, string> = {
  blue: "bg-[var(--color-primary-blue)]",
  orange: "bg-[var(--color-accent-orange)]",
  cyan: "bg-[var(--color-light-cyan)]",
};

export function ServicesShowcase() {
  const [activeId, setActiveId] = useState<ServiceCategoryId>(
    serviceCategories[0]?.id ?? "ai",
  );
  const [paused, setPaused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const activeIndex = Math.max(
    0,
    serviceCategories.findIndex((cat) => cat.id === activeId),
  );
  const activeCategory = serviceCategories[activeIndex] ?? serviceCategories[0];

  useEffect(() => {
    if (paused || serviceCategories.length <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const current = serviceCategories.findIndex((c) => c.id === prev);
        const next = (current + 1) % serviceCategories.length;
        return serviceCategories[next]?.id ?? prev;
      });
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, activeId]);

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const total = serviceCategories.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      nextIdx = (idx + 1) % total;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      nextIdx = (idx - 1 + total) % total;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = total - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      const target = serviceCategories[nextIdx];
      if (target) {
        setActiveId(target.id);
        document.getElementById(`home-service-tab-${target.id}`)?.focus();
      }
    }
  };

  if (!activeCategory) return null;

  const ActiveIcon = activeCategory.icon;

  return (
    <section id="services" className="py-12 lg:py-24">
      <div className="container-x">
        {/* Centered section header */}
        <div className="mx-auto max-w-2xl text-center min-[1600px]:max-w-5xl">
          <h2>
            Services built around <TypingGradient text="your growth" />
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Four specialized practices delivered by one integrated team — across
            AI automation, web &amp; app engineering, cloud software integrations,
            and measurable digital growth.
          </p>
        </div>

        <div
          ref={wrapperRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(e) => {
            if (!wrapperRef.current?.contains(e.relatedTarget as Node | null)) {
              setPaused(false);
            }
          }}
        >
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="mt-10 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 md:mt-12"
          >
            {serviceCategories.map((category, idx) => {
              const Icon = category.icon;
              const isSelected = category.id === activeCategory.id;

              return (
                <button
                  key={category.id}
                  id={`home-service-tab-${category.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`home-service-panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={cn(
                    "group flex min-h-[68px] w-full cursor-pointer items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#389EC2]",
                    isSelected
                      ? "border-[#389EC2] bg-white text-navy shadow-none"
                      : "border-border bg-[#F8FAFB] text-navy shadow-none hover:border-[#389EC2]/45 hover:bg-white",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-[8px] border transition-colors",
                      isSelected
                        ? "border-[#389EC2]/30 bg-[#389EC2]/10 text-[#389EC2]"
                        : "border-border bg-white text-primary group-hover:border-[#389EC2]/30",
                    )}
                  >
                    <Icon className="size-4.5" />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug text-navy">
                      {category.name}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Tab Panel */}
          <div
            id={`home-service-panel-${activeCategory.id}`}
            role="tabpanel"
            aria-labelledby={`home-service-tab-${activeCategory.id}`}
            className="mt-5 rounded-[12px] border border-border bg-white shadow-none"
          >
            {/* Panel header strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-7">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    toneAccent[activeCategory.tone] ?? "bg-primary",
                  )}
                />
                <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                  {activeCategory.num}
                </span>
                <span className="text-sm font-bold text-navy sm:text-base">
                  {activeCategory.name}
                </span>
              </div>
              <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                {activeCategory.num} / 04 · {activeCategory.services.length}{" "}
                Services
              </span>
            </div>

            {/* Panel content */}
            <div
              key={activeCategory.id}
              className="grid items-start gap-8 p-5 sm:p-7 md:p-9 min-[992px]:grid-cols-[0.95fr_1.05fr]"
            >
              <div>
                <div className="inline-flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-[#F8FAFB] text-primary">
                    <ActiveIcon className="size-5" />
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    {activeCategory.shortTitle}
                  </span>
                </div>

                <h4 className="mt-4 font-semibold text-navy max-[767px]:!text-[20px]">
                  {activeCategory.name}
                </h4>

                <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {activeCategory.shortDescription}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <CtaLink
                    to="/services/$slug"
                    params={{ slug: activeCategory.services[0]!.slug }}
                    className="w-full justify-between sm:w-auto"
                  >
                    Explore {activeCategory.shortTitle}
                  </CtaLink>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#389EC2] transition-colors hover:text-navy"
                  >
                    Discuss a project
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>

              <div>
                <span className="mb-3 block font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Included Services ({activeCategory.services.length})
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {activeCategory.services.map((service) => (
                    <Link
                      key={service.slug}
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                      className="group flex min-h-[48px] items-center justify-between gap-2.5 rounded-[10px] border border-border bg-[#F8FAFB] px-3.5 py-2.5 text-sm font-medium text-navy transition-colors hover:border-[#389EC2]/50 hover:bg-white hover:text-[#389EC2]"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                          <Check className="size-3" />
                        </span>
                        <span className="leading-snug">{service.title}</span>
                      </span>
                      <ArrowRight className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#389EC2]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
