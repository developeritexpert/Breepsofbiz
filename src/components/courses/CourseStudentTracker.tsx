import { Award, Check, CheckCircle2, RotateCcw, Target } from "lucide-react";
import type { Course } from "@/data/courses";
import type { CourseExtendedDetails } from "@/data/courses-extended";
import {
  calculateCourseProgress,
  getCheckpointIdsForCourse,
  useAllCourseTracker,
} from "@/lib/course-tracker";
import { cn } from "@/lib/utils";

/**
 * Interactive Student Progress Tracker for individual course detail pages (/courses/$slug).
 * Persists checked curriculum modules and hands-on projects in localStorage cleanly.
 */
export function CourseStudentTracker({
  course,
  details,
}: {
  course: Course;
  details: CourseExtendedDetails;
}) {
  const { progressMap, toggleCheckpoint, setCourseCheckpoints } = useAllCourseTracker();

  const modules = details.detailedModules;
  const projects = details.projects;
  const allIds = getCheckpointIdsForCourse(modules.length, projects.length);
  const completedIds = progressMap[course.slug] ?? [];
  const completedSet = new Set(completedIds);

  const { completedCount, percent, status } = calculateCourseProgress(
    completedIds,
    allIds.length,
  );

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percent / 100) * circumference;

  const milestones = [
    { label: "Enrolled", reached: true },
    { label: "Core Modules", reached: percent >= 35 },
    { label: "Project Build", reached: percent >= 75 },
    { label: "Certificate Ready", reached: percent >= 100 },
  ];

  return (
    <section
      id="course-tracker"
      data-testid="course-student-tracker"
      aria-labelledby="course-tracker-heading"
      className="border-t border-slate-200/75 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="container-x">
        <div className="rounded-2xl border border-[#DDE3E9] bg-[#080E14] p-6 text-white sm:p-8 lg:p-10 max-[767px]:rounded-[12px]">
          {/* Header Row: Ring Progress + Status + Quick Controls */}
          <div className="flex flex-col gap-6 border-b border-white/10 pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4 sm:items-center sm:gap-5">
              {/* Circular Completion Gauge */}
              <div className="relative grid size-20 shrink-0 place-items-center">
                <svg className="-rotate-90 size-20" viewBox="0 0 80 80" aria-hidden="true">
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke={percent >= 100 ? "#F79C23" : "#5BC9DF"}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-[stroke-dashoffset] duration-300"
                  />
                </svg>
                <span className="absolute font-mono text-sm font-bold text-white tabular-nums">
                  {percent}%
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#5BC9DF]">
                    Student Course Tracker
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold",
                      status === "Certificate Ready"
                        ? "border-[#F79C23]/45 bg-[#F79C23]/15 text-[#F79C23]"
                        : status === "In Progress"
                          ? "border-[#5BC9DF]/45 bg-[#5BC9DF]/15 text-[#5BC9DF]"
                          : "border-white/15 bg-white/[0.06] text-white/70",
                    )}
                  >
                    {status}
                  </span>
                </div>
                <h2
                  id="course-tracker-heading"
                  className="mt-1.5 text-xl font-bold !text-white sm:text-2xl"
                >
                  Track Your {course.title} Progress
                </h2>
                <p className="mt-1 text-xs text-white/65 sm:text-sm">
                  Check off completed modules and capstone builds to track readiness toward your{" "}
                  <a
                    href="#course-certificate"
                    className="text-[#5BC9DF] underline-offset-4 hover:underline"
                  >
                    completion certificate
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-xs font-semibold text-white tabular-nums">
                {completedCount} / {allIds.length} Checkpoints
              </span>

              {completedCount < allIds.length ? (
                <button
                  type="button"
                  onClick={() => setCourseCheckpoints(course.slug, allIds)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#5BC9DF]/40 bg-[#5BC9DF]/15 px-3.5 py-2 text-xs font-semibold text-[#5BC9DF] transition-colors hover:bg-[#5BC9DF] hover:text-[#080E14]"
                >
                  <CheckCircle2 className="size-3.5" aria-hidden="true" />
                  Mark All Complete
                </button>
              ) : (
                <a
                  href="#course-certificate"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#F79C23]/45 bg-[#F79C23] px-3.5 py-2 text-xs font-semibold text-[#080E14] transition-opacity hover:opacity-90"
                >
                  <Award className="size-3.5" aria-hidden="true" />
                  View Certificate
                </a>
              )}

              {completedCount > 0 && (
                <button
                  type="button"
                  onClick={() => setCourseCheckpoints(course.slug, [])}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/75 transition-colors hover:border-white/30 hover:text-white"
                >
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* 4-Stage Milestone Bar */}
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {milestones.map((m, idx) => (
              <div
                key={m.label}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2 transition-colors",
                  m.reached
                    ? "border-[#5BC9DF]/40 bg-[#5BC9DF]/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-white/45",
                )}
              >
                <span
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold",
                    m.reached ? "bg-[#5BC9DF] text-[#080E14]" : "bg-white/10 text-white/55",
                  )}
                >
                  {m.reached ? <Check className="size-3" strokeWidth={2.6} /> : idx + 1}
                </span>
                <span className="truncate text-xs font-semibold">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Dual Checklist Grid: Modules + Projects */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-white/55">
                Curriculum Modules ({modules.length})
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {modules.map((mod, idx) => {
                  const id = `mod-${idx}`;
                  const checked = completedSet.has(id);
                  return (
                    <button
                      key={mod.title}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleCheckpoint(course.slug, id)}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5BC9DF]",
                        checked
                          ? "border-[#5BC9DF]/50 bg-[#5BC9DF]/12"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors",
                          checked
                            ? "border-[#5BC9DF] bg-[#5BC9DF] text-[#080E14]"
                            : "border-white/25 bg-transparent text-transparent",
                        )}
                      >
                        <Check className="size-3.5" strokeWidth={2.6} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] font-semibold text-[#5BC9DF]">
                          MODULE {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "block truncate text-xs font-semibold sm:text-sm",
                            checked ? "text-white line-through decoration-white/40" : "text-white/90",
                          )}
                        >
                          {mod.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-white/55">
                <Target className="size-3.5 text-[#F79C23]" aria-hidden="true" />
                Practical Projects ({projects.length})
              </h3>
              <div className="mt-3 space-y-2">
                {projects.map((proj, idx) => {
                  const id = `proj-${idx}`;
                  const checked = completedSet.has(id);
                  return (
                    <button
                      key={proj.title}
                      type="button"
                      role="checkbox"
                      aria-checked={checked}
                      onClick={() => toggleCheckpoint(course.slug, id)}
                      className={cn(
                        "flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F79C23]",
                        checked
                          ? "border-[#F79C23]/55 bg-[#F79C23]/12"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors",
                          checked
                            ? "border-[#F79C23] bg-[#F79C23] text-[#080E14]"
                            : "border-white/25 bg-transparent text-transparent",
                        )}
                      >
                        <Check className="size-3.5" strokeWidth={2.6} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[10px] font-semibold text-[#F79C23]">
                          PROJECT {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={cn(
                            "block truncate text-xs font-semibold sm:text-sm",
                            checked ? "text-white line-through decoration-white/40" : "text-white/90",
                          )}
                        >
                          {proj.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
