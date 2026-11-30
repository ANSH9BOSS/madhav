import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

/**
 * Curated geometric SVG paths with strictly matching 4-segment cubic Bezier structure
 * around center (80, 80) so GSAP interpolates `d` smoothly with zero external plugins.
 */
export const STUDIO_MORPH_SHAPES = {
  apertureCircle:
    "M80,18 C114,18 142,46 142,80 C142,114 114,142 80,142 C46,142 18,114 18,80 C18,46 46,18 80,18 Z",
  editorialFrame:
    "M80,22 C132,22 138,28 138,80 C138,132 132,138 80,138 C28,138 22,132 22,80 C22,28 28,22 80,22 Z",
  viewfinderDiamond:
    "M80,14 C102,42 118,58 146,80 C118,102 102,118 80,146 C58,118 42,102 14,80 C42,58 58,42 80,14 Z",
  organicLens:
    "M80,20 C124,14 148,50 134,84 C122,126 106,144 74,138 C38,132 16,108 24,72 C32,38 50,24 80,20 Z",
} as const;

export interface MorphingSVGProps {
  readonly paths?: readonly string[];
  readonly className?: string;
  readonly strokeColor?: string;
  readonly strokeWidth?: number;
  readonly mode?: "cycle" | "scrub" | "hover";
  readonly intervalSeconds?: number;
}

const DEFAULT_PATHS = [
  STUDIO_MORPH_SHAPES.apertureCircle,
  STUDIO_MORPH_SHAPES.editorialFrame,
  STUDIO_MORPH_SHAPES.viewfinderDiamond,
  STUDIO_MORPH_SHAPES.organicLens,
];

export function MorphingSVG({
  paths = DEFAULT_PATHS,
  className = "",
  strokeColor = "#f6d475",
  strokeWidth = 1.25,
  mode = "cycle",
  intervalSeconds = 2.6,
}: MorphingSVGProps) {
  const { reducedMotion, tabActive } = useMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const svgEl = svgRef.current;
    const pathEl = pathRef.current;
    if (!svgEl || !pathEl || paths.length < 2) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(pathEl, { attr: { d: paths[0] } });
      return;
    }

    if (mode === "scrub") {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: svgEl,
            start: "top 85%",
            end: "bottom 20%",
            scrub: 0.6,
          },
        });
        paths.slice(1).forEach((nextD) => {
          tl.to(pathEl, { attr: { d: nextD }, ease: "none", duration: 1 });
        });
      }, svgEl);
      return () => ctx.revert();
    }

    if (mode === "hover") {
      const enter = () => {
        gsap.to(pathEl, {
          attr: { d: paths[1] },
          duration: 0.65,
          ease: MOTION_CONFIG.ease.editorial,
        });
      };
      const leave = () => {
        gsap.to(pathEl, {
          attr: { d: paths[0] },
          duration: 0.65,
          ease: MOTION_CONFIG.ease.editorial,
        });
      };
      svgEl.addEventListener("pointerenter", enter);
      svgEl.addEventListener("pointerleave", leave);
      return () => {
        svgEl.removeEventListener("pointerenter", enter);
        svgEl.removeEventListener("pointerleave", leave);
      };
    }

    // "cycle" mode — paused automatically when off-screen or tab inactive
    if (!inView || !tabActive) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });
      paths.slice(1).forEach((nextD) => {
        tl.to(pathEl, {
          attr: { d: nextD },
          duration: intervalSeconds * 0.55,
          ease: "power2.inOut",
          delay: intervalSeconds * 0.45,
        });
      });
      tl.to(pathEl, {
        attr: { d: paths[0] },
        duration: intervalSeconds * 0.55,
        ease: "power2.inOut",
        delay: intervalSeconds * 0.45,
      });
    }, svgEl);

    return () => ctx.revert();
  }, [inView, intervalSeconds, mode, paths, reducedMotion, tabActive]);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 160 160"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="80"
        cy="80"
        r="74"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        strokeDasharray="2 6"
      />
      <path
        ref={pathRef}
        d={paths[0]}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx="80" cy="80" r="2.5" fill={strokeColor} />
    </svg>
  );
}
