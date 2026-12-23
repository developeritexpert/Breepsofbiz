import {
  Briefcase,
  Building2,
  Clapperboard,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Plane,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";

import type { ServiceDetailData } from "@/data/services/types";

function getSectorIcon(industry: string): LucideIcon {
  const lower = industry.toLowerCase();
  if (lower.includes("health") || lower.includes("clinic") || lower.includes("wellness")) {
    return HeartPulse;
  }
  if (lower.includes("educat") || lower.includes("learn") || lower.includes("school")) {
    return GraduationCap;
  }
  if (lower.includes("commerce") || lower.includes("retail")) {
    return ShoppingBag;
  }
  if (lower.includes("finance") || lower.includes("fintech") || lower.includes("banking")) {
    return Landmark;
  }
  if (lower.includes("manufact") || lower.includes("industrial")) {
    return Factory;
  }
  if (lower.includes("logist") || lower.includes("supply")) {
    return Truck;
  }
  if (lower.includes("travel") || lower.includes("hospital")) {
    return Plane;
  }
  if (lower.includes("media") || lower.includes("publish")) {
    return Clapperboard;
  }
  if (lower.includes("real estate") || lower.includes("property")) {
    return Building2;
  }
  return Briefcase;
}

export function ServiceIndustries({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="industries-served"
      className="container-x border-b border-border/70 py-14 md:py-20"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          07 · Used in Sectors
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Sectors deploying {service.title}.
        </h2>
        <p className="mt-3 text-[#56585E]">
          Practical industry applications where organizations rely on this
          service to streamline operations, conversions, and digital delivery.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {service.industries.map((item) => {
          const SectorIcon = getSectorIcon(item.industry);
          return (
            <article
              key={item.industry}
              data-gsap-item
              className="rounded-2xl border border-[#DDE3E9] bg-white p-6 transition-colors hover:border-[#389EC2]/45 max-[767px]:rounded-[12px]"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#389EC2]/10 text-[#389EC2]">
                  <SectorIcon className="size-4" />
                </span>
                <h3 className="text-base font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                  {item.industry}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#56585E]">
                {item.useCase}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
