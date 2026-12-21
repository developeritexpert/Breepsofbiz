import { Bot, ShieldCheck, Sparkles } from "lucide-react";

import { getServiceAiRelation } from "@/data/services/serviceAiRelations";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceAiRelation({ service }: { service: ServiceDetailData }) {
  const aiRelation = getServiceAiRelation(service.slug);

  return (
    <section
      id="ai-integration-fit"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
    >
      <div
        data-gsap-reveal
        className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start"
      >
        <div>
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            <Sparkles className="size-3.5 text-[#F79C23]" />
            03 · {aiRelation.badge}
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            {aiRelation.headline}{" "}
            <span className="text-gradient">{aiRelation.accentWord}</span>
          </h2>
          <p className="mt-4 text-[#56585E]">{aiRelation.summary}</p>

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#389EC2]/25 bg-[#F8FAFB] p-4 max-[767px]:rounded-[12px]">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#389EC2]/12 text-[#389EC2]">
              <ShieldCheck className="size-4" />
            </span>
            <div>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D1E20]">
                Engineering Guardrail
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#56585E]">
                {aiRelation.guardrailNote}
              </p>
            </div>
          </div>
        </div>

        <div data-gsap-stagger className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {aiRelation.pillars.map((pillar, idx) => (
            <article
              key={pillar.title}
              data-gsap-item
              className="rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-5 transition-colors hover:border-[#389EC2]/50 max-[767px]:rounded-[12px] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#0D141A] text-[#5BC9DF]">
                    <Bot className="size-4" />
                  </span>
                  <h3 className="text-base font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                    {pillar.title}
                  </h3>
                </div>
                <span className="rounded-full border border-[#389EC2]/30 bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#389EC2]">
                  0{idx + 1} · {pillar.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#56585E]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
