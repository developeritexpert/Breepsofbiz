import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import "./ContactPage.css";

const LEARNER_ROLES = [
  "Student",
  "Fresher",
  "Working Professional",
  "Career Changer",
  "Other",
] as const;

const COURSE_INTERESTS = [
  "Full Stack Web Development",
  "AI & Machine Learning",
  "Python & Data Analytics",
  "Java Development",
  "Mobile App Development",
  "PHP & Web Technologies",
  "SEO, GEO & Digital Marketing",
  "UI/UX & Web Design",
  "Internship Program",
  "Other",
] as const;

const LEARNING_MODES = ["Online", "Offline", "Hybrid", "Need Guidance"] as const;

const LEARNING_PATHS = [
  {
    number: "01",
    title: "Explore Your Interests",
    description:
      "Whether you're interested in development, AI, data analytics, design, or digital marketing, tell us what excites you.",
  },
  {
    number: "02",
    title: "Find Your Learning Path",
    description:
      "Get guidance on course selection, prerequisites, training format, and the skills you'll develop.",
  },
  {
    number: "03",
    title: "Plan Your Next Step",
    description:
      "Understand upcoming batches, course duration, internship opportunities, and career support.",
  },
] as const;

const SUPPORT_CARDS = [
  {
    icon: BookOpen,
    title: "Need Course Guidance?",
    description:
      "Our team can help you choose a program based on your interests and career goals.",
    actionLabel: "Jump to enquiry form",
    href: "#course-enquiry-form",
    external: false,
  },
  {
    icon: Briefcase,
    title: "Interested in Internships?",
    description:
      "Ask us about practical experience, real-world projects, mentorship, and internship opportunities.",
    actionLabel: "Email admissions team",
    href: "mailto:info@breepsofbiz.com?subject=Internship%20Program%20Enquiry",
    external: false,
  },
  {
    icon: MessageSquare,
    title: "Have a Quick Question?",
    description:
      "Connect directly with our team through phone or email.",
    actionLabel: "Call +91 76588 77402",
    href: "tel:+917658877402",
    external: false,
  },
] as const;

type FormFields = {
  fullName: string;
  email: string;
  phone: string;
  role: (typeof LEARNER_ROLES)[number];
  interest: (typeof COURSE_INTERESTS)[number];
  learningMode: (typeof LEARNING_MODES)[number];
  message: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const INITIAL_FIELDS: FormFields = {
  fullName: "",
  email: "",
  phone: "",
  role: "Student",
  interest: "Full Stack Web Development",
  learningMode: "Need Guidance",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,18}$/;

function validateForm(values: FormFields): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.phone.trim() || !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone or WhatsApp number.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please share a brief message (at least 10 characters) about your goals.";
  }

  return errors;
}

function buildEnquiryText(values: FormFields): string {
  return [
    "Course / Training Enquiry — Breep Sofbiz",
    `Full Name: ${values.fullName.trim()}`,
    `Email Address: ${values.email.trim()}`,
    `Phone / WhatsApp: ${values.phone.trim()}`,
    `I am a: ${values.role}`,
    `Interested In: ${values.interest}`,
    `Preferred Learning Mode: ${values.learningMode}`,
    `Message: ${values.message.trim()}`,
  ].join("\n");
}

