import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "@/animations/gsap";
import { Container } from "@/components/Container";
import { getServicePath, ROUTES } from "@/config/routes";
import { SERVICES } from "@/content/services";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CORE_SERVICES = SERVICES.slice(0, 4);

export function ServicesShowcaseSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const rows = Array.from(sectionEl.querySelectorAll<HTMLElement>(".srv-row"));
    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(rows, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rows,
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 78%",
            once: true,
          },
        }
      );
    }, sectionEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Keep downstream ScrollTrigger offsets aligned when accordion height changes on mobile/touch
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 540);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const handlePointerEnter = (index: number, pointerType: string) => {
    if (pointerType === "mouse") {
      setActiveIndex(index);
    }
  };

  const handleTriggerClick = (index: number) => {
    setActiveIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      ref={sectionRef}
      id="services-showcase"
      className="home-section border-t border-line"
      aria-labelledby="services-showcase-heading"
    >
      <Container width="wide">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-14">
          <h2 id="services-showcase-heading" className="home-kicker">
            <span className="home-kicker-num tabular">02</span>
            <span aria-hidden="true">/</span>
            <span>Services Showcase</span>
          </h2>
          <Link to={ROUTES.services} className="editorial-link text-sm">
            <span>All Services</span>
            <svg
              className="editorial-link-arrow"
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
        </div>

        <div className="border-t border-line">
          {CORE_SERVICES.map((service, index) => {
            const isOpen = activeIndex === index;
            const panelId = `srv-panel-${service.slug}`;

            return (
              <div
                key={service.slug}
                className={`srv-row border-b border-line${isOpen ? " srv-row-open" : ""}`}
                onPointerEnter={(e) => handlePointerEnter(index, e.pointerType)}
              >
                <button
                  type="button"
                  className="srv-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleTriggerClick(index)}
                >
                  <span className="srv-trigger-left">
                    <span className="srv-num tabular">{service.index}</span>
                    <span className="srv-title">{service.title}</span>
                  </span>

                  <span className="srv-arrow-wrap" aria-hidden="true">
                    <svg className="srv-arrow" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14m0 0-6-6m6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  id={panelId}
                  className="srv-panel"
                  aria-hidden={!isOpen}
                >
                  <div className="srv-panel-inner">
                    <div className="grid grid-cols-1 items-center gap-8 pb-10 pt-2 lg:grid-cols-12 lg:gap-14 lg:pb-12">
                      <div className="space-y-6 lg:col-span-6 lg:pl-14">
                        <p className="text-base leading-relaxed text-ink-dim sm:text-lg">
                          {service.summary}
                        </p>

                        <p className="text-xs tracking-[0.14em] uppercase text-ink-faint">
                          {service.deliverables.join("  ·  ")}
                        </p>

                        <div className="pt-1">
                          <Link
                            to={getServicePath(service.slug)}
                            tabIndex={isOpen ? 0 : -1}
                            className="editorial-link text-primary"
                          >
                            <span>Explore {service.title}</span>
                            <svg
                              className="editorial-link-arrow"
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
                        </div>
                      </div>

                      <div className="lg:col-span-6">
                        <div className="srv-media-frame aspect-[1024/572] w-full overflow-hidden bg-surface-low">
                          <img
                            src={service.media.src}
                            alt={service.media.alt}
                            width={service.media.width}
                            height={service.media.height}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="srv-media-img h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
