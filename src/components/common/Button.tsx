import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "accent";
const styles: Record<Variant, string> = {
  primary:
    "border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] text-white hover:border-[var(--dark)] hover:bg-[var(--dark)] hover:text-white shadow-soft",
  accent:
    "border-transparent bg-warm-gradient text-white shadow-soft",
  outline:
    "border-[var(--color-light-gray)] bg-white text-[var(--color-dark-navy)] hover:border-[var(--color-primary-blue)] hover:text-[var(--color-primary-blue)]",
  light:
    "border-white bg-white text-[var(--color-dark-navy)] hover:border-[var(--color-accent-yellow)] hover:bg-[var(--color-accent-yellow)] hover:text-white",
};

export function CtaLink({ variant = "primary", className, children, ...props }: LinkProps & { variant?: Variant; className?: string; children: React.ReactNode }) {
  return (
    <Link
      {...props}
      className={cn(
        "btn-cta inline-flex items-center gap-2.5 rounded-[100px] border px-4 py-2 text-sm font-bold",
        styles[variant],
        className,
      )}
    >
      {children}
      <span className="grid size-4 place-items-center">
        <ArrowUpRight className="size-4" />
      </span>
    </Link>
  );
}
