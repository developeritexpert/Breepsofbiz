import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** Renders gradient text with a smooth looping typing animation without layout shift or cursor. */
export function TypingGradient({ text, className }: { text: string; className?: string }) {
  const [count, setCount] = useState(text.length);
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setActive(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setActive(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!active) return;

    let timer: ReturnType<typeof setTimeout>;
    let idx = 0;
    let deleting = false;

    const step = () => {
      if (!deleting) {
        idx += 1;
        setCount(idx);
        if (idx >= text.length) {
          deleting = true;
          timer = setTimeout(step, 2200);
          return;
        }
        timer = setTimeout(step, 85);
      } else {
        idx -= 1;
        setCount(idx);
        if (idx <= 0) {
          deleting = false;
          timer = setTimeout(step, 350);
          return;
        }
        timer = setTimeout(step, 45);
      }
    };

    setCount(0);
    timer = setTimeout(step, 180);

    return () => clearTimeout(timer);
  }, [active, text]);

  return (
    <span ref={ref} className={cn("relative inline-block align-baseline", className)}>
      <span className="sr-only">{text}</span>
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>
      <span className="text-gradient absolute left-0 top-0 w-full" aria-hidden="true">
        {text.slice(0, count)}
      </span>
    </span>
  );
}
