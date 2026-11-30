import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { getResponsiveDuration, MOTION_CONFIG } from "@/animations/motionConfig";
import { useMotion } from "./MotionProvider";

export type RevealTextMode = "lines" | "words" | "chars" | "scrub-words";

export interface RevealTextProps {
  /** Text string (or explicit array of lines for intentional breaks). */
  readonly text: string | readonly string[];
  readonly as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  readonly mode?: RevealTextMode;
  readonly trigger?: "scroll" | "mount";
  readonly delay?: number;
  readonly duration?: number;
  readonly className?: string;
  readonly italicIndices?: readonly number[];
  readonly id?: string;
}

export function RevealText({
  text,
  as: Tag = "p",
  mode = "words",
  trigger = "scroll",
  delay = 0,
  duration,
  className = "",
  italicIndices,
  id,
}: RevealTextProps) {
  const { reducedMotion } = useMotion();
  const rootRef = useRef<HTMLElement | null>(null);

  const lines = useMemo(
    () => (Array.isArray(text) ? text : [text]),
    [text]
  );
  const fullLabel = useMemo(() => lines.join(" "), [lines]);

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const units = Array.from(rootEl.querySelectorAll<HTMLElement>(".rt-unit"));
    if (units.length === 0) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(units, { opacity: 1, yPercent: 0, clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      if (mode === "scrub-words") {
        gsap.fromTo(
          units,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: rootEl,
              start: "top 84%",
              end: "bottom 48%",
              scrub: 0.45,
            },
          }
        );
        return;
      }

      const stagger =
        mode === "chars"
          ? MOTION_CONFIG.stagger.char
          : mode === "words"
            ? MOTION_CONFIG.stagger.word
            : MOTION_CONFIG.stagger.line;

      const dur = getResponsiveDuration(
        duration ??
          (mode === "chars"
            ? 0.65
            : mode === "words"
              ? 0.72
              : 0.88)
      );

      gsap.fromTo(
        units,
        { yPercent: 122, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: dur,
          delay,
          stagger,
          ease: MOTION_CONFIG.ease.display,
          scrollTrigger:
            trigger === "scroll"
              ? {
                  trigger: rootEl,
                  start: MOTION_CONFIG.trigger.textStart,
                  once: true,
                }
              : undefined,
        }
      );
    }, rootEl);

    return () => ctx.revert();
  }, [delay, duration, mode, reducedMotion, trigger, fullLabel]);

  const setRef = (node: HTMLElement | null) => {
    rootRef.current = node;
  };

  if (mode === "lines") {
    return (
      <Tag id={id} ref={setRef} className={className} aria-label={fullLabel}>
        {lines.map((line, index) => {
          const isItalic = italicIndices?.includes(index);
          return (
            <span key={`${line}-${index}`} className="rt-mask-block" aria-hidden="true">
              <span className={`rt-unit block${isItalic ? " italic text-primary font-normal" : ""}`}>
                {line}
              </span>
            </span>
          );
        })}
      </Tag>
    );
  }

  if (mode === "chars") {
    const words = fullLabel.split(" ");
    return (
      <Tag id={id} ref={setRef} className={className} aria-label={fullLabel}>
        {words.map((word, wIdx) => (
          <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap" aria-hidden="true">
            {Array.from(word).map((char, cIdx) => (
              <span key={`${char}-${cIdx}`} className="rt-mask-inline">
                <span className="rt-unit inline-block">{char}</span>
              </span>
            ))}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </Tag>
    );
  }

  // "words" or "scrub-words"
  const words = fullLabel.split(" ");
  return (
    <Tag id={id} ref={setRef} className={className} aria-label={fullLabel}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className={mode === "scrub-words" ? "inline-block" : "rt-mask-inline"}
          aria-hidden="true"
        >
          <span className="rt-unit inline-block">
            {word}
            {wIdx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
