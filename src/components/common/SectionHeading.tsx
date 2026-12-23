import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, text, center, className }: { eyebrow: string; title: React.ReactNode; text?: string; center?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-current" /> {eyebrow}
      </span>
      <h2>{title}</h2>
      {text && <p className="mt-5 leading-relaxed opacity-75">{text}</p>}
    </div>
  );
}
