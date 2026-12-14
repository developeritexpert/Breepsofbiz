import { useEffect, useId, useRef } from "react";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Code2,
  FolderKanban,
  GitBranch,
  GraduationCap,
  Layers,
  Palette,
  Play,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

type FlowNodeData = {
  id: string;
  branch: "studio" | "academy";
  step: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
};

const STUDIO_NODES: FlowNodeData[] = [
  {
    id: "studio-engineering",
    branch: "studio",
    step: "A1",
    title: "Client Product Engineering",
    subtitle: "Design, architect & scale digital products for businesses.",
    icon: Code2,
  },
  {
    id: "studio-web",
    branch: "studio",
    step: "A2",
    title: "Web Application Development",
    subtitle: "Custom web apps, e-commerce stores, WordPress & APIs.",
    icon: Layers,
  },
  {
    id: "studio-design",
    branch: "studio",
    step: "A3",
    title: "Digital Product Design & Development",
    subtitle: "UI/UX design, Figma systems, SEO & growth marketing.",
    icon: Palette,
  },
];

const ACADEMY_NODES: FlowNodeData[] = [
  {
    id: "academy-courses",
    branch: "academy",
    step: "B1",
    title: "Industry-Focused Courses",
    subtitle: "11 career tracks across Web, AI & Data, Design, Marketing & Cloud.",
    icon: BookOpen,
  },
  {
    id: "academy-mentorship",
    branch: "academy",
    step: "B2",
    title: "Practitioner-Led Mentorship",
    subtitle: "Taught directly by engineers, designers & marketers from our studio.",
    icon: GraduationCap,
  },
  {
    id: "academy-hands-on",
    branch: "academy",
    step: "B3",
    title: "Hands-on Learning",
    subtitle: "Interactive modules grounded in real codebases, Figma & analytics.",
    icon: Terminal,
  },
  {
    id: "academy-projects",
    branch: "academy",
    step: "B4",
    title: "Practical Projects & Portfolio Development",
    subtitle: "Capstone builds & live portfolio case studies before graduation.",
    icon: FolderKanban,
  },
];

const BRIDGE_POINTS = [
  {
    id: "studio-to-exp",
    direction: "Studio → Core",
    text: "Studio projects provide practical industry knowledge and current engineering patterns.",
  },
  {
    id: "exp-to-courses",
    direction: "Core → Academy",
    text: "Experienced studio practitioners bring real-world workflows directly into courses.",
  },
  {
    id: "courses-to-skills",
    direction: "Academy → Outcomes",
    text: "Academy learners gain practical skills through project-based learning and mentorship.",
  },
] as const;

