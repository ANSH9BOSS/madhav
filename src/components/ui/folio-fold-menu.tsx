import * as React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "@/animations/gsap";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Full-screen menu that folds the active webpage away in 3D perspective.
// Opening drops the viewport sheet downward and tilts it back into a rounded
// frame; the editorial links rise into the space above, one after another.
// Closing pulls the links out first, then lifts the webpage back into normal
// scrollable document flow.

export type FoldLink = {
  label: string;
  href?: string;
};

export type FolioFoldMenuProps = {
  links: FoldLink[];
  /** Wordmark / logo in the top-left bar. */
  brand?: React.ReactNode;
  /** The active webpage itself. It folds away when the menu opens. */
  children?: React.ReactNode;
  /** The open button's accent fill (defaults to original Madhav Creatix gold). */
  accent?: string;
  /** Optional stage min-height. Defaults to 100svh for full scrollable pages. */
  height?: string;
  defaultOpen?: boolean;
  className?: string;
  onNavigate?: (link: FoldLink, index: number) => void;
  onOpenChange?: (open: boolean) => void;
  /** Controls smooth entrance of the floating top bar after the cinematic intro. */
  headerVisible?: boolean;
};

// #region pose
/** Where the page sits when folded. Reduced motion drops the tilt and the scale. */
export function foldPose(reduced: boolean, yPercent = 34) {
  return reduced
    ? { yPercent, scale: 1, rotationX: 0, borderRadius: 20 }
    : { yPercent, scale: 0.94, rotationX: 10, borderRadius: 20 };
}

/** Link stagger in seconds: quicker per link as the list grows, capped overall. */
export function linkStagger(n: number): number {
  if (n <= 1) return 0;
  return Math.min(0.05, 0.25 / (n - 1));
}

/** Open and close timings in seconds, measured off the reference fold. */
export function foldTiming(reduced: boolean) {
  return reduced
    ? { open: 0.25, close: 0.2, linksAt: 0.05, linkIn: 0.2, linkOut: 0.1, closeAt: 0 }
    : { open: 0.6, close: 0.3, linksAt: 0.18, linkIn: 0.32, linkOut: 0.14, closeAt: 0.08 };
}
// #endregion

function computeFoldDropPercent(menuEl: HTMLElement | null): number {
  if (typeof window === "undefined") return 34;
  const isCompact = window.innerWidth <= 640;
  if (!isCompact) return 34;

  const viewportH = window.innerHeight || 667;
  if (!menuEl) return 48;

  const list = menuEl.querySelector<HTMLElement>(".ffm-links");
  if (!list) return 48;

  // Measure top bar clearance + stacked vertical links + breathing margin
  const barHeight = 84;
  const bottomPadding = 28;
  const neededPx = barHeight + list.scrollHeight + bottomPadding;
  const pct = Math.ceil((neededPx / viewportH) * 100);
  return Math.max(46, Math.min(64, pct));
}

