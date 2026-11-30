import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useMotion } from "./MotionProvider";

export interface AnimatedSVGProps {
  readonly children: (active: boolean) => ReactNode;
  readonly className?: string;
}

/**
 * Container that pauses SVG animations when off-screen (IntersectionObserver),
 * when the browser tab is inactive, or when prefers-reduced-motion is active.
 */
export function AnimatedSVG({ children, className = "" }: AnimatedSVGProps) {
  const { reducedMotion, tabActive } = useMotion();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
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
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isRunning = inView && tabActive && !reducedMotion;

  return (
    <div ref={hostRef} className={className}>
      {children(isRunning)}
    </div>
  );
}

export interface CircularStudioEmblemProps {
  readonly className?: string;
  readonly label?: string;
}

/**
 * Bespoke Madhav Creatix circular orbital emblem with rotating SVG textPath
 * and central studio aperture mark. Automatically pauses when offscreen or hidden.
 */
export function CircularStudioEmblem({
  className = "",
  label = "THE DIGITAL GROWTH STUDIO · MOTIHARI · ",
}: CircularStudioEmblemProps) {
  const pathId = useId().replace(/:/g, "");

  return (
    <AnimatedSVG className={`inline-block ${className}`.trim()}>
      {(isRunning) => (
        <svg
          viewBox="0 0 180 180"
          className="h-full w-full select-none"
          aria-hidden="true"
        >
          <defs>
            <path
              id={pathId}
              d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
            />
          </defs>

          {/* Outer hairline ring */}
          <circle
            cx="90"
            cy="90"
            r="84"
            fill="none"
            stroke="rgba(246, 212, 117, 0.16)"
            strokeWidth="1"
          />

          {/* Rotating typographic ring */}
          <g
            className="mc-emblem-spin"
            style={{ animationPlayState: isRunning ? "running" : "paused" }}
          >
            <text
              fill="#f6d475"
              fontSize="10.2"
              fontWeight="500"
              letterSpacing="0.22em"
              style={{ fontFamily: "var(--font-sans)", textTransform: "uppercase" }}
            >
              <textPath href={`#${pathId}`} startOffset="0%">
                {label}
              </textPath>
            </text>
          </g>

          {/* Inner viewfinder crosshair */}
          <circle
            cx="90"
            cy="90"
            r="36"
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
          />
          <line
            x1="90"
            y1="72"
            x2="90"
            y2="108"
            stroke="#f6d475"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <line
            x1="72"
            y1="90"
            x2="108"
            y2="90"
            stroke="#f6d475"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <circle cx="90" cy="90" r="3" fill="#f6d475" />
        </svg>
      )}
    </AnimatedSVG>
  );
}
