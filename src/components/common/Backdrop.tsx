import { cn } from "@/lib/utils";

/** Static gradient wash backdrop. */
export function Aurora({ dim = false, className }: { dim?: boolean; className?: string }) {
  return <div className={cn("aurora", dim && "dim", className)} aria-hidden />;
}

/** Static hairline grid backdrop for editorial AI sections. */
export function Waves({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-0",
        light ? "bg-ai-grid opacity-70" : "bg-ai-grid-dark opacity-80",
        className,
      )}
      aria-hidden
    />
  );
}
