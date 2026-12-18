import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
  serviceCategories,
  type ServiceCategoryEntry,
} from "@/data/services/servicesIndex";
import type { ServiceCategoryId } from "@/data/services/types";
import { cn } from "@/lib/utils";

const cardStyles: Record<
  ServiceCategoryId,
  {
    wrapper: string;
    badge: string;
    iconBox: string;
    accentLine: string;
    dark?: boolean;
  }
> = {
  ai: {
    wrapper: "xl:col-span-7 bg-[#0D141A] text-white border-[#0D141A]",
    badge: "border-[#5BC9DF]/30 bg-[#5BC9DF]/10 text-[#5BC9DF]",
    iconBox: "bg-[#5BC9DF]/15 text-[#5BC9DF]",
    accentLine: "border-white/10",
    dark: true,
  },
  web: {
    wrapper: "xl:col-span-5 bg-white text-[#1D1E20] border-[#DDE3E9]",
    badge: "border-[#389EC2]/25 bg-[#389EC2]/10 text-[#389EC2]",
    iconBox: "bg-[#389EC2]/10 text-[#389EC2]",
    accentLine: "border-[#DDE3E9]",
  },
  cloud: {
    wrapper: "xl:col-span-5 bg-[#F8FAFB] text-[#1D1E20] border-[#DDE3E9]",
    badge: "border-[#389EC2]/25 bg-white text-[#1D1E20]",
    iconBox: "bg-[#389EC2]/12 text-[#389EC2]",
    accentLine: "border-[#DDE3E9]",
  },
  marketing: {
    wrapper: "xl:col-span-7 bg-white text-[#1D1E20] border-[#DDE3E9]",
    badge: "border-[#F79C23]/30 bg-[#F79C23]/12 text-[#C97308]",
    iconBox: "bg-[#F79C23]/12 text-[#F79C23]",
    accentLine: "border-[#DDE3E9]",
  },
};

export function ServiceCategoriesSection() {
  const [selectedCategory, setSelectedCategory] = useState<
    ServiceCategoryId | "all"
  >("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const visibleCategories: ServiceCategoryEntry[] =
    selectedCategory === "all"
      ? serviceCategories
      : serviceCategories.filter((cat) => cat.id === selectedCategory);

  const toggleExpand = (id: ServiceCategoryId) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="service-categories"
      className="container-x border-b border-border/70 bg-white py-16 md:py-24"
    >
      <div
        data-gsap-reveal
        className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            01 · Service Categories
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            Four specialized practices built to work together.
          </h2>
          <p className="mt-3 text-[#56585E]">
            Explore our 31 capabilities across AI automation, web &amp; mobile
            engineering, cloud software integrations, and measurable digital
            marketing.
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          role="tablist"
          aria-label="Filter service categories"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
              selectedCategory === "all"
                ? "border-[#0D141A] bg-[#0D141A] text-white"
                : "border-[#DDE3E9] bg-[#F8FAFB] text-[#56585E] hover:border-[#389EC2] hover:text-[#1D1E20]",
            )}
          >
            All Categories (4)
          </button>
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                "min-h-[40px] rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                selectedCategory === cat.id
                  ? "border-[#389EC2] bg-[#389EC2] text-white"
                  : "border-[#DDE3E9] bg-[#F8FAFB] text-[#56585E] hover:border-[#389EC2] hover:text-[#1D1E20]",
              )}
            >
              {cat.shortTitle}
            </button>
          ))}
        </div>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-6 xl:grid-cols-12"
      >
        {visibleCategories.map((category) => {
          const style = cardStyles[category.id];
          const Icon = category.icon;
          const isExpanded =
            selectedCategory === category.id || Boolean(expandedCards[category.id]);
          const shownServices = isExpanded
            ? category.services
            : category.services.slice(0, 5);
          const remainingCount = category.services.length - shownServices.length;

          return (
            <article
              key={category.id}
              id={category.anchorId}
              data-gsap-item
              className={cn(
                "relative flex min-w-0 flex-col justify-between rounded-2xl border p-6 transition-shadow duration-200 hover:shadow-soft max-[767px]:rounded-[12px] sm:p-8",
                style.wrapper,
                selectedCategory !== "all" && "xl:col-span-12",
              )}
            >
              {/* Preserve legacy hash targets (#ai-integration, #web-designing, #web-development, #digital-marketing) */}
              {category.legacyHashIds.map((legacyId) => (
                <span
                  key={legacyId}
                  id={legacyId}
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-0 h-0 w-0"
                />
              ))}

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-xl",
                        style.iconBox,
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em]",
                        style.badge,
                      )}
                    >
                      Category {category.num} · {category.services.length}{" "}
                      Services
                    </span>
                  </div>
                </div>

                <h3
                  className={cn(
                    "mt-5 font-semibold max-[767px]:!text-[20px]",
                    style.dark ? "!text-white" : "text-[#1D1E20]",
                  )}
                >
                  {category.name}
                </h3>

                <p
                  className={cn(
                    "mt-2.5 max-w-2xl text-sm leading-relaxed",
                    style.dark ? "text-white/75" : "text-[#56585E]",
                  )}
                >
                  {category.shortDescription}
                </p>

                <div
                  className={cn(
                    "mt-6 grid gap-2 border-t pt-5 sm:grid-cols-2",
                    style.accentLine,
                  )}
                >
                  {shownServices.map((service) => (
                    <Link
                      key={service.slug}
                      to="/services/$slug"
                      params={{ slug: service.slug }}
                      className={cn(
                        "group flex min-h-[42px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-all",
                        style.dark
                          ? "border-white/10 bg-white/[0.04] text-white/90 hover:border-[#5BC9DF]/60 hover:bg-white/[0.08] hover:text-[#5BC9DF]"
                          : "border-[#DDE3E9]/80 bg-[#F8FAFB] text-[#1D1E20] hover:border-[#389EC2]/50 hover:bg-white hover:text-[#389EC2]",
                      )}
                    >
                      <span className="truncate">{service.title}</span>
                      <ArrowRight className="size-3.5 shrink-0 opacity-60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  "mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5",
                  style.accentLine,
                )}
              >
                {remainingCount > 0 || (expandedCards[category.id] && selectedCategory === "all") ? (
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    className={cn(
                      "inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold transition-colors",
                      style.dark
                        ? "text-[#5BC9DF] hover:text-white"
                        : "text-[#389EC2] hover:text-[#1D1E20]",
                    )}
                  >
                    {isExpanded
                      ? "Show fewer services"
                      : `Explore Category (+${remainingCount} more)`}
                    <ArrowUpRight className="size-3.5" />
                  </button>
                ) : category.services[0] ? (
                  <Link
                    to="/services/$slug"
                    params={{ slug: category.services[0].slug }}
                    className={cn(
                      "inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold transition-colors",
                      style.dark
                        ? "text-[#5BC9DF] hover:text-white"
                        : "text-[#389EC2] hover:text-[#1D1E20]",
                    )}
                  >
                    Explore Category
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                ) : null}

                <Link
                  to="/contact"
                  className={cn(
                    "text-xs font-semibold underline-offset-4 hover:underline",
                    style.dark ? "text-white/70" : "text-[#56585E]",
                  )}
                >
                  Request consultation
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
