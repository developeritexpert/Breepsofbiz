import { Code2, Lightbulb, PenTool, Rocket, Sparkles } from "lucide-react";

const PILLARS = [
  {
    title: "Web & Cloud",
    subtitle: "Apps · Mobile · DevOps",
    icon: Code2,
    iconBg: "bg-[#E6F4F9] text-[#389EC2] border-[#389EC2]/25",
  },
  {
    title: "AI & Data",
    subtitle: "Agents · ML · Analytics",
    icon: Sparkles,
    iconBg: "bg-[#FEF3E2] text-[#F79C23] border-[#F79C23]/30",
  },
  {
    title: "Design & Growth",
    subtitle: "UI/UX · Graphic · SEO",
    icon: PenTool,
    iconBg: "bg-[#E6F4F9] text-[#389EC2] border-[#389EC2]/25",
  },
] as const;

const TOP_LEFT_PATH = "M 210 0 L 210 14 L 78 14 Q 68 14 68 24 L 68 44";
const TOP_RIGHT_PATH = "M 210 0 L 210 14 L 342 14 Q 352 14 352 24 L 352 44";
const TOP_CENTER_PATH = "M 210 0 L 210 44";

const BOT_LEFT_PATH = "M 68 0 L 68 20 Q 68 30 78 30 L 210 30 L 210 44";
const BOT_RIGHT_PATH = "M 352 0 L 352 20 Q 352 30 342 30 L 210 30 L 210 44";
const BOT_CENTER_PATH = "M 210 0 L 210 44";

/**
 * Clean, light-theme Services & Courses flowchart for HomeHero with cross-device CSS animations.
 */
