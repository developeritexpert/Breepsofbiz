import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { projects } from "@/data/projects";
import { CtaLink } from "@/components/common/Button";
import { cn } from "@/lib/utils";

type MilestoneStep = {
  step: string;
  title: string;
  detail: string;
};

type EngagementFormat = {
  id: string;
  num: string;
  title: string;
  cadence: string;
  summary: string;
  bestFor: string;
  disciplines: string;
  deliverables: string;
  stack: readonly string[];
  projectIds: readonly [string, string];
  milestones: readonly [MilestoneStep, MilestoneStep, MilestoneStep, MilestoneStep];
};

const ENGAGEMENT_FORMATS: readonly EngagementFormat[] = [
  {
    id: "launch-sprint",
    num: "01",
    title: "Website & Brand Launch",
    cadence: "2–4 Weeks · Guided Sprint",
    summary:
      "Built for businesses launching a high-clarity company site, editorial brand presence, or conversion-focused website redesign without unnecessary bloat.",
    bestFor: "Marketing websites, design refreshes & service portals",
    disciplines: "Web Designing · Web Development",
    deliverables: "Figma UI prototype, responsive frontend, technical SEO & launch setup",
    stack: ["Figma", "React", "TypeScript", "WordPress", "Technical SEO"],
    projectIds: ["terra-studio", "nova-commerce"],
    milestones: [
      { step: "Step 01", title: "Discovery Call & Scope", detail: "Align on audience, page structure, content goals, and target launch window." },
      { step: "Step 02", title: "Figma Screens & Review", detail: "Inspect clean responsive wireframes, typography hierarchy, and UI components." },
      { step: "Step 03", title: "Production Build", detail: "Clean responsive engineering, speed optimization, and mobile polish." },
      { step: "Step 04", title: "Go-Live & Analytics", detail: "Domain launch, analytics verification, and post-launch maintenance option." },
    ],
  },
  {
    id: "custom-app-ai",
    num: "02",
    title: "Custom App & AI Build",
    cadence: "Weekly Milestones · Iterative Delivery",
    summary:
      "Structured multi-sprint engineering for custom React and Node.js platforms, Laravel/PHP systems, e-commerce stores, and AI automation workflows.",
    bestFor: "Web applications, headless stores, dashboards & AI assistants",
    disciplines: "AI Integration & Automation · Web Development",
    deliverables: "Custom architecture, APIs, AI workflow integration & QA verification",
    stack: ["React", "Node.js", "Python", "OpenAI", "PHP / Laravel", "Shopify"],
    projectIds: ["pulse-assist", "metric-board"],
    milestones: [
      { step: "Step 01", title: "Technical Brief & Architecture", detail: "Map workflows, data models, API integrations, and milestone schedule." },
      { step: "Step 02", title: "UI System & Prototype", detail: "Approve interface flows, dashboard states, and assistant touchpoints." },
      { step: "Step 03", title: "Weekly Milestone Sprints", detail: "Ship working features, LLM workflows, and backend integrations every week." },
      { step: "Step 04", title: "QA, Launch & Support", detail: "End-to-end testing, production rollout, and dependable post-launch support." },
    ],
  },
  {
    id: "growth-support",
    num: "03",
    title: "Growth & Post-Launch Ops",
    cadence: "Ongoing · Care & Optimization",
    summary:
      "Continuous post-launch partnership combining site maintenance, speed and UX updates, SEO content growth, and measurable ad campaigns.",
    bestFor: "Teams scaling search traffic, paid acquisition & live sites",
    disciplines: "Digital Marketing · Web Maintenance",
    deliverables: "Monthly updates, SEO optimization, Meta/Google Ads & analytics reporting",
    stack: ["Google Analytics", "Technical SEO", "Meta Ads", "Google Ads", "React / WP"],
    projectIds: ["bloom-growth", "urban-eats"],
    milestones: [
      { step: "Step 01", title: "Audit & Baseline Setup", detail: "Review analytics tracking, technical SEO health, and conversion bottlenecks." },
      { step: "Step 02", title: "Growth & Care Plan", detail: "Prioritize site enhancements, landing pages, and channel campaign roadmap." },
      { step: "Step 03", title: "Continuous Execution", detail: "Ship content, paid campaigns, UI updates, and security maintenance." },
      { step: "Step 04", title: "Transparent Reporting", detail: "Clear performance insights showing what drives traffic and enquiries." },
    ],
  },
];

/**
 * Clean Editorial Tabbed Engagement & Milestone Ledger for /services (#engagement-models):
 * Horizontal tab switcher + unified sharp-corner 2-column Specification & Milestone Strip.
 */
