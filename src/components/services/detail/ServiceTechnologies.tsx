import { getTechBadgeInfo } from "@/data/services/servicesIndex";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceTechnologies({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="technologies"
      className="container-x border-b border-border/70 bg-[#0D141A] py-14 text-white md:py-20"
    >
      <div
        data-gsap-reveal
        className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#5BC9DF]">
            04 · Technologies We Use
          </span>
          <h2 className="mt-2.5 !text-white">
            Purpose-selected stack for {service.title}.
          </h2>
          <p className="mt-3 text-white/75">
            Every tool is chosen for maintainability, speed, security, and clean
            integration with your environment.
          </p>
        </div>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
      >
        {service.technologies.map((techName) => {
          const info = getTechBadgeInfo(techName);
          return (
            <div
              key={techName}
              data-gsap-item
              className="flex min-w-0 items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 transition-colors hover:border-[#5BC9DF]/45 hover:bg-white/[0.07]"
            >
              {info.icon ? (
                <img
                  src={info.icon}
                  alt={`${info.name} icon`}
                  loading="lazy"
                  className="size-7 shrink-0 object-contain"
                />
              ) : (
                <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#389EC2]/20 font-mono text-xs font-bold text-[#5BC9DF]">
                  {info.shortCode}
                </span>
              )}
              <span className="truncate text-sm font-medium text-white">
                {info.name}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
