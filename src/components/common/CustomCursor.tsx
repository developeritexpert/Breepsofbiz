import { useEffect, useRef, useState } from "react";

interface PoolParticle {
  active: boolean;
  bornAt: number;
  lifeMs: number;
  x: number;
  y: number;
  startScale: number;
  endScale: number;
  spiralPhase: number;
  spiralRadius: number;
  peakOpacity: number;
}

const POOL_SIZE = 18;
const INTERACTIVE_SELECTOR =
  "a, button, [role='button'], summary, label[for], select, input[type='checkbox'], input[type='radio'], input[type='submit'], [data-cursor='interactive']";
const TEXT_SELECTOR =
  "input:not([type='checkbox']):not([type='radio']):not([type='submit']), textarea, [contenteditable='true']";

function isFineDesktopPointer(): boolean {
  if (typeof window === "undefined") return false;
  if (typeof window.matchMedia === "function") {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }
  return true;
}

function createInitialPool(): PoolParticle[] {
  return Array.from({ length: POOL_SIZE }, () => ({
    active: false,
    bornAt: 0,
    lifeMs: 700,
    x: -100,
    y: -100,
    startScale: 0.35,
    endScale: 1.7,
    spiralPhase: 0,
    spiralRadius: 6,
    peakOpacity: 0.72,
  }));
}

