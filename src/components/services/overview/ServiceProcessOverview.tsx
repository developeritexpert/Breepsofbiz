import { serviceOverviewProcess } from "@/data/services/servicesIndex";

export function ServiceProcessOverview() {
  return (
    <section
      id="working-process"
      className="container-x border-b border-border/70 bg-white py-16 md:py-24"
    >
      <div data-gsap-reveal className="max-w-2xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          03 · Our Working Process
        </span>
        <h2 className="mt-2.5 text-[#1D1E20]">
          Five transparent stages from initial discovery to ongoing support.
        </h2>
        <p className="mt-3 text-[#56585E]">
          Structured milestones keep technical decisions clear, predictable,
          and aligned with your team&apos;s priorities.
        </p>
      </div>

      <div
        data-gsap-stagger
        className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5"
      >
        {serviceOverviewProcess.map((step) => (
          <article
            key={step.num}
            data-gsap-item
            className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#DDE3E9] bg-[#F8FAFB] p-6 max-[767px]:rounded-[12px]"
          >
            <div>
              <span className="inline-flex rounded-full border border-[#389EC2]/25 bg-white px-3 py-1 font-mono text-xs font-semibold text-[#389EC2]">
                Step {step.num}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[#1D1E20] max-[767px]:!text-[20px]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#56585E]">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
