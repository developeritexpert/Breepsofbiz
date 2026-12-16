import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import { cn } from "@/lib/utils";

const linkCls = "mobile-r10 rounded-full px-4 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground";
const darkLinkCls = "mobile-r10 rounded-full px-4 py-2 text-[16px] font-medium text-white/80 transition-colors hover:text-white";
const activeCls = { className: "!text-primary" };
const darkActiveCls = { className: "!text-[#5BC9DF]" };

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobile(false);
    setMobileCoursesOpen(false);
  }, [pathname]);

  // Close on Escape and lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobile) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobile]);

  const closeMobile = () => setMobile(false);
  const darkHeader = pathname === "/" && !scrolled;
  const navLinkCls = darkHeader ? darkLinkCls : linkCls;
  const navActiveCls = darkHeader ? darkActiveCls : activeCls;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/90 py-3 backdrop-blur-md shadow-[0_1px_0_0_rgba(15,23,42,0.06)]"
            : "bg-transparent py-4",
        )}
      >
        <div className="container-x">
          <div className="flex items-center justify-between gap-4">
            <div className="shrink-0">
              <Logo />
            </div>
            {/* <span>

</span> */}
            <nav className="hidden items-center min-[992px]:flex" aria-label="Main">
              <Link to="/" className={navLinkCls} activeProps={navActiveCls} activeOptions={{ exact: true }}>Home</Link>
              <Dropdown label="Services" to="/services" linkClass={navLinkCls} activeClass={navActiveCls}>
                {services.map((s) => (
                  <Link key={s.id} to="/services" hash={s.id} className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><s.icon className="size-4" /></span>
                    <span><span className="block text-sm font-medium">{s.title}</span><span className="text-xs text-muted-foreground">{s.short}</span></span>
                  </Link>
                ))}
              </Dropdown>
              <Link to="/projects" className={navLinkCls} activeProps={navActiveCls}>Projects</Link>
              <Dropdown label="Courses" to="/courses" wide linkClass={navLinkCls} activeClass={navActiveCls}>
                <div className="grid grid-cols-2 gap-1">
                  {courses.map((c) => (
                    <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted">
                      <c.icon className="size-4 text-primary" /> {c.title}
                    </Link>
                  ))}
                </div>
              </Dropdown>
              <Link to="/about" className={navLinkCls} activeProps={navActiveCls}>About</Link>
              <Link to="/contact" className={navLinkCls} activeProps={navActiveCls}>Contact</Link>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                to="/contact"
                className="hidden items-center gap-1.5 rounded-full border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-sm font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)] sm:inline-flex"
              >
                Get In Touch <ArrowUpRight className="size-4" />
              </Link>
              <button
                type="button"
                className={cn(
                  "grid size-10 shrink-0 place-items-center rounded-full border shadow-xs transition-colors min-[992px]:hidden",
                  darkHeader
                    ? "border-white/20 bg-white/10 text-white"
                    : "border-border bg-white text-foreground",
                )}
                onClick={() => setMobile(true)}
                aria-expanded={mobile}
                aria-controls="mobile-nav-drawer"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile overlay (sibling outside <header> so backdrop-filter never traps fixed positioning) */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px] transition-opacity duration-300 min-[992px]:hidden",
          mobile ? "visible opacity-100" : "pointer-events-none invisible opacity-0",
        )}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Mobile side drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[80%] max-w-sm flex-col overflow-y-auto border-l border-border/60 bg-white text-foreground shadow-2xl transition-transform duration-300 ease-out min-[992px]:hidden",
          mobile ? "translate-x-0 visible" : "translate-x-full invisible pointer-events-none",
        )}
      >
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <div onClick={closeMobile}>
            <Logo />
          </div>
          <button
            type="button"
            onClick={closeMobile}
            aria-label="Close menu"
            className="grid size-9 place-items-center rounded-full border border-border bg-muted/50 text-foreground hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1.5 px-4 py-5" aria-label="Mobile">
          {([
            ["/", "Home", true],
            ["/services", "Services", false],
            ["/projects", "Projects", false],
          ] as const).map(([to, label, exact]) => (
            <Link
              key={to}
              to={to}
              onClick={closeMobile}
              activeOptions={{ exact }}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
              activeProps={{ className: "!bg-primary/10 !text-primary" }}
            >
              <span>{label}</span>
            </Link>
          ))}

          <div className={cn("rounded-xl", mobileCoursesOpen && "bg-muted/40 pb-2")}>
            <div className="flex items-center justify-between">
              <Link
                to="/courses"
                onClick={closeMobile}
                className="flex flex-1 items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
                activeProps={{ className: "!bg-primary/10 !text-primary" }}
              >
                <span>Courses</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileCoursesOpen((prev) => !prev)}
                aria-expanded={mobileCoursesOpen}
                aria-label="Toggle courses menu"
                className="mr-1 grid size-9 place-items-center rounded-lg text-foreground/70 hover:bg-muted"
              >
                <ChevronDown className={cn("size-4 transition-transform duration-200", mobileCoursesOpen && "rotate-180")} />
              </button>
            </div>
            {mobileCoursesOpen && (
              <div className="mt-1 flex flex-col gap-1 px-2">
                {courses.map((c) => (
                  <Link
                    key={c.slug}
                    to="/courses/$slug"
                    params={{ slug: c.slug }}
                    onClick={closeMobile}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-foreground/75 hover:bg-white hover:text-foreground"
                    activeProps={{ className: "!bg-white !text-primary" }}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
                      <c.icon className="size-3.5" />
                    </span>
                    <span>{c.title}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {([
            ["/about", "About"],
            ["/contact", "Contact"],
          ] as const).map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={closeMobile}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
              activeProps={{ className: "!bg-primary/10 !text-primary" }}
            >
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-border/60 bg-muted/30 p-5">
          <Link
            to="/contact"
            onClick={closeMobile}
            className="flex w-full items-center justify-center gap-2 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-5 py-3 text-sm font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)]"
          >
            Get In Touch <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </>
  );
}

function Dropdown({
  label,
  to,
  wide,
  linkClass,
  activeClass,
  children,
}: {
  label: string;
  to: "/services" | "/courses";
  wide?: boolean;
  linkClass: string;
  activeClass: { className: string };
  children: React.ReactNode;
}) {
  return (
    <div className="group relative">
      <Link to={to} className={cn(linkClass, "inline-flex items-center gap-1")} activeProps={activeClass}>
        {label} <ChevronDown className="size-3.5" />
      </Link>
      <div className="hidden absolute left-1/2 top-full pt-3 group-focus-within:block group-hover:block" style={{ transform: "translateX(-50%)" }}>
        <div className={cn("rounded-2xl border border-border bg-popover p-2 shadow-soft", wide ? "w-[460px]" : "w-[340px]")}>{children}</div>
      </div>
    </div>
  );
}
