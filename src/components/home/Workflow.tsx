import { ArrowRight } from "lucide-react";

const steps = [
  { num: "01", title: "Discover", focus: "Goals & Scope", deliverable: "Technical Brief", outcome: "Shared alignment on requirements & timeline" },
  { num: "02", title: "Plan & Design", focus: "Wireframes & UI", deliverable: "Figma Prototype", outcome: "Clear flows you can review before code" },
  { num: "03", title: "Develop", focus: "Build & QA", deliverable: "Production App", outcome: "Clean, tested web or AI system" },
  { num: "04", title: "Launch & Grow", focus: "Deploy & Scale", deliverable: "Analytics & Support", outcome: "Ongoing improvements after release" },
] as const;

export function Workflow() {
  return (
    <section id="workflow" className="container-x bg-white py-20">
      <div className="grid gap-8 border-t border-border pt-12 lg:grid-cols-[0.42fr_1fr]">
        <div>
          <span className="text-5xl font-bold leading-none text-primary md:text-6xl">05</span>
          <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Delivery Path
          </span>
        </div>
        <div>
          <h2>A clear path from idea to impact</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Every project follows four transparent stages so you always know what is being decided, what is built, and what ships next.
          </p>
        </div>
      </div>

      {/* Horizontal 4-card step strip (Sagmetic pattern) */}
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {steps.map((s, i) => (
          <div key={s.num} className="flex flex-col justify-between rounded-xl border border-border bg-white p-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-primary">{s.num}</span>
                {i < steps.length - 1 && (
                  <ArrowRight className="hidden size-4 text-muted-foreground md:block" />
                )}
              </div>
              <h4 className="mt-4 font-semibold text-navy">{s.title}</h4>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">{s.outcome}</p>
            </div>
            <span className="mt-5 block border-t border-border pt-3 font-mono text-xs font-medium text-navy">
              {s.deliverable}
            </span>
          </div>
        ))}
      </div>

      {/* Devex Hub-style clean white delivery matrix table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-white">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <th className="px-6 py-4">Stage</th>
              <th className="px-6 py-4">Primary Focus</th>
              <th className="px-6 py-4">Key Deliverable</th>
              <th className="px-6 py-4">Outcome</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {steps.map((s) => (
              <tr key={s.num}>
                <td className="px-6 py-4 font-semibold text-navy">
                  {s.num} · {s.title}
                </td>
                <td className="px-6 py-4 text-muted-foreground">{s.focus}</td>
                <td className="px-6 py-4 font-medium text-primary">{s.deliverable}</td>
                <td className="px-6 py-4 text-muted-foreground">{s.outcome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
