import { CtaLink } from "@/components/common/Button";
import { Counter } from "@/components/common/Counter";
import { TypingGradient } from "@/components/common/TypingGradient";
import { HeroVisual } from "@/components/home/HeroVisual";

const heroStats = [
  { to: 497, suffix: "+", label: "Projects Delivered" },
  { to: 34, suffix: "K", label: "Worldwide Clients" },
  { to: 35, suffix: "+", label: "Engineers & Designers" },
  { to: 10, suffix: "+", label: "Years Experience" },
  { to: 100, suffix: "%", label: "Quality Commitment" },
] as const;

export function HomeHero() {
  return (
    <section
      id="hero"
      data-header-theme="dark"
      className="home-hero relative overflow-x-clip bg-[#070d16] pb-12 pt-24 text-white sm:pt-28 xl:pb-14 xl:pt-36"
    >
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
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      <div className="container-x relative z-10">
        <div className="home-hero-meta flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4 text-[12px] font-medium text-white/65 sm:gap-4">
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em]">
            <span className="size-2 rounded-full bg-[var(--color-bright-orange)]" />
            Digital Agency · AI Studio · Tech Academy
          </span>
          <span className="font-mono text-[10px]">
            Mohali, India · Global Delivery
          </span>
        </div>

        {/* Two-column banner: copy & CTAs on left, compact animated studio visual on right */}
        <div className="home-hero-grid mt-8 grid min-w-0 items-center gap-10 xl:mt-10 xl:grid-cols-[1.08fr_0.92fr] xl:gap-12">
          <div className="min-w-0">
            <h1 className="!text-white">
              <span className="block">
                <TypingGradient text="Digital Tech," />
              </span>{" "}
              <span className="block">Elevated by AI.</span>
            </h1>
            <p className="home-hero-copy mt-6 max-w-xl leading-relaxed text-white/75">
              We transform ideas into powerful digital experiences through web
              development, creative design, and intelligent technology — and
              train teams with real-world skills.
            </p>
            <div className="home-hero-actions mt-8 flex flex-wrap gap-3">
              <CtaLink to="/" hash="services">Explore Services</CtaLink>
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

        {/* 5-column KPI counter strip inside banner */}
        <div className="home-hero-stats mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/12 bg-white/10 max-[767px]:rounded-[12px] md:grid-cols-3 xl:mt-10 xl:grid-cols-5">
          {heroStats.map((stat, i) => (
            <div
              key={stat.label}
              className={`bg-[#0B1420]/90 px-4 py-4 sm:px-6 sm:py-5 ${i === heroStats.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <p className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                <Counter to={stat.to} suffix={stat.suffix} />
              </p>
              <span className="mt-1 block text-xs font-medium text-white/65">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
