import { Cpu, Gem, Sparkles, TrendingUp } from "lucide-react";
import { TypingGradient } from "@/components/common/TypingGradient";

const points = [
  { icon: Gem, title: "Quality", text: "Careful craft at every step — clean code, polished design and thorough testing." },
  { icon: Sparkles, title: "Creativity", text: "Ideas that make your brand memorable instead of blending into templates." },
  { icon: Cpu, title: "Technology", text: "Modern, reliable tools chosen for speed, security and room to grow." },
  { icon: TrendingUp, title: "Business growth", text: "Every decision tied back to the outcomes that matter to your business." },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-white py-12 lg:py-24">
      <div className="container-x">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> Why Breep Sofbiz
        </span>
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2>
            A partner that cares about <TypingGradient text="the result" />
          </h2>
          <p className="leading-relaxed text-muted-foreground lg:justify-self-end lg:max-w-md">
            We don&apos;t just deliver files and disappear. We work alongside you to build something that keeps paying off.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {points.map((p, i) => (
            <div key={p.title} className="rounded-xl border border-border bg-white lg:p-6 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] font-semibold text-primary">0{i + 1}</span>
                <span className="grid size-10 place-items-center rounded-lg border border-border text-primary">
                  <p.icon className="size-4" />
                </span>
              </div>
              <h4 className="mt-5 font-semibold text-navy">{p.title}</h4>
              <p className="mt-2 text-[14px] lg:text-base leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
