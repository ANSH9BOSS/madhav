import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "@/animations/gsap";
import { BRAND_MEDIA } from "@/assets/media";
import { BUSINESS_INFO } from "@/content/business";
import { useLenis } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  ESSENTIAL_ABOVE_THE_FOLD_IMAGES,
  preloadEssentialAssets,
} from "@/utils/preloadAssets";

export interface CinematicIntroProps {
  /** Controls whether the intro sequence should play. */
  readonly active: boolean;
  /** Fired the moment the curtain begins lifting so navigation and hero can enter smoothly. */
  readonly onRevealStart?: () => void;
  /** Fired once the curtain has fully lifted and scroll is restored. */
  readonly onComplete: () => void;
  /** Optional custom list of essential image paths to preload. */
  readonly preloadImages?: readonly string[];
  /** Absolute failsafe timeout in milliseconds so visitors are never trapped. */
  readonly maxDurationMs?: number;
}

const BRAND_WORDS = BUSINESS_INFO.name.split(" ");

export function CinematicIntro({
  active,
  onRevealStart,
  onComplete,
  preloadImages = ESSENTIAL_ABOVE_THE_FOLD_IMAGES,
  maxDurationMs = 5500,
}: CinematicIntroProps) {
  const lenis = useLenis();
  const reducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const lightRef = useRef<HTMLDivElement | null>(null);
  const compositionRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const skipRef = useRef<HTMLButtonElement | null>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const assetsReadyRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const completedRef = useRef(false);
  const scrollLockedRef = useRef(false);

  const onRevealStartRef = useRef(onRevealStart);
  onRevealStartRef.current = onRevealStart;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const unlockScroll = useCallback(() => {
    if (!scrollLockedRef.current) return;
    scrollLockedRef.current = false;

    document.documentElement.classList.remove("ci-scroll-locked");
    document.body.classList.remove("ci-scroll-locked");

    if (!document.body.classList.contains("ffm-scroll-locked")) {
      lenisRef.current?.start();
    }
    ScrollTrigger.refresh();
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    if (!revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      onRevealStartRef.current?.();
    }

    timelineRef.current?.kill();
    timelineRef.current = null;
    unlockScroll();
    onCompleteRef.current();
  }, [unlockScroll]);

  const triggerRevealStart = useCallback(() => {
    if (revealTriggeredRef.current) return;
    revealTriggeredRef.current = true;
    setExiting(true);
    onRevealStartRef.current?.();
  }, []);

  const handleSkip = useCallback(() => {
    if (completedRef.current || revealTriggeredRef.current || !rootRef.current) return;

    const rootEl = rootRef.current;
    const compEl = compositionRef.current;
    const skipEl = skipRef.current;
    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    timelineRef.current?.kill();
    gsap.killTweensOf([rootEl, compEl, skipEl]);

    triggerRevealStart();

    if (reduced) {
      const tl = gsap.timeline({ onComplete: finishIntro });
      tl.to(rootEl, { opacity: 0, duration: 0.24, ease: "power2.out" }, 0);
      timelineRef.current = tl;
      return;
    }

    const tl = gsap.timeline({ onComplete: finishIntro });
    if (skipEl) {
      tl.to(skipEl, { opacity: 0, duration: 0.16, ease: "power1.in" }, 0);
    }
    if (compEl) {
      tl.to(compEl, { opacity: 0, y: -20, duration: 0.22, ease: "power2.in" }, 0);
    }
    tl.to(
      rootEl,
      {
        yPercent: -100,
        duration: 0.44,
        ease: "power3.inOut",
      },
      0.04
    );
    timelineRef.current = tl;
  }, [finishIntro, reducedMotion, triggerRevealStart]);

  // Keep Lenis paused if it initializes asynchronously while the intro is active.
  useEffect(() => {
    if (active && scrollLockedRef.current && lenis) {
      lenis.stop();
    }
  }, [active, lenis]);

  // Lock scroll, preload essential assets, and orchestrate the GSAP film-studio timeline.
  useEffect(() => {
    if (!active) return;

    const rootEl = rootRef.current;
    const lightEl = lightRef.current;
    const compEl = compositionRef.current;
    const logoEl = logoRef.current;
    const ruleEl = ruleRef.current;
    const taglineEl = taglineRef.current;
    const skipEl = skipRef.current;

    if (!rootEl || !lightEl || !compEl || !logoEl || !ruleEl || !taglineEl) {
      finishIntro();
      return;
    }

    scrollLockedRef.current = true;
    document.documentElement.classList.add("ci-scroll-locked");
    document.body.classList.add("ci-scroll-locked");
    lenisRef.current?.stop();

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const wordEls = Array.from(rootEl.querySelectorAll<HTMLElement>(".ci-word"));

    let cancelled = false;
    let holdWaitTimer: number | null = null;
    let curtainStarted = false;

    const startCurtainLift = () => {
      if (cancelled || curtainStarted || completedRef.current || revealTriggeredRef.current) return;
      curtainStarted = true;

      triggerRevealStart();

      if (reduced) {
        const exitTl = gsap.timeline({ onComplete: finishIntro });
        exitTl.to(rootEl, { opacity: 0, duration: 0.32, ease: "power2.out" }, 0);
        timelineRef.current = exitTl;
        return;
      }

      const exitTl = gsap.timeline({ onComplete: finishIntro });
      if (skipEl) {
        exitTl.to(skipEl, { opacity: 0, duration: 0.2, ease: "power1.in" }, 0);
      }
      exitTl
        .to(
          compEl,
          {
            opacity: 0,
            y: -26,
            duration: 0.36,
            ease: "power2.in",
          },
          0
        )
        .to(
          rootEl,
          {
            yPercent: -100,
            duration: 0.78,
            ease: "power4.inOut",
          },
          0.04
        );

      timelineRef.current = exitTl;
    };

    const requestCurtainLift = () => {
      if (cancelled || curtainStarted || completedRef.current) return;
      if (assetsReadyRef.current) {
        startCurtainLift();
        return;
      }
      // Wait briefly if essential assets are still settling (hard-capped by preloader timeout).
      holdWaitTimer = window.setInterval(() => {
        if (assetsReadyRef.current || cancelled) {
          if (holdWaitTimer !== null) {
            window.clearInterval(holdWaitTimer);
            holdWaitTimer = null;
          }
          startCurtainLift();
        }
      }, 60);
    };

    preloadEssentialAssets(preloadImages, 1800).then(() => {
      assetsReadyRef.current = true;
    });

    // Hard watchdog guarantee so visitors can never be stuck under any circumstance.
    const watchdogTimer = window.setTimeout(() => {
      assetsReadyRef.current = true;
      if (!curtainStarted && !revealTriggeredRef.current) {
        startCurtainLift();
      } else {
        finishIntro();
      }
    }, maxDurationMs);

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([lightEl, logoEl, ...wordEls, ruleEl, taglineEl], { opacity: 0 });
        if (skipEl) gsap.set(skipEl, { opacity: 0 });

        const tl = gsap.timeline({
          onComplete: requestCurtainLift,
        });
        tl.to([lightEl, logoEl, ...wordEls, ruleEl, taglineEl], {
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
        });
        if (skipEl) {
          tl.to(skipEl, { opacity: 1, duration: 0.2 }, 0.1);
        }
        tl.to({}, { duration: 0.45 });
        timelineRef.current = tl;
        return;
      }

      // 1. Initial completely dark frame
      gsap.set(lightEl, { opacity: 0, scale: 0.9 });
      gsap.set(logoEl, { opacity: 0, scale: 0.88, y: 12 });
      gsap.set(wordEls, { yPercent: 115, opacity: 0 });
      gsap.set(ruleEl, { scaleX: 0, opacity: 0 });
      gsap.set(taglineEl, { opacity: 0, letterSpacing: "0.38em", y: 6 });
      if (skipEl) {
        gsap.set(skipEl, { opacity: 0, y: 6 });
      }

      const tl = gsap.timeline({
        onComplete: requestCurtainLift,
      });

      // 2. Subtle cinematic studio key-light reveal
      tl.to(
        lightEl,
        {
          opacity: 1,
          scale: 1,
          duration: 0.92,
          ease: "power2.out",
        },
        0.12
      )
        // 3. Original Madhav Creatix logo — smooth opacity and scale
        .to(
          logoEl,
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
          },
          0.34
        )
        // 4. Masked editorial serif brand name reveal
        .to(
          wordEls,
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: "power4.out",
          },
          0.62
        )
        // Architectural hairline anchor
        .to(
          ruleEl,
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.54,
            ease: "power3.out",
          },
          1.06
        )
        // 5. Tagline reveal with subtle letter-spacing contraction and opacity
        .to(
          taglineEl,
          {
            opacity: 1,
            letterSpacing: "0.22em",
            y: 0,
            duration: 0.72,
            ease: "power2.out",
          },
          1.16
        )
        // 6. Composed brief hold before curtain lift (~2.30s mark -> ~3.08s total with 0.78s lift)
        .to({}, { duration: 0.42 });

      if (skipEl) {
        // Quiet skip trigger appears discreetly without blocking the opening beats
        tl.to(
          skipEl,
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
          },
          0.48
        );
      }

      timelineRef.current = tl;
    }, rootEl);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleSkip();
        return;
      }

      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "PageDown" ||
        event.key === "PageUp" ||
        event.key === "Home" ||
        event.key === "End" ||
        (event.key === " " && document.activeElement !== skipEl)
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(watchdogTimer);
      if (holdWaitTimer !== null) {
        window.clearInterval(holdWaitTimer);
      }
      timelineRef.current?.kill();
      timelineRef.current = null;
      ctx.revert();
      unlockScroll();
    };
  }, [active, finishIntro, handleSkip, maxDurationMs, preloadImages, reducedMotion, triggerRevealStart, unlockScroll]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      className={`ci-stage${exiting ? " ci-stage-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${BUSINESS_INFO.name} — ${BUSINESS_INFO.tagline}`}
    >
      {/* Subtle studio overhead key-light */}
      <div ref={lightRef} className="ci-light" aria-hidden="true" />

      {/* Center studio title card */}
      <div ref={compositionRef} className="ci-center">
        <div ref={logoRef} className="ci-logo-wrap">
          <img
            src={BRAND_MEDIA.logo.src}
            alt={BRAND_MEDIA.logo.alt}
            width={BRAND_MEDIA.logo.width}
            height={BRAND_MEDIA.logo.height}
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="ci-logo"
          />
        </div>

        <div className="ci-title" aria-label={BUSINESS_INFO.name}>
          {BRAND_WORDS.map((word, index) => (
            <span key={word + index} className="ci-word-mask">
              <span className="ci-word">{word}</span>
            </span>
          ))}
        </div>

        <div ref={ruleRef} className="ci-rule" aria-hidden="true" />

        <p ref={taglineRef} className="ci-tagline">
          {BUSINESS_INFO.tagline}
        </p>
      </div>

      {/* Discreet skip action */}
      <button
        ref={skipRef}
        type="button"
        className="ci-skip"
        onClick={handleSkip}
        aria-label="Skip brand introduction"
        aria-keyshortcuts="Escape"
      >
        <span>Skip</span>
        <span className="ci-skip-line" aria-hidden="true" />
      </button>

      {/* Weighted bottom edge of the rising curtain */}
      <div className="ci-curtain-edge" aria-hidden="true" />
    </div>
  );
}
