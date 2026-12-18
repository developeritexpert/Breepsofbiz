import { Building2 } from "lucide-react";

import { serviceOverviewIndustries } from "@/data/services/servicesIndex";

export function IndustriesSection() {
  return (
    <section
      id="industries"
      className="container-x bg-[#F8FAFB] py-16 md:py-24"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          04 · Industries We Work With
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Domain-aware engineering across key industries.
        </h2>
        <p className="mt-3 text-[#56585E]">
          We adapt compliance, user journeys, integrations, and growth
          campaigns to the realities of each sector we serve.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {serviceOverviewIndustries.map((industry) => (
          <div
            key={industry.name}
            data-gsap-item
            className="rounded-2xl border border-[#DDE3E9] bg-white p-5 transition-colors hover:border-[#389EC2]/45 max-[767px]:rounded-[12px]"
          >
            <span className="grid size-9 place-items-center rounded-lg bg-[#389EC2]/10 text-[#389EC2]">
              <Building2 className="size-4" />
            </span>
            <h3 className="mt-3.5 text-base font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
              {industry.name}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#56585E]">
              {industry.focus}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
