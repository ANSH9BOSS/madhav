import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

export interface SectionRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly stagger?: number;
  readonly y?: number;
  readonly start?: string;
}

/**
 * Staggers `[data-reveal]` items inside a container once upon entering the viewport.
 */
export function SectionReveal({
  children,
  className = "",
  stagger = MOTION_CONFIG.stagger.item,
  y = 24,
  start = MOTION_CONFIG.trigger.start,
}: SectionRevealProps) {
  const { reducedMotion } = useMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const items = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const targets = items.length > 0 ? items : [el];

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_CONFIG.duration.base,
          stagger,
          ease: MOTION_CONFIG.ease.editorial,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, stagger, start, y]);

  return (
    <div ref={hostRef} className={className}>
      {children}
    </div>
  );
}
