import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { DesktopMegaMenu } from "@/components/navigation/DesktopMegaMenu";
import { MobileServicesMenu } from "@/components/navigation/MobileServicesMenu";
import { DesktopCoursesMegaMenu } from "@/components/navigation/DesktopCoursesMegaMenu";
import { MobileCoursesMenu } from "@/components/navigation/MobileCoursesMenu";
import { cn } from "@/lib/utils";

const linkCls = "mobile-r10 rounded-full px-4 py-2 text-[16px] font-medium text-foreground/75 transition-colors hover:text-foreground";
const darkLinkCls = "mobile-r10 rounded-full px-4 py-2 text-[16px] font-medium text-white/80 transition-colors hover:text-white";
const activeCls = { className: "!text-primary" };
const darkActiveCls = { className: "!text-[#5BC9DF]" };

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobile(false);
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
  const darkHeader =
    (pathname === "/" ||
      pathname.startsWith("/services/") ||
      pathname.startsWith("/courses/")) &&
    !scrolled;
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
              <DesktopMegaMenu
                linkClass={navLinkCls}
                activeClass={navActiveCls}
                theme={darkHeader ? "dark" : "light"}
              />
              <Link to="/projects" className={navLinkCls} activeProps={navActiveCls}>Projects</Link>
              <DesktopCoursesMegaMenu
                linkClass={navLinkCls}
                activeClass={navActiveCls}
                theme={darkHeader ? "dark" : "light"}
              />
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
          "fixed inset-y-0 right-0 z-50 flex w-[88%] max-w-sm flex-col overflow-x-hidden overflow-y-auto border-l border-border/60 bg-white text-foreground shadow-2xl transition-transform duration-300 ease-out min-[992px]:hidden",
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
          <Link
            to="/"
            onClick={closeMobile}
            activeOptions={{ exact: true }}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
            activeProps={{ className: "!bg-primary/10 !text-primary" }}
          >
            <span>Home</span>
          </Link>

          <MobileServicesMenu onNavigate={closeMobile} />

          <Link
            to="/projects"
            onClick={closeMobile}
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
            activeProps={{ className: "!bg-primary/10 !text-primary" }}
          >
            <span>Projects</span>
          </Link>

          <MobileCoursesMenu onNavigate={closeMobile} />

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
