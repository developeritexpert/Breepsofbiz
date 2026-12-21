import { Link } from "@tanstack/react-router";
import { Cpu } from "lucide-react";

import { CtaLink } from "@/components/common/Button";
import type { ServiceDetailData } from "@/data/services/types";

import { ServiceHeroVisual } from "./ServiceHeroVisual";

const MINOR_WORDS = new Set([
  "&",
  "and",
  "or",
  "in",
  "on",
  "to",
  "for",
  "of",
  "with",
  "from",
  "your",
  "the",
  "a",
]);

function splitHeadingGradient(heading: string): { lead: string; accent: string } {
  const words = heading.trim().split(/\s+/);
  if (words.length <= 2) {
    return { lead: "", accent: heading };
  }

  let cut = words.length - 2;
  if (cut > 1 && MINOR_WORDS.has(words[cut - 1]!.toLowerCase())) {
    cut -= 1;
  }

  return {
    lead: words.slice(0, cut).join(" "),
    accent: words.slice(cut).join(" "),
  };
}

export function ServiceHero({ service }: { service: ServiceDetailData }) {
  const { lead, accent } = splitHeadingGradient(service.heroHeading);

  return (
    <section
      id="service-hero"
      data-header-theme="dark"
      className="service-detail-hero relative overflow-x-clip border-b border-white/10 bg-[#070d16] pb-12 pt-28 text-white max-[767px]:pb-10 max-[767px]:pt-24 sm:pt-32 xl:pb-16 xl:pt-36"
    >
      {/* Ambient cyan & warm amber studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 12% 18%, rgba(56,158,194,0.20), transparent 70%), radial-gradient(45% 55% at 88% 72%, rgba(247,156,35,0.14), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Bottom-right absolute digital artwork matching the opened service */}
      <ServiceHeroVisual service={service} />

      {/* Full-section readability veil over left edge so text never clashes on compact screens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,13,22,0.86) 0%, rgba(7,13,22,0.52) 48%, rgba(7,13,22,0.08) 85%, transparent 100%)",
        }}
      />

      <div className="container-x relative z-10">
        {/* Breadcrumb: Home / Services / Category / Service */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-4 text-xs font-medium text-white/65"
        >
          <Link to="/" className="transition-colors hover:text-[#5BC9DF]">
            Home
          </Link>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <Link to="/" hash="services" className="transition-colors hover:text-[#5BC9DF]">
            Services
          </Link>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <span className="text-white/75">{service.categoryName}</span>
          <span aria-hidden="true" className="text-white/35">
            /
          </span>
          <span className="font-semibold text-white" aria-current="page">
            {service.title}
          </span>
        </nav>

        {/* Full-width text layout */}
        <div className="mt-8 w-full xl:mt-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold backdrop-blur-sm">
            <span className="size-2 rounded-full bg-[var(--color-bright-orange)]" />
            <span className="text-gradient">{service.categoryName}</span>
          </span>

          <h2 className="mt-5 w-full max-w-5xl !text-white">
            {lead ? `${lead} ` : null}
            <span className="text-gradient">{accent}</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-relaxed text-white/80">
            {service.heroDescription}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink to="/contact" variant="primary">
              Discuss Your Project
            </CtaLink>
            <CtaLink
              to="/"
              hash="services"
              variant="outline"
              className="border-white/20 bg-white/[0.06] text-white hover:border-[#5BC9DF] hover:bg-white/10 hover:text-white"
            >
              Explore Services
            </CtaLink>
          </div>

          <div className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
            <Cpu className="size-3.5 text-[#5BC9DF]" />
            <span>{service.technologies.length} Core Technologies Deployed for {service.title}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
