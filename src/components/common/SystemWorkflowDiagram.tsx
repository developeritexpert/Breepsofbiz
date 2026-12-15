import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Play, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type AnchorSide = "left" | "right" | "top" | "bottom";

type RectBox = {
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
  width: number;
  height: number;
};

type Point = { x: number; y: number };

type ComputedPath = {
  id: string;
  d: string;
  start: Point;
  end: Point;
  tone: "blue" | "cyan" | "orange";
  dur: string;
  begin: string;
  activeFromPhase: number;
};

type ComputedJunction = {
  id: string;
  x: number;
  y: number;
  label: string;
  tone: "blue" | "orange";
  activeFromPhase: number;
};

type LayoutDiagram = {
  width: number;
  height: number;
  busLine: { x1: number; x2: number; y: number } | null;
  paths: ComputedPath[];
  junctions: ComputedJunction[];
};

export type WorkflowInputNode = {
  id: string;
  title: string;
  meta: string;
  icon: LucideIcon;
};

export type WorkflowStageNode = {
  id: string;
  num: string;
  title: string;
  tag: string;
  summary: string;
  subprocesses: readonly [string, string];
  metric: string;
  icon: LucideIcon;
  tone: "blue" | "orange";
};

export type WorkflowOutputCta = {
  label: string;
  to: "/services" | "/courses" | "/contact" | "/projects";
  variant: "primary" | "yellow";
};

export type SystemWorkflowConfig = {
  idPrefix: string;
  sectionId: string;
  variant?: "checkerboard" | "diamond";
  sharpCorners?: boolean;
  eyebrow: string;
  heading: string;
  description: string;
  layerLabels: readonly [string, string, string];
  junctionLabels: readonly [string, string, string];
  inputs: readonly [WorkflowInputNode, WorkflowInputNode, WorkflowInputNode];
  stages: readonly [WorkflowStageNode, WorkflowStageNode, WorkflowStageNode, WorkflowStageNode];
  output: {
    badge: string;
    title: string;
    convergedText: string;
    processingText: string;
    ctas: readonly WorkflowOutputCta[];
  };
};

function measureRelative(el: HTMLElement | null, rootRect: DOMRect): RectBox | null {
  if (!el) return null;
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return null;
  const left = r.left - rootRect.left;
  const top = r.top - rootRect.top;
  return {
    left,
    right: left + r.width,
    top,
    bottom: top + r.height,
    cx: left + r.width / 2,
    cy: top + r.height / 2,
    width: r.width,
    height: r.height,
  };
}

function getAnchor(box: RectBox, side: AnchorSide, fraction = 0.5): Point {
  switch (side) {
    case "left":
      return { x: box.left, y: box.top + box.height * fraction };
    case "right":
      return { x: box.right, y: box.top + box.height * fraction };
    case "top":
      return { x: box.left + box.width * fraction, y: box.top };
    case "bottom":
      return { x: box.left + box.width * fraction, y: box.bottom };
  }
}

