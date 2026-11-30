import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { BRAND_MEDIA } from "@/assets/media";
import { Container } from "@/components/Container";
import { ROUTES } from "@/config/routes";
import { BUSINESS_INFO } from "@/content/business";
import { useIntroState } from "@/hooks/useIntroState";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HeroHeadlineLine {
  readonly text: string;
  readonly italic?: boolean;
}

const HEADLINE_LINES: readonly HeroHeadlineLine[] = [
  { text: "Making brands" },
  { text: "impossible", italic: true },
  { text: "to ignore." },
];

export function HeroSection() {
  const { introRevealing } = useIntroState();
  const reducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollLayerRef = useRef<HTMLDivElement | null>(null);
  const parallaxLayerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const scrollScrimRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const kickerRef = useRef<HTMLParagraphElement | null>(null);
  const ctaWrapRef = useRef<HTMLDivElement | null>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null);

  const hasEnteredRef = useRef(false);

  // Stage initial hidden positions when the intro curtain is still closed,
  // then run the choreographed entrance as soon as the curtain lifts.
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const imageEl = imageRef.current;
    const kickerEl = kickerRef.current;
    const ctaWrapEl = ctaWrapRef.current;
    const scrollCueEl = scrollIndicatorRef.current;

    if (!sectionEl || !kickerEl || !ctaWrapEl) return;

    const lineEls = Array.from(
      sectionEl.querySelectorAll<HTMLElement>(".hero-line-inner")
    );
    const ctaEls = Array.from(ctaWrapEl.querySelectorAll<HTMLElement>(".hero-cta-item"));

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      hasEnteredRef.current = true;
      if (imageEl) {
        gsap.set(imageEl, { opacity: 1, scale: 1, clearProps: "transform" });
      }
      gsap.set([kickerEl, ...lineEls, ...ctaEls], {
        opacity: 1,
        y: 0,
        yPercent: 0,
        clearProps: "transform",
      });
      if (scrollCueEl) {
        gsap.set(scrollCueEl, { opacity: 1, y: 0, clearProps: "transform" });
      }
      return;
    }

    if (!introRevealing) {
      const ctx = gsap.context(() => {
        if (imageEl) {
          gsap.set(imageEl, { opacity: 0.45, scale: 1.1 });
        }
        gsap.set(kickerEl, { opacity: 0, y: 18 });
        gsap.set(lineEls, { opacity: 0, yPercent: 125 });
        gsap.set(ctaEls, { opacity: 0, y: 20 });
        if (scrollCueEl) {
          gsap.set(scrollCueEl, { opacity: 0, y: 12 });
        }
      }, sectionEl);

      return () => ctx.revert();
    }

    if (hasEnteredRef.current) return;
    hasEnteredRef.current = true;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { overwrite: "auto" },
      });

      if (imageEl) {
        tl.fromTo(
          imageEl,
          { opacity: 0.45, scale: 1.1 },
          {
            opacity: 1,
            scale: 1.02,
            duration: 1.55,
            ease: "power3.out",
          },
          0
        );
      }

      tl.fromTo(
        kickerEl,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        0.22
      )
        .fromTo(
          lineEls,
          { opacity: 0, yPercent: 125 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: "power4.out",
          },
          0.34
        )
        .fromTo(
          ctaEls,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.66
        );

      if (scrollCueEl) {
        tl.fromTo(
          scrollCueEl,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: "power2.out",
          },
          0.9
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [introRevealing, reducedMotion]);

  // Desktop-only GPU-accelerated mouse parallax + scroll-based cinematic depth transitions.
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const scrollLayerEl = scrollLayerRef.current;
    const parallaxLayerEl = parallaxLayerRef.current;
    const scrollScrimEl = scrollScrimRef.current;
    const contentEl = contentRef.current;
    const scrollCueEl = scrollIndicatorRef.current;

    if (!sectionEl || !scrollLayerEl || !parallaxLayerEl || !contentEl) return;

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      scrollTl.to(
        scrollLayerEl,
        {
          yPercent: 14,
          scale: 1.07,
          ease: "none",
        },
        0
      );

      if (scrollScrimEl) {
        scrollTl.to(
          scrollScrimEl,
          {
            opacity: 0.85,
            ease: "none",
          },
          0
        );
      }

      scrollTl.to(
        contentEl,
        {
          y: -44,
          opacity: 0.18,
          ease: "none",
        },
        0
      );

      if (scrollCueEl) {
        scrollTl.to(
          scrollCueEl,
          {
            opacity: 0,
            ease: "none",
          },
          0
        );
      }
    }, sectionEl);

    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointerQuery.matches) {
      return () => ctx.revert();
    }

    const moveX = gsap.quickTo(parallaxLayerEl, "x", {
      duration: 0.9,
      ease: "power3.out",
      force3D: true,
    });
    const moveY = gsap.quickTo(parallaxLayerEl, "y", {
      duration: 0.9,
      ease: "power3.out",
      force3D: true,
    });

    const handleMouseMove = (event: MouseEvent) => {
      if (
        document.body.classList.contains("ffm-scroll-locked") ||
        document.body.classList.contains("ci-scroll-locked")
      ) {
        return;
      }

      const rect = sectionEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const normX = (event.clientX - rect.left) / rect.width - 0.5;
      const normY = (event.clientY - rect.top) / rect.height - 0.5;

      moveX(-normX * 28);
      moveY(-normY * 18);
    };

    const handleMouseLeave = () => {
      moveX(0);
      moveY(0);
    };

    sectionEl.addEventListener("mousemove", handleMouseMove, { passive: true });
    sectionEl.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      sectionEl.removeEventListener("mousemove", handleMouseMove);
      sectionEl.removeEventListener("mouseleave", handleMouseLeave);
      gsap.set(parallaxLayerEl, { clearProps: "x,y" });
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="hero-section"
      aria-labelledby="hero-heading"
    >
      {/* Full-screen original studio backdrop with layered GPU motion */}
      <div className="hero-media-frame" aria-hidden="true">
        <div ref={scrollLayerRef} className="hero-scroll-layer">
          <div ref={parallaxLayerRef} className="hero-parallax-layer">
            {!imageError && (
              <img
                ref={imageRef}
                src={BRAND_MEDIA.heroBackdrop.src}
                alt={BRAND_MEDIA.heroBackdrop.alt}
                width={BRAND_MEDIA.heroBackdrop.width}
                height={BRAND_MEDIA.heroBackdrop.height}
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-img"
              />
            )}
          </div>
        </div>

        {/* Measured editorial contrast scrims for legible serif hierarchy */}
        <div className="hero-scrim-editorial" />
        <div className="hero-scrim-vignette" />
        <div ref={scrollScrimRef} className="hero-scrim-scroll" />
      </div>

      {/* Editorial foreground typography & actions */}
      <Container width="wide" className="hero-container">
        <div ref={contentRef} className="hero-content">
          <p ref={kickerRef} className="hero-kicker">
            {BUSINESS_INFO.tagline}
          </p>

          <h1 id="hero-heading" className="hero-headline">
            {HEADLINE_LINES.map((line, index) => (
              <span key={line.text + index} className="hero-line-mask">
                <span
                  className={`hero-line-inner${
                    line.italic ? " hero-line-italic" : ""
                  }`}
                >
                  {line.text}
                </span>
              </span>
            ))}
          </h1>

          <div ref={ctaWrapRef} className="hero-cta-row">
            <Link to={ROUTES.work} className="hero-btn hero-btn-primary hero-cta-item">
              <span>Explore Our Work</span>
              <svg
                className="hero-btn-arrow"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <Link
              to={ROUTES.contact}
              className="hero-btn hero-btn-secondary hero-cta-item"
            >
              <span>Start a Project</span>
            </Link>
          </div>
        </div>
      </Container>

      {/* Minimal animated scroll cue */}
      <div
        ref={scrollIndicatorRef}
        className="hero-scroll"
        aria-hidden="true"
      >
        <span className="hero-scroll-label">Scroll</span>
        <span className="hero-scroll-track">
          <span className="hero-scroll-pulse" />
        </span>
      </div>
    </section>
  );
}
