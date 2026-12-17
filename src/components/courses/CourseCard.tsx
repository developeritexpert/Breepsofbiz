import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/data/courses";

export const toneIcon: Record<Course["tone"], string> = {
  blue: "bg-primary/12 text-primary",
  orange: "bg-accent/18 text-[color-mix(in_oklab,var(--brand-orange)_70%,black)]",
  cyan: "bg-cyan/18 text-primary",
};

/** Pure typographic bento course card without hover animations. */
export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      className="mobile-r10 flex flex-col rounded-[1.5rem] border border-border bg-card p-5 lg:p-8 hover:border-primary/50"
    >
      <div className="flex items-center justify-between gap-3">
        <span className={`grid size-12 place-items-center rounded-xl ${toneIcon[course.tone]}`}>
          <course.icon className="size-5" />
        </span>
        <span className="mobile-r10 rounded-full border border-border bg-secondary/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {course.category}
        </span>
      </div>

      <h3 className="mt-4 lg:mt-7 text-[20px] min-[576px]:text-2xl font-semibold text-navy">{course.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{course.tagline}</p>

      <div className="mt-4 lg:mt-6 flex flex-wrap gap-1.5 border-t border-border pt-3 lg:pt-5">
        {course.skills.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="mobile-r10 rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-xs font-medium text-foreground/80"
          >
            {skill}
          </span>
        ))}
      </div>

      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
        View Course <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}
