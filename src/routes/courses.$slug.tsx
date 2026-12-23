import { createFileRoute, notFound } from "@tanstack/react-router";

import { FinalCTA } from "@/components/common/FinalCTA";
import { CourseCareersSection } from "@/components/courses/CourseCareersSection";
import { CourseCertificate } from "@/components/courses/CourseCertificate";
import { CourseCurriculumSection } from "@/components/courses/CourseCurriculumSection";
import { CourseFaqSection } from "@/components/courses/CourseFaqSection";
import { CourseHero } from "@/components/courses/CourseHero";
import { CourseLearningWorkflow } from "@/components/courses/CourseLearningWorkflow";
import { CourseOverviewSection } from "@/components/courses/CourseOverviewSection";
import { CourseProjectsSection } from "@/components/courses/CourseProjectsSection";
import { CourseStudentTracker } from "@/components/courses/CourseStudentTracker";
import { courses, getCourseDetail } from "@/data/courses";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { slug: course.slug };
  },
  head: ({ loaderData }) => {
    const c = courses.find((x) => x.slug === loaderData?.slug);
    const t = c ? `${c.title} Course — Breep Sofbiz` : "Course — Breep Sofbiz";
    return {
      meta: [
        { title: t },
        { name: "description", content: c?.tagline ?? "Course" },
        { property: "og:title", content: t },
        { property: "og:description", content: c?.tagline ?? "Course" },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  errorComponent: () => <p className="container-x py-40">Something went wrong.</p>,
  notFoundComponent: () => <p className="container-x py-40">Course not found.</p>,
  component: CoursePage,
});

function CoursePage() {
  const { slug } = Route.useLoaderData();
  const c = courses.find((x) => x.slug === slug)!;
  const details = getCourseDetail(c);

  return (
    <div className="overflow-x-hidden bg-white">
      <CourseHero course={c} />
      <CourseOverviewSection course={c} details={details} />
      <CourseCurriculumSection modules={details.detailedModules} />
      <CourseLearningWorkflow
        courseTitle={c.title}
        stages={details.learningWorkflow}
      />
      <CourseProjectsSection projects={details.projects} />
      <CourseCareersSection courseTitle={c.title} careers={details.careers} />
      <CourseFaqSection courseTitle={c.title} faqs={details.faqs} />
      <CourseStudentTracker course={c} details={details} />
      <CourseCertificate course={c} />
      <FinalCTA
        title={`Interested in ${c.title}?`}
        text="Send us an enquiry and we'll share current batch details."
        showSecondary={false}
      />
    </div>
  );
}
