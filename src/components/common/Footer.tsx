import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, MapPin, Phone, Linkedin, Instagram, Facebook } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { courses } from "@/data/courses";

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

      <div className="container-x relative z-10 pb-8 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:max-[991px]:grid-cols-2   lg:grid-cols-2 xl:grid-cols-[1.45fr_0.85fr_1.15fr_1.1fr_1.35fr] xl:gap-8">
          <div className="md:col-span-2 lg:col-span-3 xl:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-base leading-relaxed text-white/65">
              A digital agency and technology company building websites, applications, AI automation and marketing — and training the next generation of digital talent.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Linkedin, label: "LinkedIn" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`${label} profile`}
                  className="grid size-9 place-items-center rounded-full border border-white/15 text-white/75 hover:border-[var(--color-accent-yellow)] hover:bg-[var(--color-accent-yellow)] hover:text-[#0D141A]"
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
            {services.map((s) => (
              <Link key={s.id} to="/services" hash={s.id}>
                {s.title}
              </Link>
            ))}
          </FooterCol>

          <FooterCol title="Courses">
            {courses.map((c) => (
              <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }}>
                {c.title}
              </Link>
            ))}
          </FooterCol>

          <div>
            <h5 className="mb-5 font-semibold text-white">Get in touch</h5>
            <div className="flex flex-col gap-4 text-sm text-white/65">
              <a
                href="mailto:info@breepsofbiz.com"
                className="flex items-start gap-2.5 hover:text-white"
              >
                <Mail className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
                <span>info@breepsofbiz.com</span>
              </a>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
                <div className="flex flex-col gap-1">
                  <a href="tel:+917658877402" className="hover:text-white">
                    +91 76588 77402
                  </a>
                  <a href="tel:+919915941692" className="hover:text-white">
                    +91 99159 41692
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--color-light-cyan)]" />
                <span className="leading-relaxed">
                  Second floor, D-186, Phase 8B, Industrial Area, Sector 74, Sahibzada Ajit Singh Nagar, Punjab 160055
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none relative z-10 select-none overflow-hidden text-center font-bold leading-none tracking-[-0.06em] text-white/[0.06] mt-10 mb-5 sm:mt-12 sm:mb-6"
          style={{ fontSize: "clamp(2.15rem, 11vw, 9.5rem)" }}
          aria-hidden="true"
        >
          Breep Sofbiz
        </div>

        <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-white/10 pt-6 text-white/55 sm:flex-row">
          <p className="text-center text-sm sm:text-left sm:text-base">© {new Date().getFullYear()} Breep Sofbiz Private Limited. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label="Back to top"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-accent-yellow)] text-[#0D141A] hover:brightness-110"
          >
            <ArrowUp className="size-4" />
          </button>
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
