import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mobile-r10 divide-y divide-border rounded-[1.5rem] border border-border bg-card px-6 md:px-8">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-medium hover:text-primary"
            >
              <span>{item.q}</span>
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border border-border",
                  isOpen && "border-primary bg-primary text-primary-foreground",
                )}
              >
                {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-6 pr-14 leading-relaxed text-muted-foreground">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
