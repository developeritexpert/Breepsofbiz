import { useEffect, useRef, useState } from "react";

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
  warm: boolean;
  delay: number;
}

const INTERACTIVE_SELECTOR = "a, button, [role='button'], [role='tab'], summary, label[for]";
const TEXT_INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";

/** Desktop water-ring & dot cursor synced 1:1 with pointer movement. */
export function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(any-pointer: fine)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    const ripples: Ripple[] = [];

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetX = -100;
    let targetY = -100;
    let lensX = -100;
    let lensY = -100;
    let lastSpawnX = -100;
    let lastSpawnY = -100;
    let visible = false;
    let hovering = false;
    let pressed = false;
    let hiddenForInput = false;
    let warmToggle = false;
    let rafId = 0;
    let lastFrameTime = 0;

    const applyDotTransform = () => {
      if (!dotRef.current) return;
      const dotScale = pressed ? 0.78 : hovering ? 0.7 : 1;
      dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
    };

    const applyLensTransform = () => {
      if (!lensRef.current) return;
      const lensScale = pressed ? 0.86 : hovering ? 1.4 : 1;
      lensRef.current.style.transform = `translate3d(${lensX}px, ${lensY}px, 0) translate(-50%, -50%) scale(${lensScale})`;
      lensRef.current.dataset["hover"] = hovering ? "true" : "false";
    };

    const syncVisibility = () => {
      const show = visible && !hiddenForInput;
      root.classList.toggle("liquid-cursor-active", show);
      if (dotRef.current) dotRef.current.style.opacity = show ? "1" : "0";
      if (lensRef.current) lensRef.current.style.opacity = show ? "1" : "0";
    };

    const spawnRipple = (x: number, y: number, maxR: number, alpha: number, delay = 0) => {
      warmToggle = !warmToggle;
      ripples.push({ x, y, r: 6, maxR, alpha, warm: warmToggle, delay });
      if (ripples.length > 44) ripples.shift();
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.05) : 1 / 60;
      lastFrameTime = now;

      // Frame-rate-independent tight tracking so the water circle stays synced on 60Hz–144Hz screens.
      const follow = 1 - Math.exp(-32 * dt);
      const dx = targetX - lensX;
      const dy = targetY - lensY;
      lensX += dx * follow;
      lensY += dy * follow;

      if (Math.abs(dx) < 0.15) lensX = targetX;
      if (Math.abs(dy) < 0.15) lensY = targetY;

      applyDotTransform();
      applyLensTransform();

      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        const stepScale = dt * 60;
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i]!;
          if (rp.delay > 0) {
            rp.delay = Math.max(0, rp.delay - dt);
            continue;
          }
          rp.r += ((rp.maxR - rp.r) * 0.045 + 0.24) * stepScale;
          rp.alpha *= Math.pow(0.962, stepScale);
          if (rp.alpha < 0.015 || rp.r >= rp.maxR) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.strokeStyle = rp.warm
            ? `rgba(247, 156, 35, ${rp.alpha})`
            : `rgba(91, 201, 223, ${rp.alpha})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }

      if (lensX !== targetX || lensY !== targetY || ripples.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        lastFrameTime = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const updateTargetState = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      hiddenForInput = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      hovering = !hiddenForInput && Boolean(el?.closest(INTERACTIVE_SELECTOR));
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        visible = false;
        syncVisibility();
        return;
      }

      const firstShow = !visible;
      targetX = e.clientX;
      targetY = e.clientY;
      if (firstShow) {
        lensX = targetX;
        lensY = targetY;
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        visible = true;
      }

      updateTargetState(e.target);
      syncVisibility();
      applyDotTransform();

      if (!hiddenForInput && Math.hypot(targetX - lastSpawnX, targetY - lastSpawnY) > 28) {
        lastSpawnX = targetX;
        lastSpawnY = targetY;
        spawnRipple(targetX, targetY, 36, 0.42, 0);
        spawnRipple(targetX, targetY, 48, 0.28, 0.08);
      }
      ensureLoop();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      pressed = true;
      updateTargetState(e.target);
      applyDotTransform();
      applyLensTransform();
      if (!hiddenForInput) {
        spawnRipple(e.clientX, e.clientY, 40, 0.55, 0);
        spawnRipple(e.clientX, e.clientY, 54, 0.4, 0.07);
        spawnRipple(e.clientX, e.clientY, 68, 0.26, 0.14);
      }
      ensureLoop();
    };

    const onPointerUp = () => {
      pressed = false;
      applyDotTransform();
      applyLensTransform();
      ensureLoop();
    };

    const hideCursor = () => {
      visible = false;
      pressed = false;
      syncVisibility();
    };

    const onVisibilityChange = () => {
      if (document.hidden) hideCursor();
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("mouseleave", hideCursor);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      root.classList.remove("liquid-cursor-active");
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[9998]" aria-hidden="true" />
      <div ref={lensRef} className="liquid-cursor-lens" aria-hidden="true" />
      <div ref={dotRef} className="liquid-cursor-dot" aria-hidden="true" />
    </>
  );
}
