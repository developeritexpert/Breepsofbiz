import { Bot } from "lucide-react";
import { FAQ } from "@/components/common/FAQ";
import { CtaLink } from "@/components/common/Button";
import { faqs } from "@/data/faqs";

export function HomeFAQ({
  items = faqs,
  fullWidth = false,
}: {
  items?: { q: string; a: string }[];
  fullWidth?: boolean;
}) {
  return (
    <section id="faq" className="container-x bg-white py-20">
      <div className="border-t border-border pt-14">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> FAQ
        </span>
        <h2>Things people tend to ask.</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Can&apos;t find what you&apos;re looking for? Reach out — we&apos;re happy to help.
        </p>

        {fullWidth ? (
          <div className="mt-10">
            <FAQ items={items} />
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
            <FAQ items={items} />

            {/* Devex Hub-inspired clean white AI assistant prompt card */}
            <div className="rounded-xl border border-border bg-white p-6 shadow-soft">
            <div className="flex items-center gap-3 border-b border-border pb-4">
              <span className="grid size-9 place-items-center rounded-lg border border-border text-primary">
                <Bot className="size-4" />
              </span>
              <div>
                <span className="block text-sm font-bold text-navy">Ask Breep Sofbiz Assistant</span>
                <span className="block text-xs text-muted-foreground">Project timelines, stacks &amp; batch dates</span>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-lg border border-border bg-white p-3.5 text-muted-foreground">
                Hi! Ask about web development timelines, custom AI automation, or upcoming training batches.
              </div>
              <div className="ml-auto max-w-[85%] rounded-lg border border-primary/30 bg-primary/5 p-3.5 font-medium text-navy">
                How long does a typical website or AI workflow take to ship?
              </div>
              <div className="rounded-lg border border-border bg-white p-3.5 text-muted-foreground">
                Most marketing sites launch in 2–4 weeks; custom apps and AI systems follow weekly milestones with transparent check-ins.
              </div>
            </div>

              <div className="mt-5 border-t border-border pt-5">
                <CtaLink to="/contact" className="w-full justify-between">
                  Book a Discovery Call
                </CtaLink>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
