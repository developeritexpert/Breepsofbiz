import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { courseCategories, courses } from "@/data/courses";
import { CourseCard } from "@/components/courses/CourseCard";
import { CtaLink } from "@/components/common/Button";
import { Marquee } from "@/components/common/Marquee";
import { cn } from "@/lib/utils";

const INITIAL_COUNT = 6;

export function CoursesPreview() {
  const [category, setCategory] = useState<(typeof courseCategories)[number]>("All");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const filteredCourses =
    category === "All" ? courses : courses.filter((c) => c.category === category);
  const visibleCourses = filteredCourses.slice(0, visibleCount);
  const hasMore = filteredCourses.length > visibleCount;

  const handleCategoryChange = (cat: (typeof courseCategories)[number]) => {
    setCategory(cat);
    setVisibleCount(INITIAL_COUNT);
  };

  return (
    <section id="courses" className="bg-white py-12 lg:py-24">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <span className="text-5xl font-bold leading-none text-primary md:text-6xl">02</span>
            <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Academy
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2>Courses that build real-world skills</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Practical, project-based training taught by engineers, designers, and marketers who build these systems every day.
              </p>
            </div>
            <CtaLink to="/courses" variant="outline">View All Courses</CtaLink>
          </div>
        </div>

        {/* Contained bordered curriculum marquee */}
        {/* <div className="mt-10 rounded-xl border border-border bg-white px-4 py-3">
        <Marquee speed={42}>
          {courses.map((c) => (
            <div key={c.slug} className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
              <span className="mobile-r10 rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {c.category}
              </span>
              <span className="text-sm font-semibold text-navy">{c.title}</span>
            </div>
          ))}
        </Marquee>
      </div> */}

        <div className="mt-8 lg:mt-16 flex flex-wrap gap-2" role="tablist" aria-label="Filter courses by category">
          {courseCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "rounded-[100px] border px-4 py-2 text-sm font-medium",
                category === cat
                  ? "border-primary bg-primary text-white shadow-soft"
                  : "border-border bg-white text-foreground/75 hover:border-primary/40 hover:text-navy",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleCourses.map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + INITIAL_COUNT)}
              className="inline-flex load-more-btn items-center gap-2.5 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-base font-bold text-white shadow-soft hover:border-[var(--dark)] hover:bg-[var(--dark)]"
            >
              Load More Courses
              <span className="grid size-7 place-items-center rounded-full bg-current/10">
                <ArrowDown className="size-4" />
              </span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