export function ContactPage() {
  const [fields, setFields] = useState<FormFields>(INITIAL_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function updateField<K extends keyof FormFields>(key: K, value: FormFields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (preparedEnquiry) {
      setPreparedEnquiry(null);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateForm(fields);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const summary = buildEnquiryText(fields);
    setPreparedEnquiry(summary);
  }

  async function handleCopySummary() {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = preparedEnquiry
    ? `mailto:info@breepsofbiz.com?subject=${encodeURIComponent(
      `Course Enquiry: ${fields.interest} (${fields.fullName.trim()})`,
    )}&body=${encodeURIComponent(preparedEnquiry)}`
    : "#";

  return (
    <div className="contact-page">
      {/* 1. Hero Section – Start Your Learning Journey */}
      <section
        data-header-theme="light"
        className="contact-page-hero pb-14 pt-28 sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36"
      >
        {/* <div aria-hidden="true" className="contact-page-grid-bg pointer-events-none absolute inset-0" /> */}
        <div className="container-x relative z-10">
          <div className="contact-page-fade-up max-w-3xl">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--cp-blue)]">
              <span className="h-px w-8 bg-current" />
              GET IN TOUCH
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-[-0.03em] text-[var(--cp-navy)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Let&apos;s Build Your Future in Tech.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--cp-muted)] sm:text-lg">
              Have questions about our courses, training programs, or internships? We&apos;re here to help you find the right learning path and take your next step towards a successful tech career.
            </p>
          </div>

          {/* Direct Contact Options */}
          <div className="contact-page-fade-up mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href="mailto:info@breepsofbiz.com"
              className="contact-page-card group flex items-start gap-4 rounded-2xl p-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#EEF7FB] text-[var(--cp-blue)] transition-colors group-hover:bg-[var(--cp-blue)] group-hover:text-white">
                <Mail className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cp-muted)]">
                  Email
                </p>
                <p className="mt-1 truncate text-base font-semibold text-[var(--cp-navy)]">
                  info@breepsofbiz.com
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--cp-blue)]">
                  Send an email <ArrowUpRight className="size-3.5" />
                </p>
              </div>
            </a>

            <div className="contact-page-card flex items-start gap-4 rounded-2xl p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#EEF7FB] text-[var(--cp-blue)]">
                <Phone className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cp-muted)]">
                  Phone
                </p>
                <div className="mt-1 flex flex-col gap-0.5">
                  <a
                    href="tel:+917658877402"
                    className="text-base font-semibold text-[var(--cp-navy)] transition-colors hover:text-[var(--cp-blue)]"
                  >
                    +91 76588 77402
                  </a>
                  <a
                    href="tel:+919915941692"
                    className="text-sm font-medium text-[var(--cp-muted)] transition-colors hover:text-[var(--cp-blue)]"
                  >
                    +91 99159 41692
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-page-card flex items-start gap-4 rounded-2xl p-5 sm:col-span-2 lg:col-span-1">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#FFF6EA] text-[var(--cp-orange)]">
                <MapPin className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--cp-muted)]">
                  Campus
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-[var(--cp-navy)]">
                  Phase 8B, Industrial Area, Sector 74, Mohali
                </p>
                <p className="mt-1 text-xs text-[var(--cp-muted)]">
                  Punjab 160055
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Learning Paths Section */}
      {/* <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cp-blue)]">
                <span className="h-px w-6 bg-current" />
                Learning Guidance
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--cp-navy)] sm:text-4xl">
                Not Sure Where to Start?
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-[var(--cp-muted)]">
              Tell us what you want to learn. We&apos;ll help you find the right program for your goals.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {LEARNING_PATHS.map((step) => (
              <div
                key={step.number}
                className="contact-page-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <span className="contact-page-number text-3xl font-bold tracking-tight sm:text-4xl">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-[var(--cp-navy)]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--cp-muted)] sm:text-base">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 h-0.5 w-10 rounded-full bg-[var(--cp-border)]" />
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* 3. Course Enquiry Form */}
      <section
        id="course-enquiry-form"
        className=" bg-[#F7F9FB] py-14 sm:py-16 lg:py-24"
      >
        <div className="container-x">
          <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            {/* Left Info Column */}
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cp-blue)]">
                <span className="h-px w-6 bg-current" />
                Course Enquiry
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] text-[var(--cp-navy)] sm:text-4xl">
                Let&apos;s Find the Right Course for You.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--cp-muted)]">
                Share a few details and our team will help you explore the best learning opportunities.
              </p>

              <div className="mt-8 space-y-4 border-t border-[var(--cp-border)] pt-6 text-sm text-[var(--cp-muted)]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--cp-blue)]" />
                  <span className="leading-relaxed">
                    Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="size-4 shrink-0 text-[var(--cp-blue)]" />
                  <a
                    href="mailto:info@breepsofbiz.com"
                    className="font-medium text-[var(--cp-navy)] hover:text-[var(--cp-blue)]"
                  >
                    info@breepsofbiz.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="size-4 shrink-0 text-[var(--cp-blue)]" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    <a
                      href="tel:+917658877402"
                      className="font-medium text-[var(--cp-navy)] hover:text-[var(--cp-blue)]"
                    >
                      +91 76588 77402
                    </a>
                    <span aria-hidden="true" className="text-[var(--cp-muted)]">
                      /
                    </span>
                    <a
                      href="tel:+919915941692"
                      className="font-medium text-[var(--cp-navy)] hover:text-[var(--cp-blue)]"
                    >
                      +91 99159 41692
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="contact-page-form-shell rounded-2xl p-6 sm:p-8 lg:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cp-full-name"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      Full Name <span className="text-[var(--cp-orange)]">*</span>
                    </label>
                    <input
                      id="cp-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fields.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "cp-full-name-error" : undefined}
                      className="contact-page-field mt-1.5"
                    />
                    {errors.fullName && (
                      <p id="cp-full-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cp-email"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      Email Address <span className="text-[var(--cp-orange)]">*</span>
                    </label>
                    <input
                      id="cp-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={fields.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "cp-email-error" : undefined}
                      className="contact-page-field mt-1.5"
                    />
                    {errors.email && (
                      <p id="cp-email-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cp-phone"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      Phone Number / WhatsApp Number{" "}
                      <span className="text-[var(--cp-orange)]">*</span>
                    </label>
                    <input
                      id="cp-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={fields.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "cp-phone-error" : undefined}
                      className="contact-page-field mt-1.5"
                    />
                    {errors.phone && (
                      <p id="cp-phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cp-role"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      I am a
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="cp-role"
                        name="role"
                        value={fields.role}
                        onChange={(e) =>
                          updateField("role", e.target.value as FormFields["role"])
                        }
                        className="contact-page-field cursor-pointer appearance-none pr-10"
                      >
                        {LEARNER_ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--cp-muted)]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cp-interest"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      Interested In
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="cp-interest"
                        name="interest"
                        value={fields.interest}
                        onChange={(e) =>
                          updateField("interest", e.target.value as FormFields["interest"])
                        }
                        className="contact-page-field cursor-pointer appearance-none pr-10"
                      >
                        {COURSE_INTERESTS.map((course) => (
                          <option key={course} value={course}>
                            {course}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--cp-muted)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cp-mode"
                      className="block text-sm font-semibold text-[var(--cp-navy)]"
                    >
                      Preferred Learning Mode
                    </label>
                    <div className="relative mt-1.5">
                      <select
                        id="cp-mode"
                        name="learningMode"
                        value={fields.learningMode}
                        onChange={(e) =>
                          updateField(
                            "learningMode",
                            e.target.value as FormFields["learningMode"],
                          )
                        }
                        className="contact-page-field cursor-pointer appearance-none pr-10"
                      >
                        {LEARNING_MODES.map((mode) => (
                          <option key={mode} value={mode}>
                            {mode}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[var(--cp-muted)]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cp-message"
                    className="block text-sm font-semibold text-[var(--cp-navy)]"
                  >
                    Your Message <span className="text-[var(--cp-orange)]">*</span>
                  </label>
                  <textarea
                    id="cp-message"
                    name="message"
                    rows={4}
                    required
                    value={fields.message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="Tell us about your background, preferred batch timing, or questions about courses and internships..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "cp-message-error" : undefined}
                    className="contact-page-field mt-1.5 resize-y"
                  />
                  {errors.message && (
                    <p id="cp-message-error" className="mt-1.5 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="contact-page-submit cursor-pointer">
                    Submit Enquiry <ArrowRight className="size-4" />
                  </button>
                  <p className="text-xs text-[var(--cp-muted)]">
                    Fields marked with <span className="text-[var(--cp-orange)]">*</span> are required.
                  </p>
                </div>

                {preparedEnquiry && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-xl border border-[var(--cp-blue)]/35 bg-[#F2F9FC] p-5"
                  >
                    <p className="text-sm font-semibold text-[var(--cp-navy)]">
                      Your enquiry is ready to send
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--cp-muted)]">
                      Choose how you&apos;d like to send these details directly to our admissions team:
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cp-blue)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <Mail className="size-3.5" /> Send via Email
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--cp-border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--cp-navy)] transition-colors hover:border-[var(--cp-blue)]"
                      >
                        {copied ? (
                          <>
                            <Check className="size-3.5 text-[var(--cp-blue)]" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="size-3.5" /> Copy Details
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Additional Support Section */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="container-x">
          <div className="grid gap-6 md:grid-cols-3">
            {SUPPORT_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="contact-page-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
                >
                  <div>
                    <span className="grid size-11 place-items-center rounded-xl bg-[#F1F4F7] text-[var(--cp-blue)]">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-[var(--cp-navy)]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--cp-muted)] sm:text-base">
                      {card.description}
                    </p>
                  </div>

                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[var(--cp-blue)] transition-colors hover:text-[var(--cp-navy)]"
                  >
                    {card.actionLabel}
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
