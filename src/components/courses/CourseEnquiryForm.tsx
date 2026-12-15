import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { courses } from "@/data/courses";

const DURATIONS = ["6 Weeks (Fast-Track)", "3 Months (Core Cohort)", "6 Months (Industrial + Capstone)"] as const;
const LEARNING_MODES = ["Offline (Mohali)", "Live Online", "Hybrid"] as const;
const EXPERIENCE_LEVELS = ["Beginner", "Student / Graduate", "Working Professional"] as const;
const BATCH_TIMINGS = ["Morning", "Afternoon", "Evening / Weekend"] as const;

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-border bg-[#F8FAFC] px-4 py-2.5 text-[12px] text-navy placeholder:text-muted-foreground transition-colors focus:border-primary focus:bg-white focus:outline-none lg:text-base";

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy">
        {label}
      </label>
      <div className="relative mt-1.5">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full cursor-pointer appearance-none rounded-xl border border-border bg-[#F8FAFC] py-2.5 pl-4 pr-11 text-[12px] text-navy transition-colors focus:border-primary focus:bg-white focus:outline-none lg:text-base"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

/**
 * Clean, lightweight Course Enquiry Form for /courses (#course-enquiry).
 */
export function CourseEnquiryForm() {
  const [courseSlug, setCourseSlug] = useState<string>(courses[0]!.slug);
  const [duration, setDuration] = useState<(typeof DURATIONS)[number]>(DURATIONS[1]);
  const [mode, setMode] = useState<(typeof LEARNING_MODES)[number]>(LEARNING_MODES[0]);
  const [timing, setTiming] = useState<(typeof BATCH_TIMINGS)[number]>(BATCH_TIMINGS[0]);
  const [experience, setExperience] = useState<(typeof EXPERIENCE_LEVELS)[number]>(EXPERIENCE_LEVELS[1]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedCourse = courses.find((c) => c.slug === courseSlug) ?? courses[0]!;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section id="course-enquiry" className="container-x overflow-x-clip bg-white pb-16 pt-0 md:pb-20 lg:pt-20">
      <div className="border-t border-border pt-14">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-px w-8 bg-current" /> Course Enquiry
          </span>
          <h2>Plan your training batch.</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Choose your preferred course, duration, learning format, and schedule below—our team will reply with upcoming batch details.
          </p>
        </div>

        {/* Clean Single White Form Card */}
        <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-border bg-white p-6 sm:p-10">
          {submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary/10 text-primary">
                <CheckCircle2 className="size-6" />
              </span>
              <h3 className="mt-4 text-2xl font-bold text-navy">Thanks, {name}!</h3>
              <p className="mx-auto mt-2.5 max-w-lg leading-relaxed text-muted-foreground">
                Your enquiry for <span className="font-semibold text-navy">{selectedCourse.title}</span> ({duration}, {mode}, {timing} · {experience}) has been received. For quick follow-up, email{" "}
                <a href="mailto:info@breepsofbiz.com" className="font-semibold text-primary underline">
                  info@breepsofbiz.com
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setEmail("");
                  setNotes("");
                }}
                className="btn-cta mt-6 inline-flex items-center justify-center rounded-[100px] border border-border px-6 py-2.5 text-sm font-semibold text-navy hover:border-primary hover:text-primary"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Row 1: Course & Duration */}
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  id="course-select"
                  label="Course Track"
                  value={courseSlug}
                  onChange={setCourseSlug}
                  options={courses.map((c) => ({ value: c.slug, label: `${c.title} (${c.category})` }))}
                />

                <SelectField
                  id="course-duration"
                  label="Course Duration"
                  value={duration}
                  onChange={(v) => setDuration(v as (typeof DURATIONS)[number])}
                  options={DURATIONS.map((d) => ({ value: d, label: d }))}
                />
              </div>

              {/* Row 2: Learning Mode, Batch Timing, Experience */}
              <div className="grid gap-5 sm:grid-cols-3">
                <SelectField
                  id="course-mode"
                  label="Learning Mode"
                  value={mode}
                  onChange={(v) => setMode(v as (typeof LEARNING_MODES)[number])}
                  options={LEARNING_MODES.map((m) => ({ value: m, label: m }))}
                />

                <SelectField
                  id="course-timing"
                  label="Batch Timing"
                  value={timing}
                  onChange={(v) => setTiming(v as (typeof BATCH_TIMINGS)[number])}
                  options={BATCH_TIMINGS.map((t) => ({ value: t, label: t }))}
                />

                <SelectField
                  id="course-experience"
                  label="Experience Level"
                  value={experience}
                  onChange={(v) => setExperience(v as (typeof EXPERIENCE_LEVELS)[number])}
                  options={EXPERIENCE_LEVELS.map((level) => ({ value: level, label: level }))}
                />
              </div>

              {/* Row 3: Name, Phone, Email */}
              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="course-enquiry-name" className="block text-sm font-semibold text-navy">
                    Full Name
                  </label>
                  <input
                    id="course-enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="course-enquiry-phone" className="block text-sm font-semibold text-navy">
                    Phone Number
                  </label>
                  <input
                    id="course-enquiry-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="course-enquiry-email" className="block text-sm font-semibold text-navy">
                    Email Address
                  </label>
                  <input
                    id="course-enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Row 4: Goals / Questions */}
              <div>
                <label htmlFor="course-enquiry-notes" className="block text-sm font-semibold text-navy">
                  Goals or Questions
                </label>
                <textarea
                  id="course-enquiry-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share any questions about the curriculum, schedule, or cohort start dates..."
                  className={INPUT_CLASS}
                />
              </div>

              {/* Footer Contact Strip + Submit Button */}
              <div className="flex flex-col justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
                  <a href="mailto:info@breepsofbiz.com" className="inline-flex items-center gap-1.5 hover:text-primary">
                    <Mail className="size-3.5 text-primary" /> info@breepsofbiz.com
                  </a>
                  <a href="tel:+917658877402" className="inline-flex items-center gap-1.5 hover:text-primary">
                    <Phone className="size-3.5 text-primary" /> +91 76588 77402
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5 text-primary" /> Phase 8B, Sector 74, Mohali
                  </span>
                </div>

                <button
                  type="submit"
                  className="btn-cta inline-flex shrink-0 items-center justify-center gap-2 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-7 py-3 text-base font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)]"
                >
                  Request Course Details <ArrowUpRight className="size-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

