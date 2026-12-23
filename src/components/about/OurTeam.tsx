import { useEffect, useRef } from "react";
import { User, Users } from "lucide-react";
import { teamMembers, type TeamMember } from "@/data/team";
import { cn } from "@/lib/utils";

/** Individual large portrait card for the Our Team marquee. */
function TeamPortraitCard({
  member,
  duplicate = false,
}: {
  member: TeamMember;
  duplicate?: boolean;
}) {
  const isOrange = member.tone === "orange";

  return (
    <article
      data-team-card={!duplicate ? true : undefined}
      aria-hidden={duplicate || undefined}
      className="group relative flex w-[240px] shrink-0 snap-start flex-col rounded-2xl border border-border bg-white p-5 shadow-xs transition-all duration-300 hover:border-primary/50 hover:shadow-soft sm:w-[265px] lg:w-[280px]"
    >
      {/* Department tag */}
      <div className="flex justify-start">
        <span
          className={cn(
            "mobile-r10 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em]",
            isOrange
              ? "border-[var(--color-accent-orange)]/40 bg-[#FFF8EE] text-[var(--color-amber)]"
              : "border-primary/30 bg-[#F2F9FC] text-primary",
          )}
        >
          {member.department}
        </span>
      </div>

      {/* Centered Profile Image Area (112–120px diameter, zero overlay) */}
      <div className="relative mx-auto mt-4 size-[112px] shrink-0 overflow-hidden rounded-full border border-slate-200/80 bg-white sm:size-[120px]">
        <img
          data-team-img={!duplicate ? true : undefined}
          src={member.image}
          alt={duplicate ? "" : `${member.name}, ${member.role}`}
          loading="eager"
          decoding="async"
          className="size-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle minimal icon centered precisely on the image */}
        {/* <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-slate-200/80 bg-white/90 text-navy/80 shadow-xs"
        >
          <User className="size-3.5" />
        </span> */}
      </div>

      {/* Separated Member Information Area */}
      <div className="mt-4 flex flex-1 flex-col text-center">
        <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
          {member.role}
        </span>
        <h4 className="mt-1 text-lg font-bold leading-snug text-navy sm:text-xl">
          {member.name}
        </h4>
        <p className="mt-2.5 border-t border-border pt-3 text-sm leading-relaxed text-muted-foreground">
          {member.bio}
        </p>
      </div>
    </article>
  );
}

/**
 * Dynamic GSAP-powered Our Team showcase replacing the multidisciplinary standards grid:
 * ScrollTrigger staggered entrance + continuous horizontal infinite marquee that slows smoothly on hover
 * and supports native touch swipe on mobile devices.
 */
export function OurTeam() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<ReturnType<typeof import("gsap")["gsap"]["fromTo"]> | null>(null);
  const gsapRef = useRef<typeof import("gsap")["gsap"] | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !sectionRef.current || !trackRef.current) return;

      gsap.registerPlugin(ScrollTrigger);
      gsapRef.current = gsap;

      ctx = gsap.context(() => {
        const primaryImgs = gsap.utils.toArray<HTMLElement>("[data-team-img]", section);

        // Subtle portrait zoom settle without hiding cards
        if (primaryImgs.length) {
          gsap.from(primaryImgs, {
            scale: 1.06,
            duration: 0.75,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: track,
              start: "top 95%",
              once: true,
            },
          });
        }

        // Smooth infinite horizontal scroll on tablet/desktop (>= 575px, matching md:)
        const mm = gsap.matchMedia();
        mm.add("(min-width: 575px)", () => {
          const loop = gsap.fromTo(
            track,
            { xPercent: 0 },
            {
              xPercent: -50,
              duration: 36,
              ease: "none",
              repeat: -1,
            },
          );
          tweenRef.current = loop;

          return () => {
            tweenRef.current = null;
            loop.kill();
          };
        });
      }, section);

      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      tweenRef.current = null;
      ctx?.revert();
    };
  }, []);

  function handleSlowDown() {
    if (gsapRef.current && tweenRef.current) {
      gsapRef.current.to(tweenRef.current, {
        timeScale: 0.15,
        duration: 0.45,
        ease: "power2.out",
        overwrite: true,
      });
    }
  }

  function handleResumeSpeed() {
    if (gsapRef.current && tweenRef.current) {
      gsapRef.current.to(tweenRef.current, {
        timeScale: 1,
        duration: 0.55,
        ease: "power2.out",
        overwrite: true,
      });
    }
  }

  return (
    <section
      ref={sectionRef}
      id="our-team"
      className="container-x overflow-x-clip bg-white pb-0 pt-16 md:pt-20 lg:pb-20"
    >
      <div className="border-t border-border pt-14">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span
              data-team-head
              className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
            >
              <span className="h-px w-8 bg-current" /> Our Team
            </span>
            <h2 data-team-head className="max-w-2xl">
              Meet the builders, designers &amp; mentors behind every release
            </h2>
          </div>

          <div data-team-head className="flex flex-col items-start gap-3 lg:items-end">
            <span className="mobile-r10 inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-navy shadow-xs">
              <Users className="size-3.5 text-primary" />
              35+ Specialists · Mohali Studio
            </span>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground lg:text-right">
              Practitioners who ship client software and bring live production standards straight into our cohorts.
            </p>
          </div>
        </div>

        {/* Edge-faded desktop marquee / touch-swipeable mobile track */}
        <div
          onMouseEnter={handleSlowDown}
          onMouseLeave={handleResumeSpeed}
          onFocus={handleSlowDown}
          onBlur={handleResumeSpeed}
          className="relative mt-10 -mx-2 overflow-x-auto px-2 pb-2 md:mx-0 md:overflow-hidden md:px-0 md:pb-0 md:[mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]"
        >
          {/* Mobile horizontal swipe track (renders unique members once) */}
          <div className="flex snap-x snap-mandatory gap-4 touch-pan-x md:hidden">
            {teamMembers.map((member) => (
              <TeamPortraitCard key={member.id} member={member} />
            ))}
          </div>

          {/* Desktop/Tablet GSAP continuous infinite track (2x loop for seamless -50% wrap) */}
          <div
            ref={trackRef}
            className="hidden w-max gap-6 will-change-transform md:flex"
          >
            {teamMembers.map((member) => (
              <TeamPortraitCard key={member.id} member={member} />
            ))}
            {teamMembers.map((member) => (
              <TeamPortraitCard key={`${member.id}-dup`} member={member} duplicate />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
