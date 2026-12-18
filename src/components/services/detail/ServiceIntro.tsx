import type { ServiceDetailData } from "@/data/services/types";

export function ServiceIntro({ service }: { service: ServiceDetailData }) {
  const blocks = [
    { label: "What It Is", text: service.introduction.whatItIs },
    { label: "The Problem It Solves", text: service.introduction.problemSolved },
    {
      label: "Why Businesses Need It",
      text: service.introduction.whyBusinessesNeedIt,
    },
    { label: "How Breep Sofbiz Helps", text: service.introduction.howBreepHelps },
  ];

  return (
    <section
      id="service-overview"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
    >
      <div
        data-gsap-reveal
        className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            01 · Service Introduction
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            Understanding {service.title}.
          </h2>
          <p className="mt-4 text-[#56585E]">{service.shortDescription}</p>
        </div>

        <div
          data-gsap-stagger
          className="grid gap-4 sm:grid-cols-2"
        >
          {blocks.map((block, index) => (
            <article
              key={block.label}
              data-gsap-item
              className="rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-6 max-[767px]:rounded-[12px]"
            >
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                0{index + 1} · {block.label}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-[#56585E]">
                {block.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
