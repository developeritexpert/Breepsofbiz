import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { CourseFaqItem } from "@/data/courses-extended";
import { cn } from "@/lib/utils";

export function CourseFaqSection({
  courseTitle,
  faqs,
}: {
  courseTitle: string;
  faqs: CourseFaqItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="container-x max-w-4xl">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#389EC2]">
          <span className="h-px w-7 bg-current" />
          07 · Frequently Asked Questions
        </span>
        <h2 className="mt-3 text-2xl font-bold text-navy sm:text-3xl">
          Common Questions About {courseTitle}
        </h2>

        <div className="mt-8 divide-y divide-slate-200/85 border-y border-slate-200/85">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#389EC2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#389EC2]"
                >
                  <span className="text-base font-semibold text-navy">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-slate-400 transition-transform duration-200",
                      isOpen && "rotate-180 text-[#389EC2]",
                    )}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
