import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION_CONFIG } from "./motionConfig";

let registered = false;

export function ensureGsapRegistered(): void {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(500, 33);
  registered = true;
}

ensureGsapRegistered();

export const MOTION = MOTION_CONFIG;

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
    y = 26,
    duration = MOTION_CONFIG.duration.base,
    delay = 0,
    stagger = 0,
    start = MOTION_CONFIG.trigger.start,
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
      ease: MOTION_CONFIG.ease.editorial,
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

  const {
    yPercent = -10,
    start = MOTION_CONFIG.trigger.scrubStart,
    end = MOTION_CONFIG.trigger.scrubEnd,
  } = options;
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
