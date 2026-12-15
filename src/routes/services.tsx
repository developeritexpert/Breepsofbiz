import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { PageHero } from "@/components/common/PageHero";
import { FinalCTA } from "@/components/common/FinalCTA";
import { ServicesArchitecture } from "@/components/services/ServicesArchitecture";
import { DeliveryFlowchart } from "@/components/services/DeliveryFlowchart";
import { EngagementMatrix } from "@/components/services/EngagementMatrix";
import { HomeFAQ } from "@/components/home/HomeFAQ";

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [{ title: "Services — Breep Sofbiz" }, { name: "description", content: "Interactive AI, design, development and marketing services." }, { property: "og:title", content: "Services — Breep Sofbiz" }, { property: "og:description", content: "Interactive AI, design, development and marketing services." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Page,
});

function Page() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref}>
      <PageHero badge="Services" title="Services" text="Interactive AI, design, development and marketing services." />
      <ServicesArchitecture />
      <DeliveryFlowchart />
      <EngagementMatrix />
      <HomeFAQ fullWidth className="py-0" />
      <FinalCTA />
    </div>
  );
}
