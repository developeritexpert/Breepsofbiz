import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const topics = [
  "Web & AI Project",
  "UI/UX & Design",
  "Digital Marketing",
  "Courses & Training",
] as const;

type Topic = (typeof topics)[number];

/** Inline contact & enquiry section placed directly before Footer. */
export function HomeContact({
  defaultTopic = "Web & AI Project",
  serviceTitle,
}: {
  defaultTopic?: Topic;
  serviceTitle?: string;
} = {}) {
  const [selectedTopic, setSelectedTopic] = useState<Topic>(defaultTopic);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section id="contact" className="bg-gradient-to-b from-[#F7F9FB] to-[#EEF4F8] py-12 lg:py-12 lg:py-24">
      <div className="container-x">
        <div className="grid items-start gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left column: headline + direct contact info */}
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" /> Contact Us
            </span>
            <h2>
              {serviceTitle
                ? `Planning ${serviceTitle}? Let’s talk.`
                : "Have a project or course question? Let’s talk."}
            </h2>
            <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
              {serviceTitle
                ? `Share your goals for ${serviceTitle}, existing tools, and timeline — our team will prepare a tailored plan and next steps.`
                : "Whether you want to build a website, integrate AI workflows, or join one of our 11 training tracks, reach out and our team will respond promptly."}
            </p>

            <div className="mt-8 space-y-4 border-t border-border pt-7">
              <a
                href="mailto:info@breepsofbiz.com"
                className="flex items-start gap-3 text-base font-medium text-navy hover:text-primary"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-primary">
                  <Mail className="size-4" />
                </span>
                <span className="pt-1.5">info@breepsofbiz.com</span>
              </a>

              <div className="flex items-start gap-3 text-base text-muted-foreground">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-primary">
                  <Phone className="size-4" />
                </span>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1.5">
                  <a href="tel:+917658877402" className="font-medium text-navy hover:text-primary">
                    +91 76588 77402
                  </a>
                  <a href="tel:+919915941692" className="font-medium text-navy hover:text-primary">
                    +91 99159 41692
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-base text-muted-foreground">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-primary">
                  <MapPin className="size-4" />
                </span>
                <span className="pt-1 leading-relaxed">
                  Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055
                </span>
              </div>
            </div>
          </div>

          {/* Right column: clean white bordered enquiry form card */}
          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-8">
            {submitted ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                  <CheckCircle2 className="size-6" />
                </span>
                <h4 className="mt-4 font-semibold text-navy">Thanks, {name}!</h4>
                <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-muted-foreground">
                  We&apos;ve noted your inquiry for <span className="font-semibold text-navy">{selectedTopic}</span>. For fastest response, you can also email us at info@breepsofbiz.com.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="btn-cta mt-6 inline-flex items-center justify-center rounded-[100px] border border-border px-5 py-2.5 text-sm font-semibold text-navy hover:border-primary hover:text-primary"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    I&apos;m interested in
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {topics.map((topic) => (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={cn(
                          "rounded-[100px] border px-3.5 py-1.5 text-xs font-semibold",
                          selectedTopic === topic
                            ? "border-primary bg-primary text-white"
                            : "border-border bg-white text-navy/80 hover:border-primary/40",
                        )}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-contact-name" className="block text-sm font-semibold text-navy">
                      Full Name
                    </label>
                    <input
                      id="home-contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-base text-navy placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="home-contact-email" className="block text-sm font-semibold text-navy">
                      Email Address
                    </label>
                    <input
                      id="home-contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-base text-navy placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-contact-message" className="block text-sm font-semibold text-navy">
                    Project or Course Details
                  </label>
                  <textarea
                    id="home-contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={
                      serviceTitle
                        ? `Tell us about your requirements, integrations, or timeline for ${serviceTitle}...`
                        : "Tell us about your project goals or which course batch you'd like to join..."
                    }
                    className="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-2.5 text-base text-navy placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-cta inline-flex w-full items-center justify-center gap-2 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-sm font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)]"
                >
                  Send Inquiry <ArrowUpRight className="size-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
