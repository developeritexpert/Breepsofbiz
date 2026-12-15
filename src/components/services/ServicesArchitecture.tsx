import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { services, type Service } from "@/data/services";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

/** Shared capability body used by both desktop expanded pillar and mobile vertical stack cards. */
function DisciplineDetailBody({ service }: { service: Service }) {
  return (
    <div className="flex flex-1 flex-col justify-between border-t border-border px-5 pb-6 pt-5 sm:px-6">
      <div>
        <p className="text-sm font-semibold text-navy sm:text-base">{service.short}</p>
        <p className="mt-2.5 max-w-2xl leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        {/* Connected Stroke Divider */}
        <div className="my-5" aria-hidden="true">
          <svg viewBox="0 0 400 8" className="h-2 w-full" preserveAspectRatio="none" fill="none">
            <path d="M 0 4 H 400" stroke="var(--color-light-gray)" strokeWidth="1.5" />
            <path
              pathLength={100}
              d="M 0 4 H 400"
              stroke="var(--color-primary-blue)"
              strokeWidth="2"
              className="stroke-flow"
            />
          </svg>
        </div>

        {/* Deliverables Grid */}
        <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Key Capabilities
        </span>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {service.features.map((feat) => (
            <li
              key={feat}
              className="flex items-center gap-2.5 rounded-none border border-border bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-navy"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Check className="size-3.5" />
              </span>
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Stack + CTA Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
        <div className="flex flex-wrap gap-1.5">
          {service.tech.map((t) => (
            <span
              key={t}
              className="rounded-none border border-border bg-white px-3 py-1 font-mono text-xs font-medium text-navy"
            >
              {t}
            </span>
          ))}
        </div>

        <CtaLink to="/contact">Start a Project</CtaLink>
      </div>
    </div>
  );
}

/**
 * Unique image-free 4-pillar discipline showcase for /services:
 * - Mobile (< lg): Clean vertical stack of full discipline cards
 * - Desktop / Tablet (lg+): Horizontal expanding 4-pillar workspace
 */
export function ServicesArchitecture() {
  const hash = useRouterState({ select: (s) => (s.location.hash ?? "").replace(/^#/, "") });
  const [activeId, setActiveId] = useState<string>(() => {
    const matched = services.find((s) => s.id === hash);
    return matched ? matched.id : services[0]!.id;
  });

  useEffect(() => {
    if (hash && services.some((s) => s.id === hash)) {
      setActiveId(hash);
    }
  }, [hash]);

  return (
    <section id="services" className="container-x overflow-x-clip bg-white pb-16 md:pb-20">
      {/* Editorial Section Header */}
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div>
          <h2>
            Services built around <TypingGradient text="your growth" />
          </h2>
        </div>
        <p className="max-w-xl leading-relaxed text-muted-foreground lg:justify-self-end">
          Four integrated capabilities delivered by one team—select any discipline below to expand its deliverables, tooling, and workflow.
        </p>
      </div>

      {/* Mobile (< lg): Vertical Stack Cards */}
      <div className="mt-8 flex flex-col gap-5 lg:hidden">
        {services.map((service) => {
          const Icon = service.icon;
          const isActive = service.id === activeId;

          return (
            <article
              key={service.id}
              onClick={() => setActiveId(service.id)}
              className={cn(
                "flex flex-col overflow-hidden rounded-none border bg-white transition-colors",
                isActive ? "border-primary" : "border-border",
              )}
            >
              <div className="flex flex-col items-start justify-between gap-3 p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-none border transition-colors",
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-[#F8FAFC] text-primary",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary tabular-nums">
                      {service.num} · Discipline
                    </span>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-navy sm:text-xl">
                      {service.title}
                    </h3>
                  </div>
                </div>

                <span className="shrink-0 whitespace-nowrap font-mono text-xs font-semibold text-muted-foreground tabular-nums">
                  {service.num} / 04
                </span>
              </div>

              <DisciplineDetailBody service={service} />
            </article>
          );
        })}
      </div>

      {/* Desktop / Tablet (lg+): Horizontal Expanding 4-Pillar Workspace */}
      <div className="mt-10 hidden lg:flex lg:flex-row lg:items-stretch lg:gap-4">
        {services.map((service) => {
          const Icon = service.icon;
          const isActive = service.id === activeId;

          return (
            <article
              key={service.id}
              id={service.id}
              className={cn(
                "scroll-mt-28 flex flex-col overflow-hidden rounded-none border transition-[flex,border-color,background-color] duration-500 ease-out",
                isActive
                  ? "border-primary bg-white lg:flex-[2.35]"
                  : "border-border bg-[#F8FAFC] hover:border-primary/45 lg:flex-[0.85]",
              )}
            >
              {/* Trigger / Pillar Header */}
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveId(service.id)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-3 p-6 text-left",
                  !isActive && "lg:h-full lg:flex-col lg:items-start lg:justify-between",
                )}
              >
                <div className={cn("flex items-center gap-3.5", !isActive && "lg:flex-col lg:items-start")}>
                  <span
                    className={cn(
                      "grid size-10 shrink-0 place-items-center rounded-none border transition-colors",
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-white text-primary",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>

                  <div className="min-w-0">
                    <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary tabular-nums">
                      {service.num} · Discipline
                    </span>
                    <h3
                      className={cn(
                        "mt-1 font-bold leading-snug text-navy",
                        isActive ? "text-xl sm:text-2xl" : "text-lg",
                      )}
                    >
                      {service.title}
                    </h3>
                    {!isActive && (
                      <span className="mt-2 hidden text-sm leading-relaxed text-muted-foreground lg:block">
                        {service.short}
                      </span>
                    )}
                  </div>
                </div>

                {/* <span
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-none border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em]",
                    isActive
                      ? "border-primary/30 bg-primary/10 text-primary"
                      : "border-border bg-white text-navy/75",
                  )}
                >
                  {isActive ? "Expanded" : "Open"}
                  <ArrowUpRight className={cn("size-3.5 transition-transform", isActive && "rotate-90")} />
                </span> */}
              </button>

              {isActive && <DisciplineDetailBody service={service} />}
            </article>
          );
        })}
      </div>
    </section>
  );
}
