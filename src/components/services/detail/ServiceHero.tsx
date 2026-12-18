import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { CtaLink } from "@/components/common/Button";
import type { ServiceDetailData } from "@/data/services/types";

import { ServiceHeroVisual } from "./ServiceHeroVisual";

export function ServiceHero({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="service-hero"
      className="relative overflow-hidden border-b border-border/70 bg-[#F8FAFB] pb-14 pt-32 max-[767px]:pb-10 max-[767px]:pt-28 md:pb-16 md:pt-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#389EC2]/8 blur-3xl"
      />

      <div className="container-x relative">
        {/* Breadcrumb: Home / Services / Category / Service */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#56585E]"
        >
          <Link to="/" className="transition-colors hover:text-[#389EC2]">
            Home
          </Link>
          <ChevronRight className="size-3.5 text-[#56585E]/60" />
          <Link to="/services" className="transition-colors hover:text-[#389EC2]">
            Services
          </Link>
          <ChevronRight className="size-3.5 text-[#56585E]/60" />
          <Link
            to="/services"
            hash={service.categorySlug}
            className="transition-colors hover:text-[#389EC2]"
          >
            {service.categoryName}
          </Link>
          <ChevronRight className="size-3.5 text-[#56585E]/60" />
          <span className="font-semibold text-[#1D1E20]" aria-current="page">
            {service.title}
          </span>
        </nav>

        <div className="mt-6 grid min-w-0 items-center gap-10 xl:grid-cols-[1.08fr_0.92fr] xl:gap-12">
          <div className="min-w-0">
            <span className="hero-badge">
              <span className="dot" />
              {service.categoryName}
            </span>

            <h1 className="mt-5 text-[#1D1E20]">{service.heroHeading}</h1>

            <p className="mt-5 max-w-2xl leading-relaxed text-[#56585E]">
              {service.heroDescription}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink to="/contact" variant="primary">
                Discuss Your Project
              </CtaLink>
              <CtaLink to="/services" variant="outline">
                Explore Our Services
              </CtaLink>
            </div>
          </div>

          <ServiceHeroVisual service={service} />
        </div>
      </div>
    </section>
  );
}
