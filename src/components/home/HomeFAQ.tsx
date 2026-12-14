
import { useEffect, useRef, useState } from "react";
import { Bot } from "lucide-react";
import { FAQ } from "@/components/common/FAQ";
import { CtaLink } from "@/components/common/Button";
import { faqs } from "@/data/faqs";
import { cn } from "@/lib/utils";

const EXCHANGES = [
  {
    user: "How long does a typical website or AI workflow take to ship?",
    bot: "Most marketing sites launch in 2–4 weeks; custom apps and AI systems follow weekly milestones with transparent check-ins.",
  },
  {
    user: "Do you develop custom AI solutions?",
    bot: "Yes! We build AI chatbots, workflow automation, document extraction, and smart recommendation systems tailored to your business.",
  },
  {
    user: "Do you offer practical training courses?",
    bot: "Yes — we offer 11 project-based courses across Web Development, AI, Machine Learning, Design, Cloud, DevOps, and Digital Marketing.",
  },
  {
    user: "Can I discuss my project before getting started?",
    bot: "Absolutely! Every project begins with a discovery call to align on goals, scope, and timeline before any work starts.",
  },
] as const;

interface RenderedExchange {
  id: number;
  user: string;
  botState: "hidden" | "dots" | "typing" | "done";
  botText: string;
}

export function HomeFAQ({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="bg-white py-12 lg:py-24">
      <div className="container-x">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> FAQ
        </span>
        <h2>Things people tend to ask.</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Can&apos;t find what you&apos;re looking for? Reach out — we&apos;re happy to help.
        </p>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.35fr_0.85fr]">
          <FAQ items={items} />
          <AssistantPreviewCard />
        </div>
      </div>
    </section>
  );
}

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-0.5" aria-label="Assistant is typing">
      <span className="size-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.25s]" />
      <span className="size-1.5 animate-bounce rounded-full bg-primary/70 [animation-delay:-0.12s]" />
      <span className="size-1.5 animate-bounce rounded-full bg-primary/70" />
    </span>
  );
}

function TypingCursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-primary"
    />
  );
}

function AssistantPreviewCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [rendered, setRendered] = useState<RenderedExchange[]>([]);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setRendered([
        {
          id: 0,
          user: EXCHANGES[0].user,
          botState: "done",
          botText: EXCHANGES[0].bot,
        },
      ]);
      return;
    }

    let cancelled = false;
    const timers = new Set<number>();

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);

        timers.add(id);
      });

    const typeText = (
      full: string,
      speedMs: number,
      onUpdate: (slice: string) => void
    ) =>
      new Promise<void>((resolve) => {
        let idx = 0;

        const id = window.setInterval(() => {
          if (cancelled) {
            window.clearInterval(id);
            timers.delete(id);
            resolve();
            return;
          }

          idx += 1;
          onUpdate(full.slice(0, idx));

          if (idx >= full.length) {
            window.clearInterval(id);
            timers.delete(id);
            resolve();
          }
        }, speedMs);

        timers.add(id);
      });

    async function runLoop() {
      let cycle = 0;

      while (!cancelled) {
        setFadingOut(false);
        setRendered([]);

        for (let i = 0; i < EXCHANGES.length; i++) {
          if (cancelled) return;

          const ex = EXCHANGES[i];
          const itemId = cycle * EXCHANGES.length + i;

          setRendered((prev) => [
            ...prev,
            {
              id: itemId,
              user: ex.user,
              botState: "hidden",
              botText: "",
            },
          ]);

          await wait(500);
          if (cancelled) return;

          setRendered((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? { ...item, botState: "dots" }
                : item
            )
          );

          await wait(750);
          if (cancelled) return;

          setRendered((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? { ...item, botState: "typing" }
                : item
            )
          );

          await typeText(ex.bot, 20, (slice) => {
            setRendered((prev) =>
              prev.map((item) =>
                item.id === itemId
                  ? { ...item, botText: slice }
                  : item
              )
            );
          });

          if (cancelled) return;

          setRendered((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? { ...item, botState: "done" }
                : item
            )
          );

          await wait(i < EXCHANGES.length - 1 ? 1400 : 2000);
          if (cancelled) return;
        }

        setFadingOut(true);

        await wait(420);
        if (cancelled) return;

        setRendered([]);
        setFadingOut(false);

        await wait(1500);
        cycle += 1;
      }
    }

    void runLoop();

    return () => {
      cancelled = true;

      for (const id of timers) {
        window.clearTimeout(id);
        window.clearInterval(id);
      }

      timers.clear();
    };
  }, [started]);

  return (
    <div
      ref={cardRef}
      className="rounded-xl border border-border bg-white p-6 shadow-soft"
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <span className="grid size-9 place-items-center rounded-lg border border-border text-primary">
          <Bot className="size-4" />
        </span>

        <div>
          <div className="flex items-center gap-2">
            <span className="block text-sm font-bold text-navy">
              Ask Breep Sofbiz Assistant
            </span>

            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
              Online
            </span>
          </div>

          <span className="block text-xs text-muted-foreground">
            Project timelines, stacks &amp; batch dates
          </span>
        </div>
      </div>

      {/* Conversation */}
      <div className="mt-4 flex h-[270px] flex-col justify-end overflow-hidden text-sm">
        <div
          className={cn(
            "space-y-3 transition-opacity duration-400",
            fadingOut ? "opacity-0" : "opacity-100"
          )}
        >
          {rendered.map((item) => (
            <div key={item.id} className="space-y-3">
              {/* User Message */}
              <div className="animate-in fade-in slide-in-from-bottom-2 ml-auto max-w-[85%] rounded-lg border border-primary/30 bg-primary/5 p-3.5 font-medium text-navy duration-300">
                {item.user}
              </div>

              {/* Bot Response */}
              {item.botState !== "hidden" && (
                <div className="mr-auto max-w-[90%] rounded-lg bg-muted/60 p-3.5 text-muted-foreground">
                  {item.botState === "dots" ? (
                    <span className="flex items-center gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-primary" />
                      <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />
                    </span>
                  ) : (
                    <>
                      {item.botText}
                      {item.botState === "typing" && <TypingCursor />}
                    </>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-5 border-t border-border pt-5">
        <CtaLink to="/contact" className="w-full justify-between">
          Book a Discovery Call
        </CtaLink>
      </div>
    </div>
  );
}

export function HomeFAQ({
  items = faqs,
  fullWidth = false,
}: {
  items?: { q: string; a: string }[];
  fullWidth?: boolean;
}) {
  return (
    <section id="faq" className="bg-white py-24">
      <div className="container-x">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" />
          FAQ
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
            <AssistantPreviewCard />
          </div>
        )}
      </div>
    </section>
  );
}
