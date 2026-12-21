import { useEffect, useLayoutEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { DesktopMegaMenu } from "@/components/navigation/DesktopMegaMenu";
import { MobileServicesMenu } from "@/components/navigation/MobileServicesMenu";
import { DesktopCoursesMegaMenu } from "@/components/navigation/DesktopCoursesMegaMenu";
import { MobileCoursesMenu } from "@/components/navigation/MobileCoursesMenu";
import { cn } from "@/lib/utils";
import "./Header.css";

const linkCls = "mobile-r10 site-header-nav-link rounded-full px-4 py-2 text-[16px] font-medium";
const activeCls = { className: "is-header-link-active" };

function parseRgbLuminance(color: string): number | null {
  const match = color.match(/rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
  if (!match) return null;
  const alpha = match[4] !== undefined ? Number(match[4]) : 1;
  if (Number.isNaN(alpha) || alpha < 0.15) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function detectBannerIsDark(headerEl: HTMLElement | null, pathname: string): boolean {
  const routeDefault = pathname === "/" || pathname.startsWith("/services/");
  if (typeof document === "undefined" || typeof window === "undefined") {
    return routeDefault;
  }

  const mainEl = document.querySelector<HTMLElement>("main");
  const probeY = headerEl ? Math.max(12, Math.round(headerEl.getBoundingClientRect().height / 2)) : 32;
  const probeX = Math.round(window.innerWidth / 2);
  const stack = document.elementsFromPoint?.(probeX, probeY) ?? [];

  const inspectNode = (startNode: HTMLElement): boolean | null => {
    let current: HTMLElement | null = startNode;
    while (current && current !== document.documentElement) {
      const explicit = current.getAttribute("data-header-theme");
      if (explicit === "dark") return true;
      if (explicit === "light") return false;

      const style = window.getComputedStyle(current);
      const lum = parseRgbLuminance(style.backgroundColor);
      if (lum !== null) {
        return lum < 0.5;
      }

      if (current.tagName === "VIDEO" || current.querySelector(":scope > video")) {
        return true;
      }

      if (current === mainEl) break;
      current = current.parentElement;
    }
    return null;
  };

  // Only inspect elements inside <main> so overlays like DigitalLoader never skew detection
  for (const node of stack) {
    if (!(node instanceof HTMLElement)) continue;
    if (headerEl && headerEl.contains(node)) continue;
    if (mainEl && !mainEl.contains(node)) continue;

    const detected = inspectNode(node);
    if (detected !== null) return detected;
  }

  // Fallback: inspect the first hero/section element inside <main>
  const firstHero = mainEl?.querySelector<HTMLElement>("section, [data-header-theme]") ?? mainEl?.firstElementChild;
  if (firstHero instanceof HTMLElement) {
    const detected = inspectNode(firstHero);
    if (detected !== null) return detected;
  }

  return routeDefault;
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [activeMenu, setActiveMenu] = useState<"services" | "courses" | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [bannerDark, setBannerDark] = useState(
    () => pathname === "/" || pathname.startsWith("/services/"),
  );

  useIsomorphicLayoutEffect(() => {
    const syncHeaderState = () => {
      const isScrolled = window.scrollY > 24;
      setScrolled(isScrolled);
      if (!isScrolled) {
        const headerEl = document.querySelector<HTMLElement>("header.site-header");
        setBannerDark(detectBannerIsDark(headerEl, pathname));
      }
    };

    syncHeaderState();
    const rafId = window.requestAnimationFrame(syncHeaderState);
    const mainEl = document.querySelector("main");
    const observer =
      mainEl && typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            if (window.scrollY <= 24) {
              syncHeaderState();
            }
          })
        : null;
    observer?.observe(mainEl!, { childList: true, subtree: true });

    window.addEventListener("scroll", syncHeaderState, { passive: true });
    window.addEventListener("resize", syncHeaderState, { passive: true });
    window.addEventListener("load", syncHeaderState);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", syncHeaderState);
      window.removeEventListener("resize", syncHeaderState);
      window.removeEventListener("load", syncHeaderState);
    };
  }, [pathname]);

  useEffect(() => {
    setMobile(false);
    setActiveMenu(null);
  }, [pathname]);

  // Close mobile drawer on Escape and lock body scroll while mobile drawer or desktop dropdown is open
  useEffect(() => {
    if (!mobile && activeMenu === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (!mobile) {
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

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
  }, [mobile, activeMenu]);

  const closeMobile = () => setMobile(false);
  const darkHeader = !scrolled && bannerDark;
  const navLinkCls = linkCls;
  const navActiveCls = activeCls;

  return (
    <>
      <header
        data-header-theme={darkHeader ? "dark" : "light"}
        className={cn(
          "site-header fixed inset-x-0 top-0 z-50 w-full transition-all duration-300",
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
                open={activeMenu === "services"}
                onOpenChange={(next) =>
                  setActiveMenu(next ? "services" : activeMenu === "services" ? null : activeMenu)
                }
              />
              <Link to="/projects" className={navLinkCls} activeProps={navActiveCls}>Projects</Link>
              <DesktopCoursesMegaMenu
                linkClass={navLinkCls}
                activeClass={navActiveCls}
                theme={darkHeader ? "dark" : "light"}
                open={activeMenu === "courses"}
                onOpenChange={(next) =>
                  setActiveMenu(next ? "courses" : activeMenu === "courses" ? null : activeMenu)
                }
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

      {/* Dynamic full-page backdrop overlay when a desktop mega menu is open */}
      <div
        onClick={() => setActiveMenu(null)}
        aria-hidden="true"
        style={{
          backgroundColor: darkHeader ? "rgba(0, 0, 0, 0.45)" : "rgba(255, 255, 255, 0.55)",
        }}
        className={cn(
          "fixed inset-0 z-40 hidden backdrop-blur-[2px] transition-opacity duration-200 min-[992px]:block motion-reduce:transition-none",
          activeMenu !== null ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      />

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
