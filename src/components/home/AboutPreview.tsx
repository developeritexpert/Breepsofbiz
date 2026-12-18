import { CtaLink } from "@/components/common/Button";

const studioPillars = [
  {
    num: "01",
    title: "Full-Stack & AI Studio",
    detail: "Production websites, custom web apps, e-commerce and intelligent automation.",
  },
  {
    num: "02",
    title: "Design & Growth Systems",
    detail: "Clear Figma interfaces, editorial websites, SEO and measurable campaigns.",
  },
  {
    num: "03",
    title: "Practitioner-Led Academy",
    detail: "11 project-based courses taught by engineers, designers and marketers.",
  },
  {
    num: "04",
    title: "Long-Term Partnership",
    detail: "Dedicated 24/7 maintenance, post-launch iterations and team support.",
  },
] as const;

export function AboutPreview() {
  return (
    <section id="about" className="container-x bg-white pt-14 pb-2 md:pt-20 lg:pt-24">
      <div className="grid items-center gap-12 min-[992px]:grid-cols-[1fr_1.05fr]">
        <div>
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-current" /> Who we are
          </span>
          <h2>We build intelligent solutions and train real-world talent.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Breep Sofbiz brings designers, developers and digital marketers together under one roof. We partner with businesses to build scalable products — and mentor learners through practical, industry-grounded training.
          </p>
          <div className="mt-8">
            <CtaLink to="/about">More About Us</CtaLink>
          </div>
        </div>

        {/* Clean 2x2 white bordered studio & academy pillars */}
        <div className="grid gap-4 sm:grid-cols-2">
          {studioPillars.map((item) => (
            <div key={item.num} className="rounded-xl border border-border bg-white py-4 px-3 ">
              <span className="font-mono text-xs font-semibold text-primary">{item.num}</span>
              <span className="mt-2 block text-base font-bold text-navy max-[767px]:!text-[18px]">{item.title}</span>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle light-grey gradient divider under the Who we are section */}
      <div
        aria-hidden="true"
        className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-[#CBD5DF] to-transparent lg:mt-20"
      />
    </section>
  );
}
