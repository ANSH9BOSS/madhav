import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

export interface SVGPathDrawProps {
  readonly viewBox: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly trigger?: "once" | "scrub" | "mount";
  readonly duration?: number;
  readonly stagger?: number;
  readonly delay?: number;
  readonly start?: string;
  readonly end?: string;
  readonly ariaLabel?: string;
}

type DrawableSVGElement =
  | SVGPathElement
  | SVGLineElement
  | SVGCircleElement
  | SVGRectElement
  | SVGPolylineElement;

export function SVGPathDraw({
  viewBox,
  children,
  className = "",
  trigger = "once",
  duration = 1.15,
  stagger = 0.12,
  delay = 0,
  start = MOTION_CONFIG.trigger.start,
  end = "bottom 55%",
  ariaLabel,
}: SVGPathDrawProps) {
  const { reducedMotion } = useMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const shapes = Array.from(
      svgEl.querySelectorAll<DrawableSVGElement>("path, line, circle, rect, polyline")
    );
    if (shapes.length === 0) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lengths = shapes.map((shape) => {
      try {
        return Math.max(1, shape.getTotalLength());
      } catch {
        return 120;
      }
    });

    if (reduced) {
      shapes.forEach((shape) => {
        gsap.set(shape, { strokeDasharray: "none", strokeDashoffset: 0, opacity: 1 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      shapes.forEach((shape, i) => {
        const len = lengths[i];
        gsap.set(shape, {
          strokeDasharray: len,
          strokeDashoffset: len,
          opacity: 1,
        });
      });

      if (trigger === "scrub") {
        gsap.to(shapes, {
          strokeDashoffset: 0,
          stagger,
          ease: "none",
          scrollTrigger: {
            trigger: svgEl,
            start: "top 88%",
            end,
            scrub: 0.45,
          },
        });
      } else if (trigger === "mount") {
        gsap.to(shapes, {
          strokeDashoffset: 0,
          duration,
          delay,
          stagger,
          ease: MOTION_CONFIG.ease.editorial,
        });
      } else {
        gsap.to(shapes, {
          strokeDashoffset: 0,
          duration,
          delay,
          stagger,
          ease: MOTION_CONFIG.ease.editorial,
          scrollTrigger: {
            trigger: svgEl,
            start,
            once: true,
          },
        });
      }
    }, svgEl);

    return () => ctx.revert();
  }, [delay, duration, end, reducedMotion, stagger, start, trigger]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      className={className}
      aria-hidden={!ariaLabel || undefined}
      aria-label={ariaLabel}
    >
      {children}
    </svg>
  );
}

export interface SectionSeparatorSVGProps {
  readonly className?: string;
}

/**
 * Architectural gold hairline & central studio reticle that draws smoothly on scroll.
 */
export function SectionSeparatorSVG({ className = "" }: SectionSeparatorSVGProps) {
  return (
    <SVGPathDraw
      viewBox="0 0 1200 24"
      className={`h-6 w-full overflow-visible ${className}`.trim()}
      duration={1.05}
      stagger={0.08}
      start="top 90%"
    >
      <line
        x1="0"
        y1="12"
        x2="582"
        y2="12"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />
      <path
        d="M590 12 L600 4 L610 12 L600 20 Z"
        stroke="#f6d475"
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />
      <line
        x1="618"
        y1="12"
        x2="1200"
        y2="12"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1"
      />
    </SVGPathDraw>
  );
}
