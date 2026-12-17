import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { services } from "@/data/services";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

const toneAccent: Record<string, string> = {
  blue: "bg-[var(--color-primary-blue)]",
  orange: "bg-[var(--color-accent-orange)]",
  cyan: "bg-[var(--color-light-cyan)]",
  mix: "bg-[var(--color-bright-orange)]",
};

export function ServicesShowcase() {
  return (
    <section id="services" className="py-12 lg:py-24">
      <div className="container-x">
        {/* Numbered editorial split header */}
        <div className="grid gap-6 md:gap-8 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <span className="text-5xl font-bold leading-none text-primary md:text-6xl">01</span>
            <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Disciplines
            </span>
          </div>
          <div>
            <h2>
              Services built around <TypingGradient text="your growth" />
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Four focused capabilities delivered by one integrated team — from discovery and UI design to production engineering and marketing.
            </p>
          </div>
        </div>

        {/* Sticky stacked cards from 576px upward; simple vertical stack on mobile (<= 575px) */}
        <div className="sticky-cards-stack mt-10 flex flex-col gap-5 md:mt-12 min-[992px]:gap-8">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              style={{ "--sticky-index": i, zIndex: i + 1 } as CSSProperties}
              className="sticky-card scroll-mt-28 rounded-2xl border border-border bg-white shadow-soft"
            >
              {/* Compact top strip (visible across stacked edges above mobile) */}
              <div className="sticky-card-strip flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5 sm:px-7">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      toneAccent[s.tone] ?? "bg-primary",
                    )}
                  />
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {s.num}
                  </span>
                  <span className="sticky-card-strip-title text-sm font-bold text-navy sm:text-base">{s.title}</span>
                </div>
                <span className="hidden font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground sm:inline">
                  {s.num} / 04 · Discipline
                </span>
              </div>

              {/* Card body */}
              <div className="sticky-card-body grid items-center gap-6 p-5 sm:p-7 md:gap-8 md:p-9 min-[992px]:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="inline-flex items-center gap-3">
                    <span className="sticky-card-icon grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-white text-primary">
                      <s.icon className="size-5" />
                    </span>
                    <span className="sticky-card-short text-sm font-medium text-muted-foreground">{s.short}</span>
                  </div>

                  <h3 className="mt-4 font-semibold text-navy">{s.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>

                  <div className="sticky-card-cta mt-8 md:mt-12">
                    <CtaLink to="/services" hash={s.id} className="w-full justify-between sm:w-auto">
                      Explore {s.title}
                    </CtaLink>
                  </div>
                </div>

                <ul className="sticky-card-list grid gap-2.5 sm:grid-cols-2 min-[992px]:grid-cols-1">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="sticky-card-item flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-navy sm:text-base"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                        <Check className="size-3.5" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
