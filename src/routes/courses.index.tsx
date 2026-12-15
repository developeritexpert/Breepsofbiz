import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { CoursesShowcase } from "@/components/courses/CoursesShowcase";
import { CourseEnquiryForm } from "@/components/courses/CourseEnquiryForm";
import { courseFaqs } from "@/data/faqs";

export const Route = createFileRoute("/courses/")({
  head: () => ({ meta: [{ title: "Courses — Breep Sofbiz" }, { name: "description", content: "Practical, project-based courses in technology and design." }, { property: "og:title", content: "Courses — Breep Sofbiz" }, { property: "og:description", content: "Practical, project-based courses in technology and design." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bg-white">
      <PageHero badge="Courses" title="Courses" text="Practical, project-based courses in technology and design." />
      <CoursesShowcase />
      <CourseEnquiryForm />
      <HomeFAQ items={courseFaqs} fullWidth className="pt-0 lg:pt-24" />
    </div>
  );
}
