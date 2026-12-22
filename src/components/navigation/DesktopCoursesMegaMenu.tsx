import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, GraduationCap } from "lucide-react";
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

const DARK_COURSE_TONES: Record<Course["tone"], { activeIcon: string; accent: string }> = {
  cyan: {
    activeIcon: "border-[#5BC9DF]/40 bg-[#5BC9DF]/15 text-[#5BC9DF]",
    accent: "text-[#5BC9DF]",
  },
  blue: {
    activeIcon: "border-[#389EC2]/40 bg-[#389EC2]/18 text-[#389EC2]",
    accent: "text-[#389EC2]",
  },
  orange: {
    activeIcon: "border-[#F79C23]/40 bg-[#F79C23]/15 text-[#F79C23]",
    accent: "text-[#F79C23]",
  },
};

const LIGHT_COURSE_TONES: Record<Course["tone"], { activeIcon: string; accent: string }> = {
  cyan: {
    activeIcon: "border-primary/30 bg-primary text-white",
    accent: "text-primary",
  },
  blue: {
    activeIcon: "border-primary/30 bg-primary text-white",
    accent: "text-primary",
  },
  orange: {
    activeIcon: "border-[var(--color-accent-orange)]/40 bg-[var(--color-accent-orange)] text-white",
    accent: "text-[var(--color-amber)]",
  },
};

