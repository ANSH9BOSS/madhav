import { useEffect, useRef, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "@/animations/gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

let lastMenuNavigationAt = 0;

/**
 * Coordinates with FolioFoldMenu so route changes initiated inside the menu
 * do not layer a redundant full-screen curtain over Folio Fold's fold close.
 */
export function markFolioMenuNavigation(): void {
  lastMenuNavigationAt = Date.now();
}

export interface PageTransitionProps {
  readonly children: ReactNode;
}

/**
 * Editorial route transition curtain + SVG gold seam.
 * Skips initial mount (never collides with CinematicIntro) and triggers
 * cleanly on in-page route changes.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();
  const { reducedMotion } = useMotion();

  const curtainRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<SVGLineElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const prevPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (prevPathRef.current === null) {
      prevPathRef.current = pathname;
      return;
    }
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const curtain = curtainRef.current;
    const line = lineRef.current;
    const content = contentRef.current;

    const fromFolioMenu = Date.now() - lastMenuNavigationAt < 900;
    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || fromFolioMenu || !curtain || !content) {
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 420);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(curtain, { autoAlpha: 0, clearProps: "clipPath" });
          gsap.set(content, { clearProps: "opacity,y" });
          ScrollTrigger.refresh();
        },
      });

      gsap.set(curtain, {
        autoAlpha: 1,
        clipPath: "inset(0% 0% 0% 0%)",
      });

      if (line) {
        gsap.set(line, { scaleX: 0, transformOrigin: "left center" });
        tl.to(
          line,
          {
            scaleX: 1,
            duration: 0.24,
            ease: MOTION_CONFIG.ease.editorial,
          },
          0
        );
      }

      tl.to(
        curtain,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: MOTION_CONFIG.duration.curtain,
          ease: MOTION_CONFIG.ease.curtain,
        },
        0.12
      ).fromTo(
        content,
        { opacity: 0.45, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: MOTION_CONFIG.ease.editorial,
        },
        0.14
      );
    });

    return () => ctx.revert();
  }, [pathname, reducedMotion]);

  return (
    <>
      <div ref={contentRef} className="w-full">
        {children}
      </div>

      <div ref={curtainRef} className="mc-page-curtain" aria-hidden="true">
        <svg className="mc-page-curtain-seam" viewBox="0 0 1200 2" preserveAspectRatio="none">
          <line
            ref={lineRef}
            x1="0"
            y1="1"
            x2="1200"
            y2="1"
            stroke="#f6d475"
            strokeWidth="2"
          />
        </svg>
      </div>
    </>
  );
}
