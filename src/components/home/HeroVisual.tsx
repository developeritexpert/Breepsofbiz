import { Code2, Lightbulb, PenTool, Rocket, Sparkles } from "lucide-react";

const middleBranches = [
  {
    icon: Code2,
    title: "Web Apps",
    stack: "React · Node",
    accent: "text-primary bg-primary/10 border-primary/25",
  },
  {
    icon: Sparkles,
    title: "AI Flows",
    stack: "LLMs · Agents",
    accent: "text-[var(--color-bright-orange)] bg-accent/15 border-accent/30",
  },
  {
    icon: PenTool,
    title: "UI & Growth",
    stack: "Figma · SEO",
    accent: "text-primary bg-cyan/15 border-cyan/35",
  },
] as const;

/**
 * Compact animated flowchart diagram for the right column of HomeHero:
 * illustrates how a client's idea flows through Web, AI, and Design capabilities
 * into a launched product and trained team.
 */
export function HeroVisual() {
  return (
    <div
      className="mx-auto w-full max-w-[490px] rounded-2xl border border-border bg-white p-5 shadow-soft sm:p-6 lg:ml-auto lg:mr-0"
      aria-label="Digital product delivery flowchart"
    >
      {/* Diagram header */}
      <div className="flex items-center justify-between border-b border-border pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-navy">
          <span className="size-2 rounded-full bg-primary" />
          Delivery Flowchart
        </span>
        <span className="mobile-r10 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
          Idea → Live
        </span>
      </div>

      {/* Stage 1: Input node */}
      <div className="mt-4 flex justify-center">
        <div className="flex items-center gap-3 rounded-xl border border-border bg-white px-4 py-2.5 shadow-xs">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
            <Lightbulb className="size-4" />
          </span>
          <div>
            <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
              01 · Input
            </span>
            <span className="block text-sm font-bold text-navy">Your Idea &amp; Goals</span>
          </div>
        </div>
      </div>

      {/* Animated branching SVG connectors (1 -> 3) */}
      <svg
        viewBox="0 0 420 40"
        className="mx-auto block h-9 w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Base static guide paths */}
        <path
          d="M 210 0 V 16 C 210 20 206 20 202 20 H 78 C 72 20 70 22 70 28 V 40"
          stroke="var(--color-light-gray)"
          strokeWidth="1.5"
        />
        <path d="M 210 0 V 40" stroke="var(--color-light-gray)" strokeWidth="1.5" />
        <path
          d="M 210 0 V 16 C 210 20 214 20 218 20 H 342 C 348 20 350 22 350 28 V 40"
          stroke="var(--color-light-gray)"
          strokeWidth="1.5"
        />

        {/* Animated dashed flow paths */}
        <path
          id="heroFlowLeftDown"
          d="M 210 0 V 16 C 210 20 206 20 202 20 H 78 C 72 20 70 22 70 28 V 40"
          stroke="var(--color-primary-blue)"
          strokeWidth="1.6"
          className="flow-path"
        />
        <path
          id="heroFlowMidDown"
          d="M 210 0 V 40"
          stroke="var(--color-accent-orange)"
          strokeWidth="1.6"
          className="flow-path"
        />
        <path
          id="heroFlowRightDown"
          d="M 210 0 V 16 C 210 20 214 20 218 20 H 342 C 348 20 350 22 350 28 V 40"
          stroke="var(--color-light-cyan)"
          strokeWidth="1.6"
          className="flow-path"
        />

        {/* Moving pulse dots */}
        <circle r="3" fill="var(--color-primary-blue)">
          <animateMotion dur="2.4s" repeatCount="indefinite">
            <mpath href="#heroFlowLeftDown" />
          </animateMotion>
        </circle>
        <circle r="3" fill="var(--color-accent-orange)">
          <animateMotion dur="2s" repeatCount="indefinite" begin="-0.7s">
            <mpath href="#heroFlowMidDown" />
          </animateMotion>
        </circle>
        <circle r="3" fill="var(--color-light-cyan)">
          <animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.3s">
            <mpath href="#heroFlowRightDown" />
          </animateMotion>
        </circle>
      </svg>

      {/* Stage 2: 3 parallel execution branches */}
      <div className="grid grid-cols-3 gap-2.5">
        {middleBranches.map(({ icon: Icon, title, stack, accent }) => (
          <div
            key={title}
            className="flex flex-col items-center rounded-xl border border-border bg-white px-2.5 py-3 text-center"
          >
            <span className={`grid size-8 place-items-center rounded-lg border ${accent}`}>
              <Icon className="size-4" />
            </span>
            <span className="mt-2 block text-xs font-bold text-navy sm:text-sm">{title}</span>
            <span className="mt-0.5 block font-mono text-[10px] text-muted-foreground sm:text-[11px]">
              {stack}
            </span>
          </div>
        ))}
      </div>

      {/* Animated converging SVG connectors (3 -> 1) */}
      <svg
        viewBox="0 0 420 40"
        className="mx-auto block h-9 w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 70 0 V 12 C 70 18 72 20 78 20 H 202 C 206 20 210 20 210 24 V 40"
          stroke="var(--color-light-gray)"
          strokeWidth="1.5"
        />
        <path d="M 210 0 V 40" stroke="var(--color-light-gray)" strokeWidth="1.5" />
        <path
          d="M 350 0 V 12 C 350 18 348 20 342 20 H 218 C 214 20 210 20 210 24 V 40"
          stroke="var(--color-light-gray)"
          strokeWidth="1.5"
        />

        <path
          id="heroFlowLeftUp"
          d="M 70 0 V 12 C 70 18 72 20 78 20 H 202 C 206 20 210 20 210 24 V 40"
          stroke="var(--color-primary-blue)"
          strokeWidth="1.6"
          className="flow-path"
        />
        <path
          id="heroFlowMidUp"
          d="M 210 0 V 40"
          stroke="var(--color-accent-orange)"
          strokeWidth="1.6"
          className="flow-path"
        />
        <path
          id="heroFlowRightUp"
          d="M 350 0 V 12 C 350 18 348 20 342 20 H 218 C 214 20 210 20 210 24 V 40"
          stroke="var(--color-light-cyan)"
          strokeWidth="1.6"
          className="flow-path"
        />

        <circle r="3" fill="var(--color-primary-blue)">
          <animateMotion dur="2.4s" repeatCount="indefinite" begin="-0.4s">
            <mpath href="#heroFlowLeftUp" />
          </animateMotion>
        </circle>
        <circle r="3" fill="var(--color-accent-orange)">
          <animateMotion dur="2s" repeatCount="indefinite" begin="-1.1s">
            <mpath href="#heroFlowMidUp" />
          </animateMotion>
        </circle>
        <circle r="3" fill="var(--color-light-cyan)">
          <animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.7s">
            <mpath href="#heroFlowRightUp" />
          </animateMotion>
        </circle>
      </svg>

      {/* Stage 3: Output node */}
      <div className="flex justify-center">
        <div className="flex w-full items-center justify-between gap-3 rounded-xl border border-primary/35 bg-white px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-navy text-white">
              <Rocket className="size-4" />
            </span>
            <div>
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                03 · Outcome
              </span>
              <span className="block text-sm font-bold text-navy">
                Digital Product &amp; Growth
              </span>
            </div>
          </div>
          <span className="mobile-r10 shrink-0 rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] font-semibold text-navy">
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
