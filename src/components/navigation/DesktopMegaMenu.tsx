import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Layers } from "lucide-react";
import { serviceCategories, type ServiceCategoryEntry } from "@/data/services/servicesIndex";
import { cn } from "@/lib/utils";
import { getServiceIcon } from "./serviceIcons";
import { CategoryWorkflowVisual, type MegaMenuTheme } from "./CategoryWorkflowVisual";

interface DesktopMegaMenuProps {
  linkClass: string;
  activeClass: { className: string };
  theme?: MegaMenuTheme;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DARK_TONE_STYLES: Record<
  ServiceCategoryEntry["tone"],
  { activeIcon: string; num: string; hoverIcon: string }
> = {
  cyan: {
    activeIcon: "border-[#5BC9DF]/40 bg-[#5BC9DF]/15 text-[#5BC9DF]",
    num: "text-[#5BC9DF]",
    hoverIcon: "group-hover:text-[#389EC2]",
  },
  blue: {
    activeIcon: "border-[#389EC2]/40 bg-[#389EC2]/18 text-[#389EC2]",
    num: "text-[#389EC2]",
    hoverIcon: "group-hover:text-[#389EC2]",
  },
  orange: {
    activeIcon: "border-[#F79C23]/40 bg-[#F79C23]/15 text-[#F79C23]",
    num: "text-[#F79C23]",
    hoverIcon: "group-hover:text-[#D9820F]",
  },
};

const LIGHT_TONE_STYLES: Record<
  ServiceCategoryEntry["tone"],
  { activeIcon: string; num: string; hoverIcon: string }
> = {
  cyan: {
    activeIcon: "border-primary/30 bg-primary text-white",
    num: "text-primary",
    hoverIcon: "group-hover:text-primary",
  },
  blue: {
    activeIcon: "border-primary/30 bg-primary text-white",
    num: "text-primary",
    hoverIcon: "group-hover:text-primary",
  },
  orange: {
    activeIcon: "border-[var(--color-accent-orange)]/40 bg-[var(--color-accent-orange)] text-white",
    num: "text-[var(--color-amber)]",
    hoverIcon: "group-hover:text-[var(--color-amber)]",
  },
};

/**
 * Container-aligned three-column interactive mega menu for Services:
 * - Aligns horizontally with the site's `.container-x` layout
 * - Synchronizes dynamically with Header scroll/theme state ("dark" vs "light")
 * - Preserves selected category & workflow state smoothly across theme transitions
 */
export function DesktopMegaMenu({
  linkClass,
  activeClass,
  theme = "dark",
  open: controlledOpen,
  onOpenChange,
}: DesktopMegaMenuProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    if (controlledOpen === undefined) {
      setInternalOpen(resolved);
    }
    onOpenChange?.(resolved);
  };
  const [activeCategoryId, setActiveCategoryId] = useState(serviceCategories[0]!.id);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLight = theme === "light";
  const isServicesRoute = pathname.startsWith("/services/");
  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) ?? serviceCategories[0]!;
  const toneMap = isLight ? LIGHT_TONE_STYLES : DARK_TONE_STYLES;
  const activeTone = toneMap[activeCategory.tone];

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

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerBtnRef.current?.focus();
      }
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target;
      if (!(target instanceof Node)) return;
      const inTrigger = triggerWrapRef.current?.contains(target) ?? false;
      const inPanel = panelRef.current?.contains(target) ?? false;
      if (!inTrigger && !inPanel) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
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
      <div ref={triggerWrapRef} className="inline-flex items-center">
        <button
          ref={triggerBtnRef}
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls="desktop-services-mega-menu"
          aria-label="Toggle Services mega menu"
          onClick={() => {
            clearCloseTimer();
            setOpen((prev) => !prev);
          }}
          className={cn(
            linkClass,
            "inline-flex cursor-pointer items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isServicesRoute && activeClass.className,
          )}
        >
          <span>Services</span>
          <ChevronDown
            className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      {/* Container-Aligned Mega Menu Panel */}
      <div
        id="desktop-services-mega-menu"
        role="region"
        aria-label="Services menu"
        className={cn(
          "pointer-events-none fixed inset-x-0 top-[68px] z-50 transition-all duration-200 motion-reduce:transition-none",
          open ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
        )}
      >
        {/* Transparent hover bridge so moving diagonally from navbar never closes menu */}
        <div
          onMouseEnter={handleOpen}
          onMouseLeave={handleScheduleClose}
          className={cn("container-x h-3", open ? "pointer-events-auto" : "pointer-events-none")}
          aria-hidden="true"
        />

        <div className="container-x">
          <div
            ref={panelRef}
            onMouseEnter={handleOpen}
            onMouseLeave={handleScheduleClose}
            className={cn(
              "max-h-[calc(100vh-88px)] overflow-y-auto overscroll-contain rounded-2xl border p-4 transition-colors duration-300 lg:p-5",
              open ? "pointer-events-auto" : "pointer-events-none",
              isLight
                ? "border-border bg-white text-foreground shadow-[0_24px_64px_-20px_rgba(13,20,26,0.18)]"
                : "border-white/10 bg-[#080E14] text-white shadow-[0_28px_72px_-16px_rgba(0,0,0,0.78)]",
            )}
          >
            <div
              className={cn(
                "grid grid-cols-1 gap-6 md:grid-cols-[0.42fr_0.58fr] min-[992px]:grid-cols-[0.35fr_0.60fr_0.37fr] min-[992px]:gap-0 min-[992px]:divide-x",
                isLight ? "min-[992px]:divide-border" : "min-[992px]:divide-white/10",
              )}
            >
              {/* COLUMN 1 (25%): Service Categories */}
              <div className="min-w-0 min-[992px]:pr-5">
                <div className="mb-3 px-2">
                  <span
                    className={cn(
                      "font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                      isLight ? "text-muted-foreground" : "text-white/50",
                    )}
                  >
                    Service Categories
                  </span>
                </div>

                <div className="space-y-1.5" role="tablist" aria-label="Service categories">
                  {serviceCategories.map((cat) => {
                    const CatIcon = cat.icon;
                    const isActive = cat.id === activeCategory.id;
                    const tone = toneMap[cat.tone];

                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        tabIndex={open ? 0 : -1}
                        onMouseEnter={() => setActiveCategoryId(cat.id)}
                        onFocus={() => setActiveCategoryId(cat.id)}
                        onClick={() => setActiveCategoryId(cat.id)}
                        className={cn(
                          "group flex w-full cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF]",
                          isLight
                            ? isActive
                              ? "border-primary/30 bg-[#F4F8FB]"
                              : "border-transparent bg-transparent hover:border-border/80 hover:bg-[#F8FAFC]"
                            : isActive
                              ? "border-white/15 bg-white/[0.08]"
                              : "border-transparent bg-transparent hover:border-white/10 hover:bg-white/[0.05]",
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border transition-colors duration-200",
                            isActive
                              ? tone.activeIcon
                              : isLight
                                ? "border-border bg-white text-primary"
                                : "border-white/10 bg-white/[0.04] text-white/60 group-hover:text-white",
                          )}
                        >
                          <CatIcon className="size-4" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="flex min-w-0 items-center gap-1.5">
                              <span
                                className={cn(
                                  "font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 min-[1600px]:text-[15px] min-[1600px]:letter-spacing",
                                  isActive
                                    ? tone.num
                                    : isLight
                                      ? "text-muted-foreground"
                                      : "text-white/45",
                                )}
                              >
                                {cat.num}
                              </span>
                              <span
                                className={cn(
                                  "truncate text-[13.5px] font-semibold leading-snug transition-colors duration-200 min-[1600px]:text-[15px]",
                                  isLight
                                    ? isActive
                                      ? "text-navy"
                                      : "text-foreground/85 group-hover:text-navy"
                                    : isActive
                                      ? "text-white"
                                      : "text-white/80 group-hover:text-white",
                                )}
                              >
                                {cat.name}
                              </span>
                            </span>
                            <ArrowRight
                              aria-hidden="true"
                              className={cn(
                                "size-3.5 shrink-0 transition-all duration-150",
                                isActive
                                  ? cn("translate-x-0.5", tone.num)
                                  : isLight
                                    ? "text-muted-foreground/60 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                                    : "text-white/40 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100",
                              )}
                            />
                          </span>
                          <span
                            className={cn(
                              "mt-1 line-clamp-2 block text-[11.5px] leading-relaxed transition-colors duration-300",
                              isLight ? "text-muted-foreground" : "text-white/55",
                            )}
                          >
                            {cat.shortDescription}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* COLUMN 2 (38%): Individual Services for Selected Category */}
              <div className="flex min-w-0 flex-col justify-between min-[992px]:px-6">
                <div>
                  <div
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-2 border-b pb-3 transition-colors duration-300",
                      isLight ? "border-border" : "border-white/10",
                    )}
                  >
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]",
                          activeTone.num,
                        )}
                      >
                        Category {activeCategory.num} · {activeCategory.services.length} Services
                      </span>
                      <h3
                        className={cn(
                          "mt-0.5 truncate text-base font-bold transition-colors duration-300",
                          isLight ? "!text-navy" : "!text-white",
                        )}
                      >
                        {activeCategory.name}
                      </h3>
                    </div>

                    <Link
                      to="/services/$slug"
                      params={{ slug: activeCategory.services[0]!.slug }}
                      onClick={() => setOpen(false)}
                      tabIndex={open ? 0 : -1}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                        isLight
                          ? "border-border bg-[#F8FAFC] text-navy hover:border-primary hover:text-primary"
                          : "border-white/15 bg-white/[0.04] text-white/85 hover:border-[#5BC9DF]/60 hover:bg-white/[0.08] hover:text-[#5BC9DF]",
                      )}
                    >
                      <Layers className={cn("size-3.5", isLight ? "text-primary" : "text-[#5BC9DF]")} />
                      Explore {activeCategory.shortTitle}
                    </Link>
                  </div>

                  <div
                    key={activeCategory.id}
                    className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2"
                  >
                    {activeCategory.services.map((service) => {
                      const ServiceIcon = getServiceIcon(service.slug, activeCategory.icon);
                      return (
                        <Link
                          key={service.slug}
                          to="/services/$slug"
                          params={{ slug: service.slug }}
                          onClick={() => setOpen(false)}
                          tabIndex={open ? 0 : -1}
                          className={cn(
                            "group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2.5 text-[13px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            isLight
                              ? "text-foreground/80 hover:bg-[#F1F6F9] hover:text-navy"
                              : "text-white/75 hover:bg-white/95 hover:text-[#0D141A]",
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <ServiceIcon
                              aria-hidden="true"
                              className={cn(
                                "size-4 shrink-0 transition-all duration-150 group-hover:translate-x-0.5",
                                isLight ? "text-muted-foreground" : "text-white/45",
                                activeTone.hoverIcon,
                              )}
                            />
                            <span className="truncate font-medium leading-snug min-[1600px]:text-[15px]">
                              {service.title}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              "size-3.5 shrink-0 -translate-x-1 opacity-0 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100",
                              isLight ? activeTone.num : "text-[#0D141A]",
                            )}
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Bottom CTA Strip */}
                <div
                  className={cn(
                    "mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 transition-colors duration-300",
                    isLight ? "border-border" : "border-white/10",
                  )}
                >
                  <span
                    className={cn(
                      "text-xs font-medium transition-colors duration-300",
                      isLight ? "text-muted-foreground" : "text-white/60",
                    )}
                  >
                    Have a Project in Mind?
                  </span>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                      isLight
                        ? "bg-primary text-white hover:bg-navy"
                        : "bg-[#389EC2] text-white hover:bg-[#5BC9DF] hover:text-[#080E14]",
                    )}
                  >
                    Let&apos;s Talk <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              {/* COLUMN 3 (37%): Unique Animated Workflow Visualization */}
              <div className="min-w-0 md:col-span-2 min-[992px]:col-span-1 min-[992px]:pl-6">
                <CategoryWorkflowVisual categoryId={activeCategory.id} theme={theme} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
