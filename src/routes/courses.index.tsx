import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDownRight, Award, BookOpen, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { CoursesShowcase } from "@/components/courses/CoursesShowcase";
import { CourseEnquiryForm } from "@/components/courses/CourseEnquiryForm";
import { courses } from "@/data/courses";
import { courseFaqs } from "@/data/faqs";

export const Route = createFileRoute("/courses/")({
  head: () => ({
    meta: [
      { title: "Courses — Breep Sofbiz" },
      { name: "description", content: "Explore 28 practical, project-based courses in AI, Full-Stack Development, Cloud & DevOps, Design, and Digital Marketing." },
      { property: "og:title", content: "Courses — Breep Sofbiz" },
      { property: "og:description", content: "Explore 28 practical, project-based courses in AI, Full-Stack Development, Cloud & DevOps, Design, and Digital Marketing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

const TRACK_SUMMARY = [
  { label: "AI & Data", count: 11, color: "bg-[#5BC9DF]" },
  { label: "Development", count: 7, color: "bg-[#389EC2]" },
  { label: "Cloud & DevOps", count: 4, color: "bg-[#5BC9DF]" },
  { label: "Design", count: 3, color: "bg-[#F79C23]" },
  { label: "Marketing", count: 3, color: "bg-[#F79C23]" },
];

function Page() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref} className="bg-white">
      {/* Dark Engineering Academy Hero */}
      <section
        id="page-hero"
        data-header-theme="dark"
        className="relative overflow-hidden bg-[#070d16] pb-14 pt-32 text-white md:pb-20 md:pt-40"
        style={{
          backgroundImage:
            "radial-gradient(52% 64% at 18% 15%, rgba(56,158,194,0.16), transparent 72%), radial-gradient(46% 58% at 88% 82%, rgba(247,156,35,0.11), transparent 70%), radial-gradient(rgba(148,163,184,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 24px 24px",
        }}
      >
        <div className="container-x relative z-10">
          <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BC9DF]">
                <Sparkles className="size-3.5 text-[#F79C23]" aria-hidden="true" />
                Practical Academy · {courses.length} Career Programs
              </div>

              <h1 className="mt-5 max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight !text-white sm:text-5xl min-[1600px]:text-[56px]">
                Learn by Building <span className="text-gradient">Production Digital Systems.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 min-[1600px]:text-[21px]">
                Structured 6-module programs taught by practitioners across AI engineering, web &
                app development, cloud infrastructure, product design, and performance marketing.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#courses-list"
                  className="btn-cta inline-flex items-center gap-2 rounded-full bg-[#389EC2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5BC9DF] hover:text-[#080E14]"
                >
                  Explore {courses.length} Tracks
                  <ArrowDownRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  to="/courses"
                  hash="course-enquiry"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#5BC9DF]/60 hover:bg-white/[0.08]"
                >
                  Plan Your Batch
                </Link>
              </div>
            </div>

            {/* Right Program Blueprint Overview Card */}
            <div className="rounded-2xl border border-white/12 bg-[#0B131C]/90 p-5 sm:p-6 max-[767px]:rounded-[12px]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5BC9DF]">
                  Curriculum Snapshot
                </span>
                <span className="rounded-full border border-[#F79C23]/40 bg-[#F79C23]/12 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#F79C23]">
                  Mohali &amp; Live Online
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <BookOpen className="size-4 text-[#5BC9DF]" aria-hidden="true" />
                  <p className="mt-2 font-mono text-xl font-bold !text-white">{courses.length}</p>
                  <p className="text-[11.5px] text-white/60">Career Courses</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <Layers className="size-4 text-[#389EC2]" aria-hidden="true" />
                  <p className="mt-2 font-mono text-xl font-bold !text-white">6</p>
                  <p className="text-[11.5px] text-white/60">Modules / Track</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                  <Award className="size-4 text-[#F79C23]" aria-hidden="true" />
                  <p className="mt-2 font-mono text-xl font-bold !text-white">100%</p>
                  <p className="text-[11.5px] text-white/60">Certified</p>
                </div>
              </div>

              <div className="mt-4 space-y-2 border-t border-white/10 pt-3.5">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.12em] text-white/55">
                  <span>Tracks Distribution</span>
                  <span>5 Disciplines</span>
                </div>
                <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
                  {TRACK_SUMMARY.map((t) => (
                    <div
                      key={t.label}
                      className={t.color}
                      style={{ width: `${(t.count / courses.length) * 100}%` }}
                      title={`${t.label}: ${t.count} courses`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                  {TRACK_SUMMARY.map((t) => (
                    <span
                      key={t.label}
                      className="inline-flex items-center gap-1.5 text-[11px] text-white/75"
                    >
                      <CheckCircle2 className="size-3 text-[#5BC9DF]" aria-hidden="true" />
                      {t.label} ({t.count})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoursesShowcase />
      <CourseEnquiryForm />
      <HomeFAQ items={courseFaqs} fullWidth className="pt-0 lg:pt-24" />
    </div>
  );
}
