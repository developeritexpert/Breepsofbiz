import type { ServiceDetailData, ServiceHeroVisualVariant } from "@/data/services/types";

const VARIANT_IMAGES: Record<ServiceHeroVisualVariant, string> = {
  "ai-workflow": "/images/services/ai-workflow.jpg",
  "ai-chat": "/images/services/ai-chat.jpg",
  "ai-agent": "/images/services/ai-agent.jpg",
  "ai-voice": "/images/services/ai-voice.jpg",
  "ai-rag": "/images/services/ai-rag.jpg",
  "web-platform": "/images/services/web-platform.jpg",
  "web-commerce": "/images/services/web-commerce.jpg",
  "web-mobile": "/images/services/web-mobile.jpg",
  "cloud-infra": "/images/services/cloud-infra.jpg",
  "cloud-integration": "/images/services/cloud-integration.jpg",
  "marketing-seo": "/images/services/marketing-seo.jpg",
  "marketing-growth": "/images/services/marketing-growth.jpg",
};

/**
 * Renders the service-matched digital illustration anchored at bottom-right
 * directly on the dark banner canvas with seamless alpha & blend-mode feathering.
 */
export function ServiceHeroVisual({ service }: { service: ServiceDetailData }) {
  const imageSrc = VARIANT_IMAGES[service.heroVisual];

  return (
    <div
      data-testid="service-hero-artwork"
      className="pointer-events-none absolute bottom-0 right-0 z-[1] h-[230px] w-[96%] max-w-[420px] select-none sm:h-[270px] sm:w-[80%] sm:max-w-[520px] md:h-[330px] md:w-[62%] md:max-w-[660px] lg:h-[390px] lg:w-[54%] lg:max-w-[740px] xl:h-[440px] xl:w-[48%] xl:max-w-[820px]"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, #000 72%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 36%, #000 76%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 32%, #000 72%), linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 36%, #000 76%)",
        maskComposite: "intersect",
        WebkitMaskComposite: "source-in",
      }}
    >
      <img
        src={imageSrc}
        alt={`${service.title} digital architecture illustration`}
        className="h-full w-full object-cover object-right-bottom opacity-80 mix-blend-screen contrast-[1.18] brightness-[0.9] sm:opacity-85 lg:opacity-95"
      />
    </div>
  );
}
