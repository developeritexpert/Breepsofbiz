import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { HomeHero } from "@/components/home/HomeHero";
import { StatsMarquee } from "@/components/home/StatsMarquee";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { CoursesPreview } from "@/components/home/CoursesPreview";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { TechnologySection } from "@/components/home/TechnologySection";
import { Workflow } from "@/components/home/Workflow";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { HomeNewsletter } from "@/components/home/HomeNewsletter";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Breep Sofbiz — Build Your Digital Future" }, { name: "description", content: "Web development, design, AI automation and digital marketing by Breep Sofbiz." }, { property: "og:title", content: "Breep Sofbiz" }, { property: "og:description", content: "Build your digital future with Breep Sofbiz." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Home,
});

function Home() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bg-white">
      <HomeHero />
      <StatsMarquee />
      <AboutPreview />
      <ServicesShowcase />
      <CoursesPreview />
      <FeaturedProjects />
      <TechnologySection />
      <Workflow />
      <WhyChooseUs />
      <Testimonials />
      <HomeFAQ />
      <HomeNewsletter />
    </div>
  );
}
