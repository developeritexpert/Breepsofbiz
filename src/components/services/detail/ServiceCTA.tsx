import { FinalCTA } from "@/components/common/FinalCTA";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceCTA({ service }: { service: ServiceDetailData }) {
  return (
    <FinalCTA
      title={service.cta.heading}
      text={service.cta.description}
      primaryLabel={service.cta.buttonLabel}
      showSecondary={false}
    />
  );
}
