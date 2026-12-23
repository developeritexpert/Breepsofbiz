import { useEffect, useState } from "react";
import type { Course } from "@/data/courses";
import { cn } from "@/lib/utils";
import type { MegaMenuTheme } from "./CategoryWorkflowVisual";
import "./CategoryWorkflowVisual.css";

function getJourneyPalette(theme: MegaMenuTheme) {
  const isLight = theme === "light";
  return {
    isLight,
    nodeFill: isLight ? "#FFFFFF" : "#0B131C",
    coreFill: isLight ? "#FFFFFF" : "#0E1822",
    inactiveStroke: isLight ? "rgba(13, 20, 26, 0.2)" : "rgba(255, 255, 255, 0.22)",
    subtleStroke: isLight ? "rgba(13, 20, 26, 0.1)" : "rgba(255, 255, 255, 0.12)",
    activeText: isLight ? "#0D141A" : "#FFFFFF",
    mutedText: isLight ? "#475569" : "rgba(255, 255, 255, 0.68)",
    sketchFill: isLight ? "rgba(13, 20, 26, 0.08)" : "rgba(255, 255, 255, 0.16)",
    cyan: isLight ? "#2A87AA" : "#5BC9DF",
    blue: "#389EC2",
    orange: isLight ? "#D9820F" : "#F79C23",
  };
}

function useCourseStep(slug: string, totalSteps: number) {
  const [step, setStep] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    setStep(0);
    if (reducedMotion || totalSteps <= 1) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1) % totalSteps);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [slug, totalSteps, reducedMotion]);

  return { step, reducedMotion };
}

