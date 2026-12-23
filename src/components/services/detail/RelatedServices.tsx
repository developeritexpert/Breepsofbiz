import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { getRelatedServices } from "@/data/services/servicesIndex";
import type { ServiceDetailData } from "@/data/services/types";

export function RelatedServices({ service }: { service: ServiceDetailData }) {
  const related = getRelatedServices(service);
  if (related.length === 0) return null;

  return (
    <section
      id="related-services"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
    >
      <div
        data-gsap-reveal
        className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
            08 · Related Services
          </span>
          <h2 className="mt-2.5 text-[#1D1E20]">
            Complementary capabilities to pair with this solution.
          </h2>
        </div>

        <Link
          to="/"
          hash="services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#389EC2] hover:text-[#1D1E20]"
        >
          Explore all services
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div
        data-gsap-stagger
        className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 min-[1200px]:grid-cols-4"
      >
        {related.map((item) => (
          <Link
            key={item.slug}
            to="/services/$slug"
            params={{ slug: item.slug }}
            data-gsap-item
            className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-5 transition-all hover:border-[#389EC2]/50 hover:bg-white hover:shadow-soft max-[767px]:rounded-[12px]"
          >
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#389EC2]">
                {item.categoryName}
              </span>
              <h3 className="mt-2.5 text-base font-semibold text-[#1D1E20] transition-colors group-hover:text-[#389EC2] max-[767px]:!text-[20px]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#56585E]">
                {item.shortDescription}
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1E20] group-hover:text-[#389EC2]">
              Explore service
              <ArrowRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