/** Smooth cubic Bezier path honoring exit & entry boundary tangents. */
function makeBezier(a: Point, exitSide: AnchorSide, b: Point, entrySide: AnchorSide): string {
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  const hPull = Math.max(24, dx * 0.52);
  const vPull = Math.max(22, dy * 0.52);

  const c1: Point =
    exitSide === "right"
      ? { x: a.x + hPull, y: a.y }
      : exitSide === "left"
        ? { x: a.x - hPull, y: a.y }
        : exitSide === "bottom"
          ? { x: a.x, y: a.y + vPull }
          : { x: a.x, y: a.y - vPull };

  const c2: Point =
    entrySide === "left"
      ? { x: b.x - hPull, y: b.y }
      : entrySide === "right"
        ? { x: b.x + hPull, y: b.y }
        : entrySide === "top"
          ? { x: b.x, y: b.y - vPull }
          : { x: b.x, y: b.y + vPull };

  return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

function offsetBegin(begin: string, deltaSeconds: number): string {
  const num = Number.parseFloat(begin);
  const next = (Number.isFinite(num) ? num : 0) + deltaSeconds;
  return `${next.toFixed(2)}s`;
}

/**
 * Shared Multi-Layer System Architecture Visualization:
 * - Input layer (3 intake nodes)
 * - Staggered 4-stage processing matrix with central Integration Bus & 3 secondary junctions
 * - Converging Final Output module with continuous sequential system simulation
 * - Dynamic anchor-based SVG Bezier routing via getBoundingClientRect() + ResizeObserver
 * - Digital dotted packet streams with connected jumping dot & circle indicators
 */
export function SystemWorkflowDiagram({
  config,
  className,
}: {
  config: SystemWorkflowConfig;
  className?: string;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const inputRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);

  const [diagram, setDiagram] = useState<LayoutDiagram | null>(null);
  const [phase, setPhase] = useState<number>(1);
  const [selectedStage, setSelectedStage] = useState<number>(0);

  const variant = config.variant ?? "checkerboard";
  const sharp = Boolean(config.sharpCorners);
  const canvasRadius = sharp ? "rounded-none" : "rounded-2xl";
  const boxRadius = sharp ? "rounded-none" : "rounded-xl";
  const chipRadius = sharp ? "rounded-none" : "mobile-r10 rounded-full";
  const [jSpecLabel, jPipeLabel, jTeleLabel] = config.junctionLabels;

  // Continuous sequential activation loop (1 -> 2 -> 3 -> 4 -> 5 converged -> repeat)
  useEffect(() => {
    let stepTimers: number[] = [];

    const runCycle = () => {
      stepTimers.forEach((t) => window.clearTimeout(t));
      setPhase(1);
      setSelectedStage(0);

      stepTimers = [
        window.setTimeout(() => {
          setPhase(2);
          setSelectedStage(1);
        }, 900),
        window.setTimeout(() => {
          setPhase(3);
          setSelectedStage(2);
        }, 1800),
        window.setTimeout(() => {
          setPhase(4);
          setSelectedStage(3);
        }, 2700),
        window.setTimeout(() => {
          setPhase(5);
          setSelectedStage(3);
        }, 3600),
      ];
    };

    runCycle();
    const loopInterval = window.setInterval(runCycle, 5400);

    return () => {
      window.clearInterval(loopInterval);
      stepTimers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const recomputeConnections = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rootRect = canvas.getBoundingClientRect();
    if (rootRect.width === 0 || rootRect.height === 0) return;

    const inputs = inputRefs.current
      .map((el) => measureRelative(el, rootRect))
      .filter((b): b is RectBox => Boolean(b));
    const stages = stageRefs.current
      .map((el) => measureRelative(el, rootRect))
      .filter((b): b is RectBox => Boolean(b));
    const output = measureRelative(outputRef.current, rootRect);

    if (inputs.length < 3 || stages.length < 4 || !output) return;

    const [in0, in1, in2] = [inputs[0]!, inputs[1]!, inputs[2]!];
    const [s1, s2, s3, s4] = [stages[0]!, stages[1]!, stages[2]!, stages[3]!];

    const isDesktopCheckerboard =
      variant === "checkerboard" &&
      s1.left > in0.right + 8 &&
      s2.left > s1.right + 8 &&
      s3.left > s2.right + 8 &&
      s4.left > s3.right + 8;

    const isDesktopDiamond =
      variant === "diamond" &&
      s1.left > in0.right + 8 &&
      s2.left > s1.right + 8 &&
      s3.top > s2.bottom + 8 &&
      s4.left > s2.right + 8;

    const isTablet = !isDesktopCheckerboard && !isDesktopDiamond && s2.left > s1.right + 8;

    const paths: ComputedPath[] = [];
    const junctions: ComputedJunction[] = [];
    let busLine: { x1: number; x2: number; y: number } | null = null;

    if (isDesktopDiamond) {
      // 1-2-1 Diamond Fork-Join Architecture: s1 (Center-L) -> [s2 Top-M / s3 Bot-M] -> s4 (Center-R)
      const midY = (s2.bottom + s3.top) / 2;
      const gap1X = (s1.right + s2.left) / 2;
      const gap2X = (s2.right + s4.left) / 2;

      const jSpec: Point = { x: gap1X, y: midY };
      const jPipe: Point = { x: s2.cx, y: midY };
      const jTele: Point = { x: gap2X, y: midY };

      // Open-channel horizontal sync bus across the central gap (between s1 and s4)
      busLine = { x1: s1.right, x2: s4.left, y: midY };

      junctions.push(
        { id: "spec", x: jSpec.x, y: jSpec.y, label: jSpecLabel, tone: "blue", activeFromPhase: 1 },
        { id: "pipe", x: jPipe.x, y: jPipe.y, label: jPipeLabel, tone: "orange", activeFromPhase: 2 },
        { id: "tele", x: jTele.x, y: jTele.y, label: jTeleLabel, tone: "orange", activeFromPhase: 4 },
      );

      // Inputs -> s1 (left boundary fan-in)
      const in0Right = getAnchor(in0, "right");
      const in1Right = getAnchor(in1, "right");
      const in2Right = getAnchor(in2, "right");
      const s1LeftTop = getAnchor(s1, "left", 0.28);
      const s1LeftMid = getAnchor(s1, "left", 0.5);
      const s1LeftBot = getAnchor(s1, "left", 0.72);

      paths.push(
        { id: "in0-s1", d: makeBezier(in0Right, "right", s1LeftTop, "left"), start: in0Right, end: s1LeftTop, tone: "cyan", dur: "2.0s", begin: "0s", activeFromPhase: 0 },
        { id: "in1-s1", d: makeBezier(in1Right, "right", s1LeftMid, "left"), start: in1Right, end: s1LeftMid, tone: "blue", dur: "2.1s", begin: "-0.45s", activeFromPhase: 0 },
        { id: "in2-s1", d: makeBezier(in2Right, "right", s1LeftBot, "left"), start: in2Right, end: s1LeftBot, tone: "cyan", dur: "2.2s", begin: "-0.9s", activeFromPhase: 0 },
      );

      // s1 -> SCOPE SYNC -> Fork into s2 (upper) & s3 (lower)
      const s1Right = getAnchor(s1, "right", 0.5);
      const s2Left = getAnchor(s2, "left", 0.55);
      const s3Left = getAnchor(s3, "left", 0.45);
      paths.push(
        { id: "s1-spec", d: makeBezier(s1Right, "right", jSpec, "left"), start: s1Right, end: jSpec, tone: "blue", dur: "1.45s", begin: "-0.2s", activeFromPhase: 1 },
        { id: "spec-s2", d: makeBezier(jSpec, "top", s2Left, "left"), start: jSpec, end: s2Left, tone: "cyan", dur: "1.65s", begin: "-0.4s", activeFromPhase: 2 },
        { id: "spec-s3", d: makeBezier(jSpec, "bottom", s3Left, "left"), start: jSpec, end: s3Left, tone: "blue", dur: "1.65s", begin: "-0.9s", activeFromPhase: 2 },
      );

      // Parallel vertical sync s2 -> BUILD PIPE -> s3
      const s2Bot = getAnchor(s2, "bottom", 0.5);
      const s3Top = getAnchor(s3, "top", 0.5);
      paths.push(
        { id: "s2-pipe", d: makeBezier(s2Bot, "bottom", jPipe, "top"), start: s2Bot, end: jPipe, tone: "blue", dur: "1.4s", begin: "-0.25s", activeFromPhase: 3 },
        { id: "pipe-s3", d: makeBezier(jPipe, "bottom", s3Top, "top"), start: jPipe, end: s3Top, tone: "orange", dur: "1.4s", begin: "-0.75s", activeFromPhase: 3 },
      );

      // Converge s2 + s3 -> LAUNCH OPS -> s4
      const s2Right = getAnchor(s2, "right", 0.55);
      const s3Right = getAnchor(s3, "right", 0.45);
      const s4Left = getAnchor(s4, "left", 0.5);
      paths.push(
        { id: "s2-tele", d: makeBezier(s2Right, "right", jTele, "top"), start: s2Right, end: jTele, tone: "cyan", dur: "1.6s", begin: "-0.3s", activeFromPhase: 4 },
        { id: "s3-tele", d: makeBezier(s3Right, "right", jTele, "bottom"), start: s3Right, end: jTele, tone: "orange", dur: "1.6s", begin: "-0.85s", activeFromPhase: 4 },
        { id: "tele-s4", d: makeBezier(jTele, "right", s4Left, "left"), start: jTele, end: s4Left, tone: "orange", dur: "1.45s", begin: "-0.5s", activeFromPhase: 4 },
      );

      // Final Convergence into Output: s4 trunk + upper/lower express arcs arching cleanly past s4
      const s4Right = getAnchor(s4, "right", 0.5);
      const outLeftMid = getAnchor(output, "left", 0.5);
      const s2TopRight = getAnchor(s2, "top", 0.78);
      const outTop = getAnchor(output, "top", 0.36);
      const highY = Math.min(s2.top, output.top) - 26;

      const s3BotRight = getAnchor(s3, "bottom", 0.78);
      const outBot = getAnchor(output, "bottom", 0.36);
      const lowY = Math.max(s3.bottom, output.bottom) + 26;

      // Closed-loop continuous feedback arc from s4 bottom -> below s3 -> s1 bottom
      const s4Bot = getAnchor(s4, "bottom", 0.45);
      const s1Bot = getAnchor(s1, "bottom", 0.55);
      const feedbackY = Math.max(s3.bottom, s4.bottom, output.bottom) + 42;

      paths.push(
        { id: "s4-out", d: makeBezier(s4Right, "right", outLeftMid, "left"), start: s4Right, end: outLeftMid, tone: "orange", dur: "1.75s", begin: "-0.2s", activeFromPhase: 5 },
        {
          id: "s2-out-top",
          d: `M ${s2TopRight.x.toFixed(1)} ${s2TopRight.y.toFixed(1)} C ${s2TopRight.x.toFixed(1)} ${highY.toFixed(1)}, ${outTop.x.toFixed(1)} ${highY.toFixed(1)}, ${outTop.x.toFixed(1)} ${outTop.y.toFixed(1)}`,
          start: s2TopRight,
          end: outTop,
          tone: "cyan",
          dur: "2.3s",
          begin: "-0.45s",
          activeFromPhase: 4,
        },
        {
          id: "s3-out-bot",
          d: `M ${s3BotRight.x.toFixed(1)} ${s3BotRight.y.toFixed(1)} C ${s3BotRight.x.toFixed(1)} ${lowY.toFixed(1)}, ${outBot.x.toFixed(1)} ${lowY.toFixed(1)}, ${outBot.x.toFixed(1)} ${outBot.y.toFixed(1)}`,
          start: s3BotRight,
          end: outBot,
          tone: "orange",
          dur: "2.3s",
          begin: "-1.0s",
          activeFromPhase: 5,
        },
        {
          id: "s4-s1-loop",
          d: `M ${s4Bot.x.toFixed(1)} ${s4Bot.y.toFixed(1)} C ${s4Bot.x.toFixed(1)} ${feedbackY.toFixed(1)}, ${s1Bot.x.toFixed(1)} ${feedbackY.toFixed(1)}, ${s1Bot.x.toFixed(1)} ${s1Bot.y.toFixed(1)}`,
          start: s4Bot,
          end: s1Bot,
          tone: "blue",
          dur: "2.8s",
          begin: "-0.7s",
          activeFromPhase: 5,
        },
      );
    } else if (isDesktopCheckerboard) {
      const busY = (Math.max(s1.bottom, s3.bottom) + Math.min(s2.top, s4.top)) / 2;

      const jSpec: Point = { x: (s1.right + s2.left) / 2, y: busY };
      const jPipe: Point = { x: (s2.right + s3.left) / 2, y: busY };
      const jTele: Point = { x: (s3.right + s4.left) / 2, y: busY };

      busLine = { x1: s1.left, x2: output.left - 18, y: busY };

      junctions.push(
        { id: "spec", x: jSpec.x, y: jSpec.y, label: jSpecLabel, tone: "blue", activeFromPhase: 1 },
        { id: "pipe", x: jPipe.x, y: jPipe.y, label: jPipeLabel, tone: "orange", activeFromPhase: 2 },
        { id: "tele", x: jTele.x, y: jTele.y, label: jTeleLabel, tone: "orange", activeFromPhase: 3 },
      );

      const s1LeftTop = getAnchor(s1, "left", 0.35);
      const s1LeftMid = getAnchor(s1, "left", 0.65);
      const in0Right = getAnchor(in0, "right");
      const in1Right = getAnchor(in1, "right");
      const in2Right = getAnchor(in2, "right");

      paths.push(
        {
          id: "in0-s1",
          d: makeBezier(in0Right, "right", s1LeftTop, "left"),
          start: in0Right,
          end: s1LeftTop,
          tone: "cyan",
          dur: "2.1s",
          begin: "0s",
          activeFromPhase: 0,
        },
        {
          id: "in1-s1",
          d: makeBezier(in1Right, "right", s1LeftMid, "left"),
          start: in1Right,
          end: s1LeftMid,
          tone: "blue",
          dur: "2.2s",
          begin: "-0.45s",
          activeFromPhase: 0,
        },
        {
          id: "in2-spec",
          d: makeBezier(in2Right, "right", jSpec, "left"),
          start: in2Right,
          end: jSpec,
          tone: "cyan",
          dur: "2.5s",
          begin: "-0.9s",
          activeFromPhase: 0,
        },
      );

      const s1Bottom = getAnchor(s1, "bottom", 0.55);
      const s2Left = getAnchor(s2, "left", 0.35);
      paths.push(
        {
          id: "s1-spec",
          d: makeBezier(s1Bottom, "bottom", jSpec, "top"),
          start: s1Bottom,
          end: jSpec,
          tone: "cyan",
          dur: "1.5s",
          begin: "-0.2s",
          activeFromPhase: 1,
        },
        {
          id: "spec-s2",
          d: makeBezier(jSpec, "right", s2Left, "left"),
          start: jSpec,
          end: s2Left,
          tone: "blue",
          dur: "1.6s",
          begin: "-0.6s",
          activeFromPhase: 2,
        },
      );

      const s1Right = getAnchor(s1, "right", 0.45);
      const s3Left = getAnchor(s3, "left", 0.45);
      paths.push({
        id: "s1-s3",
        d: makeBezier(s1Right, "right", s3Left, "left"),
        start: s1Right,
        end: s3Left,
        tone: "blue",
        dur: "2.4s",
        begin: "-0.5s",
        activeFromPhase: 2,
      });

      const s2Top = getAnchor(s2, "top", 0.72);
      const s3BottomLeft = getAnchor(s3, "bottom", 0.32);
      paths.push(
        {
          id: "s2-pipe",
          d: makeBezier(s2Top, "top", jPipe, "left"),
          start: s2Top,
          end: jPipe,
          tone: "blue",
          dur: "1.55s",
          begin: "-0.3s",
          activeFromPhase: 2,
        },
        {
          id: "pipe-s3",
          d: makeBezier(jPipe, "right", s3BottomLeft, "bottom"),
          start: jPipe,
          end: s3BottomLeft,
          tone: "orange",
          dur: "1.55s",
          begin: "-0.8s",
          activeFromPhase: 3,
        },
      );

      const s2Right = getAnchor(s2, "right", 0.55);
      const s4LeftBottom = getAnchor(s4, "left", 0.65);
      paths.push({
        id: "s2-s4",
        d: makeBezier(s2Right, "right", s4LeftBottom, "left"),
        start: s2Right,
        end: s4LeftBottom,
        tone: "cyan",
        dur: "2.4s",
        begin: "-1.1s",
        activeFromPhase: 3,
      });

      const s3BottomRight = getAnchor(s3, "bottom", 0.68);
      const s4LeftTop = getAnchor(s4, "left", 0.35);
      paths.push(
        {
          id: "s3-tele",
          d: makeBezier(s3BottomRight, "bottom", jTele, "top"),
          start: s3BottomRight,
          end: jTele,
          tone: "orange",
          dur: "1.5s",
          begin: "-0.25s",
          activeFromPhase: 3,
        },
        {
          id: "tele-s4",
          d: makeBezier(jTele, "right", s4LeftTop, "left"),
          start: jTele,
          end: s4LeftTop,
          tone: "orange",
          dur: "1.6s",
          begin: "-0.75s",
          activeFromPhase: 4,
        },
      );

      const s3Right = getAnchor(s3, "right", 0.55);
      const s4Right = getAnchor(s4, "right", 0.45);
      const outLeftTop = getAnchor(output, "left", 0.28);
      const outLeftMid = getAnchor(output, "left", 0.5);
      const outLeftBot = getAnchor(output, "left", 0.74);

      paths.push(
        {
          id: "s3-out",
          d: makeBezier(s3Right, "right", outLeftTop, "left"),
          start: s3Right,
          end: outLeftTop,
          tone: "cyan",
          dur: "2.1s",
          begin: "-0.3s",
          activeFromPhase: 4,
        },
        {
          id: "tele-out",
          d: makeBezier(jTele, "right", outLeftMid, "left"),
          start: jTele,
          end: outLeftMid,
          tone: "orange",
          dur: "2.2s",
          begin: "-0.8s",
          activeFromPhase: 5,
        },
        {
          id: "s4-out",
          d: makeBezier(s4Right, "right", outLeftBot, "left"),
          start: s4Right,
          end: outLeftBot,
          tone: "orange",
          dur: "1.8s",
          begin: "-0.15s",
          activeFromPhase: 5,
        },
      );
    } else if (isTablet) {
      const s1Top = getAnchor(s1, "top", 0.5);
      const maxInBot = Math.max(in0.bottom, in1.bottom, in2.bottom);
      const jSpec: Point = { x: s1Top.x, y: (maxInBot + s1Top.y) / 2 };
      junctions.push({ id: "spec", x: jSpec.x, y: jSpec.y, label: jSpecLabel, tone: "blue", activeFromPhase: 1 });

      [in0, in1, in2].forEach((inBox, idx) => {
        const start = getAnchor(inBox, "bottom");
        paths.push({
          id: `in-${idx}-spec`,
          d: makeBezier(start, "bottom", jSpec, "top"),
          start,
          end: jSpec,
          tone: idx === 1 ? "cyan" : "blue",
          dur: "2s",
          begin: `${-idx * 0.4}s`,
          activeFromPhase: 0,
        });
      });

      paths.push({
        id: "spec-s1",
        d: makeBezier(jSpec, "bottom", s1Top, "top"),
        start: jSpec,
        end: s1Top,
        tone: "blue",
        dur: "1.35s",
        begin: "0s",
        activeFromPhase: 1,
      });

      const s1Right = getAnchor(s1, "right");
      const s2Left = getAnchor(s2, "left");
      const jPipe: Point = { x: (s1Right.x + s2Left.x) / 2, y: (s1Right.y + s2Left.y) / 2 };
      junctions.push({ id: "pipe", x: jPipe.x, y: jPipe.y, label: jPipeLabel, tone: "orange", activeFromPhase: 2 });

      paths.push(
        { id: "s1-pipe", d: makeBezier(s1Right, "right", jPipe, "left"), start: s1Right, end: jPipe, tone: "blue", dur: "1.4s", begin: "-0.2s", activeFromPhase: 2 },
        { id: "pipe-s2", d: makeBezier(jPipe, "right", s2Left, "left"), start: jPipe, end: s2Left, tone: "cyan", dur: "1.4s", begin: "-0.8s", activeFromPhase: 2 },
      );

      const s2Bot = getAnchor(s2, "bottom");
      const s3Top = getAnchor(s3, "top");
      const jTele: Point = { x: (s2Bot.x + s3Top.x) / 2, y: (s2Bot.y + s3Top.y) / 2 };
      junctions.push({ id: "tele", x: jTele.x, y: jTele.y, label: jTeleLabel, tone: "orange", activeFromPhase: 3 });

      paths.push(
        {
          id: "s2-tele",
          d: `M ${s2Bot.x.toFixed(1)} ${s2Bot.y.toFixed(1)} C ${s2Bot.x.toFixed(1)} ${(s2Bot.y + (jTele.y - s2Bot.y) * 0.7).toFixed(1)}, ${(jTele.x + (s2Bot.x - jTele.x) * 0.35).toFixed(1)} ${jTele.y.toFixed(1)}, ${jTele.x.toFixed(1)} ${jTele.y.toFixed(1)}`,
          start: s2Bot,
          end: jTele,
          tone: "cyan",
          dur: "1.9s",
          begin: "-0.3s",
          activeFromPhase: 3,
        },
        {
          id: "tele-s3",
          d: `M ${jTele.x.toFixed(1)} ${jTele.y.toFixed(1)} C ${(jTele.x - (jTele.x - s3Top.x) * 0.35).toFixed(1)} ${jTele.y.toFixed(1)}, ${s3Top.x.toFixed(1)} ${(jTele.y + (s3Top.y - jTele.y) * 0.3).toFixed(1)}, ${s3Top.x.toFixed(1)} ${s3Top.y.toFixed(1)}`,
          start: jTele,
          end: s3Top,
          tone: "orange",
          dur: "1.9s",
          begin: "-1.1s",
          activeFromPhase: 3,
        },
      );

      const s3Right = getAnchor(s3, "right");
      const s4Left = getAnchor(s4, "left");
      paths.push({
        id: "s3-s4",
        d: makeBezier(s3Right, "right", s4Left, "left"),
        start: s3Right,
        end: s4Left,
        tone: "orange",
        dur: "1.6s",
        begin: "-0.4s",
        activeFromPhase: 4,
      });

      const s3Bot = getAnchor(s3, "bottom");
      const s4Bot = getAnchor(s4, "bottom");
      const outTopLeft = getAnchor(output, "top", 0.35);
      const outTopRight = getAnchor(output, "top", 0.65);
      paths.push(
        { id: "s3-out", d: makeBezier(s3Bot, "bottom", outTopLeft, "top"), start: s3Bot, end: outTopLeft, tone: "cyan", dur: "1.9s", begin: "-0.4s", activeFromPhase: 4 },
        { id: "s4-out", d: makeBezier(s4Bot, "bottom", outTopRight, "top"), start: s4Bot, end: outTopRight, tone: "orange", dur: "1.7s", begin: "-0.2s", activeFromPhase: 5 },
      );
    } else {
      const s1Top = getAnchor(s1, "top");
      const laneX = Math.min(rootRect.width - 10, Math.max(in0.right, in1.right, in2.right) + 16);
      const jSpec: Point = { x: s1Top.x, y: (in2.bottom + s1Top.y) / 2 };
      junctions.push({ id: "spec", x: jSpec.x, y: jSpec.y, label: jSpecLabel, tone: "blue", activeFromPhase: 1 });

      [in0, in1, in2].forEach((inBox, idx) => {
        const start = getAnchor(inBox, "right");
        paths.push({
          id: `in-${idx}-spec`,
          d: `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${laneX.toFixed(1)} ${start.y.toFixed(1)}, ${laneX.toFixed(1)} ${jSpec.y.toFixed(1)}, ${jSpec.x.toFixed(1)} ${jSpec.y.toFixed(1)}`,
          start,
          end: jSpec,
          tone: idx === 1 ? "cyan" : "blue",
          dur: "2.2s",
          begin: `${-idx * 0.45}s`,
          activeFromPhase: 0,
        });
      });

      paths.push({
        id: "spec-s1",
        d: makeBezier(jSpec, "bottom", s1Top, "top"),
        start: jSpec,
        end: s1Top,
        tone: "blue",
        dur: "1.35s",
        begin: "0s",
        activeFromPhase: 1,
      });

      const pairs: [RectBox, RectBox, string, string, "blue" | "orange", number][] = [
        [s1, s2, "j12", "", "blue", 2],
        [s2, s3, "pipe", jPipeLabel, "orange", 3],
        [s3, s4, "tele", jTeleLabel, "orange", 4],
        [s4, output, "j4out", "", "orange", 5],
      ];
      pairs.forEach(([fromBox, toBox, jId, label, tone, actPhase], idx) => {
        const a = getAnchor(fromBox, "bottom");
        const b = getAnchor(toBox, "top");
        const jPt: Point = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        junctions.push({ id: jId, x: jPt.x, y: jPt.y, label, tone, activeFromPhase: actPhase });
        paths.push(
          {
            id: `${jId}-a`,
            d: makeBezier(a, "bottom", jPt, "top"),
            start: a,
            end: jPt,
            tone,
            dur: "1.45s",
            begin: `${-idx * 0.35}s`,
            activeFromPhase: actPhase,
          },
          {
            id: `${jId}-b`,
            d: makeBezier(jPt, "bottom", b, "top"),
            start: jPt,
            end: b,
            tone: idx === 3 ? "cyan" : tone,
            dur: "1.45s",
            begin: `${-idx * 0.35 - 0.7}s`,
            activeFromPhase: actPhase,
          },
        );
      });
    }

    setDiagram({
      width: rootRect.width,
      height: rootRect.height,
      busLine,
      paths,
      junctions,
    });
  }, [jPipeLabel, jSpecLabel, jTeleLabel, variant]);

  useLayoutEffect(() => {
    recomputeConnections();
  }, [recomputeConnections]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ro = new ResizeObserver(() => {
      recomputeConnections();
    });
    ro.observe(canvas);
    inputRefs.current.forEach((el) => el && ro.observe(el));
    stageRefs.current.forEach((el) => el && ro.observe(el));
    if (outputRef.current) ro.observe(outputRef.current);

    window.addEventListener("resize", recomputeConnections);
    let cancelled = false;
    void document.fonts?.ready?.then(() => {
      if (!cancelled) recomputeConnections();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener("resize", recomputeConnections);
    };
  }, [recomputeConnections]);

  const activeStageInfo = config.stages[selectedStage] ?? config.stages[3];
  const progressPercent = Math.min(100, Math.round((phase / 5) * 100));

  return (
    <section id={config.sectionId} className={cn("container-x overflow-x-clip bg-white py-16 md:py-20", className)}>
      <div className="border-t border-border pt-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" /> {config.eyebrow}
            </span>
            <h2 className="max-w-3xl">{config.heading}</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            {config.description}
          </p>
        </div>

        {/* Dark Multi-Layer Blueprint Canvas */}
        <div
          className={`relative mt-10 overflow-hidden ${canvasRadius} border border-navy bg-[#080E14] p-4 text-white sm:p-6 xl:p-8`}
          style={{
            backgroundImage:
              "radial-gradient(45% 55% at 15% 15%, rgba(56,158,194,0.14), transparent 70%), radial-gradient(40% 50% at 92% 88%, rgba(247,156,35,0.12), transparent 70%), radial-gradient(rgba(148,163,184,0.16) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 22px 22px",
          }}
        >
          {/* Top System Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-2.5">
              <span
                className={`size-2.5 rounded-full ${
                  phase >= 5 ? "bg-[var(--color-accent-orange)]" : "animate-pulse bg-cyan"
                }`}
              />
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
                {phase >= 5
                  ? "Architecture Converged · Production Ready"
                  : `Processing Stage 0${Math.max(1, phase)} · Active Signal`}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-white/55 sm:inline">
                4 Layers · {diagram?.paths.length ?? 13} Circuits
              </span>
              <span className={`${chipRadius} border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan`}>
                {progressPercent}%
              </span>
            </div>
          </div>

          {/* Layer Index Header Strip */}
          <div className="mt-4 hidden items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/40 xl:flex">
            <span>{config.layerLabels[0]}</span>
            <span>{config.layerLabels[1]}</span>
            <span>{config.layerLabels[2]}</span>
          </div>

          {/* Relative Coordinate Canvas with Dynamic SVG Connections */}
          <div ref={canvasRef} className="relative mt-5">
            {diagram && (
              <svg
                viewBox={`0 0 ${diagram.width} ${diagram.height}`}
                className="pointer-events-none absolute inset-0 z-0 size-full overflow-visible"
                fill="none"
                aria-hidden="true"
              >
                {/* Dotted digital integration bus across the center band on desktop */}
                {diagram.busLine && (
                  <g>
                    <path
                      id={`${config.idPrefix}-bus-path`}
                      d={`M ${diagram.busLine.x1} ${diagram.busLine.y} L ${diagram.busLine.x2} ${diagram.busLine.y}`}
                      stroke="rgba(148, 163, 184, 0.24)"
                      strokeWidth="1.25"
                      strokeDasharray="2 6"
                      strokeLinecap="round"
                    />
                    <path
                      d={`M ${diagram.busLine.x1} ${diagram.busLine.y} L ${diagram.busLine.x2} ${diagram.busLine.y}`}
                      stroke="var(--color-light-cyan)"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      strokeDasharray="2 8"
                      strokeLinecap="round"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        from="0"
                        to="-20"
                        dur="0.85s"
                        repeatCount="indefinite"
                      />
                    </path>
                    {/* Jumping ring + connected dot hopping across the integration bus */}
                    <g>
                      <circle r="4.5" fill="#080E14" stroke="var(--color-light-cyan)" strokeWidth="1.4">
                        <animate
                          attributeName="r"
                          values="3.5;5.6;3.5;5.6;3.5;5.6;3.5"
                          keyTimes="0;0.16;0.33;0.5;0.66;0.83;1"
                          dur="2.8s"
                          repeatCount="indefinite"
                        />
                      </circle>
                      <circle r="1.8" fill="#ffffff" />
                      <animateMotion
                        dur="2.8s"
                        repeatCount="indefinite"
                        calcMode="spline"
                        keyPoints="0;0.33;0.66;1"
                        keyTimes="0;0.33;0.66;1"
                        keySplines="0.65 0.05 0.25 1; 0.65 0.05 0.25 1; 0.65 0.05 0.25 1"
                      >
                        <mpath href={`#${config.idPrefix}-bus-path`} />
                      </animateMotion>
                    </g>
                    <g>
                      <circle r="2" fill="var(--color-light-cyan)" opacity="0.85" />
                      <animateMotion
                        dur="2.8s"
                        begin="0.08s"
                        repeatCount="indefinite"
                        calcMode="spline"
                        keyPoints="0;0.33;0.66;1"
                        keyTimes="0;0.33;0.66;1"
                        keySplines="0.65 0.05 0.25 1; 0.65 0.05 0.25 1; 0.65 0.05 0.25 1"
                      >
                        <mpath href={`#${config.idPrefix}-bus-path`} />
                      </animateMotion>
                    </g>
                  </g>
                )}

                {diagram.paths.map((p) => {
                  const isLit = phase >= p.activeFromPhase;
                  const strokeHex =
                    p.tone === "orange"
                      ? "var(--color-accent-orange)"
                      : p.tone === "cyan"
                        ? "var(--color-light-cyan)"
                        : "var(--color-primary-blue)";
                  const pathDomId = `${config.idPrefix}-path-${p.id}`;

                  return (
                    <g key={p.id}>
                      {/* Base digital dotted circuit track */}
                      <path
                        id={pathDomId}
                        d={p.d}
                        stroke={isLit ? strokeHex : "rgba(148, 163, 184, 0.28)"}
                        strokeOpacity={isLit ? 0.34 : 0.7}
                        strokeWidth="1.4"
                        strokeDasharray="2 5.5"
                        strokeLinecap="round"
                      />

                      {/* Animated digital packet dashes streaming along active circuit */}
                      {isLit && (
                        <path
                          pathLength={100}
                          d={p.d}
                          stroke={strokeHex}
                          strokeOpacity="0.82"
                          strokeWidth="1.9"
                          strokeDasharray="1.8 5.2"
                          strokeLinecap="round"
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            from="0"
                            to="-21"
                            dur="0.95s"
                            repeatCount="indefinite"
                          />
                        </path>
                      )}

                      {/* Connected Dot + Circle Jumping Signal Packet along exact Bezier arc */}
                      {isLit && (
                        <>
                          <g>
                            <circle r="7.5" fill={strokeHex} opacity="0.2">
                              <animate
                                attributeName="r"
                                values="5.5;9;5.5"
                                keyTimes="0;0.5;1"
                                dur={p.dur}
                                begin={p.begin}
                                repeatCount="indefinite"
                              />
                            </circle>
                            <circle r="4.2" fill="#080E14" stroke={strokeHex} strokeWidth="1.65">
                              <animate
                                attributeName="r"
                                values="3.5;5.6;3.5"
                                keyTimes="0;0.5;1"
                                dur={p.dur}
                                begin={p.begin}
                                repeatCount="indefinite"
                              />
                            </circle>
                            <circle r="1.9" fill="#ffffff" />
                            <animateMotion
                              dur={p.dur}
                              begin={p.begin}
                              repeatCount="indefinite"
                              calcMode="spline"
                              keyPoints="0;1"
                              keyTimes="0;1"
                              keySplines="0.68 0.04 0.24 1"
                            >
                              <mpath href={`#${pathDomId}`} />
                            </animateMotion>
                          </g>

                          <g>
                            <circle r="4" fill={strokeHex} opacity="0.25" />
                            <circle r="2.2" fill={strokeHex} />
                            <animateMotion
                              dur={p.dur}
                              begin={offsetBegin(p.begin, 0.08)}
                              repeatCount="indefinite"
                              calcMode="spline"
                              keyPoints="0;1"
                              keyTimes="0;1"
                              keySplines="0.68 0.04 0.24 1"
                            >
                              <mpath href={`#${pathDomId}`} />
                            </animateMotion>
                          </g>

                          <g>
                            <circle r="1.5" fill={strokeHex} opacity="0.72" />
                            <animateMotion
                              dur={p.dur}
                              begin={offsetBegin(p.begin, 0.15)}
                              repeatCount="indefinite"
                              calcMode="spline"
                              keyPoints="0;1"
                              keyTimes="0;1"
                              keySplines="0.68 0.04 0.24 1"
                            >
                              <mpath href={`#${pathDomId}`} />
                            </animateMotion>
                          </g>
                        </>
                      )}

                      {/* Exact card-boundary connected circle + dot terminals */}
                      <circle
                        cx={p.start.x}
                        cy={p.start.y}
                        r="4"
                        fill="#080E14"
                        stroke={isLit ? strokeHex : "rgba(148, 163, 184, 0.35)"}
                        strokeWidth="1.3"
                      />
                      <circle
                        cx={p.start.x}
                        cy={p.start.y}
                        r="1.9"
                        fill={isLit ? strokeHex : "rgba(148, 163, 184, 0.45)"}
                      />

                      {isLit && (
                        <circle
                          cx={p.end.x}
                          cy={p.end.y}
                          r="4"
                          fill="none"
                          stroke={strokeHex}
                          strokeWidth="1.2"
                        >
                          <animate
                            attributeName="r"
                            values="3.5;3.5;10.5;3.5"
                            keyTimes="0;0.74;0.94;1"
                            dur={p.dur}
                            begin={p.begin}
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0;0;0.85;0"
                            keyTimes="0;0.74;0.86;1"
                            dur={p.dur}
                            begin={p.begin}
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={p.end.x}
                        cy={p.end.y}
                        r="4"
                        fill="#080E14"
                        stroke={isLit ? strokeHex : "rgba(148, 163, 184, 0.35)"}
                        strokeWidth="1.3"
                      />
                      <circle
                        cx={p.end.x}
                        cy={p.end.y}
                        r="1.9"
                        fill={isLit ? strokeHex : "rgba(148, 163, 184, 0.45)"}
                      />
                    </g>
                  );
                })}

                {/* Secondary Junction Nodes centered on path intersections */}
                {diagram.junctions.map((j, idx) => {
                  const lit = phase >= j.activeFromPhase;
                  const hex =
                    j.tone === "orange" ? "var(--color-accent-orange)" : "var(--color-light-cyan)";
                  return (
                    <g key={j.id} transform={`translate(${j.x}, ${j.y})`}>
                      {lit && (
                        <circle r="11" fill="none" stroke={hex} strokeWidth="1.35">
                          <animate
                            attributeName="r"
                            values="9;20"
                            dur="1.75s"
                            begin={`${idx * 0.3}s`}
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.8;0"
                            dur="1.75s"
                            begin={`${idx * 0.3}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        r="11"
                        fill="#080E14"
                        stroke={lit ? hex : "rgba(148, 163, 184, 0.3)"}
                        strokeWidth="1.6"
                      />
                      <circle r="4.3" fill={lit ? hex : "rgba(148, 163, 184, 0.4)"}>
                        {lit && (
                          <animate
                            attributeName="r"
                            values="3.8;5.2;3.8"
                            dur="1.75s"
                            begin={`${idx * 0.3}s`}
                            repeatCount="indefinite"
                          />
                        )}
                      </circle>
                      {j.label && (
                        <text
                          y="23"
                          textAnchor="middle"
                          fill={lit ? "rgba(226, 232, 240, 0.78)" : "rgba(148, 163, 184, 0.4)"}
                          fontSize="9.5"
                          fontWeight="600"
                          letterSpacing="1.4"
                        >
                          {j.label}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            )}

            {/* Main Architecture Grid */}
            <div className="relative z-10 grid grid-cols-1 gap-y-11 xl:grid-cols-[165px_1fr_195px] xl:items-center xl:gap-x-8 xl:gap-y-0">
              {/* LAYER 1: INPUT PILL NODES */}
              <div className="flex flex-col gap-3.5 pr-8 md:grid md:grid-cols-3 md:gap-4 md:pr-0 xl:flex xl:flex-col xl:gap-7">
                {config.inputs.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      ref={(el) => {
                        inputRefs.current[idx] = el;
                      }}
                      className={`${boxRadius} border border-primary/35 bg-[#0E1720]/95 p-3.5 backdrop-blur-sm`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="size-2 shrink-0 rounded-full bg-cyan" />
                        <span className="text-xs font-bold text-white sm:text-sm">{item.title}</span>
                      </div>
                      <span className="mt-1.5 flex items-center gap-1.5 text-[11px] text-white/60">
                        <Icon className="size-3 shrink-0 text-cyan" />
                        <span>{item.meta}</span>
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* LAYER 2: 4-STAGE PROCESSING MATRIX (Checkerboard or Diamond) */}
              <div
                className={
                  variant === "diamond"
                    ? "grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-x-10 md:gap-y-12 xl:grid-cols-3 xl:items-center xl:gap-x-10 xl:gap-y-0 xl:pt-8 xl:pb-12"
                    : "grid grid-cols-1 gap-11 md:grid-cols-2 md:gap-x-10 md:gap-y-12 xl:grid-cols-4 xl:items-start xl:gap-x-5 xl:gap-y-0"
                }
              >
                {config.stages.map((stage, idx) => {
                  const placementClass =
                    variant === "diamond"
                      ? idx === 0
                        ? "xl:col-start-1 xl:row-span-2 xl:self-center"
                        : idx === 1
                          ? "xl:col-start-2 xl:row-start-1 xl:mb-9"
                          : idx === 2
                            ? "xl:col-start-2 xl:row-start-2 xl:mt-9"
                            : "xl:col-start-3 xl:row-span-2 xl:self-center"
                      : idx % 2 === 1
                        ? "xl:mt-36"
                        : "xl:mb-36";
                  const stagePhase = idx + 1;
                  const isActive = phase >= stagePhase;
                  const isFocused = selectedStage === idx;
                  const isOrange = stage.tone === "orange";

                  return (
                    <div
                      key={stage.id}
                      ref={(el) => {
                        stageRefs.current[idx] = el;
                      }}
                      onClick={() => setSelectedStage(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedStage(idx);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      className={`cursor-pointer ${boxRadius} border bg-[#0E1720]/95 p-4 transition-colors duration-300 backdrop-blur-sm ${placementClass} ${
                        isFocused
                          ? isOrange
                            ? "border-[var(--color-accent-orange)] bg-[#121D28]"
                            : "border-cyan bg-[#121D28]"
                          : isActive
                            ? isOrange
                              ? "border-[var(--color-accent-orange)]/45"
                              : "border-primary/45"
                            : "border-white/12 opacity-75"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold ${
                            isOrange ? "text-[var(--color-accent-orange)]" : "text-cyan"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              isOrange ? "bg-[var(--color-accent-orange)]" : "bg-cyan"
                            }`}
                          />
                          {stage.num}
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-white/50">
                          {stage.tag}
                        </span>
                      </div>

                      <h4 className="mt-3 text-base font-bold leading-snug !text-white">
                        {stage.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                        {stage.summary}
                      </p>

                      {/* Sub-process nodes illuminating with stage activation */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {stage.subprocesses.map((sub) => (
                          <span
                            key={sub}
                            className={`${chipRadius} inline-flex items-center gap-1 border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                              isActive
                                ? isOrange
                                  ? "border-[var(--color-accent-orange)]/45 bg-[var(--color-accent-orange)]/15 text-[var(--color-accent-orange)]"
                                  : "border-cyan/45 bg-cyan/12 text-cyan"
                                : "border-white/12 bg-white/5 text-white/55"
                            }`}
                          >
                            <span
                              className={`size-1 rounded-full ${
                                isOrange ? "bg-[var(--color-accent-orange)]" : "bg-cyan"
                              }`}
                            />
                            {sub}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/45">
                          Output
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isOrange ? "text-[var(--color-accent-orange)]" : "text-cyan"
                          }`}
                        >
                          {stage.metric}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* LAYER 3: FINAL OUTPUT CORE MODULE */}
              <div
                ref={outputRef}
                className={`flex flex-col items-center ${boxRadius} border p-5 text-center transition-colors duration-500 ${
                  phase >= 5
                    ? "border-[var(--color-accent-orange)] bg-[#141A20]"
                    : "border-white/20 bg-[#0E1720]/95"
                }`}
              >
                <span
                  className={`grid size-10 place-items-center ${sharp ? "rounded-none" : "rounded-lg"} font-mono text-xs font-bold ${
                    phase >= 5
                      ? "bg-[var(--color-accent-orange)] text-[#080E14]"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {phase >= 5 ? "OUT" : <Play className="size-4" />}
                </span>

                <span className="mt-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent-orange)]">
                  {config.output.badge}
                </span>
                <h4 className="mt-1.5 text-base font-bold leading-snug !text-white">
                  {config.output.title}
                </h4>
                <span className="mt-1.5 block text-xs leading-relaxed text-white/65">
                  {phase >= 5 ? config.output.convergedText : config.output.processingText}
                </span>

                <div className="mt-4 flex w-full flex-col gap-2 border-t border-white/10 pt-3.5">
                  {config.output.ctas.map((cta) => (
                    <Link
                      key={cta.to}
                      to={cta.to}
                      className={`btn-cta inline-flex w-full items-center justify-between rounded-[100px] border px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-navy ${
                        cta.variant === "yellow"
                          ? "border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)]"
                          : "border-primary bg-primary"
                      }`}
                    >
                      <span>{cta.label}</span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Readout Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${chipRadius} border border-cyan/35 bg-cyan/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan`}>
                STAGE {activeStageInfo.num}
              </span>
              <span className="text-xs font-bold text-white sm:text-sm">
                {activeStageInfo.title}
              </span>
              <span className="hidden text-xs text-white/60 sm:inline">
                · {activeStageInfo.summary}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--color-accent-orange)]">
              <CheckCircle2 className="size-3.5" />
              Deliverable → {activeStageInfo.metric}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
