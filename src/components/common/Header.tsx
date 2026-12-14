import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Menu, X, ArrowUpRight, Home, Layers, FolderKanban, GraduationCap, Users, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { services } from "@/data/services";
import { courses } from "@/data/courses";
import { cn } from "@/lib/utils";

const linkCls = "mobile-r10 rounded-full px-4 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground";
const activeCls = { className: "!text-primary" };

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

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 py-3 backdrop-blur-md shadow-[0_1px_0_0_rgba(15,23,42,0.06)]"
          : "bg-transparent py-4",
      )}
    >
      <div className="container-x">
        <div className="flex items-center justify-between">
          <Logo />
          <nav className="hidden items-center min-[992px]:flex" aria-label="Main">
            <Link to="/" className={linkCls} activeProps={activeCls} activeOptions={{ exact: true }}>Home</Link>
            <Dropdown label="Services" to="/services">
              {services.map((s) => (
                <Link key={s.id} to="/services" hash={s.id} className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-muted">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"><s.icon className="size-4" /></span>
                  <span><span className="block text-sm font-medium">{s.title}</span><span className="text-xs text-muted-foreground">{s.short}</span></span>
                </Link>
              ))}
            </Dropdown>
            <Link to="/projects" className={linkCls} activeProps={activeCls}>Projects</Link>
            <Dropdown label="Courses" to="/courses" wide>
              <div className="grid grid-cols-2 gap-1">
                {courses.map((c) => (
                  <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted">
                    <c.icon className="size-4 text-primary" /> {c.title}
                  </Link>
                ))}
              </div>
            </Dropdown>
            <Link to="/about" className={linkCls} activeProps={activeCls}>About</Link>
            <Link to="/contact" className={linkCls} activeProps={activeCls}>Contact</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/contact" className="btn-cta hidden items-center gap-1.5 rounded-full border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-6 py-3 text-base font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)] sm:inline-flex">
              Get In Touch <ArrowUpRight className="size-4" />
            </Link>
            <button type="button" className="grid size-10 place-items-center rounded-full border border-border bg-card min-[768px]:hidden" onClick={() => setMobile(true)} aria-label="Open menu">
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] min-[768px]:hidden",
          mobile ? "block" : "hidden",
        )}
        onClick={() => setMobile(false)}
        aria-hidden="true"
      />

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-y-0 right-0 z-50 flex w-[75%] max-w-sm flex-col overflow-y-auto border-l border-border/60 bg-white/95 text-foreground shadow-2xl backdrop-blur-xl min-[768px]:hidden",
          mobile ? "flex" : "hidden",
        )}
      >
        <div className="flex items-center justify-between border-b border-border/60 px-5 py-4">
          <Logo />
          <button
            type="button"
            onClick={() => setMobile(false)}
            aria-label="Close menu"
            className="grid size-9 place-items-center rounded-full border border-border bg-muted/50 text-foreground hover:bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1.5 px-4 py-5" aria-label="Mobile">
          {([
            ["/", "Home", Home, true],
            ["/services", "Services", Layers, false],
            ["/projects", "Projects", FolderKanban, false],
          ] as const).map(([to, label, _Icon, exact]) => (
            <Link
              key={to}
              to={to}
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
                <ChevronDown className={cn("size-4", mobileCoursesOpen && "rotate-180")} />
              </button>
            </div>
            {mobileCoursesOpen && (
              <div className="mt-1 flex flex-col gap-1 px-2">
                {courses.map((c) => (
                  <Link
                    key={c.slug}
                    to="/courses/$slug"
                    params={{ slug: c.slug }}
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
            ["/about", "About", Users],
            ["/contact", "Contact", Mail],
          ] as const).map(([to, label]) => (
            <Link
              key={to}
              to={to}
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
            className="btn-cta flex w-full items-center justify-center gap-2 rounded-[100px] border border-[var(--color-accent-yellow)] bg-[var(--color-accent-yellow)] px-5 py-3 text-sm font-bold text-white hover:border-[var(--dark)] hover:bg-[var(--dark)]"
          >
            Get In Touch <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function Dropdown({ label, to, wide, children }: { label: string; to: "/services" | "/courses"; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <Link to={to} className={cn(linkCls, "inline-flex items-center gap-1")} activeProps={activeCls}>
        {label} <ChevronDown className="size-3.5" />
      </Link>
      <div className="hidden absolute left-1/2 top-full pt-3 group-focus-within:block group-hover:block" style={{ transform: "translateX(-50%)" }}>
        <div className={cn("rounded-2xl border border-border bg-popover p-2 shadow-soft", wide ? "w-[460px]" : "w-[340px]")}>{children}</div>
      </div>
    </div>
  );
}
