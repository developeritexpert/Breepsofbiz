import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { courseCategories, courses, type Course } from "@/data/courses";
import { CtaLink } from "@/components/common/Button";
import { calculateCourseProgress, useAllCourseTracker } from "@/lib/course-tracker";
import { cn } from "@/lib/utils";

type CategoryFilter = (typeof courseCategories)[number];
type TrackCategory = Exclude<CategoryFilter, "All">;

const TRACK_ORDER: readonly TrackCategory[] = [
  "AI & Data",
  "Development",
  "Cloud & DevOps",
  "Design",
  "Marketing",
];

const CATEGORY_META: Record<
  TrackCategory,
  { trackNote: string; code: string; accent: string; pill: string }
> = {
  Development: {
    trackNote: "Production Code · React, Next.js, FastAPI, PHP & Mobile",
    code: "DEV // STACK",
    accent: "text-[#389EC2]",
    pill: "border-[#389EC2]/30 bg-[#389EC2]/10 text-[#389EC2]",
  },
  "AI & Data": {
    trackNote: "Applied Intelligence · LLMs, Agents, RAG, ML, CV & BI",
    code: "AI // NEURAL",
    accent: "text-[#389EC2]",
    pill: "border-[#5BC9DF]/35 bg-[#5BC9DF]/12 text-[#1D7FA3]",
  },
  Design: {
    trackNote: "Visual Craft · UI/UX Systems, AI Tools & Brand Identity",
    code: "UX // VECTOR",
    accent: "text-[#D9820F]",
    pill: "border-[#F79C23]/35 bg-[#F79C23]/12 text-[#C97308]",
  },
  Marketing: {
    trackNote: "Measurable Growth · SEO, AI Campaigns, Content & Analytics",
    code: "MKT // GROWTH",
    accent: "text-[#D9820F]",
    pill: "border-[#F79C23]/35 bg-[#F79C23]/12 text-[#C97308]",
  },
  "Cloud & DevOps": {
    trackNote: "Infrastructure · Cloud-Native, Docker, Kubernetes & Security",
    code: "OPS // CLOUD",
    accent: "text-[#389EC2]",
    pill: "border-[#5BC9DF]/35 bg-[#5BC9DF]/12 text-[#1D7FA3]",
  },
};

const TONE_BADGE: Record<Course["tone"], string> = {
  blue: "bg-primary/12 text-primary border-primary/25",
  orange:
    "bg-[var(--color-accent-orange)]/14 text-[var(--color-amber)] border-[var(--color-accent-orange)]/30",
  cyan: "bg-cyan/16 text-primary border-cyan/35",
};

const TONE_HEX: Record<Course["tone"], string> = {
  blue: "var(--color-primary-blue)",
  orange: "var(--color-accent-orange)",
  cyan: "var(--color-light-cyan)",
};

/**
 * Animated category-specific kinetic blueprint inside the sticky right inspector card.
 * Reacts both to the hovered/active course category and the live auto-stepping module index.
 */
