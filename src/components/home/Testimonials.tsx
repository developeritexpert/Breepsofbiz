import { Quote } from "lucide-react";
import { Marquee } from "@/components/common/Marquee";

// Sample placeholders — replace with real client testimonials.
const samples = [
  { text: "Your client's words about working with Breep Sofbiz will appear here.", name: "Client name", role: "Role, Company" },
  { text: "Add a short, genuine testimonial describing the project and its outcome.", name: "Client name", role: "Role, Company" },
  { text: "Real feedback builds trust — swap this placeholder for an actual review.", name: "Client name", role: "Role, Company" },
];

const outcomes = [
  "Discovery & Roadmapping",
  "Clean Production Code",
  "AI Workflow Automation",
  "Conversion-First Design",
  "Hands-On Career Training",
  "Dedicated Post-Launch Support",
] as const;

export function Testimonials() {
  return (
    <section id="testimonials" className="container-x bg-white py-20">
      <div className="border-t border-border pt-14">
        <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          <span className="h-px w-8 bg-current" /> Testimonials
        </span>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2>What our clients say</h2>
          <p className="text-base text-muted-foreground">Sample placeholders — real testimonials coming soon.</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {samples.map((t, i) => (
            <figure key={i} className="flex flex-col justify-between rounded-xl border border-border bg-white p-7">
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="size-6 text-accent" />
                  <span className="mobile-r10 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    Sample 0{i + 1}
                  </span>
                </div>
                <blockquote className="mt-5 text-base leading-relaxed text-navy">{t.text}</blockquote>
              </div>
              <figcaption className="mt-6 border-t border-border pt-4">
                <span className="block font-semibold text-navy">{t.name}</span>
                <span className="text-sm text-muted-foreground">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Contained outcomes marquee inside container */}
        <div className="mt-10 rounded-xl border border-border bg-white px-4 py-3.5">
          <Marquee reverse speed={36}>
            {outcomes.map((item, i) => (
              <div key={item} className="flex shrink-0 items-center gap-3 whitespace-nowrap">
                <span
                  className="size-2 rounded-full"
                  style={{ background: i % 2 ? "var(--color-primary-blue)" : "var(--color-accent-orange)" }}
                />
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-navy">
                  {item}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
