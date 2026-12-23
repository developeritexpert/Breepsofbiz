import { Cpu } from "lucide-react";

import { getTechBadgeInfo } from "@/data/services/servicesIndex";
import type { ServiceDetailData } from "@/data/services/types";

export function ServiceTechnologies({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="technologies"
      className="border-b border-border/70 bg-[#F8FAFB] py-14 md:py-20"
    >
      <div className="container-x">
        <div
          data-gsap-reveal
          className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start"
        >
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
              <Cpu className="size-3.5" />
              05 · Technologies We Use
            </span>
            <h2 className="mt-2.5 text-[#1D1E20]">
              Purpose-selected stack for{" "}
              <span className="text-gradient">{service.title}</span>.
            </h2>
            <p className="mt-4 text-[#56585E]">
              Every tool is chosen for maintainability, speed, security, and
              clean integration with your environment—never bloated with
              unnecessary dependencies.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#DDE3E9] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#1D1E20]">
              <span className="size-2 rounded-full bg-[#389EC2]" />
              {service.technologies.length} Production Stack Technologies
            </div>
          </div>

          <div
            data-gsap-stagger
            className="grid grid-cols-1 gap-3.5 min-[480px]:grid-cols-2 min-[1600px]:grid-cols-3"
          >
            {service.technologies.map((techName) => {
              const info = getTechBadgeInfo(techName);
              return (
                <article
                  key={techName}
                  data-gsap-item
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-white p-4 transition-colors hover:border-[#389EC2]/50 max-[767px]:rounded-[12px] sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#DDE3E9] bg-[#F8FAFB]">
                      {info.icon ? (
                        <img
                          src={info.icon}
                          alt={`${info.name} icon`}
                          loading="lazy"
                          className="size-6 object-contain"
                        />
                      ) : (
                        <span className="font-mono text-xs font-bold text-[#389EC2]">
                          {info.shortCode}
                        </span>
                      )}
                    </span>

                    <span className="rounded-full border border-[#DDE3E9] bg-[#F8FAFB] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#56585E] transition-colors group-hover:border-[#389EC2]/35 group-hover:text-[#389EC2]">
                      {info.shortCode}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h3 className="truncate text-base font-bold text-[#1D1E20] max-[767px]:!text-[18px]">
                      {info.name}
                    </h3>
                    <p className="mt-1 truncate text-xs font-medium text-[#56585E]">
                      {info.categoryHint}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
