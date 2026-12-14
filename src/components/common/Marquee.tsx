import { cn } from "@/lib/utils";

export function Marquee({ children, reverse, className, speed = 32 }: { children: React.ReactNode; reverse?: boolean; className?: string; speed?: number }) {
  return (
    <div className={cn("marquee", reverse && "reverse", className)}>
      {[0, 1, 2, 3].map((k) => (
        <div key={k} className="marquee-track" style={{ animationDuration: `${speed}s` }} aria-hidden={k > 0}>
          {children}
        </div>
      ))}
    </div>
  );
}
