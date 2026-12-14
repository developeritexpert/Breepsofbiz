import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";
import { TypingGradient } from "@/components/common/TypingGradient";

const layers = [
  {
    layer: "01 · Interface Layer",
    nodes: ["Web Apps & Portals", "Figma Design Systems", "Responsive UI"],
  },
  {
    layer: "02 · Logic & AI Core",
    nodes: ["Node.js & Python APIs", "LLM & Agent Workflows", "Role-Based Auth"],
  },
  {
    layer: "03 · Cloud, Data & Growth",
    nodes: ["Databases & Analytics", "CI/CD & Monitoring", "Technical SEO"],
  },
] as const;

const row1 = ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Node.js", "PHP"];
const row2 = ["Python", "AI & LLMs", "Machine Learning", "Figma", "Shopify", "WordPress", "SEO", "Analytics"];

export function TechnologySection() {
  return (
    <section id="technology" className="container-x bg-white py-20">
      <div className="grid gap-8 border-t border-border pt-12 lg:grid-cols-[0.42fr_1fr]">
        <div>
          <span className="text-5xl font-bold leading-none text-primary md:text-6xl">04</span>
          <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Architecture
          </span>
        </div>
        <div>
          <h2>
            What you get is a <TypingGradient text="system" />, not just screens
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            We choose proven technology across interface, API, AI, and analytics so every build stays fast, maintainable, and ready to scale.
          </p>
        </div>
      </div>

      {/* Connected 3-layer clean white system architecture card */}
      <div className="mt-12 rounded-xl border border-border bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-xs font-medium text-muted-foreground">
          <span className="font-mono uppercase tracking-[0.16em] text-navy">
            Production Stack Blueprint
          </span>
          <span>End-to-End Maintainable Architecture</span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {layers.map((group, idx) => (
            <div key={group.layer} className="flex flex-col rounded-xl border border-border bg-white p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                  {group.layer}
                </span>
                {idx < layers.length - 1 && (
                  <ArrowRight className="hidden size-4 text-muted-foreground md:block" />
                )}
              </div>
              <div className="mt-4 flex flex-col gap-2.5">
                {group.nodes.map((node) => (
                  <div
                    key={node}
                    className="rounded-lg border border-border px-3.5 py-2.5 text-sm font-medium text-navy"
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contained 2-row technology marquee inside the white card */}
        <div className="mt-6 flex flex-col gap-3 border-t border-border pt-6">
          {[row1, row2].map((row, r) => (
            <Marquee key={r} reverse={r === 1} speed={40}>
              {row.map((t, i) => (
                <span
                  key={t}
                  className="mobile-r10 flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-navy"
                >
                  <span
                    className="size-2 rounded-full"
                    style={{
                      background: (i + r) % 2 ? "var(--color-accent-orange)" : "var(--color-primary-blue)",
                    }}
                  />
                  {t}
                </span>
              ))}
            </Marquee>
          ))}
        </div>
      </div>
    </section>
  );
}
