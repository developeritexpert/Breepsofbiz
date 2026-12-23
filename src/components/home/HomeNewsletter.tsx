import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail } from "lucide-react";
import { TypingGradient } from "@/components/common/TypingGradient";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface HomeNewsletterProps {
  /**
   * Optional backend handler for newsletter subscriptions.
   * When omitted, the component validates input and shows a preview confirmation
   * without claiming server persistence.
   */
  onSubscribe?: (email: string) => Promise<void> | void;
}

export function HomeNewsletter({ onSubscribe }: HomeNewsletterProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      if (onSubscribe) {
        await onSubscribe(trimmed);
      }
      setSubmittedEmail(trimmed);
      setEmail("");
    } catch {
      setError("Unable to process your request right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="newsletter" className="bg-gradient-to-b from-[#F7F9FB] to-[#EEF4F8] py-12 lg:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-white shadow-[0_28px_80px_-24px_rgba(2,8,20,0.65)] sm:px-10 md:px-14 md:py-16">
          {/* Subtle ambient blue & orange lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(55% 75% at 12% 15%, color-mix(in oklab, var(--color-primary-blue) 28%, transparent), transparent 70%), radial-gradient(45% 65% at 90% 85%, color-mix(in oklab, var(--color-accent-orange) 24%, transparent), transparent 70%)",
            }}
          />
          {/* Fine dotted texture */}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          /> */}

          <div className="relative z-10 grid items-center gap-10 min-[992px]:grid-cols-[1.1fr_0.9fr] min-[992px]:gap-14">
            {/* Left: Editorial headline & value proposition */}
            <div className="min-w-0">
              {/* <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
                <span className="size-1.5 rounded-full bg-[var(--color-accent-orange)]" />
                Newsletter
              </span> */}
              <h2 className="text-white">
                Get practical <TypingGradient text="tech &amp; AI" /> notes in your inbox
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                Occasional dispatches on web engineering, AI automation workflows, product design, and upcoming Breep Sofbiz training batches — no noise, unsubscribe anytime.
              </p>
            </div>

            {/* Right: Interactive subscription form */}
            <div className="min-w-0">
              {submittedEmail ? (
                <div
                  role="status"
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[var(--color-light-cyan)]" />
                    <div>
                      <h4 className="text-base font-semibold text-white">
                        {onSubscribe ? "You're subscribed!" : "Email validated (Preview mode)"}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                        {onSubscribe
                          ? `We've added ${submittedEmail} to our mailing list.`
                          : `${submittedEmail} looks valid. Connect an email provider via the onSubscribe prop when ready to collect subscriptions.`}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedEmail(null)}
                        className="mt-4 font-mono text-xs font-semibold text-[var(--color-light-cyan)] underline underline-offset-4 hover:text-white"
                      >
                        Try another email
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <div className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-2.5 backdrop-blur-md sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                      <Mail className="size-4 shrink-0 text-white/50" aria-hidden="true" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Enter your email address"
                        aria-label="Email address"
                        aria-invalid={error ? "true" : "false"}
                        disabled={submitting}
                        className="w-full bg-transparent py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none disabled:opacity-60"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--color-accent-yellow)] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-primary disabled:opacity-60"
                    >
                      <span>{submitting ? "Subscribing..." : "Subscribe"}</span>
                      <ArrowUpRight className="size-4" />
                    </button>
                  </div>

                  {error && (
                    <p role="alert" className="px-2 text-xs font-medium text-[var(--color-accent-orange)]">
                      {error}
                    </p>
                  )}

                  <p className="px-2 font-mono text-[11px] text-white/45">
                    Zero spam · Updates on engineering, AI systems &amp; courses.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
