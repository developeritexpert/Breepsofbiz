import { CtaLink } from "./Button";

export function FinalCTA({
  title = "Have an Idea? Let's Build Something Great.",
  text = "Tell us what you're planning. We'll help you shape it, design it and bring it to life.",
  primaryLabel = "Start a Project",
  showSecondary = true,
}: {
  title?: string;
  text?: string;
  primaryLabel?: string;
  showSecondary?: boolean;
}) {
  return (
    <section id="final-cta" className="container-x bg-white py-14 lg:py-20">
      <div className="grid items-center gap-6 lg:gap-8 rounded-2xl border border-border bg-white p-4 lg:p-8 md:p-12 lg:grid-cols-[1.2fr_0.8fr] max-[767px]:rounded-[12px]">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-current" /> Start building
          </span>
          <h2>{title}</h2>
          <p className="mt-4 max-w-xl text-muted-foreground">{text}</p>
        </div>

        <div className="flex flex-wrap gap-3 lg:justify-end">
          <CtaLink to="/contact" variant="primary">{primaryLabel}</CtaLink>
          {showSecondary && (
            <CtaLink to="/" hash="services" variant="outline">
              Explore Services
            </CtaLink>
          )}
        </div>
      </div>
    </section>
  );
}
