import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function ensureGsapRegistered(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

ensureGsapRegistered();

export const MOTION = {
  ease: {
    editorial: "power3.out",
    smooth: "power2.out",
    exit: "power2.in",
  },
  duration: {
    fast: 0.22,
    base: 0.65,
    slow: 0.95,
  },
  stagger: {
    tight: 0.06,
    base: 0.1,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface RevealOptions {
  readonly y?: number;
  readonly duration?: number;
  readonly delay?: number;
  readonly stagger?: number;
  readonly start?: string;
}

export function createRevealAnimation(
  target: gsap.TweenTarget,
  options: RevealOptions = {}
): gsap.core.Tween | null {
  if (prefersReducedMotion()) {
    gsap.set(target, { opacity: 1, y: 0, clearProps: "transform" });
    return null;
  }

  const {
    y = 28,
    duration = MOTION.duration.base,
    delay = 0,
    stagger = 0,
    start = "top 85%",
  } = options;

  const triggerElement =
    Array.isArray(target) ? (target[0] as Element | undefined) : (target as Element);

  return gsap.fromTo(
    target,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      delay,
      stagger,
      ease: MOTION.ease.editorial,
      clearProps: "transform",
      scrollTrigger: triggerElement
        ? {
            trigger: triggerElement,
            start,
            once: true,
          }
        : undefined,
    }
  );
}

export interface ParallaxOptions {
  readonly yPercent?: number;
  readonly start?: string;
  readonly end?: string;
}

export function createParallaxAnimation(
  target: gsap.TweenTarget,
  options: ParallaxOptions = {}
): gsap.core.Tween | null {
  if (prefersReducedMotion()) return null;

  const { yPercent = -10, start = "top bottom", end = "bottom top" } = options;
  const triggerElement =
    Array.isArray(target) ? (target[0] as Element | undefined) : (target as Element);

  return gsap.to(target, {
    yPercent,
    ease: "none",
    scrollTrigger: triggerElement
      ? {
          trigger: triggerElement,
          start,
          end,
          scrub: true,
        }
      : undefined,
  });
}

export { gsap, ScrollTrigger };