/**
 * Custom desktop cursor:
 * - At rest: minimal dot + trailing outer circle.
 * - While moving / clicking: spawns expanding, gently spiraling circles that fade out smoothly.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [textMode, setTextMode] = useState(false);
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const poolRef = useRef<PoolParticle[]>(createInitialPool());
  const poolIndexRef = useRef(0);
  const stepCountRef = useRef(0);

  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const lastSpawnPos = useRef({ x: -100, y: -100, time: 0 });
  const interactiveRef = useRef(false);
  const visibleRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setEnabled(isFineDesktopPointer());

    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = (e: MediaQueryListEvent) => setEnabled(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    let initializedPos = false;

    const spawnCircle = (
      x: number,
      y: number,
      {
        lifeMs = 720,
        startScale = 0.32,
        endScale = 1.75,
        spiralRadius = 8,
        peakOpacity = 0.7,
      } = {},
    ) => {
      const idx = poolIndexRef.current;
      poolIndexRef.current = (idx + 1) % POOL_SIZE;
      stepCountRef.current += 1;

      const slot = poolRef.current[idx];
      if (!slot) return;

      slot.active = true;
      slot.bornAt = performance.now();
      slot.lifeMs = lifeMs;
      slot.x = x;
      slot.y = y;
      slot.startScale = startScale;
      slot.endScale = endScale;
      slot.spiralPhase = stepCountRef.current * 0.85;
      slot.spiralRadius = spiralRadius;
      slot.peakOpacity = peakOpacity;
    };

    const updateModeFromTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        interactiveRef.current = false;
        setInteractive(false);
        setTextMode(false);
        return;
      }
      const isText = Boolean(target.closest(TEXT_SELECTOR));
      const isAction = !isText && Boolean(target.closest(INTERACTIVE_SELECTOR));
      interactiveRef.current = isAction;
      setTextMode(isText);
      setInteractive(isAction);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        visibleRef.current = false;
        setVisible(false);
        setEnabled(false);
        document.documentElement.classList.remove("has-custom-cursor");
        return;
      }

      const x = e.clientX;
      const y = e.clientY;
      targetPos.current.x = x;
      targetPos.current.y = y;

      if (!initializedPos) {
        initializedPos = true;
        ringPos.current = { x, y };
        lastSpawnPos.current = { x, y, time: performance.now() };
      }

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.classList.add("has-custom-cursor");
      }

      updateModeFromTarget(e.target);

      const now = performance.now();
      const dist = Math.hypot(x - lastSpawnPos.current.x, y - lastSpawnPos.current.y);
      const dt = now - lastSpawnPos.current.time;

      if (dist >= 14 || (dist >= 4 && dt >= 28)) {
        lastSpawnPos.current = { x, y, time: now };
        spawnCircle(x, y, {
          lifeMs: 700,
          startScale: interactiveRef.current ? 0.42 : 0.3,
          endScale: interactiveRef.current ? 2.0 : 1.68,
          spiralRadius: Math.min(12, 4 + dist * 0.14),
          peakOpacity: 0.72,
        });
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetPos.current.x = e.clientX;
      targetPos.current.y = e.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
        document.documentElement.classList.add("has-custom-cursor");
      }

      setPressed(true);
      spawnCircle(e.clientX, e.clientY, {
        lifeMs: 560,
        startScale: 0.4,
        endScale: 2.35,
        spiralRadius: 0,
        peakOpacity: 0.85,
      });
    };

    const handlePointerUp = () => setPressed(false);

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
      document.documentElement.classList.remove("has-custom-cursor");
    };

    const tick = () => {
      const { x: tx, y: ty } = targetPos.current;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      }

      ringPos.current.x += (tx - ringPos.current.x) * 0.22;
      ringPos.current.y += (ty - ringPos.current.y) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      const now = performance.now();
      for (let i = 0; i < POOL_SIZE; i++) {
        const slot = poolRef.current[i];
        const el = particleRefs.current[i];
        if (!slot || !el) continue;

        if (!slot.active) {
          el.style.opacity = "0";
          continue;
        }

        const progress = (now - slot.bornAt) / slot.lifeMs;
        if (progress >= 1) {
          slot.active = false;
          el.style.opacity = "0";
          continue;
        }

        const eased = 1 - Math.pow(1 - progress, 3);
        const scale = slot.startScale + (slot.endScale - slot.startScale) * eased;
        const theta = slot.spiralPhase + eased * 2.6;
        const offsetR = slot.spiralRadius * eased;
        const ox = slot.x + Math.cos(theta) * offsetR;
        const oy = slot.y + Math.sin(theta) * offsetR;

        // Smooth fade-in then long fade-out
        const fade =
          progress < 0.12
            ? progress / 0.12
            : Math.pow(1 - (progress - 0.12) / 0.88, 1.4);

        el.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = (slot.peakOpacity * fade).toFixed(3);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  const ringScale = pressed ? 0.78 : interactive ? 1.35 : textMode ? 0.65 : 1;

  return (
    <div
      aria-hidden="true"
      data-testid="custom-spiral-cursor"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Pooled expanding & fading spiral-drift circles */}
      {Array.from({ length: POOL_SIZE }, (_, idx) => {
        const isAmber = idx % 3 === 1;
        return (
          <span
            key={idx}
            ref={(el) => {
              particleRefs.current[idx] = el;
            }}
            data-cursor-trail="circle"
            className="custom-cursor-trail fixed left-0 top-0 rounded-full will-change-transform"
            style={{
              opacity: 0,
              border: isAmber
                ? "1.5px solid rgba(247, 156, 35, 0.9)"
                : "1.5px solid rgba(91, 201, 223, 0.9)",
              boxShadow: isAmber
                ? "0 0 10px rgba(247, 156, 35, 0.35), 0 0 0 1px rgba(7, 16, 28, 0.14)"
                : "0 0 10px rgba(91, 201, 223, 0.35), 0 0 0 1px rgba(7, 16, 28, 0.14)",
            }}
          />
        );
      })}

      {/* Outer trailing circle (at rest: clean circle) */}
      <div
        ref={ringRef}
        data-testid="custom-cursor-ring"
        className="custom-cursor-ring fixed left-0 top-0 transition-opacity duration-200 will-change-transform"
        style={{
          opacity: visible ? 1 : 0,
        }}
      >
        <span
          className="block size-full rounded-full transition-all duration-200 ease-out"
          style={{
            transform: `scale(${ringScale})`,
            border: interactive
              ? "1.5px solid rgba(247, 156, 35, 0.92)"
              : "1.5px solid rgba(91, 201, 223, 0.88)",
            backgroundColor: interactive
              ? "rgba(247, 156, 35, 0.08)"
              : "transparent",
            boxShadow: interactive
              ? "0 0 12px rgba(247, 156, 35, 0.32), 0 0 0 1px rgba(7, 16, 28, 0.22)"
              : "0 0 10px rgba(91, 201, 223, 0.25), 0 0 0 1px rgba(7, 16, 28, 0.22)",
          }}
        />
      </div>

      {/* Zero-lag exact center dot */}
      <div
        ref={dotRef}
        data-testid="custom-cursor-dot"
        className="fixed left-0 top-0 transition-opacity duration-150 will-change-transform"
        style={{ opacity: visible ? 1 : 0 }}
      >
        <span
          className="custom-cursor-dot-inner block rounded-full border border-[#07101c]/45 transition-all duration-150"
          style={{
            width: pressed ? 8 : interactive ? 8 : textMode ? 3 : 6,
            height: pressed ? 8 : interactive ? 8 : textMode ? 16 : 6,
            backgroundColor: interactive ? "#F79C23" : "#5BC9DF",
            boxShadow: interactive
              ? "0 0 8px rgba(247, 156, 35, 0.85)"
              : "0 0 8px rgba(91, 201, 223, 0.85)",
          }}
        />
      </div>
    </div>
  );
}
