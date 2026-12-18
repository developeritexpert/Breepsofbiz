import { Building2 } from "lucide-react";

import type { ServiceDetailData } from "@/data/services/types";

export function ServiceIndustries({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="industries-served"
      className="container-x border-b border-border/70 bg-[#F8FAFB] py-14 md:py-20"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          06 · Industries We Serve
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Where {service.title} creates real impact.
        </h2>
        <p className="mt-3 text-[#56585E]">
          Relevant use cases across industries where this service directly
          improves workflows, conversion, or reliability.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {service.industries.map((item) => (
          <article
            key={item.industry}
            data-gsap-item
            className="rounded-2xl border border-[#DDE3E9] bg-white p-6 transition-colors hover:border-[#389EC2]/45 max-[767px]:rounded-[12px]"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#389EC2]/10 text-[#389EC2]">
                <Building2 className="size-4" />
              </span>
              <h3 className="text-base font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                {item.industry}
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#56585E]">
              {item.useCase}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
