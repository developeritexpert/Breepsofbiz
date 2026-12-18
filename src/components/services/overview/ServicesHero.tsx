import { Bot, CloudCog, Code2, Sparkles, TrendingUp } from "lucide-react";

import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";

const hubNodes = [
  {
    num: "01",
    label: "AI & Automation",
    meta: "Agents · Workflows · RAG",
    icon: Bot,
    color: "text-[#5BC9DF] bg-[#5BC9DF]/12 border-[#5BC9DF]/30",
  },
  {
    num: "02",
    label: "Web & App Platforms",
    meta: "React · Commerce · Mobile",
    icon: Code2,
    color: "text-[#389EC2] bg-[#389EC2]/12 border-[#389EC2]/30",
  },
  {
    num: "03",
    label: "Cloud & Integrations",
    meta: "APIs · CRM/ERP · Infra",
    icon: CloudCog,
    color: "text-[#5BC9DF] bg-[#5BC9DF]/12 border-[#5BC9DF]/30",
  },
  {
    num: "04",
    label: "Digital Growth",
    meta: "SEO · Ads · Funnels",
    icon: TrendingUp,
    color: "text-[#F79C23] bg-[#F79C23]/12 border-[#F79C23]/30",
  },
] as const;

export function ServicesHero() {
  return (
    <section
      id="page-hero"
      className="relative overflow-hidden border-b border-border/70 bg-[#F8FAFB] pb-14 pt-32 max-[767px]:pb-10 max-[767px]:pt-28 md:pb-16 md:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#389EC2]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#F79C23]/8 blur-3xl"
      />

      <div className="container-x relative">
        <div className="grid min-w-0 items-center gap-10 xl:grid-cols-[1.08fr_0.92fr] xl:gap-12">
          <div className="min-w-0">
            <span className="hero-badge">
              <span className="dot" />
              31 Specialized Services · 4 Core Practices
            </span>

            <h1 className="mt-6 max-w-3xl text-[#1D1E20]">
              Digital Services Built to{" "}
              <TypingGradient text="Move Your Business Forward." />
            </h1>

            <p className="mt-5 max-w-2xl leading-relaxed text-[#56585E]">
              From intelligent AI solutions and custom software to digital
              marketing, we create connected experiences that help businesses
              work smarter and grow stronger.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#service-categories"
                className="btn-cta inline-flex items-center gap-2.5 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-sm font-bold text-white shadow-soft transition-colors hover:border-[var(--dark)] hover:bg-[var(--dark)]"
              >
                Explore Our Services
              </a>
              <CtaLink to="/contact" variant="outline">
                Discuss Your Project
              </CtaLink>
            </div>
          </div>

          {/* Connected Digital Ecosystem Visual */}
          <div
            data-gsap-reveal
            className="relative min-w-0 rounded-2xl border border-[#DDE3E9] bg-[#0D141A] p-5 text-white shadow-soft max-[767px]:rounded-[12px] sm:p-6"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2">
                <span className="size-2 animate-pulse rounded-full bg-[#5BC9DF] motion-reduce:animate-none" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
                  Connected Service Architecture
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-[#5BC9DF]">
                <Sparkles className="size-3" />4 Integrated Pillars
              </span>
            </div>

            <div className="relative mt-4 grid gap-3 sm:grid-cols-2">
              {hubNodes.map((node) => {
                const Icon = node.icon;
                return (
                  <div
                    key={node.num}
                    className="group rounded-xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-[#5BC9DF]/45 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`grid size-9 place-items-center rounded-lg border ${node.color}`}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="font-mono text-[11px] text-white/45">
                        {node.num}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-white">
                      {node.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-white/60">
                      {node.meta}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Bottom interconnected bus */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-gradient-to-r from-[#389EC2]/15 via-white/[0.03] to-[#F79C23]/15 px-3.5 py-2.5">
              <span className="text-xs font-medium text-white/85">
                Unified Data · Shared APIs · Measurable Growth
              </span>
              <span className="font-mono text-[11px] font-semibold text-[#F79C23]">
                End-to-End Delivery →
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