/** Reusable vertical arrow connector between sequential flowchart nodes with continuous signal flow. */
function VerticalArrowConnector({
  tone = "blue",
  delay = 0,
}: {
  tone?: "blue" | "orange";
  delay?: number;
}) {
  const rawId = useId();
  const pathId = `fc-v-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const flowColor =
    tone === "orange" ? "var(--color-accent-orange)" : "var(--color-primary-blue)";

  return (
    <div className="flex justify-center py-1" aria-hidden="true">
      <svg viewBox="0 0 24 30" className="h-7 w-6 overflow-visible" fill="none">
        <path
          id={pathId}
          data-fc-line
          d="M 12 0 V 23"
          stroke="var(--color-light-gray)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          data-fc-flow
          data-fc-flow-cycle="12"
          d="M 12 0 V 23"
          stroke={flowColor}
          strokeOpacity="0.7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="4 8"
        />
        <g data-fc-signal>
          <circle r="5.5" fill={flowColor} opacity="0.25" />
          <circle r="2.6" fill={flowColor} />
          <animateMotion dur="1.5s" repeatCount="indefinite" begin={`${delay}s`}>
            <mpath href={`#${pathId}`} />
          </animateMotion>
        </g>
        <path
          data-fc-arrow
          data-fc-arrow-dir="down"
          d="M 7.5 19 L 12 25 L 16.5 19"
          stroke={flowColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Reusable rounded flowchart node. */
function FlowchartNode({ node }: { node: FlowNodeData }) {
  const Icon = node.icon;
  const isStudio = node.branch === "studio";

  return (
    <div
      data-fc-node
      data-fc-branch={node.branch}
      className="relative rounded-xl border border-border bg-white p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span
            className={cn(
              "font-mono text-[11px] font-semibold uppercase tracking-[0.14em]",
              isStudio ? "text-primary" : "text-[var(--color-amber)]",
            )}
          >
            {node.step} · {isStudio ? "Studio" : "Academy"}
          </span>
          <span className="mt-1 block text-sm font-bold leading-snug text-navy sm:text-base">
            {node.title}
          </span>
        </div>
        <span
          data-fc-icon
          className={cn(
            "grid size-9 shrink-0 place-items-center rounded-lg border",
            isStudio
              ? "border-primary/25 bg-primary/8 text-primary"
              : "border-[var(--color-accent-orange)]/35 bg-[var(--color-accent-orange)]/10 text-[var(--color-amber)]",
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>

      <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
        {node.subtitle}
      </span>
    </div>
  );
}

/**
 * Continuous GSAP & SVG-animated branching flowchart for the About page:
 * START -> Two Core Offerings -> Path A (Studio Services) <-> Real-World Industry Experience <-> Path B (Tech Academy).
 */
export function ReinforceWorkflow() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void (async () => {
      const { gsap } = await import("gsap");
      if (cancelled || !sectionRef.current) return;

      ctx = gsap.context(() => {
        const allFlows = gsap.utils.toArray<SVGGeometryElement>("[data-fc-flow]", root);

        // Start continuous dashed path flow immediately on mount
        allFlows.forEach((flow, idx) => {
          const cycleAttr = flow.getAttribute("data-fc-flow-cycle");
          const cycle = cycleAttr ? Number(cycleAttr) : 14;
          const duration = cycle >= 30 ? 2 : 1.35;
          gsap.fromTo(
            flow,
            { strokeDashoffset: 0 },
            {
              strokeDashoffset: -cycle,
              duration,
              repeat: -1,
              ease: "none",
              delay: (idx % 4) * 0.1,
            },
          );
        });

        // Continuous directional arrow motion
        const downArrows = gsap.utils.toArray<SVGElement>(
          "[data-fc-arrow][data-fc-arrow-dir='down']",
          root,
        );
        if (downArrows.length) {
          gsap.to(downArrows, {
            y: 3.5,
            scale: 1.08,
            transformOrigin: "center",
            duration: 0.95,
            stagger: { each: 0.12, from: "start" },
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }

        const rightArrows = gsap.utils.toArray<SVGElement>(
          "[data-fc-arrow][data-fc-arrow-dir='right']",
          root,
        );
        if (rightArrows.length) {
          gsap.to(rightArrows, {
            x: 3.5,
            scale: 1.08,
            transformOrigin: "center",
            duration: 0.95,
            stagger: 0.25,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }, root);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="operating-model"
      className="container-x overflow-x-clip bg-white py-16 md:py-20"
    >
      <div className="border-t border-border pt-14">
        <span
          data-fc-head
          className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
        >
          <span className="h-px w-8 bg-current" /> Studio &amp; Academy Flowchart
        </span>
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 data-fc-head className="max-w-3xl">
            How our studio and academy reinforce each other
          </h2>
          <p data-fc-head className="max-w-md text-base leading-relaxed text-muted-foreground">
            One unified ecosystem linking commercial product engineering with practitioner-led training.
          </p>
        </div>

        {/* Interactive Flowchart Canvas */}
        <div className="mt-12 rounded-2xl border border-border bg-white p-5  sm:p-8 lg:p-10">
          {/* 1. START NODE */}
          <div className="flex justify-center">
            <div
              data-fc-start
              className="mobile-r10 inline-flex items-center gap-3 rounded-full border border-navy/20 bg-navy px-5 py-2.5 text-white shadow-soft"
            >
              <span className="grid size-6 place-items-center rounded-full bg-primary text-white">
                <Play className="size-3 fill-current" />
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan">
                START
              </span>
              <span className="text-sm font-bold">Breep Sofbiz Ecosystem</span>
            </div>
          </div>

          {/* Stem Connector START -> Two Core Offerings */}
          <div data-fc-stem className="flex justify-center py-1" aria-hidden="true">
            <svg viewBox="0 0 24 34" className="h-8 w-6 overflow-visible" fill="none">
              <path
                id="fc-stem-path"
                data-fc-line
                d="M 12 0 V 27"
                stroke="var(--color-light-gray)"
                strokeWidth="1.85"
                strokeLinecap="round"
              />
              <path
                data-fc-flow
                data-fc-flow-cycle="12"
                d="M 12 0 V 27"
                stroke="var(--color-primary-blue)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeDasharray="4 8"
              />
              <g data-fc-signal>
                <circle r="5.5" fill="var(--color-primary-blue)" opacity="0.25" />
                <circle r="2.7" fill="var(--color-primary-blue)" />
                <animateMotion dur="1.5s" repeatCount="indefinite">
                  <mpath href="#fc-stem-path" />
                </animateMotion>
              </g>
              <path
                data-fc-arrow
                data-fc-arrow-dir="down"
                d="M 7.5 22 L 12 28.5 L 16.5 22"
                stroke="var(--color-primary-blue)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 2. DECISION / SPLIT NODE */}
          <div className="flex justify-center">
            <div
              data-fc-decision
              className="flex items-center gap-3 rounded-xl border border-primary/40 bg-white px-5 py-3 shadow-xs"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                <GitBranch className="size-4" />
              </span>
              <div>
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  Branch Point
                </span>
                <span className="block text-base font-bold text-navy">Two Core Offerings</span>
              </div>
            </div>
          </div>

          {/* Desktop (>= 767px) Branching SVG Splitter */}
          <div data-fc-split className="hidden lg:block" aria-hidden="true">
            <svg viewBox="0 0 900 58" className="mx-auto block h-14 w-full overflow-visible" fill="none">
              {/* Left Branch -> Path A Studio */}
              <path
                id="fc-split-left"
                data-fc-line
                d="M 450 0 V 22 H 153 V 51"
                stroke="var(--color-light-gray)"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                data-fc-flow
                data-fc-flow-cycle="42"
                d="M 450 0 V 22 H 153 V 51"
                stroke="var(--color-primary-blue)"
                strokeOpacity="0.75"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="16 26"
              />
              <g data-fc-signal>
                <circle r="6" fill="var(--color-primary-blue)" opacity="0.25" />
                <circle r="3" fill="var(--color-primary-blue)" />
                <animateMotion dur="2.4s" repeatCount="indefinite">
                  <mpath href="#fc-split-left" />
                </animateMotion>
              </g>
              <path
                data-fc-arrow
                data-fc-arrow-dir="down"
                d="M 147 45 L 153 52.5 L 159 45"
                stroke="var(--color-primary-blue)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Right Branch -> Path B Academy */}
              <path
                id="fc-split-right"
                data-fc-line
                d="M 450 0 V 22 H 747 V 51"
                stroke="var(--color-light-gray)"
                strokeWidth="1.85"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                data-fc-flow
                data-fc-flow-cycle="42"
                d="M 450 0 V 22 H 747 V 51"
                stroke="var(--color-accent-orange)"
                strokeOpacity="0.8"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="16 26"
              />
              <g data-fc-signal>
                <circle r="6" fill="var(--color-accent-orange)" opacity="0.25" />
                <circle r="3" fill="var(--color-accent-orange)" />
                <animateMotion dur="2.4s" repeatCount="indefinite" begin="-1.2s">
                  <mpath href="#fc-split-right" />
                </animateMotion>
              </g>
              <path
                data-fc-arrow
                data-fc-arrow-dir="down"
                d="M 741 45 L 747 52.5 L 753 45"
                stroke="var(--color-accent-orange)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Fork junction dot */}
              <circle cx="450" cy="22" r="3.5" fill="var(--color-primary-blue)" />
            </svg>
          </div>

          {/* Mobile (< 767px) Vertical Branch Connector */}
          <div data-fc-split className="lg:hidden">
            <VerticalArrowConnector tone="blue" delay={-0.3} />
          </div>

          {/* 3. PARALLEL BRANCHES + CENTRAL BRIDGE BODY */}
          <div
            data-fc-body
            className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_0.82fr_1fr] lg:items-center lg:gap-5"
          >
            {/* PATH A — STUDIO SERVICES */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center justify-between rounded-lg border border-primary/25 bg-primary/5 px-3.5 py-2">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                  Path A · Studio Services
                </span>
                <span className="font-mono text-[11px] font-medium text-navy/70">For Businesses</span>
              </div>

              {STUDIO_NODES.map((node, i) => (
                <div key={node.id}>
                  <FlowchartNode node={node} />
                  {i < STUDIO_NODES.length - 1 && (
                    <VerticalArrowConnector tone="blue" delay={-i * 0.45} />
                  )}
                </div>
              ))}

              <VerticalArrowConnector tone="blue" delay={-1.1} />

              {/* Terminal Outcome / CTA Node A */}
              <Link
                data-fc-cta-node
                to="/services"
                className="group flex items-center justify-between gap-3 rounded-xl border border-primary bg-primary px-5 py-3.5 text-white transition-colors duration-300 hover:border-navy hover:bg-navy"
              >
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    End · Project Enquiry
                  </span>
                  <span className="block text-sm font-bold">Explore Services</span>
                </div>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Mobile Vertical Bridge Connector */}
            <div className="flex flex-col items-center lg:hidden" aria-hidden="true">
              <VerticalArrowConnector tone="blue" delay={-0.6} />
            </div>

            {/* CENTRAL CONNECTING RELATIONSHIP: REAL-WORLD INDUSTRY EXPERIENCE */}
            <div className="relative flex items-center gap-2">
              {/* Left horizontal SVG link: Path A -> Central Experience */}
              <div data-fc-bridge-svg className="hidden w-8 shrink-0 lg:block" aria-hidden="true">
                <svg viewBox="0 0 36 24" className="h-6 w-full overflow-visible" fill="none">
                  <path
                    id="fc-bridge-left"
                    data-fc-line
                    d="M 0 12 H 30"
                    stroke="var(--color-light-gray)"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                  />
                  <path
                    data-fc-flow
                    data-fc-flow-cycle="14"
                    d="M 0 12 H 30"
                    stroke="var(--color-primary-blue)"
                    strokeOpacity="0.7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 9"
                  />
                  <g data-fc-signal>
                    <circle r="5.2" fill="var(--color-primary-blue)" opacity="0.25" />
                    <circle r="2.5" fill="var(--color-primary-blue)" />
                    <animateMotion dur="1.65s" repeatCount="indefinite">
                      <mpath href="#fc-bridge-left" />
                    </animateMotion>
                  </g>
                  <path
                    data-fc-arrow
                    data-fc-arrow-dir="right"
                    d="M 24 7 L 31 12 L 24 17"
                    stroke="var(--color-primary-blue)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Highlighted Center Hub */}
              <div
                data-fc-bridge
                className="flex-1 rounded-2xl border border-primary/40 bg-white p-5 shadow-xs sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 border-b border-border pb-3.5">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-primary">
                    Shared Bridge
                  </span>
                  <span className="grid size-8 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    <ArrowLeftRight className="size-4" />
                  </span>
                </div>

                <h4 className="mt-4 text-lg font-bold leading-snug text-navy sm:text-xl">
                  Real-World Industry Experience
                </h4>

                <ul className="mt-4 space-y-3">
                  {BRIDGE_POINTS.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-lg border border-border bg-white p-3"
                    >
                      <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-primary">
                        {item.direction}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right horizontal SVG link: Central Experience -> Path B */}
              <div data-fc-bridge-svg className="hidden w-8 shrink-0 lg:block" aria-hidden="true">
                <svg viewBox="0 0 36 24" className="h-6 w-full overflow-visible" fill="none">
                  <path
                    id="fc-bridge-right"
                    data-fc-line
                    d="M 0 12 H 30"
                    stroke="var(--color-light-gray)"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                  />
                  <path
                    data-fc-flow
                    data-fc-flow-cycle="14"
                    d="M 0 12 H 30"
                    stroke="var(--color-accent-orange)"
                    strokeOpacity="0.75"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 9"
                  />
                  <g data-fc-signal>
                    <circle r="5.2" fill="var(--color-accent-orange)" opacity="0.25" />
                    <circle r="2.5" fill="var(--color-accent-orange)" />
                    <animateMotion dur="1.65s" repeatCount="indefinite" begin="-0.82s">
                      <mpath href="#fc-bridge-right" />
                    </animateMotion>
                  </g>
                  <path
                    data-fc-arrow
                    data-fc-arrow-dir="right"
                    d="M 24 7 L 31 12 L 24 17"
                    stroke="var(--color-accent-orange)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            {/* Mobile Vertical Bridge Connector -> Path B */}
            <div className="flex flex-col items-center lg:hidden" aria-hidden="true">
              <VerticalArrowConnector tone="orange" delay={-0.75} />
            </div>

            {/* PATH B — TECH ACADEMY */}
            <div className="flex flex-col">
              <div className="mb-3 flex items-center justify-between rounded-lg border border-[var(--color-accent-orange)]/40 bg-[var(--color-accent-orange)]/8 px-3.5 py-2">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-amber)]">
                  Path B · Tech Academy
                </span>
                <span className="font-mono text-[11px] font-medium text-navy/70">For Learners</span>
              </div>

              {ACADEMY_NODES.map((node, i) => (
                <div key={node.id}>
                  <FlowchartNode node={node} />
                  {i < ACADEMY_NODES.length - 1 && (
                    <VerticalArrowConnector tone="orange" delay={-0.3 - i * 0.4} />
                  )}
                </div>
              ))}

              <VerticalArrowConnector tone="orange" delay={-1.35} />

              {/* Terminal Outcome / CTA Node B */}
              <Link
                data-fc-cta-node
                to="/courses"
                className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-5 py-3.5 text-white transition-colors duration-300 hover:border-navy hover:bg-navy"
              >
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85">
                    End · 11 Career Tracks
                  </span>
                  <span className="block text-sm font-bold">Explore Courses</span>
                </div>
                <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Mobile vertical return indicator */}
          <div className="mt-6 flex items-center justify-center gap-2 border-t border-border pt-4 lg:hidden">
            <ArrowDown className="size-3.5 text-primary" />
            <span className="font-mono text-[11px] font-medium text-muted-foreground">
              Studio Services ↔ Industry Experience ↔ Tech Academy
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
