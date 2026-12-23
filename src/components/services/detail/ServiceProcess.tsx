import type { ServiceDetailData } from "@/data/services/types";

export function ServiceProcess({ service }: { service: ServiceDetailData }) {
  return (
    <section
      id="development-process"
      className="container-x border-b border-border/70 bg-white py-14 md:py-20"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          05 · Our Development Process
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Structured milestones for {service.title}.
        </h2>
        <p className="mt-3 text-[#56585E]">
          Clear stages keep engineering predictable, transparent, and easy for
          your team to review at every step.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5"
      >
        {service.process.map((stage) => (
          <article
            key={stage.step}
            data-gsap-item
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-6 max-[767px]:rounded-[12px]"
          >
            <div>
              <span className="inline-flex rounded-full border border-[#389EC2]/25 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#389EC2]">
                Step {stage.step}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56585E]">
                {stage.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
