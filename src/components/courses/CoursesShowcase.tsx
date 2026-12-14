import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Layers } from "lucide-react";
import { courseCategories, courses, type Course } from "@/data/courses";
import { CtaLink } from "@/components/common/Button";
import { cn } from "@/lib/utils";

type CategoryFilter = (typeof courseCategories)[number];

const CATEGORY_META: Record<Course["category"], { trackNote: string; code: string }> = {
  Development: {
    trackNote: "Production Code · React, Node.js, PHP & Mobile",
    code: "DEV // STACK",
  },
  "AI & Data": {
    trackNote: "Applied Intelligence · Python, LLMs, ML & BI",
    code: "AI // NEURAL",
  },
  Design: {
    trackNote: "Visual Craft · Figma Systems & Brand Identity",
    code: "UX // VECTOR",
  },
  Marketing: {
    trackNote: "Measurable Growth · SEO, Paid Ads & Analytics",
    code: "MKT // GROWTH",
  },
  "Cloud & DevOps": {
    trackNote: "Infrastructure · AWS, Docker, Kubernetes & CI/CD",
    code: "OPS // CLOUD",
  },
};

const TONE_BADGE: Record<Course["tone"], string> = {
  blue: "bg-primary/12 text-primary border-primary/25",
  orange: "bg-[var(--color-accent-orange)]/14 text-[var(--color-amber)] border-[var(--color-accent-orange)]/30",
  cyan: "bg-cyan/16 text-primary border-cyan/35",
};

const TONE_HEX: Record<Course["tone"], string> = {
  blue: "var(--color-primary-blue)",
  orange: "var(--color-accent-orange)",
  cyan: "var(--color-light-cyan)",
};

/**
 * Pure vector stroke-animated spotlight illustration replacing raster images:
 * Renders a category-specific animated SVG blueprint schematic, rotating/drawing rings,
 * animated skill circuit traces, and the active course's stroke icon.
 */
