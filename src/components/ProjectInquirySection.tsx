import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { ROUTES } from "@/config/routes";
import { BUSINESS_INFO } from "@/content/business";
import { PRICING_INFO } from "@/content/pricing";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function ProjectInquirySection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const lineEls = Array.from(sectionEl.querySelectorAll<HTMLElement>(".inq-line-inner"));
    const revealEls = Array.from(sectionEl.querySelectorAll<HTMLElement>(".inq-reveal"));

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(lineEls, { yPercent: 0, opacity: 1 });
      gsap.set(revealEls, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineEls,
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        revealEls,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="project-inquiry"
      className="home-section border-t border-line"
      aria-labelledby="project-inquiry-heading"
    >
      <Container width="wide">
        <div className="max-w-5xl">
          <p className="inq-reveal home-kicker mb-6">
            <span className="home-kicker-num tabular">06</span>
            <span aria-hidden="true">/</span>
            <span>Start a Conversation</span>
          </p>

          <h2 id="project-inquiry-heading" className="inq-headline text-ink">
            <span className="inq-line-mask">
              <span className="inq-line-inner">Let&apos;s create something</span>
            </span>
            <span className="inq-line-mask">
              <span className="inq-line-inner inq-headline-accent">
                impossible to ignore.
              </span>
            </span>
          </h2>

          <p className="inq-reveal mt-8 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
            {PRICING_INFO.initialConsultation} Tell us what you are building and we will scope the
            production, content, and organic growth plan directly with you.
          </p>

          <div className="inq-reveal mt-10 flex flex-wrap items-center gap-4">
            <Link to={ROUTES.contact} className="hero-btn hero-btn-primary">
              <span>Start a Project</span>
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

            <a
              href={BUSINESS_INFO.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn-secondary"
            >
              <span>WhatsApp {BUSINESS_INFO.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="inq-reveal mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-ink-faint">
            <a
              href={BUSINESS_INFO.contact.emailHref}
              className="transition-colors duration-200 hover:text-ink"
            >
              {BUSINESS_INFO.contact.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.contact.hours}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
