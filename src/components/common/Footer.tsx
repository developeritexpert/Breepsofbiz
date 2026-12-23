import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { serviceCategories } from "@/data/services/servicesIndex";
import { courses, type Course } from "@/data/courses";

const FOOTER_TRENDING_COURSE_SLUGS = [
  "artificial-intelligence",
  "generative-ai-llm-development",
  "ai-agent-development",
  "web-development",
  "full-stack-nextjs",
  "machine-learning",
  "data-analytics",
  "cloud-computing",
  "devops",
  "ai-powered-digital-marketing",
] as const;

const footerCourses: Course[] = FOOTER_TRENDING_COURSE_SLUGS.map((slug) =>
  courses.find((c) => c.slug === slug),
).filter((c): c is Course => Boolean(c));

const midpoint = Math.ceil(footerCourses.length / 2);
const coursesPartOne = footerCourses.slice(0, midpoint);
const coursesPartTwo = footerCourses.slice(midpoint);

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0D141A] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(45% 55% at 12% 0%, color-mix(in oklab, var(--color-primary-blue) 22%, transparent), transparent 70%), radial-gradient(40% 50% at 90% 100%, color-mix(in oklab, var(--color-accent-orange) 14%, transparent), transparent 70%)",
        }}
      />

      <div className="container-x relative z-10 pb-14 pt-16 lg:pb-8 lg:pt-20">
        {/* Top Footer Row: Brand, Company, Services, and Courses split into 2 balanced columns */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[0.75fr_1.05fr_1.7fr] 2xl:grid-cols-[1.25fr_0.7fr_1.05fr_1.7fr] 2xl:gap-8">
          <div className="md:col-span-2 lg:col-span-3 2xl:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-base leading-relaxed text-white/65">
              A digital agency and technology company building websites, applications, AI automation and marketing — and training the next generation of digital talent.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                {
                  Icon: FacebookSolidIcon,
                  label: "Facebook",
                  href: "https://www.facebook.com/profile.php?id=61572011944078",
                },
                {
                  Icon: InstagramSolidIcon,
                  label: "Instagram",
                  href: "https://www.instagram.com/breepsofbiz/",
                },
                {
                  Icon: LinkedinSolidIcon,
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/company/breep-sofbiz-private-limited",
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} profile`}
                  className="grid size-9 place-items-center rounded-full border border-white/15 text-[#dde3e9] transition-colors hover:border-[var(--color-accent-yellow)] hover:bg-[var(--color-accent-yellow)] hover:text-[#0D141A]"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Company">
            <Link to="/">Home</Link>
            <Link to="/about">About us</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/contact">Contact</Link>
          </FooterCol>

          <FooterCol title="Services">
            {serviceCategories.map((cat) => (
              <Link
                key={cat.id}
                to="/services/$slug"
                params={{ slug: cat.services[0]!.slug }}
              >
                {cat.name}
              </Link>
            ))}
          </FooterCol>

          <div className="md:col-span-2 lg:col-span-1">
            <h5 className="mb-5 font-semibold text-white">Courses</h5>
            <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              <div
                data-testid="footer-courses-part-1"
                className="flex flex-col gap-3 text-sm text-white/65 [&_a]:w-fit [&_a:hover]:text-white"
              >
                {coursesPartOne.map((c) => (
                  <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }}>
                    {c.title}
                  </Link>
                ))}
              </div>
              <div
                data-testid="footer-courses-part-2"
                className="flex flex-col gap-3 text-sm text-white/65 [&_a]:w-fit [&_a:hover]:text-white"
              >
                {coursesPartTwo.map((c) => (
                  <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }}>
                    {c.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <Link
                to="/courses"
                className="btn-cta inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#5BC9DF] hover:bg-[#5BC9DF] hover:text-[#0D141A]"
              >
                View Courses
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Contact Row directly below the navigation & course columns */}
        <div
          data-testid="footer-get-in-touch"
          className="mt-10 border-t border-white/10 pt-8"
        >
          <div className="grid grid-cols-1 gap-6 text-sm text-white/65 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.45fr]">
            <a
              href="mailto:info@breepsofbiz.com"
              className="flex items-start gap-2.5 hover:text-white"
            >
              <Mail className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
              <span>info@breepsofbiz.com</span>
            </a>

            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                <a href="tel:+917658877402" className="hover:text-white">
                  +91 76588 77402
                </a>
                <a href="tel:+919915941692" className="hover:text-white">
                  +91 99159 41692
                </a>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-2.5 md:col-span-2 lg:col-span-1">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
              <span className="max-w-xs leading-relaxed sm:max-w-sm lg:max-w-[380px]">
                Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055
              </span>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none relative z-10 mt-10 mb-5 select-none overflow-hidden text-center font-bold leading-none tracking-[-0.06em] text-white/[0.06] sm:mt-12 sm:mb-6"
          style={{ fontSize: "clamp(2.15rem, 11vw, 9.5rem)" }}
          aria-hidden="true"
        >
          Breep Sofbiz
        </div>

        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 text-white/55 sm:flex-row">
          <div className="flex w-full flex-wrap items-center justify-between gap-x-5 gap-y-2 text-center text-sm sm:text-left sm:text-base">
            <p className="text-sm">© {new Date().getFullYear()} Breep Sofbiz Private Limited. All rights reserved.</p>
            <div className="flex items-center gap-3 text-sm">
              <Link to="/privacy-policy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h5 className="mb-5 font-semibold text-white">{title}</h5>
      <div className="flex flex-col gap-3 text-sm text-white/65 [&_a]:w-fit [&_a:hover]:text-white">
        {children}
      </div>
    </div>
  );
}

function FacebookSolidIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M240 363.3L240 576L356 576L356 363.3L442.5 363.3L460.5 265.5L356 265.5L356 230.9C356 179.2 376.3 159.4 428.7 159.4C445 159.4 458.1 159.8 465.7 160.6L465.7 71.9C451.4 68 416.4 64 396.2 64C289.3 64 240 114.5 240 223.4L240 265.5L174 265.5L174 363.3L240 363.3z" />
    </svg>
  );
}

function InstagramSolidIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function LinkedinSolidIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
    </svg>
  );
}