export function HeroVisual() {
  return (
    <div
      className="relative mx-auto w-full min-w-0 max-w-[500px] overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 text-[#171717] shadow-[0_20px_50px_-28px_rgba(15,23,42,0.18)] sm:p-6 xl:ml-auto xl:mr-0"
      aria-label="Breep Sofbiz Services and Courses Flowchart"
    >
      <style>{`
        @keyframes heroFlowDash {
          to {
            stroke-dashoffset: -16;
          }
        }
        @keyframes heroDotTopLeft {
          0% { transform: translate3d(210px, 0px, 0); opacity: 0; }
          10% { opacity: 1; }
          22% { transform: translate3d(210px, 14px, 0); }
          72% { transform: translate3d(68px, 14px, 0); }
          92% { opacity: 1; }
          100% { transform: translate3d(68px, 44px, 0); opacity: 0; }
        }
        @keyframes heroDotTopRight {
          0% { transform: translate3d(210px, 0px, 0); opacity: 0; }
          10% { opacity: 1; }
          22% { transform: translate3d(210px, 14px, 0); }
          72% { transform: translate3d(352px, 14px, 0); }
          92% { opacity: 1; }
          100% { transform: translate3d(352px, 44px, 0); opacity: 0; }
        }
        @keyframes heroDotCenter {
          0% { transform: translate3d(210px, 0px, 0); opacity: 0; }
          15% { opacity: 1; }
          88% { opacity: 1; }
          100% { transform: translate3d(210px, 44px, 0); opacity: 0; }
        }
        @keyframes heroDotBotLeft {
          0% { transform: translate3d(68px, 0px, 0); opacity: 0; }
          10% { opacity: 1; }
          35% { transform: translate3d(68px, 30px, 0); }
          80% { transform: translate3d(210px, 30px, 0); }
          92% { opacity: 1; }
          100% { transform: translate3d(210px, 44px, 0); opacity: 0; }
        }
        @keyframes heroDotBotRight {
          0% { transform: translate3d(352px, 0px, 0); opacity: 0; }
          10% { opacity: 1; }
          35% { transform: translate3d(352px, 30px, 0); }
          80% { transform: translate3d(210px, 30px, 0); }
          92% { opacity: 1; }
          100% { transform: translate3d(210px, 44px, 0); opacity: 0; }
        }
        @keyframes heroDotMobile {
          0% { transform: translate3d(10px, 0px, 0); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translate3d(10px, 28px, 0); opacity: 0; }
        }
        .hero-flow-dash {
          animation: heroFlowDash 1.1s linear infinite;
        }
        .hero-dot-top-left {
          animation: heroDotTopLeft 2.2s linear infinite;
          will-change: transform, opacity;
        }
        .hero-dot-top-center {
          animation: heroDotCenter 1.8s linear 0.3s infinite;
          will-change: transform, opacity;
        }
        .hero-dot-top-right {
          animation: heroDotTopRight 2.2s linear 0.6s infinite;
          will-change: transform, opacity;
        }
        .hero-dot-bot-left {
          animation: heroDotBotLeft 2.2s linear 0.9s infinite;
          will-change: transform, opacity;
        }
        .hero-dot-bot-center {
          animation: heroDotCenter 1.8s linear 1.1s infinite;
          will-change: transform, opacity;
        }
        .hero-dot-bot-right {
          animation: heroDotBotRight 2.2s linear 1.3s infinite;
          will-change: transform, opacity;
        }
        .hero-dot-mobile-top {
          animation: heroDotMobile 1.4s linear infinite;
          will-change: transform, opacity;
        }
        .hero-dot-mobile-bot {
          animation: heroDotMobile 1.4s linear 0.4s infinite;
          will-change: transform, opacity;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-flow-dash,
          .hero-dot-top-left,
          .hero-dot-top-center,
          .hero-dot-top-right,
          .hero-dot-bot-left,
          .hero-dot-bot-center,
          .hero-dot-bot-right,
          .hero-dot-mobile-top,
          .hero-dot-mobile-bot {
            animation: none;
          }
          .hero-flow-motion {
            display: none;
          }
        }
      `}</style>

      {/* Header row */}
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#389EC2] opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-[#389EC2]" />
          </span>
          Services &amp; Courses
        </span>

        <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#667085]">
          Build · Learn
        </span>
      </div>

      {/* Flowchart body */}
      <div className="mt-5 flex flex-col items-center">
        {/* 01 · Input */}
        <div className="relative z-10 flex w-full max-w-[290px] items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-4 py-3 shadow-[0_6px_20px_-14px_rgba(15,23,42,0.2)]">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#389EC2]/20 bg-[#E6F4F9] text-[#389EC2]">
            <Lightbulb className="size-4" />
          </span>
          <div className="min-w-0">
            <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#389EC2]">
              01 · Input
            </span>
            <span className="block truncate text-[13.5px] font-bold text-[#171717]">
              Your Idea or Career Goal
            </span>
          </div>
        </div>

        {/* Top branching SVG connector (575px+ / tablet & desktop) */}
        <svg
          viewBox="0 0 420 44"
          className="hidden h-11 w-full md:block"
          aria-hidden="true"
        >
          <path
            d={TOP_LEFT_PATH}
            fill="none"
            stroke="#5BC9DF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <path
            d={TOP_RIGHT_PATH}
            fill="none"
            stroke="#5BC9DF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <path
            d={TOP_CENTER_PATH}
            fill="none"
            stroke="#F79C23"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />

          {/* Traveling particles (pure CSS transforms for all devices) */}
          <circle cx="0" cy="0" r="3" fill="#389EC2" className="hero-flow-motion hero-dot-top-left" />
          <circle cx="0" cy="0" r="3" fill="#F79C23" className="hero-flow-motion hero-dot-top-center" />
          <circle cx="0" cy="0" r="3" fill="#389EC2" className="hero-flow-motion hero-dot-top-right" />
        </svg>

        {/* Mobile animated vertical connector (below 575px) */}
        <svg viewBox="0 0 20 28" className="h-7 w-5 md:hidden" aria-hidden="true">
          <path
            d="M 10 0 L 10 28"
            fill="none"
            stroke="#5BC9DF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <circle cx="0" cy="0" r="2.8" fill="#389EC2" className="hero-flow-motion hero-dot-mobile-top" />
        </svg>

        {/* 02 · Services & Courses Pillars */}
        <div className="relative z-10 grid w-full min-w-0 grid-cols-1 gap-2.5 md:grid-cols-3">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex min-w-0 items-center gap-3 rounded-2xl border border-slate-200/90 bg-white px-3.5 py-3.5 shadow-[0_6px_18px_-14px_rgba(15,23,42,0.18)] transition-colors duration-300 hover:border-[#389EC2]/50 md:flex-col md:items-center md:gap-2 md:px-2.5 md:py-4 md:text-center"
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border ${pillar.iconBg}`}
                >
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[13px] font-bold text-[#171717]">
                    {pillar.title}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#667085]">
                    {pillar.subtitle}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom converging SVG connector (575px+ / tablet & desktop) */}
        <svg
          viewBox="0 0 420 44"
          className="hidden h-11 w-full md:block"
          aria-hidden="true"
        >
          <path
            d={BOT_LEFT_PATH}
            fill="none"
            stroke="#5BC9DF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <path
            d={BOT_RIGHT_PATH}
            fill="none"
            stroke="#5BC9DF"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <path
            d={BOT_CENTER_PATH}
            fill="none"
            stroke="#F79C23"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />

          {/* Traveling particles (pure CSS transforms for all devices) */}
          <circle cx="0" cy="0" r="3" fill="#389EC2" className="hero-flow-motion hero-dot-bot-left" />
          <circle cx="0" cy="0" r="3" fill="#F79C23" className="hero-flow-motion hero-dot-bot-center" />
          <circle cx="0" cy="0" r="3" fill="#389EC2" className="hero-flow-motion hero-dot-bot-right" />
        </svg>

        {/* Mobile animated vertical connector (below 575px) */}
        <svg viewBox="0 0 20 28" className="h-7 w-5 md:hidden" aria-hidden="true">
          <path
            d="M 10 0 L 10 28"
            fill="none"
            stroke="#F79C23"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="hero-flow-dash"
          />
          <circle cx="0" cy="0" r="2.8" fill="#F79C23" className="hero-flow-motion hero-dot-mobile-bot" />
        </svg>

        {/* 03 · Outcome */}
        <div className="relative z-10 flex w-full items-center justify-between gap-3 rounded-2xl border border-[#5BC9DF]/60 bg-white px-4 py-3 shadow-[0_6px_20px_-14px_rgba(56,158,194,0.28)]">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#0f172a] text-white">
              <Rocket className="size-4" />
            </span>
            <div className="min-w-0">
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#389EC2]">
                03 · Outcome
              </span>
              <span className="block truncate text-[13.5px] font-bold text-[#171717]">
                Live Products &amp; Career Skills
              </span>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#171717]">
            Ready
          </span>
        </div>
      </div>
    </div>
  );
}
