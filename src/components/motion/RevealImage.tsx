import { useEffect, useId, useRef, useState } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

export type RevealImageMode = "curtain-up" | "curtain-left" | "curtain-right" | "svg-clip";

export interface RevealImageProps {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly aspectClassName?: string;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly mode?: RevealImageMode;
  readonly hoverScale?: boolean;
  readonly loading?: "lazy" | "eager";
  readonly cursor?: "view" | "explore";
}

export function RevealImage({
  src,
  alt,
  width,
  height,
  aspectClassName = "aspect-[16/9]",
  className = "",
  imgClassName = "object-cover object-center",
  mode = "curtain-up",
  hoverScale = true,
  loading = "lazy",
  cursor,
}: RevealImageProps) {
  const { reducedMotion } = useMotion();
  const [failed, setFailed] = useState(false);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const clipRectRef = useRef<SVGRectElement | null>(null);
  const clipId = useId().replace(/:/g, "");

  useEffect(() => {
    const frameEl = frameRef.current;
    const imgEl = imgRef.current;
    const clipRectEl = clipRectRef.current;
    if (!frameEl || !imgEl) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(frameEl, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(imgEl, { scale: 1 });
      if (clipRectEl) {
        gsap.set(clipRectEl, { attr: { y: 0, height: 1 } });
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (mode === "svg-clip" && clipRectEl) {
        gsap.fromTo(
          clipRectEl,
          { attr: { y: 1, height: 0 } },
          {
            attr: { y: 0, height: 1 },
            duration: MOTION_CONFIG.duration.slow,
            ease: MOTION_CONFIG.ease.editorial,
            scrollTrigger: {
              trigger: frameEl,
              start: MOTION_CONFIG.trigger.start,
              once: true,
            },
          }
        );
      } else {
        const startClip =
          mode === "curtain-left"
            ? "inset(0% 100% 0% 0%)"
            : mode === "curtain-right"
              ? "inset(0% 0% 0% 100%)"
              : "inset(14% 0% 0% 0%)";

        gsap.fromTo(
          frameEl,
          { clipPath: startClip },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: MOTION_CONFIG.duration.slow,
            ease: MOTION_CONFIG.ease.editorial,
            scrollTrigger: {
              trigger: frameEl,
              start: MOTION_CONFIG.trigger.start,
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        imgEl,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.2,
          ease: MOTION_CONFIG.ease.editorial,
          scrollTrigger: {
            trigger: frameEl,
            start: MOTION_CONFIG.trigger.start,
            once: true,
          },
        }
      );
    }, frameEl);

    return () => ctx.revert();
  }, [mode, reducedMotion]);

  return (
    <div
      ref={frameRef}
      data-cursor={cursor}
      className={`group relative w-full overflow-hidden bg-surface-low ${aspectClassName} ${className}`.trim()}
      style={mode === "svg-clip" ? { clipPath: `url(#${clipId})` } : undefined}
    >
      {mode === "svg-clip" && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <rect ref={clipRectRef} x="0" y="0" width="1" height="1" />
            </clipPath>
          </defs>
        </svg>
      )}

      {!failed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full will-change-transform ${imgClassName} ${
            hoverScale ? "transition-transform duration-700 ease-out group-hover:scale-[1.035]" : ""
          }`.trim()}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface text-xs tracking-[0.14em] uppercase text-ink-faint">
          {alt}
        </div>
      )}
    </div>
  );
}
