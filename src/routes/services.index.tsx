import { createFileRoute } from "@tanstack/react-router";

import { FinalCTA } from "@/components/common/FinalCTA";
import { IndustriesSection } from "@/components/services/overview/IndustriesSection";
import { ServiceCategoriesSection } from "@/components/services/overview/ServiceCategoriesSection";
import { ServiceProcessOverview } from "@/components/services/overview/ServiceProcessOverview";
import { ServicesHero } from "@/components/services/overview/ServicesHero";
import { WhyServicesSection } from "@/components/services/overview/WhyServicesSection";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

const title = "Services — Breep Sofbiz";
const description =
  "From intelligent AI solutions and custom software to digital marketing, we create connected experiences that help businesses work smarter and grow stronger.";
const canonicalUrl = "https://breepsofbiz.vercel.app/services";

export const Route = createFileRoute("/services/")({
  head: () => ({
    links: [{ rel: "canonical", href: canonicalUrl }],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesOverviewPage,
});

function ServicesOverviewPage() {
  const revealRef = useGsapReveal<HTMLDivElement>("services-overview");

  return (
    <div ref={revealRef} className="bg-white">
      <ServicesHero />
      <ServiceCategoriesSection />
      <WhyServicesSection />
      <ServiceProcessOverview />
      <IndustriesSection />
      <FinalCTA
        title="Have a Business Challenge? Let's Find the Right Solution."
        text="Tell us what you're aiming to improve or build — we'll map the right architecture, automation, or growth strategy."
        primaryLabel="Let's Talk"
        showSecondary={false}
      />
    </div>
  );
}