/**
 * Container-aligned three-column interactive mega menu for Courses:
 * - Column 1 (30%): Interactive 11-course catalog with Lucide icons
 * - Column 2 (34%): Selected course overview, verified modules, skills, and Explore Course CTA
 * - Column 3 (36%): Course-specific animated learning journey visualization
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
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    if (controlledOpen === undefined) {
      setInternalOpen(resolved);
    }
    onOpenChange?.(resolved);
  };
  const [activeCourseSlug, setActiveCourseSlug] = useState(courses[0]!.slug);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerWrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isLight = theme === "light";
  const isCoursesRoute = pathname === "/courses" || pathname.startsWith("/courses/");
  const activeCourse = courses.find((c) => c.slug === activeCourseSlug) ?? courses[0]!;
  const ActiveIcon = getCourseIcon(activeCourse.slug, activeCourse.icon);
  const toneMap = isLight ? LIGHT_COURSE_TONES : DARK_COURSE_TONES;
  const activeTone = toneMap[activeCourse.tone];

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

      {/* Container-Aligned Three-Column Courses Mega Menu Panel */}
      <div
        id="desktop-courses-mega-menu"
        role="region"
        aria-label="Courses menu"
        className={cn(
          "pointer-events-none fixed inset-x-0 top-[68px] z-50 transition-all duration-200 motion-reduce:transition-none",
          open ? "translate-y-0 opacity-100" : "-translate-y-1.5 opacity-0",
        )}
      >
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
              "overflow-hidden rounded-2xl border p-5 transition-colors duration-300 lg:p-6",
              open ? "pointer-events-auto" : "pointer-events-none",
              isLight
                ? "border-border bg-white text-foreground shadow-[0_24px_64px_-20px_rgba(13,20,26,0.18)]"
                : "border-white/10 bg-[#080E14] text-white shadow-[0_28px_72px_-16px_rgba(0,0,0,0.78)]",
            )}
          >
            <div
              className={cn(
                "grid grid-cols-1 gap-6 md:grid-cols-[0.44fr_0.56fr] min-[992px]:grid-cols-[0.30fr_0.50fr_0.36fr] min-[992px]:gap-0 min-[992px]:divide-x",
                isLight ? "min-[992px]:divide-border" : "min-[992px]:divide-white/10",
              )}
            >
              {/* COLUMN 1 (30%): 11 Courses Catalog */}
              <div className="min-w-0 min-[992px]:pr-4">
                <div className="mb-2.5 flex items-center justify-between px-2">
                  <span
                    className={cn(
                      "font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                      isLight ? "text-muted-foreground" : "text-white/50",
                    )}
                  >
                    Course Catalog · {courses.length}
                  </span>
                  <Link
                    to="/courses"
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "font-mono text-[10.5px] font-semibold transition-colors",
                      isLight ? "text-primary hover:text-navy" : "text-[#5BC9DF] hover:text-white",
                    )}
                  >
                    View All
                  </Link>
                </div>

                <div className="max-h-[420px] space-y-0.5 overflow-y-auto pr-1" aria-label="Course catalog">
                  {courses.map((course) => {
                    const Icon = getCourseIcon(course.slug, course.icon);
                    const isActive = course.slug === activeCourse.slug;
                    const tone = toneMap[course.tone];

                    return (
                      <Link
                        key={course.slug}
                        to="/courses/$slug"
                        params={{ slug: course.slug }}
                        tabIndex={open ? 0 : -1}
                        onMouseEnter={() => setActiveCourseSlug(course.slug)}
                        onFocus={() => setActiveCourseSlug(course.slug)}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "group flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ",
                          isLight
                            ? isActive
                              ? "border-primary/25 bg-[#F4F8FB]"
                              : "border-transparent bg-transparent hover:bg-[#F8FAFC]"
                            : isActive
                              ? "border-white/15 bg-white/[0.08]"
                              : "border-transparent bg-transparent hover:bg-white/[0.05]",
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-2.5 ">
                          <span
                            className={cn(
                              "grid size-7 shrink-0 place-items-center rounded-md border transition-colors ",
                              isActive
                                ? tone.activeIcon
                                : isLight
                                  ? "border-border bg-white text-muted-foreground group-hover:text-primary"
                                  : "border-white/10 bg-white/[0.04] text-white/55 group-hover:text-white",
                            )}
                          >
                            <Icon className="size-3.5" aria-hidden="true" />
                          </span>
                          <span
                            className={cn(
                              "truncate text-[13px] font-medium transition-colors min-[1600px]:text-[16px]",
                              isLight
                                ? isActive
                                  ? "font-semibold text-navy"
                                  : "text-foreground/85 group-hover:text-navy"
                                : isActive
                                  ? "font-semibold text-white"
                                  : "text-white/80 group-hover:text-white",
                            )}
                          >
                            {course.title}
                          </span>
                        </span>

                        <ArrowRight
                          aria-hidden="true"
                          className={cn(
                            "size-3.5 shrink-0 transition-all duration-150",
                            isActive
                              ? cn("translate-x-0.5", tone.accent)
                              : isLight
                                ? "text-muted-foreground/50 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100"
                                : "text-white/40 opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100",
                          )}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* COLUMN 2 (34%): Selected Course Overview */}
              <div className="flex min-w-0 flex-col justify-between min-[992px]:px-6 ">
                <div key={activeCourse.slug} className="mega-wf-stage-enter">
                  <div
                    className={cn(
                      "flex items-start gap-3 border-b pb-3.5 transition-colors duration-300",
                      isLight ? "border-border" : "border-white/10",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl border",
                        activeTone.activeIcon,
                      )}
                    >
                      <ActiveIcon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={cn(
                          "font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em]",
                          activeTone.accent,
                        )}
                      >
                        {activeCourse.category}
                      </span>
                      <h3
                        className={cn(
                          "mt-0.5 truncate text-lg font-bold transition-colors duration-300",
                          isLight ? "!text-navy" : "!text-white",
                        )}
                      >
                        {activeCourse.title}
                      </h3>
                    </div>
                  </div>

                  <p
                    className={cn(
                      "mt-3 text-[13px] leading-relaxed transition-colors duration-300 min-[1600px]:text-[14px]",
                      isLight ? "text-muted-foreground" : "text-white/70",
                    )}
                  >
                    {activeCourse.overview}
                  </p>

                  {/* Real Curriculum Modules from courses.ts */}
                  <div className="mt-4">
                    <span
                      className={cn(
                        "flex items-center gap-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em]",
                        isLight ? "text-navy/75" : "text-white/55",
                      )}
                    >
                      <BookOpen className="size-3" aria-hidden="true" />
                      Key Curriculum Modules
                    </span>
                    <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {activeCourse.modules.slice(0, 4).map((mod, idx) => (
                        <li
                          key={mod.title}
                          className={cn(
                            "rounded-lg border px-2.5 py-1.5 transition-colors duration-300",
                            isLight
                              ? "border-border/80 bg-[#F8FAFC]"
                              : "border-white/10 bg-white/[0.03]",
                          )}
                        >
                          <span
                            className={cn(
                              "block font-mono text-[11px] font-bold uppercase",
                              activeTone.accent,
                            )}
                          >
                            0{idx + 1} · {mod.title}
                          </span>
                          <span
                            className={cn(
                              "mt-0.5 block truncate text-[12px]",
                              isLight ? "text-muted-foreground" : "text-white/60",
                            )}
                          >
                            {mod.topics}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Skills */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {activeCourse.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "rounded-full border px-2.5 py-0.5 font-mono text-[12px] font-medium transition-colors duration-300",
                          isLight
                            ? "border-border bg-white text-foreground/80"
                            : "border-white/12 bg-white/[0.04] text-white/75",
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  className={cn(
                    "mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 transition-colors duration-300",
                    isLight ? "border-border" : "border-white/10",
                  )}
                >
                  <Link
                    to="/courses"
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs font-semibold transition-colors",
                      isLight
                        ? "text-muted-foreground hover:text-navy"
                        : "text-white/65 hover:text-white",
                    )}
                  >
                    <GraduationCap className="size-3.5" aria-hidden="true" />
                    All 11 Courses
                  </Link>
                  <Link
                    to="/courses/$slug"
                    params={{ slug: activeCourse.slug }}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
                      isLight
                        ? "bg-primary text-white hover:bg-navy"
                        : "bg-[#389EC2] text-white hover:bg-[#5BC9DF] hover:text-[#080E14]",
                    )}
                  >
                    Explore Course
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>

              {/* COLUMN 3 (36%): Animated Learning Journey */}
              <div className="min-w-0 md:col-span-2 min-[992px]:col-span-1 min-[992px]:pl-6 ">
                <CourseLearningJourneyVisual course={activeCourse} theme={theme} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
