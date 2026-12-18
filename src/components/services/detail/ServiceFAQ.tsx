import { FAQ } from "@/components/common/FAQ";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceFAQ({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="service-faq"
      className="container-x border-b border-border/70 bg-[#F8FAFB] py-14 md:py-20"
    >
      <div
        data-gsap-reveal
        className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            08 · Frequently Asked Questions
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            Common questions about {service.title}.
          </h2>
          <p className="mt-3 text-[#56585E]">
            Practical details on architecture, integrations, scope estimation,
            and ongoing maintenance.
          </p>
        </div>

        <FAQ items={service.faqs} />
      </div>
    </section>
  );
}
