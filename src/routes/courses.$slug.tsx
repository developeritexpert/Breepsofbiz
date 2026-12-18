import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { courses } from "@/data/courses";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { CurriculumWorkflow } from "@/components/courses/CurriculumWorkflow";
import { CourseCertificate } from "@/components/courses/CourseCertificate";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { slug: course.slug };
  },
  head: ({ loaderData }) => {
    const c = courses.find((x) => x.slug === loaderData?.slug);
    const t = c ? `${c.title} Course — Breep Sofbiz` : "Course — Breep Sofbiz";
    return { meta: [{ title: t }, { name: "description", content: c?.tagline ?? "Course" }, { property: "og:title", content: t }, { property: "og:description", content: c?.tagline ?? "Course" }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  errorComponent: () => <p className="container-x py-40">Something went wrong.</p>,
  notFoundComponent: () => <p className="container-x py-40">Course not found.</p>,
  component: CoursePage,
});

function CoursePage() {
  const { slug } = Route.useLoaderData();
  const c = courses.find((x) => x.slug === slug)!;
  return (
    <div className="overflow-x-hidden">
      <PageHero
        badge={c.category}
        title={c.title}
        text={c.tagline}
        breadcrumb={
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-muted-foreground/60" />
              </li>
              <li>
                <Link to="/courses" className="transition-colors hover:text-primary">
                  Courses
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-3.5 text-muted-foreground/60" />
              </li>
              <li aria-current="page" className="font-semibold text-navy">
                {c.title}
              </li>
            </ol>
          </nav>
        }
      />
      <section
        id="course-details"
        className="container-x grid gap-8 py-10 sm:gap-10 sm:py-12 lg:grid-cols-2 lg:gap-12 lg:py-16"
      >
        <div className="min-w-0">
          <h2 className="text-2xl font-semibold sm:text-3xl">Overview</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground sm:mt-4">{c.overview}</p>
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-semibold sm:text-2xl">What you'll learn</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm sm:mt-4 sm:text-base">
            {c.learn.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
        <CurriculumWorkflow modules={c.modules} />
      </section>
      <CourseCertificate course={c} />
      <FinalCTA title={`Interested in ${c.title}?`} text="Send us an enquiry and we'll share current batch details." />
    </div>
  );
}
