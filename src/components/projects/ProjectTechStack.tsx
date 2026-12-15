import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";
import { TypingGradient } from "@/components/common/TypingGradient";

import reactLogo from "@/assets/imgs/tech/react.svg";
import tsLogo from "@/assets/imgs/tech/typescript.svg";
import nextLogo from "@/assets/imgs/tech/nextjs.svg";
import nodeLogo from "@/assets/imgs/tech/nodejs.svg";
import pythonLogo from "@/assets/imgs/tech/python.svg";
import aiLogo from "@/assets/imgs/tech/ai.svg";
import figmaLogo from "@/assets/imgs/tech/figma.svg";
import shopifyLogo from "@/assets/imgs/tech/shopify.svg";
import seoLogo from "@/assets/imgs/tech/seo.svg";
import analyticsLogo from "@/assets/imgs/tech/google-analytics.svg";

const ARCHITECTURE_LAYERS = [
  {
    layer: "01 · Presentation & UX",
    nodes: ["React & Next.js", "Figma Design Systems", "Responsive Editorial Grids"],
  },
  {
    layer: "02 · Logic, APIs & AI",
    nodes: ["Node.js & TypeScript", "Python AI Pipelines", "Role-Based Auth"],
  },
  {
    layer: "03 · Commerce & Growth",
    nodes: ["Shopify Storefronts", "Technical SEO", "Live Analytics"],
  },
] as const;

const PROJECT_TECH = [
  { name: "React", icon: reactLogo },
  { name: "TypeScript", icon: tsLogo },
  { name: "Next.js", icon: nextLogo },
  { name: "Node.js", icon: nodeLogo },
  { name: "Python", icon: pythonLogo },
  { name: "AI & LLMs", icon: aiLogo },
  { name: "Figma", icon: figmaLogo },
  { name: "Shopify", icon: shopifyLogo },
  { name: "SEO", icon: seoLogo },
  { name: "Analytics", icon: analyticsLogo },
] as const;

export function ProjectTechStack() {
  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-16 text-navy lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 85% 18%, rgba(56,158,194,0.08), transparent 70%), radial-gradient(45% 55% at 15% 85%, rgba(247,156,35,0.07), transparent 70%)",
        }}
      />

      <div className="container-x relative z-10">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr]">
          <div>
            <span className="text-5xl font-bold leading-none text-primary md:text-6xl">
              04
            </span>
            <span className="mt-2 block font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Project Stack
            </span>
          </div>
          <div>
            <h2 className="text-navy">
              Connected <TypingGradient text="technologies" /> behind every build
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Each concept project pairs clean frontend interfaces with reliable APIs, automated AI workflows, and measurable analytics.
            </p>
          </div>
        </div>

        {/* Open 3-Layer Stack Flow (no nested card boxes) */}
        <div className="mt-12 grid items-start gap-8 border-t border-border pt-10 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {ARCHITECTURE_LAYERS.map((col, idx) => (
            <div key={col.layer} className="contents">
              <div>
                <span className="block font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {col.layer}
                </span>
                <ul className="mt-4 space-y-3">
                  {col.nodes.map((node) => (
                    <li
                      key={node}
                      className="flex items-center gap-3 border-b border-border/70 pb-2.5 text-sm font-medium text-navy last:border-b-0"
                    >
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{
                          background: idx === 1 ? "#F79C23" : "#389EC2",
                        }}
                      />
                      {node}
                    </li>
                  ))}
                </ul>
              </div>
              {idx < ARCHITECTURE_LAYERS.length - 1 && (
                <div className="hidden items-center justify-center self-center text-muted-foreground lg:flex">
                  <ArrowRight className="size-5 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Open Tech Logo Marquee */}
        <div className="mt-12 overflow-hidden border-t border-border pt-8">
          <Marquee speed={34}>
            {PROJECT_TECH.map((item) => (
              <div
                key={item.name}
                className="flex shrink-0 items-center gap-3 px-4 py-1.5 text-sm font-semibold text-navy/85"
              >
                <img
                  src={item.icon}
                  alt={item.name}
                  className="size-6 shrink-0 object-contain"
                  loading="lazy"
                />
                <span>{item.name}</span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
