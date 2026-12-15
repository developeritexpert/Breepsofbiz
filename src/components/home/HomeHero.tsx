import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaLink } from "@/components/common/Button";
import { TypingGradient } from "@/components/common/TypingGradient";
import { HeroVisual } from "@/components/home/HeroVisual";

const buildCards = [
  {
    tag: "Web Engineering",
    title: "Custom Websites & Apps",
    desc: "Fast React, Node.js and scalable full-stack platforms.",
    to: "/services" as const,
    hash: "web-development",
  },
  {
    tag: "AI & Workflows",
    title: "AI Automation & Agents",
    desc: "Intelligent assistants, data pipelines and team tools.",
    to: "/services" as const,
    hash: "ai-integration",
  },
  {
    tag: "Brand & Product",
    title: "UI/UX & Design Systems",
    desc: "Clean Figma systems, visual identity and interfaces.",
    to: "/services" as const,
    hash: "web-designing",
  },
  {
    tag: "Career Academy",
    title: "Project-Based Courses",
    desc: "11 hands-on tech, AI, design and marketing tracks.",
    to: "/courses" as const,
  },
] as const;

export function HomeHero() {
  return (
    <section id="hero" className="container-x overflow-x-hidden bg-white pb-12 pt-24 sm:pt-28 xl:pt-36">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4 text-xs font-medium text-muted-foreground sm:gap-4">
        <span className="inline-flex items-center gap-2 uppercase tracking-[0.18em]">
          <span className="size-2 rounded-full bg-[var(--color-bright-orange)]" />
          Digital Agency · AI Studio · Tech Academy
        </span>
        <span className="font-mono">Mohali, India · Global Delivery</span>
      </div>

      {/* Two-column banner: copy & CTAs on left, compact animated flowchart on right */}
      <div className="mt-8 grid min-w-0 items-center gap-10 xl:mt-10 xl:grid-cols-[1.08fr_0.92fr] xl:gap-12">
        <div className="min-w-0">
          <h1>
            Build Your <TypingGradient text="Digital" /> Future.
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            We transform ideas into powerful digital experiences through web development, creative design, and intelligent technology — and train teams with real-world skills.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink to="/services">Explore Services</CtaLink>
            <CtaLink to="/courses" variant="outline">Explore Courses</CtaLink>
          </div>
        </div>

        <HeroVisual />
      </div>

      {/* Four quick-start cards below the two-column banner */}
      <div className="mt-14 border-t border-border pt-10">
        <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Start a track
        </span>
        <h3 className="mt-2 font-semibold text-navy">
          What do you need to <TypingGradient text="build?" />
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 track-build">
          {buildCards.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              {...("hash" in card ? { hash: card.hash } : {})}
              className="flex flex-col justify-between rounded-xl border border-border bg-white p-5 hover:border-primary/50"
            >
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {card.tag}
                </span>
                <p className="mt-2 text-base font-bold text-navy max-[767px]:!text-[18px]">{card.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {card.desc}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-navy">
                Explore <ArrowRight className="size-3.5 text-primary" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
