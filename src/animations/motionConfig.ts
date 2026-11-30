export const MOTION_CONFIG = {
  ease: {
    editorial: "power3.out",
    display: "power4.out",
    smooth: "power2.out",
    curtain: "power4.inOut",
    exit: "power2.in",
    scrub: "none",
  },
  duration: {
    instant: 0.16,
    fast: 0.28,
    base: 0.72,
    slow: 1.05,
    curtain: 0.44,
  },
  stagger: {
    char: 0.018,
    word: 0.045,
    line: 0.11,
    item: 0.085,
  },
  trigger: {
    start: "top 84%",
    textStart: "top 86%",
    scrubStart: "top bottom",
    scrubEnd: "bottom top",
  },
} as const;

export function isFinePointerDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function isCompactViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
}

export function getResponsiveDuration(baseDuration: number): number {
  if (isCompactViewport()) {
    return Math.max(0.24, baseDuration * 0.82);
  }
  return baseDuration;
}
