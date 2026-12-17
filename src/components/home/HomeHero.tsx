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
    <section id="hero" className="home-hero relative overflow-x-clip bg-[#070d16] pb-12 pt-24 text-white sm:pt-28 xl:pb-16 xl:pt-36">
      {/* Ambient studio glow & subtle dotted technical grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 60% at 12% 18%, rgba(56,158,194,0.18), transparent 70%), radial-gradient(45% 55% at 88% 72%, rgba(247,156,35,0.12), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="container-x relative z-10">
        <div className="home-hero-meta flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 text-[12px] font-medium text-white/65 sm:gap-4">
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]">
            <span className="size-2 rounded-full bg-[var(--color-bright-orange)]" />
            Digital Agency · AI Studio · Tech Academy
          </span>
          <span className="font-mono text-[10px]">Mohali, India · Global Delivery</span>
        </div>

        {/* Two-column banner: copy & CTAs on left, compact animated flowchart on right */}
        <div className="home-hero-grid mt-8 grid min-w-0 items-center gap-10 xl:mt-10 xl:grid-cols-[1.08fr_0.92fr] xl:gap-12">
          <div className="min-w-0">
            <h1 className="!text-white">
              Build Your <TypingGradient text="Digital" /> Future.
            </h1>
            <p className="home-hero-copy mt-6 max-w-xl leading-relaxed text-white/75">
              We transform ideas into powerful digital experiences through web development, creative design, and intelligent technology — and train teams with real-world skills.
            </p>
            <div className="home-hero-actions mt-8 flex flex-wrap gap-3">
              <CtaLink to="/services">Explore Services</CtaLink>
              <CtaLink
                to="/courses"
                variant="outline"
                className="border-white/20 bg-white/[0.06] text-white hover:border-[#5BC9DF] hover:bg-white/10 hover:text-white"
              >
                Explore Courses
              </CtaLink>
            </div>
          </div>

          <HeroVisual />
        </div>

        {/* Four quick-start cards below the two-column banner */}
        {/* <div className="mt-14 border-t border-white/10 pt-10">
          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
            Start a track
          </span>
          <h3 className="mt-2 font-semibold !text-white">
            What do you need to <TypingGradient text="build?" />
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 track-build">
            {buildCards.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                {...("hash" in card ? { hash: card.hash } : {})}
                className="flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#5BC9DF]/60 hover:bg-white/[0.07]"
              >
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#5BC9DF]">
                    {card.tag}
                  </span>
                  <p className="mt-2 text-base font-bold text-white max-[767px]:!text-[18px]">{card.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                    {card.desc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  Explore <ArrowRight className="size-3.5 text-[#5BC9DF]" />
                </span>
              </Link>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