function SpotlightStrokeVisual({
  course,
  activeModuleIdx,
}: {
  course: Course;
  activeModuleIdx: number;
}) {
  const Icon = course.icon;
  const strokeHex = TONE_HEX[course.tone];
  const secondaryHex =
    course.tone === "orange" ? "var(--color-light-cyan)" : "var(--color-accent-orange)";

  return (
    <div
      key={course.slug}
      className="relative aspect-[16/9] w-full overflow-hidden bg-[#080E14]"
      style={{
        backgroundImage:
          "radial-gradient(52% 62% at 24% 20%, rgba(56,158,194,0.18), transparent 72%), radial-gradient(48% 58% at 86% 84%, rgba(247,156,35,0.14), transparent 70%), radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)",
        backgroundSize: "100% 100%, 100% 100%, 18px 18px",
      }}
    >
      <style>{`
        @keyframes courseChipFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes courseScanSweep {
          0% { transform: translateY(-40px); opacity: 0; }
          20% { opacity: 0.55; }
          80% { opacity: 0.55; }
          100% { transform: translateY(230px); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .course-chip-float, .course-scan-sweep { animation: none !important; }
        }
      `}</style>

      {/* Ambient scanning beam */}
      <div
        aria-hidden="true"
        className="course-scan-sweep pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-[#5BC9DF]/10 to-transparent"
        style={{ animation: "courseScanSweep 4.8s ease-in-out infinite" }}
      />

      <svg viewBox="0 0 440 250" className="absolute inset-0 size-full" fill="none" aria-hidden="true">
        {/* Background radar crosshairs */}
        <line x1="24" y1="125" x2="148" y2="125" stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="292" y1="125" x2="416" y2="125" stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="220" y1="16" x2="220" y2="62" stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="3 5" />
        <line x1="220" y1="188" x2="220" y2="234" stroke="rgba(148,163,184,0.16)" strokeWidth="1" strokeDasharray="3 5" />

        {/* Category-specific kinetic motion layers */}
        {course.category === "AI & Data" && (
          <g>
            {/* Outer multi-faceted attention halo + neural tensor waves */}
            <circle cx="220" cy="125" r="76" stroke={strokeHex} strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="4 8">
              <animateTransform attributeName="transform" type="rotate" from="0 220 125" to="360 220 125" dur="20s" repeatCount="indefinite" />
            </circle>
            <polygon
              points="220,56 280,90 280,160 220,194 160,160 160,90"
              stroke={secondaryHex}
              strokeOpacity="0.5"
              strokeWidth="1.4"
              pathLength={100}
              strokeDasharray="24 10"
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-68" dur="3.6s" repeatCount="indefinite" />
            </polygon>
            {/* Synaptic wave paths */}
            {[
              { id: `ai-w1-${course.slug}`, d: "M 54 78 Q 130 44, 178 106", col: strokeHex, dur: "2.4s" },
              { id: `ai-w2-${course.slug}`, d: "M 54 172 Q 130 206, 178 144", col: secondaryHex, dur: "2.8s" },
              { id: `ai-w3-${course.slug}`, d: "M 386 78 Q 310 44, 262 106", col: secondaryHex, dur: "2.5s" },
              { id: `ai-w4-${course.slug}`, d: "M 386 172 Q 310 206, 262 144", col: strokeHex, dur: "2.7s" },
            ].map((w) => (
              <g key={w.id}>
                <path id={w.id} d={w.d} stroke={w.col} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 4" />
                <circle r="3.4" fill="#ffffff" stroke={w.col} strokeWidth="1.5">
                  <animateMotion dur={w.dur} repeatCount="indefinite">
                    <mpath href={`#${w.id}`} />
                  </animateMotion>
                </circle>
              </g>
            ))}
          </g>
        )}

        {course.category === "Development" && (
          <g strokeLinecap="round" strokeLinejoin="round">
            {/* Layered code architecture frame */}
            <rect x="128" y="60" width="184" height="130" rx="16" stroke={strokeHex} strokeOpacity="0.3" strokeWidth="1.3" strokeDasharray="22 10">
              <animate attributeName="stroke-dashoffset" from="0" to="-64" dur="4.2s" repeatCount="indefinite" />
            </rect>
            {/* Dynamic code angle brackets */}
            <path d="M 150 104 L 122 125 L 150 146" stroke={secondaryHex} strokeWidth="2.4" pathLength={100} strokeDasharray="100">
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.35;0.78;1" dur="3.4s" repeatCount="indefinite" />
            </path>
            <path d="M 290 104 L 318 125 L 290 146" stroke={secondaryHex} strokeWidth="2.4" pathLength={100} strokeDasharray="100">
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.35;0.78;1" dur="3.4s" repeatCount="indefinite" />
            </path>
            {/* Bidirectional microservice loop */}
            <path
              id={`dev-bus-${course.slug}`}
              d="M 74 74 H 366 V 176 H 74 Z"
              stroke={strokeHex}
              strokeOpacity="0.22"
              strokeWidth="1.3"
              strokeDasharray="4 6"
            />
            <circle r="3.6" fill="#080E14" stroke={strokeHex} strokeWidth="1.8">
              <animateMotion dur="5.6s" repeatCount="indefinite">
                <mpath href={`#${`dev-bus-${course.slug}`}`} />
              </animateMotion>
            </circle>
            <circle r="3" fill={secondaryHex}>
              <animateMotion dur="5.6s" begin="-2.8s" repeatCount="indefinite">
                <mpath href={`#${`dev-bus-${course.slug}`}`} />
              </animateMotion>
            </circle>
          </g>
        )}

        {course.category === "Cloud & DevOps" && (
          <g>
            {/* Dual 3D-tilted cluster orbits */}
            <ellipse cx="220" cy="125" rx="112" ry="44" stroke={strokeHex} strokeOpacity="0.4" strokeWidth="1.4" strokeDasharray="10 7">
              <animate attributeName="stroke-dashoffset" from="0" to="-34" dur="2.4s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="220" cy="125" rx="44" ry="88" stroke={secondaryHex} strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" from="0" to="28" dur="2.8s" repeatCount="indefinite" />
            </ellipse>
            {/* Infinity CI/CD deployment loop */}
            <path
              id={`ops-inf-${course.slug}`}
              d="M 220 125 C 260 72, 344 72, 344 125 C 344 178, 260 178, 220 125 C 180 72, 96 72, 96 125 C 96 178, 180 178, 220 125 Z"
              stroke={strokeHex}
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
            <circle r="4" fill="#ffffff" stroke={secondaryHex} strokeWidth="1.8">
              <animateMotion dur="4.2s" repeatCount="indefinite">
                <mpath href={`#ops-inf-${course.slug}`} />
              </animateMotion>
            </circle>
          </g>
        )}

        {course.category === "Design" && (
          <g>
            {/* Perspective vector grid & sliding alignment guides */}
            <rect x="136" y="64" width="168" height="122" rx="22" stroke={strokeHex} strokeOpacity="0.42" strokeWidth="1.4" strokeDasharray="14 8">
              <animate attributeName="stroke-dashoffset" from="0" to="-44" dur="3.6s" repeatCount="indefinite" />
            </rect>
            <line x1="90" y1="90" x2="350" y2="90" stroke={secondaryHex} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 4">
              <animate attributeName="y1" values="76;174;76" dur="6s" repeatCount="indefinite" />
              <animate attributeName="y2" values="76;174;76" dur="6s" repeatCount="indefinite" />
            </line>
            {/* Bezier vector spline */}
            <path
              id={`ux-bez-${course.slug}`}
              d="M 74 178 C 140 50, 300 200, 366 72"
              stroke={secondaryHex}
              strokeOpacity="0.65"
              strokeWidth="2"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.42;0.82;1" dur="3.8s" repeatCount="indefinite" />
            </path>
            <circle r="4" fill="#080E14" stroke={strokeHex} strokeWidth="2">
              <animateMotion dur="3.8s" repeatCount="indefinite">
                <mpath href={`#ux-bez-${course.slug}`} />
              </animateMotion>
            </circle>
          </g>
        )}

        {course.category === "Marketing" && (
          <g>
            {/* Radar ripple pulses */}
            {[0, 1.2].map((delay) => (
              <circle key={delay} cx="220" cy="125" r="40" fill="none" stroke={strokeHex} strokeWidth="1.3">
                <animate attributeName="r" values="42;92" dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.65;0" dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" />
              </circle>
            ))}
            {/* Rotating radar sweep arm */}
            <line x1="220" y1="125" x2="220" y2="38" stroke={secondaryHex} strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round">
              <animateTransform attributeName="transform" type="rotate" from="0 220 125" to="360 220 125" dur="4.5s" repeatCount="indefinite" />
            </line>
            {/* Growth trend curve */}
            <path
              id={`mkt-curve-${course.slug}`}
              d="M 68 188 L 136 146 L 184 162 L 266 96 L 372 64"
              stroke={secondaryHex}
              strokeOpacity="0.72"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;0.45;0.82;1" dur="3.5s" repeatCount="indefinite" />
            </path>
            <circle r="3.8" fill="#ffffff" stroke={secondaryHex} strokeWidth="1.8">
              <animateMotion dur="3.5s" repeatCount="indefinite">
                <mpath href={`#mkt-curve-${course.slug}`} />
              </animateMotion>
            </circle>
          </g>
        )}

        {/* Dual counter-rotating core telemetry rings */}
        <circle cx="220" cy="125" r="52" stroke={strokeHex} strokeOpacity="0.32" strokeWidth="1.3" strokeDasharray="5 7">
          <animateTransform attributeName="transform" type="rotate" from="0 220 125" to="360 220 125" dur="14s" repeatCount="indefinite" />
        </circle>
        <circle cx="220" cy="125" r="39" fill="#0E1720" stroke={strokeHex} strokeWidth="2" pathLength={100} strokeDasharray="70 30">
          <animateTransform attributeName="transform" type="rotate" from="360 220 125" to="0 220 125" dur="7.5s" repeatCount="indefinite" />
        </circle>

        {/* Bottom 6-Module Synchronized Spectrum Bars */}
        <g transform="translate(154, 214)">
          {Array.from({ length: 6 }).map((_, idx) => {
            const isStep = idx === activeModuleIdx;
            const barColor = isStep ? secondaryHex : strokeHex;
            return (
              <rect
                key={idx}
                x={idx * 24}
                y={isStep ? 0 : 6}
                width="14"
                height={isStep ? 18 : 12}
                rx="3"
                fill={barColor}
                fillOpacity={isStep ? "0.95" : "0.28"}
              />
            );
          })}
        </g>
      </svg>

      {/* Center pulsed course emblem */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="relative grid size-14 place-items-center rounded-full border bg-[#0B1219] text-white shadow-[0_0_24px_rgba(56,158,194,0.28)] transition-transform duration-300"
          style={{ borderColor: strokeHex }}
        >
          <Icon className="size-6" style={{ color: strokeHex }} strokeWidth={1.75} />
        </div>
      </div>

      {/* Gently levitating corner skill telemetry chips */}
      {course.skills.slice(0, 4).map((skill, idx) => {
        const pos =
          idx === 0
            ? "left-3.5 top-12"
            : idx === 1
              ? "right-3.5 top-12"
              : idx === 2
                ? "left-3.5 bottom-12"
                : "right-3.5 bottom-12";

        return (
          <span
            key={skill}
            style={{
              animation: `courseChipFloat 3.6s ease-in-out ${idx * 0.45}s infinite`,
            }}
            className={cn(
              "course-chip-float mobile-r10 pointer-events-none absolute rounded-full border border-white/15 bg-[#0E1720]/92 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white/90",
              pos,
            )}
          >
            {skill}
          </span>
        );
      })}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080E14] via-[#080E14]/70 to-transparent"
      />
    </div>
  );
}

/**
 * Compact Directory Row Tile (optimized for 28 courses side-by-side in 2 columns).
 * Clicking navigates directly to the syllabus page; hovering/focusing syncs the right sticky inspector.
 */
function CourseIndexTile({
  course,
  orderNum,
  isActive,
  progressPercent,
  onActivate,
}: {
  course: Course;
  orderNum: string;
  isActive: boolean;
  progressPercent: number;
  onActivate: (slug: string) => void;
}) {
  const Icon = course.icon;

  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      data-course-slug={course.slug}
      onMouseEnter={() => onActivate(course.slug)}
      onFocus={() => onActivate(course.slug)}
      className={cn(
        "group relative flex min-w-0 items-start gap-3.5 overflow-hidden rounded-xl border bg-white p-4 transition-colors duration-150 max-[767px]:rounded-[12px]",
        isActive
          ? "border-[#389EC2] bg-[#F8FCFE]"
          : "border-[#DDE3E9] hover:border-[#389EC2]/60 hover:bg-[#FAFDFE]",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 w-[3px] transition-opacity duration-150",
          course.tone === "orange" ? "bg-[var(--color-accent-orange)]" : "bg-[#389EC2]",
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      />

      <span
        className={cn(
          "mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl border transition-transform duration-150 group-hover:scale-105",
          TONE_BADGE[course.tone],
        )}
      >
        <Icon className="size-4.5" strokeWidth={1.9} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10.5px] font-bold text-[#389EC2] tabular-nums">
            #{orderNum} · {course.modules.length} MODULES
          </span>
          <span className="flex items-center gap-1.5">
            {progressPercent > 0 && (
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums",
                  progressPercent >= 100
                    ? "bg-[#F79C23]/15 text-[#C97308]"
                    : "bg-[#389EC2]/12 text-[#389EC2]",
                )}
              >
                {progressPercent}%
              </span>
            )}
            <ArrowUpRight
              aria-hidden="true"
              className={cn(
                "size-3.5 shrink-0 transition-transform duration-150",
                isActive
                  ? "translate-x-0.5 -translate-y-0.5 text-[#389EC2]"
                  : "text-muted-foreground/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#389EC2]",
              )}
            />
          </span>
        </div>

        <h3 className="mt-1 truncate text-[16px] font-bold leading-snug text-[#1D1E20] transition-colors group-hover:text-[#389EC2] max-[767px]:!text-[18px]">
          {course.title}
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-[#56585E]">
          {course.tagline}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          {course.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-[#DDE3E9] bg-[#F8FAFB] px-2 py-0.5 font-mono text-[10px] font-medium text-[#1D1E20]/80"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {progressPercent > 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] bg-[#DDE3E9]"
        >
          <span
            className={cn(
              "block h-full transition-all duration-300",
              progressPercent >= 100 ? "bg-[#F79C23]" : "bg-[#389EC2]",
            )}
            style={{ width: `${progressPercent}%` }}
          />
        </span>
      )}
    </Link>
  );
}

/**
 * Interactive Split-Workspace 28-Course Catalog for /courses:
 * - Filter strip with clean bordered tabs + live keyword search + Student Course Tracker bar
 * - Left: Compact multi-track 2-column course directory (`courses-grouped-matrix` / `courses-filtered-grid`)
 * - Right: Sticky dark Live Blueprint Inspector with interactive module completion tracking
 */
export function CoursesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyInProgress, setOnlyInProgress] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string>(courses[0]!.slug);
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const { progressMap, toggleCheckpoint, resetAllCourses, getSummary } =
    useAllCourseTracker();

  const trackerSummary = useMemo(() => getSummary(courses), [getSummary]);
  const overallPercent =
    trackerSummary.totalAvailableItems > 0
      ? Math.round(
          (trackerSummary.totalCompletedItems / trackerSummary.totalAvailableItems) *
            100,
        )
      : 0;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCat =
        selectedCategory === "All" || course.category === selectedCategory;
      if (!matchesCat) return false;
      if (onlyInProgress && (progressMap[course.slug]?.length ?? 0) === 0) {
        return false;
      }
      if (!normalizedQuery) return true;

      return (
        course.title.toLowerCase().includes(normalizedQuery) ||
        course.tagline.toLowerCase().includes(normalizedQuery) ||
        course.category.toLowerCase().includes(normalizedQuery) ||
        course.skills.some((skill) => skill.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [selectedCategory, onlyInProgress, progressMap, normalizedQuery]);

  const activeCourse =
    filteredCourses.find((c) => c.slug === activeSlug) ??
    filteredCourses[0] ??
    courses[0]!;
  const activeMeta = CATEGORY_META[activeCourse.category];
  const activeOrder = Math.max(
    1,
    filteredCourses.findIndex((c) => c.slug === activeCourse.slug) + 1,
  );
  const activeCourseDoneIds = progressMap[activeCourse.slug] ?? [];
  const activeCourseDoneSet = new Set(activeCourseDoneIds);
  const activeModuleProgress = calculateCourseProgress(
    activeCourseDoneIds.filter((id) => id.startsWith("mod-")),
    activeCourse.modules.length,
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setActiveModuleIdx(0);
    if (reducedMotion || activeCourse.modules.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveModuleIdx((prev) => (prev + 1) % activeCourse.modules.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [activeCourse.slug, activeCourse.modules.length, reducedMotion]);

  useEffect(() => {
    if (
      filteredCourses.length > 0 &&
      !filteredCourses.some((c) => c.slug === activeSlug)
    ) {
      setActiveSlug(filteredCourses[0]!.slug);
    }
  }, [filteredCourses, activeSlug]);

  const groupedTracks = useMemo(() => {
    return TRACK_ORDER.map((categoryName, idx) => ({
      trackNum: String(idx + 1).padStart(2, "0"),
      categoryName,
      meta: CATEGORY_META[categoryName],
      items: filteredCourses.filter((c) => c.category === categoryName),
    })).filter((group) => group.items.length > 0);
  }, [filteredCourses]);

  const showGroupedByTrack =
    selectedCategory === "All" &&
    !onlyInProgress &&
    !normalizedQuery &&
    groupedTracks.length > 1;

  return (
    <section id="courses-list" className="container-x bg-white pb-16 pt-10 md:pb-20 md:pt-12">
      {/* Top Category Tabs + Keyword Search Bar */}
      <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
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
                  "inline-flex cursor-pointer items-center gap-2 rounded-[100px] border bg-white px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                  isSelected
                    ? "border-[#389EC2] text-[#1D1E20]"
                    : "border-border text-muted-foreground hover:border-[#389EC2]/45 hover:text-navy",
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "font-mono text-[11px] tabular-nums",
                    isSelected ? "text-[#389EC2]" : "text-muted-foreground/75",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills or courses..."
              aria-label="Search courses or skills"
              className="w-full rounded-full border border-border bg-[#F8FAFB] py-2 pl-9 pr-8 text-sm text-navy placeholder:text-muted-foreground focus:border-primary focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear course search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-navy"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            <BookOpen className="size-3.5 text-primary" />
            {filteredCourses.length} Tracks
          </span>
        </div>
      </div>

      {/* Student Course Tracker Bar */}
      <div
        data-testid="student-course-tracker-bar"
        className="mt-5 flex flex-col gap-3 rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between max-[767px]:rounded-[12px]"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-[#389EC2]/12 text-[#389EC2]">
              <CheckCircle2 className="size-4" aria-hidden="true" />
            </span>
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                Student Course Tracker
              </span>
              <span className="text-xs font-semibold text-[#1D1E20] sm:text-sm">
                {trackerSummary.startedCourses > 0
                  ? `${trackerSummary.startedCourses} of ${courses.length} tracks started · ${trackerSummary.totalCompletedItems} modules completed`
                  : "Check off modules on any course to save your learning progress"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="h-2 w-28 overflow-hidden rounded-full bg-[#DDE3E9]">
              <div
                className="h-full rounded-full bg-[#389EC2] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold text-[#1D1E20] tabular-nums">
              {overallPercent}%
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {trackerSummary.startedCourses > 0 && (
            <>
              <button
                type="button"
                aria-pressed={onlyInProgress}
                onClick={() => setOnlyInProgress((prev) => !prev)}
                className={cn(
                  "cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
                  onlyInProgress
                    ? "border-[#389EC2] bg-[#389EC2] text-white"
                    : "border-[#DDE3E9] bg-white text-[#1D1E20] hover:border-[#389EC2]",
                )}
              >
                My In-Progress ({trackerSummary.startedCourses})
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllCourses();
                  setOnlyInProgress(false);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DDE3E9] bg-white px-3 py-1 text-xs font-medium text-[#56585E] transition-colors hover:border-[#1D1E20]/30 hover:text-[#1D1E20]"
              >
                <RotateCcw className="size-3" aria-hidden="true" />
                Reset
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Asymmetric Workbench: Left Multi-Track Directory + Right Sticky Dark Inspector */}
      {filteredCourses.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-[#F8FAFB] p-10 text-center">
          <p className="text-base font-semibold text-navy">
            No courses match your current filters.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your filter or searching another skill like AI, React, or Docker.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setOnlyInProgress(false);
            }}
            className="btn-cta mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.22fr_0.78fr] min-[1600px]:grid-cols-[1.32fr_0.68fr]">
          {/* LEFT: Compact Scannable Course Directory */}
          <div className="min-w-0">
            {showGroupedByTrack ? (
              <div className="space-y-10" data-testid="courses-grouped-matrix">
                {groupedTracks.map((group) => (
                  <div key={group.categoryName}>
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em]",
                            group.meta.pill,
                          )}
                        >
                          Track {group.trackNum}
                        </span>
                        <h3 className="text-lg font-bold text-[#1D1E20] sm:text-xl">
                          {group.categoryName}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-muted-foreground">
                        {group.items.length} Courses
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {group.items.map((course) => {
                        const globalOrder = String(
                          courses.findIndex((c) => c.slug === course.slug) + 1,
                        ).padStart(2, "0");
                        const modProgress = calculateCourseProgress(
                          (progressMap[course.slug] ?? []).filter((id) =>
                            id.startsWith("mod-"),
                          ),
                          course.modules.length,
                        );
                        return (
                          <CourseIndexTile
                            key={course.slug}
                            course={course}
                            orderNum={globalOrder}
                            isActive={course.slug === activeCourse.slug}
                            progressPercent={modProgress.percent}
                            onActivate={setActiveSlug}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div
                data-testid="courses-filtered-grid"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                {filteredCourses.map((course, idx) => {
                  const modProgress = calculateCourseProgress(
                    (progressMap[course.slug] ?? []).filter((id) =>
                      id.startsWith("mod-"),
                    ),
                    course.modules.length,
                  );
                  return (
                    <CourseIndexTile
                      key={course.slug}
                      course={course}
                      orderNum={String(idx + 1).padStart(2, "0")}
                      isActive={course.slug === activeCourse.slug}
                      progressPercent={modProgress.percent}
                      onActivate={setActiveSlug}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: Sticky Dark Live Syllabus Inspector */}
          <aside className="min-w-0 lg:sticky lg:top-24" aria-label="Course syllabus preview">
            <div
              data-testid="course-live-spotlight"
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#080E14] text-white max-[767px]:rounded-[12px]"
            >
              <div className="relative">
                <SpotlightStrokeVisual course={activeCourse} activeModuleIdx={activeModuleIdx} />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="mobile-r10 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                    {activeMeta.code}
                  </span>
                  <span className="mobile-r10 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-bold text-[#5BC9DF] tabular-nums">
                    {String(activeOrder).padStart(2, "0")} /{" "}
                    {String(filteredCourses.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="absolute inset-x-5 bottom-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                    <Sparkles className="size-3 text-[#F79C23]" />
                    Live Syllabus Inspector · M0{activeModuleIdx + 1}
                  </span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                    {activeCourse.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-white/60">
                    <Layers className="size-3 text-[#389EC2]" />
                    {activeCourse.modules.length} Modules
                  </span>
                </div>

                <h3 className="mt-1.5 text-xl font-bold leading-snug !text-white">
                  {activeCourse.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {activeCourse.overview}
                </p>

                {/* Compact Interactive 6-Module Roadmap + Progress Checkboxes */}
                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-2 pb-0.5">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      Curriculum Tracker
                    </span>
                    <span className="font-mono text-[10px] font-semibold text-[#5BC9DF] tabular-nums">
                      {activeModuleProgress.completedCount}/{activeCourse.modules.length} done (
                      {activeModuleProgress.percent}%)
                    </span>
                  </div>
                  {activeCourse.modules.slice(0, 6).map((mod, mIdx) => {
                    const isModActive = mIdx === activeModuleIdx;
                    const checkpointId = `mod-${mIdx}`;
                    const isChecked = activeCourseDoneSet.has(checkpointId);

                    return (
                      <div
                        key={mod.title}
                        onMouseEnter={() => setActiveModuleIdx(mIdx)}
                        className={cn(
                          "flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-200",
                          isModActive
                            ? "border-[#5BC9DF]/45 bg-[#5BC9DF]/10"
                            : "border-white/10 bg-white/[0.03] hover:border-white/20",
                        )}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={isChecked}
                            aria-label={`Mark ${mod.title} complete`}
                            onClick={() =>
                              toggleCheckpoint(activeCourse.slug, checkpointId)
                            }
                            className={cn(
                              "grid size-4.5 shrink-0 cursor-pointer place-items-center rounded border transition-colors",
                              isChecked
                                ? "border-[#5BC9DF] bg-[#5BC9DF] text-[#080E14]"
                                : "border-white/30 bg-transparent text-transparent hover:border-[#5BC9DF]",
                            )}
                          >
                            <Check className="size-3" strokeWidth={2.6} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveModuleIdx(mIdx)}
                            className={cn(
                              "min-w-0 flex-1 cursor-pointer truncate text-left text-xs font-medium transition-colors",
                              isChecked
                                ? "text-white/60 line-through decoration-white/35"
                                : isModActive
                                  ? "text-white"
                                  : "text-white/85",
                            )}
                          >
                            <span
                              className={cn(
                                "mr-1.5 font-mono text-[10px] font-bold",
                                isModActive ? "text-[#F79C23]" : "text-[#5BC9DF]",
                              )}
                            >
                              0{mIdx + 1}
                            </span>
                            {mod.title}
                          </button>
                        </div>
                        <span className="hidden shrink-0 truncate font-mono text-[10px] text-white/45 sm:inline sm:max-w-[130px]">
                          {mod.topics}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Career Outcome + Certificate Highlight */}
                <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#5BC9DF]/25 bg-[#5BC9DF]/[0.07] p-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#5BC9DF]" />
                  <span className="text-xs font-medium text-white/90">
                    {activeCourse.outcomes[0]}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-white/70">
                    <Award className="size-3.5 text-[#F79C23]" />
                    Certificate Included
                  </span>

                  <CtaLink to="/courses/$slug" params={{ slug: activeCourse.slug }}>
                    View Syllabus
                  </CtaLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
