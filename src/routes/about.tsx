import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { AboutContent } from "@/components/about/AboutContent";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About Us — Breep Sofbiz" }, { name: "description", content: "Designers, developers and marketers building meaningful digital results." }, { property: "og:title", content: "About Us — Breep Sofbiz" }, { property: "og:description", content: "Designers, developers and marketers building meaningful digital results." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="bg-white">
      <PageHero badge="About Us" title="About Us" text="Designers, developers and marketers building meaningful digital results." />
      <AboutContent />
      <FinalCTA
        title="Work with our studio or train with our mentors."
        text="Planning a web or AI build, or looking for practical cohort details? Reach out and we'll point you to the right team."
      />
    </div>
  );
}
