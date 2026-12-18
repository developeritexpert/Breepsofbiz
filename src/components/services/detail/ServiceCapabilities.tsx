import { Layers } from "lucide-react";

import type { ServiceDetailData } from "@/data/services/types";

export function ServiceCapabilities({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="what-we-offer"
      className="container-x border-b border-border/70 bg-[#F8FAFB] py-14 md:py-20"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          02 · What We Offer
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Dedicated capabilities for {service.title}.
        </h2>
        <p className="mt-3 text-[#56585E]">
          Modular engineering, integration, and delivery scopes tailored to your
          exact workflow and technical landscape.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {service.capabilities.map((cap, index) => (
          <article
            key={cap.title}
            data-gsap-item
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-white p-6 transition-colors hover:border-[#389EC2]/45 max-[767px]:rounded-[12px]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-9 place-items-center rounded-lg bg-[#389EC2]/10 text-[#389EC2]">
                  <Layers className="size-4" />
                </span>
                <span className="font-mono text-xs text-[#56585E]/70">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56585E]">
                {cap.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