/* 1. Web Development: Wireframe -> Browser -> Code -> API/DB -> Live Site */
function WebDevJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 5;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <path id={`wd-path-${theme}`} d="M 38 118 Q 112 52, 190 102 T 342 84" fill="none" stroke="rgba(56,158,194,0.35)" strokeWidth="1.6" strokeDasharray="4 4" className="mega-wf-dash" />
      {!reducedMotion && (
        <circle r="3.2" fill={p.cyan}>
          <animateMotion dur="5s" repeatCount="indefinite">
            <mpath href={`#wd-path-${theme}`} />
          </animateMotion>
        </circle>
      )}
      <g transform="translate(42, 118)">
        <rect x="-22" y="-18" width="44" height="34" rx="6" fill={p.nodeFill} stroke={activeIdx === 0 ? p.cyan : p.inactiveStroke} strokeWidth={activeIdx === 0 ? "1.8" : "1.2"} />
        <rect x="-14" y="-9" width="28" height="6" rx="2" fill={p.sketchFill} />
        <rect x="-14" y="0" width="12" height="10" rx="2" fill="rgba(56,158,194,0.22)" />
        <rect x="2" y="0" width="12" height="10" rx="2" fill={p.sketchFill} />
        <text y="29" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">HTML/CSS</text>
      </g>
      <g transform="translate(118, 74)">
        <rect x="-24" y="-20" width="48" height="36" rx="7" fill={p.coreFill} stroke={activeIdx === 1 ? p.blue : p.inactiveStroke} strokeWidth={activeIdx === 1 ? "1.8" : "1.2"} />
        <text y="3" textAnchor="middle" fill={p.cyan} fontSize="11" fontFamily="monospace" fontWeight="700">{"JS"}</text>
        <text y="29" textAnchor="middle" fill={activeIdx === 1 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">React UI</text>
      </g>
      <g transform="translate(194, 114)">
        <rect x="-26" y="-22" width="52" height="40" rx="7" fill={p.coreFill} stroke={activeIdx === 2 ? p.orange : p.inactiveStroke} strokeWidth={activeIdx === 2 ? "1.8" : "1.2"} />
        <line x1="-26" y1="-12" x2="26" y2="-12" stroke={p.subtleStroke} />
        <text y="4" textAnchor="middle" fill={p.orange} fontSize="11" fontFamily="monospace" fontWeight="700">{"</>"}</text>
        <text y="32" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Node API</text>
      </g>
      <g transform="translate(272, 108)">
        <ellipse cx="0" cy="-10" rx="18" ry="6" fill={p.nodeFill} stroke={activeIdx === 3 ? p.cyan : p.inactiveStroke} strokeWidth="1.4" />
        <path d="M -18 -10 V 8 C -18 12, 18 12, 18 8 V -10" fill={p.nodeFill} stroke={activeIdx === 3 ? p.cyan : p.inactiveStroke} strokeWidth="1.4" />
        <text y="28" textAnchor="middle" fill={activeIdx === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Database</text>
      </g>
      <g transform="translate(340, 84)">
        <rect x="-22" y="-20" width="44" height="36" rx="8" fill={p.coreFill} stroke={activeIdx === 4 ? p.orange : p.inactiveStroke} strokeWidth={activeIdx === 4 ? "2" : "1.2"} />
        <circle cx="0" cy="-2" r="7" fill="rgba(247,156,35,0.2)" stroke={p.orange} strokeWidth="1.5" />
        <circle cx="0" cy="-2" r="2.5" fill={p.orange} />
        <text y="29" textAnchor="middle" fill={activeIdx === 4 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Deploy</text>
      </g>
    </svg>
  );
}

/* 2. Artificial Intelligence: Connected Neural Network */
function AiCourseJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 5;
  const links = [
    { id: "a1", d: "M 64 56 C 110 56, 130 92, 166 98", tone: p.blue },
    { id: "a2", d: "M 64 146 C 110 146, 130 112, 166 106", tone: p.cyan },
    { id: "a3", d: "M 214 98 C 250 92, 268 56, 312 56", tone: p.cyan },
    { id: "a4", d: "M 214 106 C 250 112, 268 146, 312 146", tone: p.orange },
  ];
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      {links.map((l, i) => (
        <g key={l.id}>
          <path id={`ai-cj-${theme}-${l.id}`} d={l.d} fill="none" stroke={l.tone} strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="3 4" />
          {!reducedMotion && (
            <circle r="2.6" fill={l.tone}>
              <animateMotion dur="2.3s" begin={`${i * 0.3}s`} repeatCount="indefinite">
                <mpath href={`#ai-cj-${theme}-${l.id}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}
      <g transform="translate(190, 102)">
        <polygon points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14" fill={p.coreFill} stroke={activeIdx === 2 ? p.cyan : p.inactiveStroke} strokeWidth="1.8" />
        <circle r="8" fill="rgba(56,158,194,0.18)" stroke={p.cyan} strokeWidth="1.4" />
        <text y="42" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">LLM Core</text>
      </g>
      {[
        { x: 56, y: 56, label: "Python", idx: 0, tone: p.blue },
        { x: 56, y: 146, label: "Prompts", idx: 1, tone: p.cyan },
        { x: 320, y: 56, label: "RAG & APIs", idx: 3, tone: p.cyan },
        { x: 320, y: 146, label: "AI Apps", idx: 4, tone: p.orange },
      ].map((n) => (
        <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
          <circle r={activeIdx === n.idx ? "12" : "9.5"} fill={p.nodeFill} stroke={activeIdx === n.idx ? n.tone : p.inactiveStroke} strokeWidth="1.6" />
          <circle r="3.2" fill={activeIdx === n.idx ? n.tone : p.mutedText} />
          <text y={n.y < 100 ? "-17" : "24"} textAnchor="middle" fill={activeIdx === n.idx ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* 3. Digital Marketing: Circular Growth Cycle */
function MarketingCourseJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const cx = 190;
  const cy = 102;
  const r = 68;
  const pts = [
    { label: "Audience", angle: -90, tone: p.cyan },
    { label: "SEO", angle: -18, tone: p.blue },
    { label: "Content", angle: 54, tone: p.orange },
    { label: "Ads", angle: 126, tone: p.cyan },
    { label: "Analytics", angle: 198, tone: p.orange },
  ];
  const activeIdx = step % 5;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={p.subtleStroke} strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={p.orange} strokeOpacity="0.55" strokeWidth="1.8" strokeDasharray="16 26" className={reducedMotion ? undefined : "mega-wf-orbit"} />
      <g transform={`translate(${cx}, ${cy})`}>
        <circle r="31" fill={p.coreFill} stroke={p.inactiveStroke} strokeWidth="1.4" />
        <polyline points="-14,8 -4,1 4,5 14,-9" fill="none" stroke={p.orange} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text y="20" textAnchor="middle" fill={p.activeText} fontSize="7.5" fontWeight="700">CAMPAIGNS</text>
      </g>
      {pts.map((pt, i) => {
        const rad = (pt.angle * Math.PI) / 180;
        const x = cx + r * Math.cos(rad);
        const y = cy + r * Math.sin(rad);
        const lx = cx + (r + 24) * Math.cos(rad);
        const ly = cy + (r + 20) * Math.sin(rad);
        const active = activeIdx === i;
        return (
          <g key={pt.label}>
            <circle cx={x} cy={y} r={active ? "9.5" : "7"} fill={p.nodeFill} stroke={active ? pt.tone : p.inactiveStroke} strokeWidth="1.8" />
            <circle cx={x} cy={y} r="2.8" fill={active ? pt.tone : p.mutedText} />
            <text x={lx} y={ly + 3} textAnchor="middle" fill={active ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">{pt.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* 4. Web Designing: Creative Figma Workspace Assembly */
function WebDesignJourney({ step, theme }: { step: number; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 4;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      {/* Artboard Grid */}
      <rect x="34" y="26" width="312" height="148" rx="12" fill={p.nodeFill} stroke={p.subtleStroke} strokeWidth="1.2" strokeDasharray="4 4" />
      {/* Palette Swatches */}
      <g transform="translate(64, 58)">
        <rect x="-20" y="-14" width="64" height="28" rx="8" fill={p.coreFill} stroke={activeIdx === 0 ? p.orange : p.inactiveStroke} strokeWidth="1.5" />
        <circle cx="-4" cy="0" r="5" fill={p.blue} />
        <circle cx="11" cy="0" r="5" fill={p.cyan} />
        <circle cx="26" cy="0" r="5" fill={p.orange} />
        <text x="12" y="26" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8" fontWeight="600">Colour &amp; Type</text>
      </g>
      {/* Wireframe Card */}
      <g transform="translate(64, 134)">
        <rect x="-20" y="-18" width="64" height="36" rx="7" fill={p.coreFill} stroke={activeIdx === 1 ? p.cyan : p.inactiveStroke} strokeWidth="1.5" />
        <rect x="-12" y="-10" width="48" height="6" rx="3" fill={p.sketchFill} />
        <rect x="-12" y="0" width="22" height="10" rx="3" fill="rgba(56,158,194,0.22)" />
        <rect x="14" y="0" width="22" height="10" rx="3" fill={p.sketchFill} />
        <text x="12" y="30" textAnchor="middle" fill={activeIdx === 1 ? p.activeText : p.mutedText} fontSize="8" fontWeight="600">UX Wireframes</text>
      </g>
      {/* Connectors */}
      <path d="M 112 58 C 148 58, 154 92, 182 96" fill="none" stroke={p.orange} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M 112 134 C 148 134, 154 106, 182 102" fill="none" stroke={p.cyan} strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
      {/* Assembled Figma Interface Preview */}
      <g transform="translate(256, 100)">
        <rect x="-68" y="-52" width="136" height="104" rx="10" fill={p.coreFill} stroke={activeIdx >= 2 ? p.orange : p.inactiveStroke} strokeWidth="1.8" />
        <text x="-52" y="-32" fill={p.activeText} fontSize="11" fontWeight="700">Aa</text>
        <rect x="-26" y="-38" width="76" height="8" rx="4" fill="rgba(56,158,194,0.28)" />
        <rect x="-52" y="-16" width="104" height="24" rx="6" fill="rgba(247,156,35,0.16)" stroke={p.orange} strokeOpacity="0.4" />
        <rect x="-52" y="16" width="48" height="22" rx="5" fill={p.sketchFill} />
        <rect x="4" y="16" width="48" height="22" rx="5" fill="rgba(56,158,194,0.2)" />
        <text y="64" textAnchor="middle" fill={activeIdx >= 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Figma Prototype</text>
      </g>
    </svg>
  );
}

/* 5. Machine Learning: Data -> Training -> Evaluation -> Prediction */
function MlCourseJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 4;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <path id={`ml-flow-${theme}`} d="M 54 100 C 110 100, 128 100, 176 100 S 250 100, 322 100" fill="none" stroke="rgba(56,158,194,0.35)" strokeWidth="1.6" strokeDasharray="3 4" />
      {!reducedMotion && (
        <circle r="3" fill={p.cyan}>
          <animateMotion dur="3.4s" repeatCount="indefinite">
            <mpath href={`#ml-flow-${theme}`} />
          </animateMotion>
        </circle>
      )}
      {/* Dataset Scatter */}
      <g transform="translate(54, 100)">
        <rect x="-26" y="-26" width="52" height="52" rx="10" fill={p.nodeFill} stroke={activeIdx === 0 ? p.cyan : p.inactiveStroke} strokeWidth="1.6" />
        <circle cx="-10" cy="-8" r="3" fill={p.blue} />
        <circle cx="8" cy="-12" r="3" fill={p.cyan} />
        <circle cx="-6" cy="8" r="3" fill={p.orange} />
        <circle cx="10" cy="6" r="3" fill={p.cyan} />
        <text y="40" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Dataset</text>
      </g>
      {/* Training Curve */}
      <g transform="translate(148, 100)">
        <rect x="-28" y="-26" width="56" height="52" rx="10" fill={p.coreFill} stroke={activeIdx === 1 ? p.blue : p.inactiveStroke} strokeWidth="1.6" />
        <path d="M -16 -12 Q -4 10, 16 14" fill="none" stroke={p.cyan} strokeWidth="2" strokeLinecap="round" />
        <text y="40" textAnchor="middle" fill={activeIdx === 1 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Training</text>
      </g>
      {/* Model Evaluation */}
      <g transform="translate(240, 100)">
        <circle r="24" fill={p.coreFill} stroke={activeIdx === 2 ? p.orange : p.inactiveStroke} strokeWidth="1.6" />
        <path d="M -8 0 L -2 6 L 9 -7" fill="none" stroke={p.orange} strokeWidth="2" strokeLinecap="round" />
        <text y="40" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Evaluation</text>
      </g>
      {/* Prediction */}
      <g transform="translate(326, 100)">
        <polygon points="0,-24 22,0 0,24 -22,0" fill={p.nodeFill} stroke={activeIdx === 3 ? p.cyan : p.inactiveStroke} strokeWidth="1.8" />
        <circle r="4" fill={p.cyan} />
        <text y="40" textAnchor="middle" fill={activeIdx === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Prediction</text>
      </g>
    </svg>
  );
}

/* 6. Data Analytics: Raw Rows -> SQL/Python -> Charts & Insights */
function DataAnalyticsJourney({ step, theme }: { step: number; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 3;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      {/* Raw Table */}
      <g transform="translate(70, 100)">
        <rect x="-40" y="-42" width="80" height="84" rx="10" fill={p.nodeFill} stroke={activeIdx === 0 ? p.blue : p.inactiveStroke} strokeWidth="1.6" />
        <rect x="-28" y="-28" width="56" height="8" rx="3" fill="rgba(56,158,194,0.28)" />
        <rect x="-28" y="-12" width="42" height="6" rx="2" fill={p.sketchFill} />
        <rect x="-28" y="0" width="50" height="6" rx="2" fill={p.sketchFill} />
        <rect x="-28" y="12" width="36" height="6" rx="2" fill={p.sketchFill} />
        <text y="58" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Excel &amp; SQL</text>
      </g>
      <path d="M 116 100 H 158" stroke={p.cyan} strokeWidth="1.6" strokeDasharray="3 3" />
      {/* Python Processing */}
      <g transform="translate(184, 100)">
        <circle r="24" fill={p.coreFill} stroke={activeIdx === 1 ? p.cyan : p.inactiveStroke} strokeWidth="1.6" />
        <text y="4" textAnchor="middle" fill={p.cyan} fontSize="9.5" fontWeight="700">PY</text>
        <text y="42" textAnchor="middle" fill={activeIdx === 1 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Analysis</text>
      </g>
      <path d="M 212 100 H 248" stroke={p.orange} strokeWidth="1.6" strokeDasharray="3 3" />
      {/* Power BI Chart Dashboard */}
      <g transform="translate(304, 100)">
        <rect x="-48" y="-44" width="96" height="88" rx="10" fill={p.coreFill} stroke={activeIdx === 2 ? p.orange : p.inactiveStroke} strokeWidth="1.8" />
        <rect x="-32" y="6" width="12" height="22" rx="3" fill={p.blue} />
        <rect x="-14" y="-8" width="12" height="36" rx="3" fill={p.cyan} />
        <rect x="4" y="-22" width="12" height="50" rx="3" fill={p.orange} />
        <rect x="22" y="-14" width="12" height="42" rx="3" fill={p.cyan} />
        <text y="58" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Power BI Insights</text>
      </g>
    </svg>
  );
}

/* 7. Mobile App Development: Phone Frame Screen Transitions */
function MobileAppJourney({ step, theme }: { step: number; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 4;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      {/* Left Screen: Wireframe */}
      <g transform="translate(92, 100)">
        <rect x="-28" y="-50" width="56" height="100" rx="10" fill={p.nodeFill} stroke={activeIdx === 0 ? p.blue : p.inactiveStroke} strokeWidth="1.5" />
        <rect x="-18" y="-34" width="36" height="12" rx="3" fill={p.sketchFill} />
        <rect x="-18" y="-14" width="36" height="26" rx="4" fill="rgba(56,158,194,0.18)" />
        <text y="66" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Mobile UI</text>
      </g>
      <path d="M 126 100 H 154" stroke={p.cyan} strokeWidth="1.5" strokeDasharray="3 3" />
      {/* Center Device: React Native Build */}
      <g transform="translate(190, 100)">
        <rect x="-32" y="-56" width="64" height="112" rx="12" fill={p.coreFill} stroke={activeIdx === 1 || activeIdx === 2 ? p.cyan : p.inactiveStroke} strokeWidth="1.8" />
        <rect x="-10" y="-48" width="20" height="3" rx="1.5" fill={p.subtleStroke} />
        <circle cx="0" cy="-12" r="14" fill="rgba(56,158,194,0.16)" stroke={p.cyan} strokeWidth="1.4" />
        <text y="-8" textAnchor="middle" fill={p.cyan} fontSize="9" fontFamily="monospace" fontWeight="700">{"</>"}</text>
        <rect x="-20" y="14" width="40" height="10" rx="5" fill={p.blue} />
        <text y="70" textAnchor="middle" fill={activeIdx === 1 || activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">React Native</text>
      </g>
      <path d="M 228 100 H 256" stroke={p.orange} strokeWidth="1.5" strokeDasharray="3 3" />
      {/* Right: Store Release */}
      <g transform="translate(292, 100)">
        <rect x="-28" y="-50" width="56" height="100" rx="10" fill={p.nodeFill} stroke={activeIdx === 3 ? p.orange : p.inactiveStroke} strokeWidth="1.6" />
        <circle cx="0" cy="-6" r="14" fill="rgba(247,156,35,0.18)" stroke={p.orange} strokeWidth="1.5" />
        <path d="M -5 -6 L -1 -2 L 6 -10" fill="none" stroke={p.orange} strokeWidth="2" strokeLinecap="round" />
        <text y="66" textAnchor="middle" fill={activeIdx === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Store Release</text>
      </g>
    </svg>
  );
}

/* 8. PHP Development: Backend Server + MySQL + Laravel MVC */
function PhpBackendJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 4;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <path id={`php-req-${theme}`} d="M 76 100 H 146" fill="none" stroke={p.cyan} strokeWidth="1.6" strokeDasharray="3 3" />
      <path id={`php-db-${theme}`} d="M 230 88 C 258 82, 268 62, 294 60" fill="none" stroke={p.blue} strokeWidth="1.6" />
      <path id={`php-out-${theme}`} d="M 230 112 C 258 118, 268 138, 294 140" fill="none" stroke={p.orange} strokeWidth="1.6" />
      {!reducedMotion && (
        <circle r="2.6" fill={p.cyan}>
          <animateMotion dur="2.2s" repeatCount="indefinite">
            <mpath href={`#php-req-${theme}`} />
          </animateMotion>
        </circle>
      )}
      <g transform="translate(54, 100)">
        <rect x="-24" y="-22" width="48" height="44" rx="8" fill={p.nodeFill} stroke={activeIdx === 0 ? p.cyan : p.inactiveStroke} strokeWidth="1.6" />
        <text y="4" textAnchor="middle" fill={p.cyan} fontSize="10" fontFamily="monospace" fontWeight="700">PHP</text>
        <text y="38" textAnchor="middle" fill={activeIdx === 0 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Server Logic</text>
      </g>
      <g transform="translate(188, 100)">
        <rect x="-42" y="-30" width="84" height="60" rx="10" fill={p.coreFill} stroke={activeIdx === 1 || activeIdx === 2 ? p.blue : p.inactiveStroke} strokeWidth="1.8" />
        <text y="-4" textAnchor="middle" fill={p.activeText} fontSize="10" fontWeight="700">Laravel MVC</text>
        <text y="12" textAnchor="middle" fill={p.mutedText} fontSize="8">Routes · Auth · ORM</text>
        <text y="46" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Application</text>
      </g>
      <g transform="translate(320, 60)">
        <rect x="-28" y="-18" width="56" height="36" rx="8" fill={p.nodeFill} stroke={activeIdx === 1 ? p.blue : p.inactiveStroke} strokeWidth="1.5" />
        <text y="4" textAnchor="middle" fill={p.activeText} fontSize="9" fontWeight="600">MySQL</text>
      </g>
      <g transform="translate(320, 140)">
        <rect x="-28" y="-18" width="56" height="36" rx="8" fill={p.nodeFill} stroke={activeIdx === 3 ? p.orange : p.inactiveStroke} strokeWidth="1.5" />
        <text y="4" textAnchor="middle" fill={p.orange} fontSize="9" fontWeight="600">Live App</text>
      </g>
    </svg>
  );
}

/* 9. Graphic Designing: Vector Shapes + Palette + Brand Composition */
function GraphicDesignJourney({ step, theme }: { step: number; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 4;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <rect x="38" y="24" width="304" height="152" rx="12" fill={p.nodeFill} stroke={p.subtleStroke} strokeDasharray="4 4" />
      <g transform="translate(96, 72)">
        <polygon points="0,-24 24,18 -24,18" fill="rgba(247,156,35,0.2)" stroke={activeIdx === 0 ? p.orange : p.inactiveStroke} strokeWidth="1.6" />
        <circle cx="24" cy="-6" r="14" fill="rgba(56,158,194,0.2)" stroke={activeIdx === 1 ? p.cyan : p.inactiveStroke} strokeWidth="1.5" />
        <text y="38" textAnchor="middle" fill={activeIdx <= 1 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Vectors &amp; Shapes</text>
      </g>
      <g transform="translate(96, 144)">
        <circle cx="-18" cy="0" r="7" fill={p.blue} />
        <circle cx="0" cy="0" r="7" fill={p.cyan} />
        <circle cx="18" cy="0" r="7" fill={p.orange} />
        <text y="20" textAnchor="middle" fill={activeIdx === 2 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Brand Palette</text>
      </g>
      <g transform="translate(254, 100)">
        <rect x="-56" y="-48" width="112" height="96" rx="10" fill={p.coreFill} stroke={activeIdx === 3 ? p.orange : p.inactiveStroke} strokeWidth="1.8" />
        <circle cx="0" cy="-12" r="18" fill="rgba(247,156,35,0.16)" stroke={p.orange} strokeWidth="1.6" />
        <text y="-8" textAnchor="middle" fill={p.activeText} fontSize="11" fontWeight="700">BRAND</text>
        <rect x="-32" y="18" width="64" height="8" rx="4" fill={p.sketchFill} />
        <text y="64" textAnchor="middle" fill={activeIdx === 3 ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">Identity Portfolio</text>
      </g>
    </svg>
  );
}

/* 10. Cloud Computing: Layered Cloud Infrastructure */
function CloudCourseJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 5;
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      {[
        { id: "cl1", d: "M 76 56 L 154 90", tone: p.cyan },
        { id: "cl2", d: "M 76 144 L 154 110", tone: p.blue },
        { id: "cl3", d: "M 226 90 L 304 56", tone: p.cyan },
        { id: "cl4", d: "M 226 110 L 304 144", tone: p.orange },
      ].map((l, i) => (
        <g key={l.id}>
          <path id={`cl-j-${theme}-${l.id}`} d={l.d} stroke={l.tone} strokeOpacity="0.4" strokeWidth="1.5" />
          {!reducedMotion && (
            <circle r="2.5" fill={l.tone}>
              <animateMotion dur="2.1s" begin={`${i * 0.3}s`} repeatCount="indefinite">
                <mpath href={`#cl-j-${theme}-${l.id}`} />
              </animateMotion>
            </circle>
          )}
        </g>
      ))}
      <g transform="translate(190, 100)">
        <rect x="-36" y="-26" width="72" height="52" rx="12" fill={p.coreFill} stroke={activeIdx === 1 ? p.cyan : p.inactiveStroke} strokeWidth="1.8" />
        <path d="M -14 4 H 14 A 7 7 0 0 0 13 -10 A 10 10 0 0 0 -6 -12 A 8 8 0 0 0 -14 4 Z" fill="rgba(56,158,194,0.18)" stroke={p.cyan} strokeWidth="1.5" />
        <text y="18" textAnchor="middle" fill={p.activeText} fontSize="8.5" fontWeight="600">Cloud</text>
      </g>
      {[
        { x: 64, y: 56, label: "Compute", idx: 0, tone: p.cyan },
        { x: 64, y: 144, label: "Storage", idx: 2, tone: p.blue },
        { x: 316, y: 56, label: "Network", idx: 3, tone: p.cyan },
        { x: 316, y: 144, label: "Security", idx: 4, tone: p.orange },
      ].map((n) => (
        <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
          <rect x="-30" y="-16" width="60" height="32" rx="8" fill={p.nodeFill} stroke={activeIdx === n.idx ? n.tone : p.inactiveStroke} strokeWidth="1.5" />
          <text y="4" textAnchor="middle" fill={activeIdx === n.idx ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">{n.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* 11. DevOps: Continuous Integration & Delivery Pipeline */
function DevOpsCourseJourney({ step, reducedMotion, theme }: { step: number; reducedMotion: boolean; theme: MegaMenuTheme }) {
  const p = getJourneyPalette(theme);
  const activeIdx = step % 5;
  const stages = [
    { x: 44, y: 100, label: "Git", tone: p.cyan },
    { x: 116, y: 74, label: "CI Build", tone: p.blue },
    { x: 190, y: 100, label: "Docker", tone: p.cyan },
    { x: 264, y: 126, label: "K8s", tone: p.blue },
    { x: 336, y: 100, label: "Monitor", tone: p.orange },
  ];
  return (
    <svg viewBox="0 0 380 200" className="h-auto w-full select-none" aria-hidden="true">
      <path id={`devops-pipe-${theme}`} d="M 44 100 L 116 74 L 190 100 L 264 126 L 336 100" fill="none" stroke="rgba(56,158,194,0.4)" strokeWidth="1.8" strokeDasharray="4 4" className="mega-wf-dash" />
      {!reducedMotion && (
        <circle r="3" fill={p.orange}>
          <animateMotion dur="4.2s" repeatCount="indefinite">
            <mpath href={`#devops-pipe-${theme}`} />
          </animateMotion>
        </circle>
      )}
      {stages.map((s, i) => {
        const active = activeIdx === i;
        return (
          <g key={s.label} transform={`translate(${s.x}, ${s.y})`}>
            <circle r={active ? "19" : "16"} fill={p.coreFill} stroke={active ? s.tone : p.inactiveStroke} strokeWidth={active ? "2" : "1.3"} />
            <circle r="4" fill={active ? s.tone : p.mutedText} />
            <text y="32" textAnchor="middle" fill={active ? p.activeText : p.mutedText} fontSize="8.5" fontWeight="600">{s.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function CourseLearningJourneyVisual({
  course,
  theme = "dark",
  compact = false,
}: {
  course: Course;
  theme?: MegaMenuTheme;
  compact?: boolean;
}) {
  const { step, reducedMotion } = useCourseStep(course.slug, course.modules.length);
  const isLight = theme === "light";
  const currentModule = course.modules[step] ?? course.modules[0]!;

  return (
    <div
      key={course.slug}
      className={cn(
        "mega-wf-stage-enter flex h-full flex-col justify-between rounded-xl border transition-colors duration-300",
        isLight
          ? "border-border bg-[#F8FAFC] text-navy"
          : "border-white/10 bg-[#0B131C] text-white",
        compact ? "p-3.5" : "p-4",
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "font-mono text-[10px] font-bold uppercase tracking-[0.16em]",
              isLight ? "text-primary" : "text-[#5BC9DF]",
            )}
          >
            Learning Journey
          </span>
          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors duration-300",
              isLight
                ? "border-border bg-white text-muted-foreground"
                : "border-white/10 bg-white/[0.04] text-white/65",
            )}
          >
            Module {String(step + 1).padStart(2, "0")} / {String(course.modules.length).padStart(2, "0")}
          </span>
        </div>
        <h4
          className={cn(
            "mt-1 text-sm font-semibold transition-colors duration-300",
            isLight ? "!text-navy" : "!text-white",
          )}
        >
          {course.title} Progression
        </h4>
      </div>

      <div className="my-2 overflow-hidden">
        {course.slug === "web-development" ? (
          <WebDevJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "artificial-intelligence" ? (
          <AiCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "digital-marketing" ? (
          <MarketingCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "web-designing" ? (
          <WebDesignJourney step={step} theme={theme} />
        ) : course.slug === "machine-learning" ? (
          <MlCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "data-analytics" ? (
          <DataAnalyticsJourney step={step} theme={theme} />
        ) : course.slug === "mobile-app-development" ? (
          <MobileAppJourney step={step} theme={theme} />
        ) : course.slug === "php-development" ? (
          <PhpBackendJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "graphic-designing" ? (
          <GraphicDesignJourney step={step} theme={theme} />
        ) : course.slug === "cloud-computing" ? (
          <CloudCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.slug === "devops" ? (
          <DevOpsCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.category === "AI & Data" ? (
          <AiCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.category === "Design" ? (
          <WebDesignJourney step={step} theme={theme} />
        ) : course.category === "Marketing" ? (
          <MarketingCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : course.category === "Cloud & DevOps" ? (
          <CloudCourseJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        ) : (
          <WebDevJourney step={step} reducedMotion={reducedMotion} theme={theme} />
        )}
      </div>

      <div
        className={cn(
          "flex items-center justify-between gap-2 border-t pt-2.5 transition-colors duration-300",
          isLight ? "border-border" : "border-white/10",
        )}
      >
        <div className="min-w-0">
          <span
            className={cn(
              "block truncate font-mono text-[10.5px] font-semibold transition-colors duration-300",
              isLight ? "text-navy" : "text-white/85",
            )}
          >
            {currentModule.title}
          </span>
          <span
            className={cn(
              "block truncate text-[10.5px] transition-colors duration-300",
              isLight ? "text-muted-foreground" : "text-white/55",
            )}
          >
            {currentModule.topics}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
          {course.modules.map((m, idx) => (
            <span
              key={m.title}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                idx === step
                  ? isLight
                    ? "w-4 bg-primary"
                    : "w-4 bg-[#5BC9DF]"
                  : isLight
                    ? "w-1.5 bg-slate-300"
                    : "w-1.5 bg-white/20",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