export default function FolioFoldMenu({
  links,
  brand = "Madhav Creatix",
  children,
  accent = "#f6d475",
  height = "100svh",
  defaultOpen = false,
  className,
  onNavigate,
  onOpenChange,
  headerVisible = true,
}: FolioFoldMenuProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const menuRef = React.useRef<HTMLElement | null>(null);
  const pageRef = React.useRef<HTMLDivElement | null>(null);
  const pageInnerRef = React.useRef<HTMLDivElement | null>(null);
  const edgeRef = React.useRef<HTMLDivElement | null>(null);
  const btnRef = React.useRef<HTMLButtonElement | null>(null);
  const brandWrapRef = React.useRef<HTMLDivElement | null>(null);
  const headerRef = React.useRef<HTMLElement | null>(null);

  const ctxRef = React.useRef<gsap.Context | null>(null);
  const timelineRef = React.useRef<gsap.core.Timeline | null>(null);
  const firstRenderRef = React.useRef(true);
  const byKeyRef = React.useRef(false);
  const isLockedRef = React.useRef(false);
  const savedScrollYRef = React.useRef(0);
  const resetScrollOnUnlockRef = React.useRef(false);
  const openRef = React.useRef(open);
  openRef.current = open;

  const menuId = React.useId();

  const setOpenState = React.useCallback(
    (next: boolean) => {
      setOpen(next);
      onOpenChange?.(next);
    },
    [onOpenChange]
  );

  // Lock the scrollable document into a viewport-sized folding sheet at the exact scroll offset.
  const lockViewportSheet = React.useCallback(() => {
    const page = pageRef.current;
    const inner = pageInnerRef.current;
    if (!page || !inner || isLockedRef.current) return;

    const currentScrollY = window.scrollY;
    savedScrollYRef.current = currentScrollY;
    isLockedRef.current = true;

    lenis?.stop();
    document.documentElement.classList.add("ffm-scroll-locked");
    document.body.classList.add("ffm-scroll-locked");

    page.classList.add("ffm-page-locked");
    inner.style.transform = currentScrollY > 0 ? `translate3d(0, ${-currentScrollY}px, 0)` : "";
    inner.toggleAttribute("inert", true);
  }, [lenis]);

  // Restore the folded sheet back into normal, unclipped scrollable document flow.
  const unlockViewportSheet = React.useCallback(() => {
    const page = pageRef.current;
    const inner = pageInnerRef.current;
    if (!page || !inner || !isLockedRef.current) return;

    const targetScrollY = resetScrollOnUnlockRef.current ? 0 : savedScrollYRef.current;
    resetScrollOnUnlockRef.current = false;
    isLockedRef.current = false;

    inner.toggleAttribute("inert", false);
    inner.style.transform = "";
    page.classList.remove("ffm-page-locked");
    gsap.set(page, { clearProps: "transform,borderRadius,transformPerspective" });

    document.documentElement.classList.remove("ffm-scroll-locked");
    document.body.classList.remove("ffm-scroll-locked");

    window.scrollTo({ top: targetScrollY, left: 0, behavior: "auto" });
    if (lenis) {
      lenis.start();
      lenis.scrollTo(targetScrollY, { immediate: true });
    }
    ScrollTrigger.refresh();
  }, [lenis]);

  // Set up scoped GSAP context on mount and revert cleanly on unmount.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const c = gsap.context(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const menuEl = menuRef.current;
      if (defaultOpen) {
        lockViewportSheet();
        const drop = computeFoldDropPercent(menuEl);
        if (menuEl) {
          menuEl.style.setProperty("--ffm-menu-h", `${drop}%`);
          gsap.set(menuEl, { visibility: "visible" });
        }
        gsap.set(".ffm-page", { ...foldPose(reduced, drop), transformPerspective: 1400 });
        gsap.set(".ffm-edge", { opacity: 1 });
        gsap.set(".ffm-li", { opacity: 1, y: 0 });
      } else {
        if (menuEl) {
          gsap.set(menuEl, { visibility: "hidden" });
        }
        gsap.set(".ffm-li", { opacity: 0, y: reduced ? 0 : 14 });
        gsap.set(".ffm-edge", { opacity: 0 });
      }
    }, el);

    ctxRef.current = c;

    return () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
      unlockViewportSheet();
      c.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [links.length]);

  // Keep dynamic mobile fold height synced if the viewport resizes while open.
  React.useEffect(() => {
    if (!open) return;

    const onResize = () => {
      const page = pageRef.current;
      const menu = menuRef.current;
      if (!page || !menu || !openRef.current) return;
      const reduced =
        reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const drop = computeFoldDropPercent(menu);
      menu.style.setProperty("--ffm-menu-h", `${drop}%`);
      gsap.set(page, { ...foldPose(reduced, drop), transformPerspective: 1400 });
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open, reducedMotion]);

  // Close gracefully if the user navigates via browser back/forward while open.
  const prevPathnameRef = React.useRef(pathname);
  React.useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (openRef.current) {
        resetScrollOnUnlockRef.current = true;
        savedScrollYRef.current = 0;
        if (pageInnerRef.current) {
          pageInnerRef.current.style.transform = "";
        }
        setOpenState(false);
      }
    }
  }, [pathname, setOpenState]);

  // Keep the floating top bar inert while staged behind the cinematic introduction.
  React.useEffect(() => {
    headerRef.current?.toggleAttribute("inert", !headerVisible);
  }, [headerVisible]);

  // Run open and close GSAP animations cleanly, safely handling rapid repeated toggling.
  React.useEffect(() => {
    const menuEl = menuRef.current;
    const pageEl = pageRef.current;
    const edgeEl = edgeRef.current;
    const rootEl = rootRef.current;

    menuEl?.toggleAttribute("inert", !open);

    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    const c = ctxRef.current;
    if (!c || !pageEl || !edgeEl || !rootEl) return;

    const items = Array.from(rootEl.querySelectorAll<HTMLElement>(".ffm-li"));

    c.add(() => {
      const reduced =
        reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const T = foldTiming(reduced);
      const stagger = linkStagger(links.length);

      timelineRef.current?.kill();
      gsap.killTweensOf([pageEl, edgeEl, ...items]);

      if (open) {
        lockViewportSheet();
        const drop = computeFoldDropPercent(menuEl);
        if (menuEl) {
          menuEl.style.setProperty("--ffm-menu-h", `${drop}%`);
          gsap.set(menuEl, { visibility: "visible" });
        }

        const tl = gsap.timeline();
        // Ease-out from the first frame: the page moves immediately when clicked.
        tl.to(
          pageEl,
          {
            ...foldPose(reduced, drop),
            transformPerspective: 1400,
            duration: T.open,
            ease: "power3.out",
          },
          0
        )
          .to(
            edgeEl,
            {
              opacity: 1,
              duration: T.open,
              ease: "power1.out",
            },
            0
          )
          .fromTo(
            items,
            { opacity: 0, y: reduced ? 0 : 14 },
            {
              opacity: 1,
              y: 0,
              duration: T.linkIn,
              ease: "power2.out",
              stagger,
            },
            T.linksAt
          );

        timelineRef.current = tl;
      } else {
        const tl = gsap.timeline({
          onComplete: () => {
            if (!openRef.current) {
              gsap.set(items, { y: reduced ? 0 : 14, opacity: 0 });
              if (menuEl) {
                gsap.set(menuEl, { visibility: "hidden" });
              }
              unlockViewportSheet();
            }
          },
        });

        // Pull links out first, then restore the webpage to its full position.
        tl.to(
          items,
          {
            opacity: 0,
            y: reduced ? 0 : -8,
            duration: T.linkOut,
            ease: "power1.in",
            stagger: { each: stagger * 0.6, from: "end" },
          },
          0
        )
          .to(
            pageEl,
            {
              yPercent: 0,
              scale: 1,
              rotationX: 0,
              borderRadius: 0,
              duration: T.close,
              ease: "power2.in",
            },
            T.closeAt
          )
          .to(
            edgeEl,
            {
              opacity: 0,
              duration: T.close,
              ease: "power1.in",
            },
            T.closeAt
          );

        timelineRef.current = tl;
      }
    });

    if (open && byKeyRef.current) {
      const firstLink = menuEl?.querySelector<HTMLElement>("a");
      const timer = window.setTimeout(() => {
        firstLink?.focus({ preventScroll: true });
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, [open, links.length, reducedMotion, lockViewportSheet, unlockViewportSheet]);

  // Escape key & accessible keyboard focus trap while open.
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpenState(false);
        btnRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const focusables: HTMLElement[] = [];
        const brandLink = brandWrapRef.current?.querySelector<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (brandLink) focusables.push(brandLink);
        if (btnRef.current) focusables.push(btnRef.current);
        if (menuRef.current) {
          focusables.push(
            ...Array.from(
              menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
            )
          );
        }

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || active === first || !focusables.includes(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !focusables.includes(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpenState]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    link: FoldLink,
    index: number
  ) => {
    event.preventDefault();
    onNavigate?.(link, index);

    if (link.href) {
      const isDifferentRoute = link.href !== pathname;
      if (isDifferentRoute) {
        resetScrollOnUnlockRef.current = true;
        savedScrollYRef.current = 0;
        if (pageInnerRef.current) {
          pageInnerRef.current.style.transform = "";
        }
        navigate(link.href);
      }
    }

    setOpenState(false);
  };

  const handleBrandClick = () => {
    if (!open) return;
    if (pathname !== "/") {
      resetScrollOnUnlockRef.current = true;
      savedScrollYRef.current = 0;
      if (pageInnerRef.current) {
        pageInnerRef.current.style.transform = "";
      }
    }
    setOpenState(false);
  };

  const isRouteActive = (href?: string): boolean => {
    if (!href) return false;
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div
      ref={rootRef}
      className={"ffm-root" + (className ? " " + className : "")}
      style={{
        minHeight: height,
        ["--ffm-accent" as string]: accent,
      }}
      data-open={open ? "" : undefined}
    >
      {/* Revealed navigation backdrop behind the folded webpage */}
      <nav
        ref={menuRef}
        id={menuId}
        className="ffm-menu"
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <ul className="ffm-links">
          {links.map((link, i) => {
            const active = isRouteActive(link.href);
            return (
              <li key={link.label + i} className="ffm-li">
                {link.href ? (
                  <Link
                    to={link.href}
                    className={`ffm-link ffm-serif${active ? " ffm-link-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => handleLinkClick(e, link, i)}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href="#"
                    className="ffm-link ffm-serif"
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => handleLinkClick(e, link, i)}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* The actual current webpage, folded down into a 3D rounded sheet when open */}
      <div
        ref={pageRef}
        className="ffm-page"
        aria-hidden={open || undefined}
      >
        <div ref={pageInnerRef} className="ffm-page-inner">
          {children}
        </div>
        {open && (
          <div
            className="ffm-page-scrim"
            aria-hidden="true"
            onClick={() => setOpenState(false)}
          />
        )}
        <div ref={edgeRef} className="ffm-edge" aria-hidden="true" />
      </div>

      {/* Minimal floating top bar (brand left, circular Menu/Close trigger right) */}
      <header
        ref={headerRef}
        className="ffm-bar"
        data-hidden={headerVisible ? undefined : ""}
      >
        <div
          ref={brandWrapRef}
          className="ffm-brand"
          onClick={handleBrandClick}
        >
          {brand}
        </div>

        <button
          ref={btnRef}
          type="button"
          className="ffm-btn"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          tabIndex={headerVisible ? 0 : -1}
          onClick={(e) => {
            if (!headerVisible) return;
            byKeyRef.current = e.detail === 0;
            setOpenState(!open);
          }}
        >
          <span className="ffm-btnlabel" aria-hidden="true">
            <span>Menu</span>
            <span>Close</span>
          </span>
          <span className="ffm-burger" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </header>
    </div>
  );
}
