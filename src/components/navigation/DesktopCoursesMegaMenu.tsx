import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  ChevronDown,
  Cloud,
  Code2,
  GraduationCap,
  Megaphone,
  PenTool,
  type LucideIcon,
} from "lucide-react";
import { courses, type Course } from "@/data/courses";
import { cn } from "@/lib/utils";
import { getCourseIcon } from "./courseIcons";
import { CourseLearningJourneyVisual } from "./CourseLearningJourneyVisual";
import type { MegaMenuTheme } from "./CategoryWorkflowVisual";

interface DesktopCoursesMegaMenuProps {
  linkClass: string;
  activeClass: { className: string };
  theme?: MegaMenuTheme;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface CourseCategoryEntry {
  id: string;
  num: string;
  name: Course["category"];
  shortDescription: string;
  icon: LucideIcon;
  tone: Course["tone"];
}

const COURSE_CATEGORIES: CourseCategoryEntry[] = [
  {
    id: "ai-data",
    num: "01",
    name: "AI & Data",
    shortDescription: "AI engineering, LLMs, ML pipelines & analytics.",
    icon: Brain,
    tone: "cyan",
  },
  {
    id: "development",
    num: "02",
    name: "Development",
    shortDescription: "Full-stack web apps, mobile apps & APIs.",
    icon: Code2,
    tone: "blue",
  },
  {
    id: "cloud-devops",
    num: "03",
    name: "Cloud & DevOps",
    shortDescription: "Cloud architecture, Kubernetes & CI/CD systems.",
    icon: Cloud,
    tone: "cyan",
  },
  {
    id: "design",
    num: "04",
    name: "Design",
    shortDescription: "UI/UX systems in Figma, branding & graphics.",
    icon: PenTool,
    tone: "orange",
  },
  {
    id: "marketing",
    num: "05",
    name: "Marketing",
    shortDescription: "Performance campaigns, SEO & growth funnels.",
    icon: Megaphone,
    tone: "orange",
  },
];

const DARK_TONE_STYLES: Record<
  Course["tone"],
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
  Course["tone"],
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
 * Container-aligned three-column interactive mega menu for Courses (matching Services UX):
 * - Fits cleanly within 100vh (`max-h-[calc(100vh-88px)]`)
 * - Column 1: 5 Course Categories (`AI & Data`, `Development`, `Cloud & DevOps`, `Design`, `Marketing`)
 * - Column 2: All courses in the selected category arranged in clean columns without scrollbars
 * - Column 3: Animated CourseLearningJourneyVisual for the active/hovered course
 */
export function DesktopCoursesMegaMenu({
  linkClass,
  activeClass,
  theme = "dark",
  open: controlledOpen,
  onOpenChange,
}: DesktopCoursesMegaMenuProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const openRef = useRef(open);
  openRef.current = open;
  const onOpenChangeRef = useRef(onOpenChange);
  onOpenChangeRef.current = onOpenChange;

  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const resolved = typeof next === "function" ? next(openRef.current) : next;
      if (controlledOpen === undefined) {
        setInternalOpen(resolved);
      }
      onOpenChangeRef.current?.(resolved);
    },
    [controlledOpen],
  );

  const [activeCategoryId, setActiveCategoryId] = useState<string>(COURSE_CATEGORIES[0]!.id);
  const [activeCourseSlug, setActiveCourseSlug] = useState<string>(() => {
    return courses.find((c) => c.category === COURSE_CATEGORIES[0]!.name)?.slug ?? courses[0]!.slug;
  });

  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLight = theme === "light";
  const isCoursesRoute = pathname === "/courses" || pathname.startsWith("/courses/");
  const activeCategory =
    COURSE_CATEGORIES.find((c) => c.id === activeCategoryId) ?? COURSE_CATEGORIES[0]!;

  const categoryCourses = useMemo(
    () => courses.filter((c) => c.category === activeCategory.name),
    [activeCategory.name],
  );

  const activeCourse =
    categoryCourses.find((c) => c.slug === activeCourseSlug) ?? categoryCourses[0] ?? courses[0]!;

  const toneMap = isLight ? LIGHT_TONE_STYLES : DARK_TONE_STYLES;
  const activeCatTone = toneMap[activeCategory.tone];
  const activeCourseTone = toneMap[activeCourse.tone];

  const handleSelectCategory = (category: CourseCategoryEntry) => {
    setActiveCategoryId(category.id);
    const firstInCat = courses.find((c) => c.category === category.name);
    if (firstInCat) {
      setActiveCourseSlug(firstInCat.slug);
    }
  };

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

  const prevPathnameRef = useRef(pathname);
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      setOpen(false);
    }
  }, [pathname, setOpen]);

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
  }, [open, setOpen]);

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleOpen}
      onMouseLeave={handleScheduleClose}
    >
      <div ref={triggerWrapRef} className="inline-flex items-center">
        <Link
          to="/courses"
          className={cn(linkClass, "inline-flex items-center gap-1 pr-1.5")}
          activeProps={activeClass}
          onClick={() => setOpen(false)}
        >
          <span>Courses</span>
        </Link>
        <button
          ref={triggerBtnRef}
          type="button"
          aria-expanded={open}
          aria-haspopup="true"
          aria-controls="desktop-courses-mega-menu"
          aria-label="Toggle Courses mega menu"
          onClick={() => {
            clearCloseTimer();
            setOpen((prev) => !prev);
          }}
          className={cn(
            "inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
            isCoursesRoute
              ? "text-[var(--header-link-active,#389ec2)]"
              : "text-[var(--header-link-color,#1d1e20)] hover:text-[var(--header-link-hover,#0d141a)]",
          )}
        >
          <ChevronDown
            className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      {/* Container-Aligned Mega Menu Panel */}
      <div
        id="desktop-courses-mega-menu"
        role="region"
        aria-label="Courses menu"
        className={cn(
          "pointer-events-none fixed inset-x-0 top-[68px] z-50 transition-all duration-200 motion-reduce:transition-none",
          open ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
        )}
      >
        {/* Hover bridge */}
        <div
          onMouseEnter={handleOpen}
          onMouseLeave={handleScheduleClose}
          className={cn("container-x h-2.5", open ? "pointer-events-auto" : "pointer-events-none")}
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
                "grid grid-cols-1 gap-5 md:grid-cols-[0.42fr_0.58fr] min-[992px]:grid-cols-[0.34fr_0.62fr_0.38fr] min-[992px]:gap-0 min-[992px]:divide-x",
                isLight ? "min-[992px]:divide-border" : "min-[992px]:divide-white/10",
              )}
            >
              {/* COLUMN 1: Course Categories */}
              <div className="min-w-0 min-[992px]:pr-4">
                <div className="mb-2.5 px-2">
                  <span
                    className={cn(
                      "font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                      isLight ? "text-muted-foreground" : "text-white/50",
                    )}
                  >
                    Course Categories
                  </span>
                </div>

                <div className="space-y-1" role="tablist" aria-label="Course categories">
                  {COURSE_CATEGORIES.map((cat) => {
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
                        onMouseEnter={() => handleSelectCategory(cat)}
                        onFocus={() => handleSelectCategory(cat)}
                        onClick={() => handleSelectCategory(cat)}
                        className={cn(
                          "group flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF]",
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
                            "mt-0.5 grid size-7.5 shrink-0 place-items-center rounded-lg border transition-colors duration-200",
                            isActive
                              ? tone.activeIcon
                              : isLight
                                ? "border-border bg-white text-primary"
                                : "border-white/10 bg-white/[0.04] text-white/60 group-hover:text-white",
                          )}
                        >
                          <CatIcon className="size-3.5" aria-hidden="true" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span
                              className={cn(
                                "truncate text-[13px] font-semibold leading-snug transition-colors duration-200 min-[1600px]:text-[14.5px]",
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
                            <ArrowRight
                              aria-hidden="true"
                              className={cn(
                                "size-3 shrink-0 transition-all duration-150",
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
                              "mt-0.5 line-clamp-1 block text-[11px] leading-relaxed transition-colors duration-300",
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

              {/* COLUMN 2: Courses in Selected Category */}
              <div className="flex min-w-0 flex-col justify-between min-[992px]:px-5">
                <div>
                  <div
                    className={cn(
                      "flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 transition-colors duration-300",
                      isLight ? "border-border" : "border-white/10",
                    )}
                  >
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]",
                          activeCatTone.num,
                        )}
                      >
                        {categoryCourses.length} Courses
                      </span>
                      <h3
                        className={cn(
                          "mt-0.5 truncate text-[15px] font-bold transition-colors duration-300",
                          isLight ? "!text-navy" : "!text-white",
                        )}
                      >
                        {activeCategory.name}
                      </h3>
                    </div>

                    <Link
                      to="/courses"
                      onClick={() => setOpen(false)}
                      tabIndex={open ? 0 : -1}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                        isLight
                          ? "border-border bg-[#F8FAFC] text-navy hover:border-primary hover:text-primary"
                          : "border-white/15 bg-white/[0.04] text-white/85 hover:border-[#5BC9DF]/60 hover:bg-white/[0.08] hover:text-[#5BC9DF]",
                      )}
                    >
                      <GraduationCap
                        className={cn("size-3.5", isLight ? "text-primary" : "text-[#5BC9DF]")}
                      />
                      All {courses.length} Courses
                    </Link>
                  </div>

                  <div
                    key={activeCategory.id}
                    data-testid="desktop-courses-grid"
                    className="mt-3 grid grid-cols-1 gap-1 sm:grid-cols-2"
                    aria-label={`${activeCategory.name} courses`}
                  >
                    {categoryCourses.map((course) => {
                      const CourseIcon = getCourseIcon(course.slug, course.icon);
                      const isCourseActive = course.slug === activeCourse.slug;

                      return (
                        <Link
                          key={course.slug}
                          to="/courses/$slug"
                          params={{ slug: course.slug }}
                          onMouseEnter={() => setActiveCourseSlug(course.slug)}
                          onFocus={() => setActiveCourseSlug(course.slug)}
                          onClick={() => setOpen(false)}
                          tabIndex={open ? 0 : -1}
                          className={cn(
                            "group flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-[12.5px] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            isLight
                              ? isCourseActive
                                ? "border-primary/25 bg-[#F1F6F9] text-navy"
                                : "border-transparent text-foreground/80 hover:bg-[#F1F6F9] hover:text-navy"
                              : isCourseActive
                                ? "border-white/15 bg-white/10 text-white"
                                : "border-transparent text-white/75 hover:bg-white/95 hover:text-[#0D141A]",
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <CourseIcon
                              aria-hidden="true"
                              className={cn(
                                "size-3.5 shrink-0 transition-all duration-150 group-hover:translate-x-0.5",
                                isLight
                                  ? isCourseActive
                                    ? activeCatTone.num
                                    : "text-muted-foreground"
                                  : isCourseActive
                                    ? activeCatTone.num
                                    : "text-white/45",
                                activeCatTone.hoverIcon,
                              )}
                            />
                            <span className="truncate font-medium leading-snug min-[1600px]:text-[13.5px]">
                              {course.title}
                            </span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className={cn(
                              "size-3 shrink-0 transition-all duration-150",
                              isCourseActive
                                ? "translate-x-0 opacity-100"
                                : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100",
                              isLight ? activeCatTone.num : "group-hover:text-[#0D141A]",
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
                    "mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 transition-colors duration-300",
                    isLight ? "border-border" : "border-white/10",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-medium transition-colors duration-300",
                      isLight ? "text-muted-foreground" : "text-white/60",
                    )}
                  >
                    <GraduationCap className="size-3.5 text-primary" aria-hidden="true" />
                    Certificate upon completion
                  </span>
                  <Link
                    to="/courses"
                    hash="course-enquiry"
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                      isLight
                        ? "bg-primary text-white hover:bg-navy"
                        : "bg-[#389EC2] text-white hover:bg-[#5BC9DF] hover:text-[#080E14]",
                    )}
                  >
                    Enquire Batch Dates <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>

              {/* COLUMN 3: Course Learning Journey Preview */}
              <div className="flex min-w-0 flex-col justify-between md:col-span-2 min-[992px]:col-span-1 min-[992px]:pl-5">
                <CourseLearningJourneyVisual course={activeCourse} theme={theme} compact />

                <div
                  className={cn(
                    "mt-2.5 flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors",
                    isLight
                      ? "border-border bg-[#F8FAFC]"
                      : "border-white/10 bg-white/[0.03]",
                  )}
                >
                  <div className="min-w-0">
                    <span
                      className={cn(
                        "block font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em]",
                        activeCourseTone.num,
                      )}
                    >
                      {activeCourse.category}
                    </span>
                    <span
                      className={cn(
                        "block truncate text-xs font-semibold",
                        isLight ? "text-navy" : "text-white",
                      )}
                    >
                      {activeCourse.title}
                    </span>
                  </div>

                  <Link
                    to="/courses/$slug"
                    params={{ slug: activeCourse.slug }}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                      isLight
                        ? "bg-navy text-white hover:bg-primary"
                        : "bg-white/10 text-white hover:bg-[#5BC9DF] hover:text-[#080E14]",
                    )}
                  >
                    Explore
                    <ArrowUpRight className="size-3" />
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
