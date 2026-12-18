import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Layers } from "lucide-react";
import { serviceCategories } from "@/data/services/servicesIndex";
import { cn } from "@/lib/utils";

interface DesktopMegaMenuProps {
  linkClass: string;
  activeClass: { className: string };
}

/**
 * Interactive desktop mega menu for Services:
 * - Left sidebar with all 4 categories (icon, title, short description)
 * - Right grid showing all services for the active category + overview link & Let's Talk CTA
 * - Safe hover bridge, click toggle, Escape, outside click, and route-change close
 */
export function DesktopMegaMenu({ linkClass, activeClass }: DesktopMegaMenuProps) {
  const [open, setOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(serviceCategories[0]!.id);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isServicesRoute = pathname === "/services" || pathname.startsWith("/services/");
  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) ?? serviceCategories[0]!;

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleOpen = () => {
    clearCloseTimer();
    setOpen(true);
  };

  const handleScheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 150);
  };

  // Close on navigation change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape and outside click
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      const target = e.target;
      if (
        containerRef.current &&
        target instanceof Node &&
        !containerRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleScheduleClose}
    >
      <div className="inline-flex items-center">
        <Link
          to="/services"
          className={cn(linkClass, "inline-flex items-center gap-1 pr-1.5")}
          activeProps={activeClass}
          onClick={() => setOpen(false)}
        >
          <span>Services</span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-label="Toggle Services mega menu"
          onClick={() => setOpen((prev) => !prev)}
          onFocus={handleOpen}
          className={cn(
            "inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isServicesRoute
              ? activeClass.className
              : linkClass.includes("text-white")
                ? "text-white/80 hover:text-white"
                : "text-foreground/75 hover:text-foreground",
          )}
        >
          <ChevronDown
            className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      {/* Centered Mega Menu Panel anchored safely inside viewport */}
      <div
        role="region"
        aria-label="Services menu"
        onMouseEnter={handleOpen}
        onMouseLeave={handleScheduleClose}
        className={cn(
          "fixed inset-x-0 top-[68px] z-50 transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1.5 opacity-0",
        )}
      >
        {/* Transparent hover bridge so moving diagonally never closes menu */}
        <div className="mx-auto h-3 w-full max-w-[1040px]" />

        <div className="container-x">
          <div className="mx-auto max-w-[1060px] overflow-hidden rounded-2xl border border-border bg-white text-foreground shadow-[0_24px_70px_-24px_rgba(13,20,26,0.28)]">
            <div className="grid grid-cols-[0.9fr_1.35fr]">
              {/* Left Sidebar: 4 Main Categories */}
              <div className="border-r border-border bg-[#F8FAFB] p-4">
                <div className="mb-2.5 flex items-center justify-between px-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                    Service Categories
                  </span>
                  <span className="font-mono text-[11px] font-medium text-primary">
                    04 Tracks
                  </span>
                </div>

                <div className="space-y-1.5" role="tablist" aria-label="Service categories">
                  {serviceCategories.map((cat) => {
                    const Icon = cat.icon;
                    const isActive = cat.id === activeCategory.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveCategoryId(cat.id)}
                        onFocus={() => setActiveCategoryId(cat.id)}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={cn(
                          "group flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          isActive
                            ? "border-primary/35 bg-white shadow-xs"
                            : "border-transparent bg-transparent hover:border-border/80 hover:bg-white/70",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border transition-colors",
                            isActive
                              ? "border-primary/25 bg-primary text-white"
                              : "border-border bg-white text-primary",
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "text-sm font-semibold leading-snug",
                                isActive ? "text-navy" : "text-foreground/85",
                              )}
                            >
                              {cat.name}
                            </span>
                            <ArrowRight
                              className={cn(
                                "size-3.5 shrink-0 transition-transform duration-150",
                                isActive
                                  ? "translate-x-0.5 text-primary"
                                  : "text-muted-foreground/60 opacity-0 group-hover:opacity-100",
                              )}
                            />
                          </span>
                          <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                            {cat.shortDescription}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Content: Selected Category Services + Bottom CTA */}
              <div className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3.5">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                        Category {activeCategory.num} · {activeCategory.services.length} Services
                      </span>
                      <h3 className="mt-0.5 text-base font-bold text-navy">
                        {activeCategory.name}
                      </h3>
                    </div>

                    <Link
                      to="/services"
                      onClick={() => setOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-[#F8FAFB] px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-primary hover:text-primary"
                    >
                      <Layers className="size-3.5 text-primary" />
                      All Services Overview
                    </Link>
                  </div>

                  {/* Smooth Category Switch Service Grid */}
                  <div
                    key={activeCategory.id}
                    className="animate-in fade-in-0 duration-200 mt-4 grid grid-cols-2 gap-2"
                  >
                    {activeCategory.services.map((service) => (
                      <Link
                        key={service.slug}
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        onClick={() => setOpen(false)}
                        className="group flex items-start justify-between gap-2.5 rounded-xl border border-transparent bg-[#F8FAFB]/70 p-3 transition-all duration-150 hover:border-primary/30 hover:bg-[#F2FAFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className="min-w-0">
                          <span className="block text-[13.5px] font-semibold leading-snug text-navy transition-colors group-hover:text-primary">
                            {service.title}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-xs text-muted-foreground">
                            {service.shortDescription}
                          </span>
                        </span>
                        <ArrowRight
                          className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/70 transition-all duration-150 group-hover:translate-x-1 group-hover:text-primary"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Bottom Inquiry CTA Banner */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-[#0D141A] px-4 py-3 text-white">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">
                      Have a Project in Mind?
                    </p>
                    <p className="text-[11px] text-white/65">
                      Talk with our team about scope, architecture, and the right solution.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-accent-yellow)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-primary"
                  >
                    Let&apos;s Talk
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