function SpotlightStrokeVisual({ course }: { course: Course }) {
  const Icon = course.icon;
  const strokeHex = TONE_HEX[course.tone];
  const secondaryHex = course.tone === "orange" ? "var(--color-light-cyan)" : "var(--color-accent-orange)";

  return (
    <div
      key={course.slug}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#080E14] xl:aspect-[4/3]"
      style={{
        backgroundImage:
          "radial-gradient(50% 60% at 25% 20%, rgba(56,158,194,0.16), transparent 72%), radial-gradient(45% 55% at 85% 85%, rgba(247,156,35,0.12), transparent 70%), radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 20px 20px",
      }}
    >
      {/* Full-bleed Animated Vector Architecture Canvas */}
      <svg
        viewBox="0 0 440 310"
        className="absolute inset-0 size-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle calibration frame lines */}
        <line x1="28" y1="145" x2="152" y2="145" stroke="rgba(148,163,184,0.2)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="288" y1="145" x2="412" y2="145" stroke="rgba(148,163,184,0.2)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="220" y1="24" x2="220" y2="82" stroke="rgba(148,163,184,0.2)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="220" y1="208" x2="220" y2="262" stroke="rgba(148,163,184,0.2)" strokeWidth="1" strokeDasharray="3 5" />

        {/* Corner Skill Circuit Connections radiating from center core */}
        {[
          { d: "M 164 114 C 120 114, 118 82, 76 82", end: { x: 76, y: 82 }, dur: "2.2s", begin: "0s" },
          { d: "M 276 114 C 320 114, 322 82, 364 82", end: { x: 364, y: 82 }, dur: "2.4s", begin: "-0.6s" },
          { d: "M 164 176 C 120 176, 118 206, 76 206", end: { x: 76, y: 206 }, dur: "2.3s", begin: "-0.3s" },
          { d: "M 276 176 C 320 176, 322 206, 364 206", end: { x: 364, y: 206 }, dur: "2.1s", begin: "-0.9s" },
        ].map((trace, i) => {
          const pathId = `cs-trace-${course.slug}-${i}`;
          const col = i % 2 === 0 ? strokeHex : secondaryHex;
          return (
            <g key={pathId}>
              <path
                id={pathId}
                d={trace.d}
                stroke={col}
                strokeOpacity="0.32"
                strokeWidth="1.4"
                strokeDasharray="2 5"
                strokeLinecap="round"
              />
              <path
                pathLength={100}
                d={trace.d}
                stroke={col}
                strokeOpacity="0.85"
                strokeWidth="1.7"
                strokeDasharray="2 5.5"
                strokeLinecap="round"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-15"
                  dur="1.05s"
                  repeatCount="indefinite"
                />
              </path>
              <g>
                <circle r="3.6" fill="#080E14" stroke={col} strokeWidth="1.3" />
                <circle r="1.5" fill="#ffffff" />
                <animateMotion dur={trace.dur} begin={trace.begin} repeatCount="indefinite">
                  <mpath href={`#${pathId}`} />
                </animateMotion>
              </g>
              <circle cx={trace.end.x} cy={trace.end.y} r="4.5" fill="#080E14" stroke={col} strokeWidth="1.4" />
              <circle cx={trace.end.x} cy={trace.end.y} r="1.8" fill={col} />
            </g>
          );
        })}

        {/* Category-Specific Animated Stroke Motif behind center badge */}
        {course.category === "Development" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            <rect
              x="148"
              y="76"
              width="144"
              height="138"
              rx="14"
              stroke={strokeHex}
              strokeOpacity="0.35"
              strokeWidth="1.5"
              strokeDasharray="26 12"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-76" dur="4s" repeatCount="indefinite" />
            </rect>
            <path
              d="M 168 124 L 146 145 L 168 166"
              stroke={secondaryHex}
              strokeWidth="2.2"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.35;0.75;1" dur="3.2s" repeatCount="indefinite" />
            </path>
            <path
              d="M 272 124 L 294 145 L 272 166"
              stroke={secondaryHex}
              strokeWidth="2.2"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.35;0.75;1" dur="3.2s" repeatCount="indefinite" />
            </path>
          </g>
        )}

        {course.category === "AI & Data" && (
          <g>
            <circle cx="220" cy="145" r="76" stroke={strokeHex} strokeOpacity="0.28" strokeWidth="1.4" strokeDasharray="8 8">
              <animateTransform attributeName="transform" type="rotate" from="0 220 145" to="360 220 145" dur="18s" repeatCount="indefinite" />
            </circle>
            <polygon
              points="220,76 282,112 282,178 220,214 158,178 158,112"
              stroke={secondaryHex}
              strokeOpacity="0.55"
              strokeWidth="1.5"
              pathLength={100}
              strokeDasharray="28 12"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-80" dur="3.4s" repeatCount="indefinite" />
            </polygon>
          </g>
        )}

        {course.category === "Design" && (
          <g>
            <rect
              x="156"
              y="81"
              width="128"
              height="128"
              rx="22"
              stroke={strokeHex}
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeDasharray="18 10"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-56" dur="3.6s" repeatCount="indefinite" />
            </rect>
            <circle cx="156" cy="81" r="4" fill="#080E14" stroke={secondaryHex} strokeWidth="1.5" />
            <circle cx="284" cy="81" r="4" fill="#080E14" stroke={secondaryHex} strokeWidth="1.5" />
            <circle cx="156" cy="209" r="4" fill="#080E14" stroke={secondaryHex} strokeWidth="1.5" />
            <circle cx="284" cy="209" r="4" fill="#080E14" stroke={secondaryHex} strokeWidth="1.5" />
          </g>
        )}

        {course.category === "Marketing" && (
          <g>
            <circle cx="220" cy="145" r="58" fill="none" stroke={strokeHex} strokeWidth="1.3">
              <animate attributeName="r" values="46;82" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <path
              d="M 138 192 L 182 156 L 214 170 L 298 92"
              stroke={secondaryHex}
              strokeOpacity="0.7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.45;0.8;1" dur="3.2s" repeatCount="indefinite" />
            </path>
          </g>
        )}

        {course.category === "Cloud & DevOps" && (
          <g>
            <ellipse cx="220" cy="145" rx="84" ry="52" stroke={strokeHex} strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="10 8">
              <animate attributeName="stroke-dashoffset" from="0" to="-36" dur="2.5s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="220" cy="145" rx="52" ry="84" stroke={secondaryHex} strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="10 8">
              <animate attributeName="stroke-dashoffset" from="0" to="36" dur="2.8s" repeatCount="indefinite" />
            </ellipse>
          </g>
        )}

        {/* Central Stroke Ring System */}
        <circle cx="220" cy="145" r="56" stroke={strokeHex} strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="6 6">
          <animateTransform attributeName="transform" type="rotate" from="0 220 145" to="360 220 145" dur="14s" repeatCount="indefinite" />
        </circle>
        <circle cx="220" cy="145" r="44" fill="#0E1720" stroke={strokeHex} strokeWidth="2" pathLength={100} strokeDasharray="72 28">
          <animateTransform attributeName="transform" type="rotate" from="360 220 145" to="0 220 145" dur="8s" repeatCount="indefinite" />
        </circle>
      </svg>

      {/* Center Stroke-Animated Icon Core + Radiating Skill Chips */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="relative mb-6 grid size-16 place-items-center rounded-full border border-white/15 bg-[#0B1219] text-white"
          style={{ borderColor: strokeHex }}
        >
          <Icon className="size-7" style={{ color: strokeHex }} strokeWidth={1.75} />
        </div>
      </div>

      {/* 4 Terminal Skill Chips Anchored cleanly near the SVG terminal nodes */}
      {course.skills.slice(0, 4).map((skill, idx) => {
        const pos =
          idx === 0
            ? "left-4 top-16 sm:left-6 sm:top-[22%]"
            : idx === 1
              ? "right-4 top-16 sm:right-6 sm:top-[22%]"
              : idx === 2
                ? "left-4 bottom-20 sm:left-6 sm:bottom-[28%]"
                : "right-4 bottom-20 sm:right-6 sm:bottom-[28%]";

        return (
          <span
            key={skill}
            className={cn(
              "mobile-r10 pointer-events-none absolute rounded-full border border-white/15 bg-[#0E1720]/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white/85 backdrop-blur-sm sm:text-[11px]",
              pos,
            )}
          >
            {skill}
          </span>
        );
      })}

      {/* Bottom dark scrim for clean caption legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080E14] via-[#080E14]/75 to-transparent"
      />
    </div>
  );
}

/**
 * Editorial Split Course Explorer for /courses:
 * - Filter strip across all 5 categories
 * - Sticky dark stroke-animated blueprint icon spotlight syncing to hovered/scrolled course
 * - Sequential one-by-one card entrance animation as courses enter view
 */
export function CoursesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const filteredCourses = useMemo(
    () =>
      selectedCategory === "All"
        ? courses
        : courses.filter((c) => c.category === selectedCategory),
    [selectedCategory],
  );

  const [activeSlug, setActiveSlug] = useState<string>(courses[0]!.slug);
  const [revealedSlugs, setRevealedSlugs] = useState<Set<string>>(() => new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const activeCourse =
    filteredCourses.find((c) => c.slug === activeSlug) ?? filteredCourses[0] ?? courses[0]!;
  const activeMeta = CATEGORY_META[activeCourse.category];
  const activeOrder = filteredCourses.findIndex((c) => c.slug === activeCourse.slug) + 1;

  // Reset active preview & stagger-reveal visible cards whenever filter changes
  useEffect(() => {
    setActiveSlug(filteredCourses[0]?.slug ?? courses[0]!.slug);
    if (typeof IntersectionObserver === "undefined") {
      setRevealedSlugs(new Set(filteredCourses.map((c) => c.slug)));
      return;
    }
    setRevealedSlugs(new Set());

    const pendingTimers: number[] = [];
    const queue = new Set<string>();
    let stepDelay = 0;

    const enqueueReveal = (slug: string) => {
      if (queue.has(slug)) return;
      queue.add(slug);
      const delay = stepDelay;
      stepDelay += 95;
      const t = window.setTimeout(() => {
        setRevealedSlugs((prev) => {
          if (prev.has(slug)) return prev;
          const next = new Set(prev);
          next.add(slug);
          return next;
        });
      }, delay);
      pendingTimers.push(t);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        visible.forEach((entry) => {
          const slug = (entry.target as HTMLElement).dataset["courseSlug"];
          if (slug) {
            enqueueReveal(slug);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    const fallbackTimer = window.setTimeout(() => {
      filteredCourses.forEach((c) => enqueueReveal(c.slug));
    }, 1800);
    pendingTimers.push(fallbackTimer);

    return () => {
      observer.disconnect();
      pendingTimers.forEach((t) => window.clearTimeout(t));
    };
  }, [filteredCourses]);

  // Sync sticky spotlight to whichever course card scrolls near viewport focus
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const focusObserver = new IntersectionObserver(
      (entries) => {
        const focused = entries.find((e) => e.isIntersecting);
        const slug = focused ? (focused.target as HTMLElement).dataset["courseSlug"] : undefined;
        if (slug) setActiveSlug(slug);
      },
      { threshold: 0.55, rootMargin: "-22% 0px -42% 0px" },
    );

    cardRefs.current.forEach((el) => {
      if (el) focusObserver.observe(el);
    });

    return () => focusObserver.disconnect();
  }, [filteredCourses]);

  return (
    <section id="courses-list" className="container-x overflow-x-clip bg-white pb-16 pt-10 md:pb-20 md:pt-12">
      {/* Category Filter Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-center">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter courses by category"
        >
          {courseCategories.map((cat) => {
            const count =
              cat === "All"
                ? courses.length
                : courses.filter((c) => c.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-[100px] border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  isSelected
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-white text-navy hover:border-primary/45",
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isSelected ? "text-white/85" : "text-muted-foreground",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          <BookOpen className="size-3.5 text-primary" />
          {filteredCourses.length} Career Programs · 6 Modules Each
        </span>
      </div>

      {/* Main Split Editorial Layout: Sticky Stroke Spotlight (Left) + Appearing Course Stack (Right) */}
      <div className="mt-10 grid items-start gap-10 xl:grid-cols-[0.84fr_1.16fr] xl:gap-12">
        {/* LEFT STICKY STROKE-ANIMATED VECTOR SPOTLIGHT */}
        <aside className="xl:sticky xl:top-28">
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className="relative">
              <SpotlightStrokeVisual course={activeCourse} />

              {/* Top Category & Track Code Badges */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                <span className="mobile-r10 rounded-full border border-white/20 bg-white/8 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                  {activeMeta.code}
                </span>
                <span className="mobile-r10 rounded-full border border-white/20 bg-white/8 px-2.5 py-1 font-mono text-xs font-bold text-cyan tabular-nums backdrop-blur-md">
                  {String(activeOrder).padStart(2, "0")} / {String(filteredCourses.length).padStart(2, "0")}
                </span>
              </div>

              {/* Bottom Title over Vector Canvas */}
              <div className="absolute inset-x-5 bottom-4 text-white">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan">
                  {activeMeta.trackNote}
                </span>
                <h3 className="mt-1 text-xl font-bold leading-snug !text-white sm:text-2xl">
                  {activeCourse.title}
                </h3>
              </div>
            </div>

            {/* Active Track Quick Summary & Outcome */}
            <div className="p-6">
              <p className="leading-relaxed text-muted-foreground">
                {activeCourse.overview}
              </p>

              <div className="mt-5 rounded-xl border border-border bg-[#F8FAFC] p-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  <CheckCircle2 className="size-3.5" /> Key Outcome
                </span>
                <span className="mt-1.5 block text-sm font-semibold text-navy">
                  {activeCourse.outcomes[0]}
                </span>
              </div>

              {/* Progress Steps */}
              <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
                {filteredCourses.map((item) => (
                  <button
                    key={item.slug}
                    type="button"
                    aria-label={`Highlight ${item.title}`}
                    onClick={() => setActiveSlug(item.slug)}
                    className={cn(
                      "h-1.5 flex-1 cursor-pointer rounded-[100px] transition-all duration-300",
                      item.slug === activeCourse.slug
                        ? "bg-primary"
                        : "bg-border hover:bg-primary/40",
                    )}
                  />
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {activeCourse.modules.length} Practical Modules
                </span>
                <CtaLink to="/courses/$slug" params={{ slug: activeCourse.slug }}>
                  View Course
                </CtaLink>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT SEQUENTIAL ONE-BY-ONE APPEARING COURSE CARDS */}
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-1">
          {filteredCourses.map((course, idx) => {
            const Icon = course.icon;
            const isRevealed = revealedSlugs.has(course.slug);
            const isActive = course.slug === activeCourse.slug;
            const indexNum = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={course.slug}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-course-slug={course.slug}
                onMouseEnter={() => setActiveSlug(course.slug)}
                onFocus={() => setActiveSlug(course.slug)}
                className={cn(
                  "transform-gpu transition-[opacity,transform] duration-500 ease-out",
                  isRevealed
                    ? "translate-y-0 scale-100 opacity-100"
                    : "translate-y-6 scale-[0.98] opacity-0",
                )}
              >
                <Link
                  to="/courses/$slug"
                  params={{ slug: course.slug }}
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 sm:p-7",
                    isActive
                      ? "border-primary"
                      : "border-border hover:border-primary/50",
                  )}
                >
                  {/* Subtle left accent bar on active/hovered card */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-y-0 left-0 w-1 transition-opacity duration-300",
                      course.tone === "orange" ? "bg-[var(--color-accent-orange)]" : "bg-primary",
                      isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                    )}
                  />

                  <div>
                    {/* Top Row: Step Number + Animated Stroke Icon Ring + Category Badge */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-bold text-primary tabular-nums">
                          {indexNum}
                        </span>
                        <span
                          className={cn(
                            "relative grid size-11 place-items-center rounded-xl border transition-transform duration-300 group-hover:scale-105",
                            TONE_BADGE[course.tone],
                          )}
                        >
                          <svg
                            viewBox="0 0 44 44"
                            className="pointer-events-none absolute inset-0 size-full"
                            fill="none"
                            aria-hidden="true"
                          >
                            <rect
                              x="2"
                              y="2"
                              width="40"
                              height="40"
                              rx="10"
                              stroke={TONE_HEX[course.tone]}
                              strokeWidth="1.4"
                              strokeOpacity={isActive ? 0.9 : 0}
                              pathLength={100}
                              strokeDasharray="24 76"
                            >
                              {isActive && (
                                <animate
                                  attributeName="stroke-dashoffset"
                                  from="0"
                                  to="-100"
                                  dur="2.4s"
                                  repeatCount="indefinite"
                                />
                              )}
                            </rect>
                          </svg>
                          <Icon className="size-4" strokeWidth={1.9} />
                        </span>
                        <span className="mobile-r10 rounded-full border border-border bg-[#F8FAFC] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                          {course.category}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-muted-foreground">
                        <Layers className="size-3.5 text-primary" />
                        {course.modules.length} Modules
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="mt-5 text-xl font-bold leading-snug text-navy transition-colors group-hover:text-primary sm:text-2xl">
                      {course.title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-muted-foreground">
                      {course.tagline}
                    </p>

                    {/* Module Peek */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-navy/75">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                        Includes:
                      </span>
                      {course.modules.slice(0, 2).map((mod) => (
                        <span
                          key={mod.title}
                          className="mobile-r10 rounded-full border border-border bg-[#F8FAFC] px-2.5 py-0.5 font-medium"
                        >
                          {mod.title}
                        </span>
                      ))}
                      <span className="font-mono text-[11px] text-primary">
                        +{course.modules.length - 2} more
                      </span>
                    </div>
                  </div>

                  {/* Skills & Action Footer */}
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {course.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="mobile-r10 rounded-full border border-border bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-navy/80"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Explore Track
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
