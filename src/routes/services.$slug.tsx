import { createFileRoute, notFound } from "@tanstack/react-router";

import { Testimonials } from "@/components/home/Testimonials";
import { RelatedServices } from "@/components/services/detail/RelatedServices";
import { ServiceAiRelation } from "@/components/services/detail/ServiceAiRelation";
import { ServiceBenefits } from "@/components/services/detail/ServiceBenefits";
import { ServiceCTA } from "@/components/services/detail/ServiceCTA";
import { ServiceCapabilities } from "@/components/services/detail/ServiceCapabilities";
import { ServiceFAQ } from "@/components/services/detail/ServiceFAQ";
import { ServiceHero } from "@/components/services/detail/ServiceHero";
import { ServiceIndustries } from "@/components/services/detail/ServiceIndustries";
import { ServiceIntro } from "@/components/services/detail/ServiceIntro";
import { ServiceTechnologies } from "@/components/services/detail/ServiceTechnologies";
import { ServiceWorkflowSection } from "@/components/services/detail/ServiceWorkflowSection";
import { getServiceBySlug } from "@/data/services/servicesIndex";
import { useGsapReveal } from "@/hooks/use-gsap-reveal";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) {
      throw notFound();
    }
    return { service };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { service } = loaderData;
    const canonicalUrl = `https://breepsofbiz.vercel.app/services/${service.slug}`;

    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: [
        { title: service.seoTitle },
        { name: "description", content: service.seoDescription },
        { property: "og:title", content: service.seoTitle },
        { property: "og:description", content: service.seoDescription },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service } = Route.useLoaderData();
  const revealRef = useGsapReveal<HTMLDivElement>(service.slug);

  return (
    <div ref={revealRef} className="service-detail-page bg-white">
      <ServiceHero service={service} />
      <ServiceIntro service={service} />
      <ServiceCapabilities service={service} />
      <ServiceAiRelation service={service} />
      <ServiceBenefits service={service} />
      <ServiceTechnologies service={service} />
      <ServiceWorkflowSection service={service} />
      <ServiceIndustries service={service} />
      <Testimonials />
      <RelatedServices service={service} />
      <ServiceFAQ service={service} />
      <ServiceCTA service={service} />
    </div>
  );
}
