import { useState } from "react";
import { Marquee } from "@/components/common/Marquee";
import { TypingGradient } from "@/components/common/TypingGradient";
import { cn } from "@/lib/utils";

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
    num: "01",
    title: "Presentation & UX",
    summary: "Fast, accessible interfaces and reusable design systems.",
    nodes: ["React & Next.js", "Figma Design Systems", "Responsive Editorial Grids"],
    techNames: ["React", "TypeScript", "Next.js", "Figma"],
    accent: "#389EC2",
  },
  {
    num: "02",
    title: "Logic, APIs & AI",
    summary: "Type-safe backends, automated workflows, and grounded AI.",
    nodes: ["Node.js & TypeScript", "Python AI Pipelines", "Role-Based Auth"],
    techNames: ["Node.js", "TypeScript", "Python", "AI & LLMs"],
    accent: "#F79C23",
  },
  {
    num: "03",
    title: "Commerce & Growth",
    summary: "Conversion-ready storefronts paired with measurable telemetry.",
    nodes: ["Shopify Storefronts", "Technical SEO", "Live Analytics"],
    techNames: ["Shopify", "SEO", "Analytics"],
    accent: "#5BC9DF",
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

export function ProjectPageTechStack() {
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white py-12 text-navy sm:py-16 lg:py-24">
      {/* Subtle ambient light gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 55% at 88% 15%, rgba(56,158,194,0.08), transparent 70%), radial-gradient(45% 55% at 12% 85%, rgba(247,156,35,0.07), transparent 70%)",
        }}
      />

      <div className="container-x relative z-10">
        {/* Editorial Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" />
              Project Stack
            </span>
            <h2 className="text-navy">
              Connected <TypingGradient text="technologies" /> behind every build
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Hover or tap any architecture layer below to trace how our frontend, AI, and growth technologies connect across every concept.
          </p>
        </div>

        {/* Open 3-Layer Editorial Architecture (no cards or boxes) */}
        <div className="relative mt-10 grid grid-cols-1 gap-8 border-t border-border/80 pt-8 sm:mt-14 sm:pt-10 lg:grid-cols-2 xl:grid-cols-3 xl:gap-12">
          {ARCHITECTURE_LAYERS.map((col, idx) => {
            const isActive = activeLayer === idx;
            return (
              <div
                key={col.num}
                onMouseEnter={() => setActiveLayer(idx)}
                onMouseLeave={() => setActiveLayer(null)}
                onClick={() => setActiveLayer((prev) => (prev === idx ? null : idx))}
                className={cn(
                  "group relative cursor-pointer transition-opacity duration-300",
                  activeLayer !== null && !isActive && "opacity-55",
                )}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className="font-mono text-3xl font-bold tracking-tight transition-colors sm:text-4xl"
                    style={{ color: isActive ? col.accent : "rgba(56,158,194,0.35)" }}
                  >
                    {col.num}
                  </span>
                  <span
                    className="h-[2px] flex-1 transition-all duration-300"
                    style={{
                      background: isActive
                        ? `linear-gradient(90deg, ${col.accent}, transparent)`
                        : "linear-gradient(90deg, rgba(203,213,225,0.7), transparent)",
                    }}
                  />
                </div>

                <h3 className="mt-4 text-lg font-bold text-navy">{col.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {col.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {col.nodes.map((node) => (
                    <li
                      key={node}
                      className="flex items-center gap-3 text-sm font-medium text-navy/90"
                    >
                      <span
                        className="size-1.5 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-125"
                        style={{ backgroundColor: col.accent }}
                      />
                      <span>{node}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Open Seamless Tech Logo Marquee (no boxed items) */}
        <div className="mt-14 overflow-hidden border-t border-border/80 pt-8">
          <Marquee speed={32}>
            {PROJECT_TECH.map((item) => (
              <div
                key={item.name}
                className="flex shrink-0 items-center gap-3 px-5 py-1.5 text-sm font-semibold text-navy"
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
