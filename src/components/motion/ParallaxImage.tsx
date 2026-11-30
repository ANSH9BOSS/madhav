import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

export interface ParallaxImageProps {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly aspectClassName?: string;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly parallaxRange?: number;
  readonly loading?: "lazy" | "eager";
  readonly cursor?: "view" | "explore";
}

export function ParallaxImage({
  src,
  alt,
  width,
  height,
  aspectClassName = "aspect-[16/9]",
  className = "",
  imgClassName = "object-cover object-center",
  parallaxRange = 6,
  loading = "lazy",
  cursor,
}: ParallaxImageProps) {
  const { reducedMotion } = useMotion();
  const [failed, setFailed] = useState(false);

  const maskRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const maskEl = maskRef.current;
    const imgEl = imgRef.current;
    if (!maskEl || !imgEl) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(maskEl, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(imgEl, { scale: 1, yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        maskEl,
        { clipPath: "inset(12% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: MOTION_CONFIG.duration.slow,
          ease: MOTION_CONFIG.ease.editorial,
          scrollTrigger: {
            trigger: maskEl,
            start: MOTION_CONFIG.trigger.start,
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgEl,
        { scale: 1.12, yPercent: -parallaxRange },
        {
          scale: 1.04,
          yPercent: parallaxRange,
          ease: "none",
          scrollTrigger: {
            trigger: maskEl,
            start: MOTION_CONFIG.trigger.scrubStart,
            end: MOTION_CONFIG.trigger.scrubEnd,
            scrub: true,
          },
        }
      );
    }, maskEl);

    return () => ctx.revert();
  }, [parallaxRange, reducedMotion]);

  return (
    <div
      ref={maskRef}
      data-cursor={cursor}
      className={`group relative w-full overflow-hidden bg-surface-low ${aspectClassName} ${className}`.trim()}
    >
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
          className={`h-full w-full will-change-transform ${imgClassName}`.trim()}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-surface text-xs tracking-[0.14em] uppercase text-ink-faint">
          {alt}
        </div>
      )}
    </div>
  );
}
