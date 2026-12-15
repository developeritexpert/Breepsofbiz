import { ArrowRight } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";
import { TypingGradient } from "@/components/common/TypingGradient";

import reactLogo from "@/assets/imgs/tech/react.svg";
import tsLogo from "@/assets/imgs/tech/typescript.svg";
import jsLogo from "@/assets/imgs/tech/javascript.svg";
import nextLogo from "@/assets/imgs/tech/nextjs.svg";
import htmlLogo from "@/assets/imgs/tech/html.svg";
import cssLogo from "@/assets/imgs/tech/css.svg";
import nodeLogo from "@/assets/imgs/tech/nodejs.svg";
import phpLogo from "@/assets/imgs/tech/php.svg";
import pythonLogo from "@/assets/imgs/tech/python.svg";
import aiLogo from "@/assets/imgs/tech/ai.svg";
import mlLogo from "@/assets/imgs/tech/machine-learning.svg";
import figmaLogo from "@/assets/imgs/tech/figma.svg";
import shopifyLogo from "@/assets/imgs/tech/shopify.svg";
import wpLogo from "@/assets/imgs/tech/wordpress.svg";
import seoLogo from "@/assets/imgs/tech/seo.svg";
import analyticsLogo from "@/assets/imgs/tech/google-analytics.svg";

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

type TechItem = { name: string; icon: string };

const row1: TechItem[] = [
  { name: "React", icon: reactLogo },
  { name: "TypeScript", icon: tsLogo },
  { name: "JavaScript", icon: jsLogo },
  { name: "Next.js", icon: nextLogo },
  { name: "HTML", icon: htmlLogo },
  { name: "CSS", icon: cssLogo },
  { name: "Node.js", icon: nodeLogo },
  { name: "PHP", icon: phpLogo },
];

const row2: TechItem[] = [
  { name: "Python", icon: pythonLogo },
  { name: "AI & LLMs", icon: aiLogo },
  { name: "Machine Learning", icon: mlLogo },
  { name: "Figma", icon: figmaLogo },
  { name: "Shopify", icon: shopifyLogo },
  { name: "WordPress", icon: wpLogo },
  { name: "SEO", icon: seoLogo },
  { name: "Analytics", icon: analyticsLogo },
];

export function TechnologySection() {
  return (
    <section id="technology" className="bg-white py-12 lg:py-24">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[0.42fr_1fr]">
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
        <div className="mt-12 rounded-xl border border-border bg-white lg:p-6 md:p-8 p-5 px-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 text-xs font-medium text-muted-foreground">
            <span className="font-mono uppercase tracking-[0.16em] text-navy">
              Production Stack Blueprint
            </span>
            <span>End-to-End Maintainable Architecture</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {layers.map((group, idx) => (
              <div
                key={group.layer}
                className={`flex flex-col rounded-xl border border-border bg-white lg:p-5 md:p-5 p-3 ${idx === layers.length - 1 ? "md:col-span-2 xl:col-span-1" : ""}`}
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                    {group.layer}
                  </span>
                  {idx < layers.length - 1 && (
                    <ArrowRight className="hidden size-4 text-muted-foreground xl:block" />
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
                {row.map((t) => (
                  <span
                    key={t.name}
                    className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-navy"
                  >
                    <img
                      src={t.icon}
                      alt=""
                      className="size-6 shrink-0 object-contain"
                      aria-hidden="true"
                    />
                    {t.name}
                  </span>
                ))}
              </Marquee>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
