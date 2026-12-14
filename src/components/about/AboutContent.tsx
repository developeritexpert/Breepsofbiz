import { Building2, MapPin } from "lucide-react";
import { TypingGradient } from "@/components/common/TypingGradient";
import { ReinforceWorkflow } from "@/components/about/ReinforceWorkflow";
import { OurTeam } from "@/components/about/OurTeam";
// new comment added
const studioFacts = [
  { label: "Legal Entity", value: "Breep Sofbiz Private Limited" },
  { label: "Headquarters", value: "Phase 8B, Sector 74, Mohali, Punjab" },
  { label: "Operating Model", value: "Software Studio + Career Academy" },
  { label: "Team Composition", value: "35+ Engineers, Designers & Mentors" },
  { label: "Experience", value: "10+ Years Shipping Digital Systems" },
  { label: "Programs Offered", value: "4 Service Tracks · 11 Live Courses" },
] as const;

const milestones = [
  {
    phase: "Phase 01",
    title: "Engineering Foundation",
    text: "Started in Mohali with a tight-knit team crafting clean websites, PHP systems, and custom storefront builds for growing regional and international businesses.",
  },
  {
    phase: "Phase 02",
    title: "Design & Growth Practice",
    text: "Expanded into UI/UX design systems in Figma alongside technical SEO and performance marketing so product strategy, visual craft, and acquisition work together.",
  },
  {
    phase: "Phase 03",
    title: "Breep Sofbiz Academy",
    text: "Launched structured, project-driven training cohorts across Full-Stack Web, Mobile, Design, and Digital Marketing taught directly by working specialists.",
  },
  {
    phase: "Phase 04",
    title: "AI-Native Studio",
    text: "Integrated modern AI engineering, ML training tracks, cloud DevOps, and workflow automation across our studio deliveries and curriculum.",
  },
] as const;

/** Dedicated sections exclusively for the About Us page (no homepage body sections reused). */
export function AboutContent() {
  return (
    <>
      {/* Section 1: Story & Company Profile Card */}
      <section id="our-story" className="container-x bg-white ">
        <div className="grid items-start gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-current" /> Our Story
            </span>
            <h2>
              Built to <TypingGradient text="connect" /> craft and talent
            </h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Breep Sofbiz Private Limited was created around a simple belief: great digital products and great technical talent grow strongest when they evolve in the same place. Based in Phase 8B, Sector 74, Mohali, our studio serves global clients across web engineering, creative design, AI automation, and digital marketing.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Alongside our client practice, our academy trains aspiring developers, analysts, designers, and marketers through hands-on, project-based tracks—ensuring what we teach in the classroom matches what works in production today.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-navy">
              <MapPin className="size-4 text-primary" />
              <span>Sahibzada Ajit Singh Nagar (Mohali), Punjab · Global Delivery</span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6 shadow-soft sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                <Building2 className="size-4 text-primary" /> Company Snapshot
              </span>
              <span className="mobile-r10 rounded-full border border-border px-2.5 py-0.5 font-mono text-xs font-medium text-muted-foreground">
                Verified Profile
              </span>
            </div>
            <dl className="mt-2 divide-y divide-border">
              {studioFacts.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <dt className="text-sm font-medium text-muted-foreground">{fact.label}</dt>
                  <dd className="text-sm font-semibold text-navy sm:text-right">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Section 2: Animated Interactive Flowchart */}
      <ReinforceWorkflow />

      {/* Section 3: Studio Evolution & Milestones */}
      <section id="milestones" className="container-x bg-white py-16 md:py-20">
        <div className="border-t border-border pt-14">
          <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-current" /> Journey
          </span>
          <h2 className="max-w-3xl">A decade of building, adapting, and mentoring</h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {milestones.map((item) => (
              <div key={item.phase} className="rounded-xl border border-border bg-white p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  {item.phase}
                </span>
                <h5 className="mt-3 font-semibold text-navy">{item.title}</h5>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Our Team */}
      <OurTeam />
    </>
  );
}