export function EngagementMatrix() {
  const [activeId, setActiveId] = useState<string>(ENGAGEMENT_FORMATS[0]!.id);
  const current =
    ENGAGEMENT_FORMATS.find((item) => item.id === activeId) ?? ENGAGEMENT_FORMATS[0]!;

  const relatedProjects = current.projectIds
    .map((id) => projects.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="engagement-models" className="container-x overflow-x-clip bg-white py-16 md:py-20">
      <div className="border-t border-border pt-14">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" /> Engagement Formats
            </span>
            <h2 className="max-w-2xl">Ways to work with our studio</h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Every engagement is custom-scoped after a discovery call—select a format below to inspect typical deliverables and milestones.
          </p>
        </div>

        {/* Horizontal Segmented Tab Switcher */}
        <div
          className="mt-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Studio engagement formats"
        >
          {ENGAGEMENT_FORMATS.map((item) => {
            const isActive = item.id === current.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2.5 rounded-[100px] border px-5 py-2.5 text-left transition-colors",
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-[#F8FAFC] text-navy hover:border-primary/45 hover:bg-white",
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs font-bold tabular-nums",
                    isActive ? "text-white/90" : "text-primary",
                  )}
                >
                  {item.num}
                </span>
                <span className="text-sm font-semibold">{item.title}</span>
                <span
                  className={cn(
                    "hidden font-mono text-[11px] sm:inline",
                    isActive ? "text-white/80" : "text-muted-foreground",
                  )}
                >
                  · {item.cadence.split(" · ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Unified 2-Column Editorial Specification Panel */}
        <div className="mt-6 grid border border-border bg-white lg:grid-cols-[0.96fr_1.04fr]">
          {/* LEFT: Scope Summary & Spec Ledger */}
          <div className="flex flex-col justify-between border-b border-border bg-[#F8FAFC] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-primary">
                <Clock className="size-3.5" /> {current.num} · {current.cadence}
              </span>
              <h3 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {current.summary}
              </p>

              {/* Clean Specification Key-Value Ledger */}
              <dl className="mt-7 divide-y divide-border border-y border-border">
                <div className="py-3.5 sm:grid sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    Best For
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-navy sm:mt-0">
                    {current.bestFor}
                  </dd>
                </div>
                <div className="py-3.5 sm:grid sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    Disciplines
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-primary sm:mt-0">
                    {current.disciplines}
                  </dd>
                </div>
                <div className="py-3.5 sm:grid sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    Deliverables
                  </dt>
                  <dd className="mt-1 text-sm text-navy/85 sm:mt-0">
                    {current.deliverables}
                  </dd>
                </div>
                <div className="py-3.5 sm:grid sm:grid-cols-[140px_1fr] sm:gap-4">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    Pricing Model
                  </dt>
                  <dd className="mt-1 text-sm text-navy/85 sm:mt-0">
                    Custom proposal after discovery call
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {current.stack.map((tool) => (
                  <span
                    key={tool}
                    className="border border-border bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-navy"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <CtaLink to="/contact">Discuss This Format</CtaLink>
            </div>
          </div>

          {/* RIGHT: Connected Vertical Sprint Milestones + Sample Concepts */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Typical Sprint Cadence
              </span>

              <ol className="relative mt-6 space-y-6 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-px before:bg-border">
                {current.milestones.map((m, idx) => (
                  <li key={m.title} className="relative pl-9">
                    <span
                      className={cn(
                        "absolute left-0 top-1 grid size-6 place-items-center border bg-white font-mono text-[10px] font-bold",
                        idx === current.milestones.length - 1
                          ? "border-[var(--color-accent-orange)] text-[var(--color-amber)]"
                          : "border-primary text-primary",
                      )}
                    >
                      {idx + 1}
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="text-base font-bold text-navy sm:text-lg">{m.title}</h4>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-primary">
                        {m.step}
                      </span>
                    </div>
                    <p className="mt-1 leading-relaxed text-muted-foreground">
                      {m.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Bottom Concept Reference Links */}
            <div className="mt-8 border-t border-border pt-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Sample Concept Builds
                </span>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                >
                  All Concepts <ArrowRight className="size-3.5" />
                </Link>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.id}
                    to="/projects"
                    className="group flex items-start gap-2.5 border border-border bg-[#F8FAFC] p-3.5 transition-colors hover:border-primary hover:bg-white"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div className="min-w-0">
                      <span className="block text-sm font-bold text-navy group-hover:text-primary">
                        {proj.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        {proj.category} · {proj.tags.slice(0, 2).join(", ")}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
