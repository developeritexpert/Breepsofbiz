import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronDown, ChevronLeft } from "lucide-react";
import { courses, type Course } from "@/data/courses";
import { cn } from "@/lib/utils";
import { getCourseIcon } from "./courseIcons";
import { CourseLearningJourneyVisual } from "./CourseLearningJourneyVisual";

interface MobileCoursesMenuProps {
  onNavigate: () => void;
}

const COURSE_TONE_BADGE: Record<Course["tone"], string> = {
  cyan: "bg-[#389EC2]/12 text-[#389EC2]",
  blue: "bg-[#5BC9DF]/15 text-[#1D7FA3]",
  orange: "bg-[#F79C23]/14 text-[#C97308]",
};

export function MobileCoursesMenu({ onNavigate }: MobileCoursesMenuProps) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [openCourseSlug, setOpenCourseSlug] = useState<string | null>(courses[0]?.slug ?? null);

  const toggleCourse = (slug: string) => {
    setOpenCourseSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="rounded-xl bg-muted/40">
      <div className="flex items-center justify-between gap-1">
        <Link
          to="/courses"
          onClick={onNavigate}
          className="flex min-h-[44px] flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
          activeProps={{ className: "!bg-primary/10 !text-primary" }}
        >
          <span>Courses</span>
        </Link>
        <button
          type="button"
          onClick={() => setCoursesOpen((prev) => !prev)}
          aria-expanded={coursesOpen}
          aria-controls="mobile-courses-accordion"
          aria-label={coursesOpen ? "Collapse courses catalog" : "Expand courses catalog"}
          className="mr-1 grid min-h-[44px] min-w-[44px] place-items-center rounded-lg text-foreground/75 transition-colors hover:bg-muted"
        >
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-200 motion-reduce:transition-none",
              coursesOpen && "rotate-180",
            )}
          />
        </button>
      </div>

      <div
        id="mobile-courses-accordion"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
          coursesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-2 px-2 pb-3 pt-1">
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-white px-2.5 py-2">
              <button
                type="button"
                onClick={() => setCoursesOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              >
                <ChevronLeft className="size-3.5" />
                Back
              </button>
              <Link
                to="/courses"
                onClick={onNavigate}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-[#389EC2] transition-colors hover:bg-[#389EC2]/8"
              >
                All Courses
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="space-y-1.5">
              {courses.map((course) => {
                const isOpen = openCourseSlug === course.slug;
                const Icon = getCourseIcon(course.slug, course.icon);
                const panelId = `mobile-course-${course.slug}`;

                return (
                  <div
                    key={course.slug}
                    className={cn(
                      "rounded-xl border transition-colors",
                      isOpen ? "border-[#389EC2]/30 bg-white shadow-xs" : "border-border/60 bg-white/80",
                    )}
                  >
                    <div className="flex min-h-[46px] items-center justify-between gap-1 px-2 py-1.5">
                      <Link
                        to="/courses/$slug"
                        params={{ slug: course.slug }}
                        onClick={onNavigate}
                        className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg px-1.5 py-1 text-left"
                      >
                        <span
                          className={cn(
                            "grid size-8 shrink-0 place-items-center rounded-lg",
                            COURSE_TONE_BADGE[course.tone],
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                            {course.category}
                          </span>
                          <span className="block truncate text-[13px] font-semibold text-[#1D1E20]">
                            {course.title}
                          </span>
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCourse(course.slug)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        aria-label={`Toggle ${course.title} overview`}
                        className="grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted/60"
                      >
                        <ChevronDown
                          className={cn(
                            "size-4 transition-transform duration-200 motion-reduce:transition-none",
                            isOpen && "rotate-180 text-[#389EC2]",
                          )}
                        />
                      </button>
                    </div>

                    <div
                      id={panelId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-border/60 px-3 pb-3 pt-2.5">
                          <p className="text-xs leading-relaxed text-[#56585E]">
                            {course.tagline}
                          </p>

                          <Link
                            to="/courses/$slug"
                            params={{ slug: course.slug }}
                            onClick={onNavigate}
                            tabIndex={isOpen ? 0 : -1}
                            className="mt-2.5 flex min-h-[40px] items-center justify-between rounded-lg bg-[#389EC2]/10 px-3 py-2 text-xs font-semibold text-[#389EC2] hover:bg-[#389EC2]/15"
                          >
                            <span>Explore {course.title}</span>
                            <ArrowUpRight className="size-3.5" />
                          </Link>

                          {isOpen && (
                            <div className="mt-2.5">
                              <CourseLearningJourneyVisual course={course} theme="light" compact />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
