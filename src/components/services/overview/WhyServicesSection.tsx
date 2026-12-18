import { CheckCircle2 } from "lucide-react";

import { serviceOverviewWhy } from "@/data/services/servicesIndex";

export function WhyServicesSection() {
  return (
    <section
      id="why-services"
      className="container-x border-b border-border/70 bg-[#F8FAFB] py-16 md:py-24"
    >
      <div
        data-gsap-reveal
        className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            02 · Why Choose Our Services
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            Built around business outcomes, not unnecessary complexity.
          </h2>
          <p className="mt-4 max-w-lg text-[#56585E]">
            Every architecture choice, interface pattern, and marketing
            campaign is guided by what moves operational efficiency and
            revenue forward cleanly.
          </p>
        </div>

        <div
          data-gsap-stagger
          className="grid gap-4 sm:grid-cols-2"
        >
          {serviceOverviewWhy.map((item, idx) => (
            <div
              key={item.title}
              data-gsap-item
              className="flex flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-white p-6 max-[767px]:rounded-[12px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="grid size-9 place-items-center rounded-lg bg-[#389EC2]/10 text-[#389EC2]">
                    <CheckCircle2 className="size-4.5" />
                  </span>
                  <span className="font-mono text-xs text-[#56585E]/70">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#56585E]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
