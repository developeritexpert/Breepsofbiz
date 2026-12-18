import { CheckCircle2 } from "lucide-react";

import type { ServiceDetailData } from "@/data/services/types";

export function ServiceBenefits({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="features-benefits"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          03 · Features &amp; Benefits
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Practical capabilities that translate into measurable business value.
        </h2>
      </div>

      <div data-gsap-stagger className="mt-10 grid gap-5 lg:grid-cols-2">
        {service.featuresBenefits.map((item) => (
          <article
            key={item.feature}
            data-gsap-item
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-6 max-[767px]:rounded-[12px]"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D1E20]">
                  <CheckCircle2 className="size-4 shrink-0 text-[#389EC2]" />
                  {item.feature}
                </span>
                <span className="rounded-full border border-[#F79C23]/35 bg-[#F79C23]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#C97308]">
                  {item.outcomeMetric}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#56585E]">
                {item.benefit}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
