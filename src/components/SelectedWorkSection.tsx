import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { ROUTES } from "@/config/routes";
import { CLIENT_PROJECTS } from "@/content/clients";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const FEATURED_WORK_IDS = new Set([
  "grow-with-chitranjan",
  "hejal-homes",
  "kd-handloom-store",
  "rameshwars-annapurna",
]);

const SELECTED_PROJECTS = CLIENT_PROJECTS.filter((project) =>
  FEATURED_WORK_IDS.has(project.id)
);

export function SelectedWorkSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const cards = Array.from(sectionEl.querySelectorAll<HTMLElement>(".work-entry"));
    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      cards.forEach((card) => {
        const mask = card.querySelector<HTMLElement>(".work-media-mask");
        const img = card.querySelector<HTMLElement>(".work-media-img");
        const title = card.querySelector<HTMLElement>(".work-title-inner");
        const meta = card.querySelectorAll<HTMLElement>(".work-meta-reveal");
        if (mask) gsap.set(mask, { clipPath: "inset(0% 0% 0% 0%)" });
        if (img) gsap.set(img, { scale: 1, yPercent: 0 });
        if (title) gsap.set(title, { yPercent: 0, opacity: 1 });
        gsap.set(meta, { opacity: 1, y: 0 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        const mask = card.querySelector<HTMLElement>(".work-media-mask");
        const img = card.querySelector<HTMLElement>(".work-media-img");
        const title = card.querySelector<HTMLElement>(".work-title-inner");
        const meta = card.querySelectorAll<HTMLElement>(".work-meta-reveal");

        if (mask) {
          gsap.fromTo(
            mask,
            { clipPath: "inset(12% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 82%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1.04,
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }

        if (title) {
          gsap.fromTo(
            title,
            { yPercent: 115, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.85,
              ease: "power4.out",
              scrollTrigger: {
                trigger: card,
                start: "top 80%",
                once: true,
              },
            }
          );
        }

        if (meta.length > 0) {
          gsap.fromTo(
            meta,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.72,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });
    }, sectionEl);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      className="home-section border-t border-line"
      aria-labelledby="selected-work-heading"
    >
      <Container width="wide">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-18">
          <div className="space-y-4">
            <h2 id="selected-work-heading" className="home-kicker">
              <span className="home-kicker-num tabular">03</span>
              <span aria-hidden="true">/</span>
              <span>Selected Work</span>
            </h2>
            <p className="type-display-section max-w-2xl text-ink">
              Real campaigns built for brands across Bihar.
            </p>
          </div>

          <Link to={ROUTES.work} className="editorial-link text-primary">
            <span>View All Work</span>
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

        <div className="space-y-20 sm:space-y-28">
          {SELECTED_PROJECTS.map((project, index) => {
            const isLead = index === 0;
            const mediaFirst = index % 2 === 0;

            return (
              <article
                key={project.id}
                className="work-entry border-t border-line pt-10 sm:pt-14"
              >
                {isLead ? (
                  <div className="space-y-8">
                    <div className="work-media-mask aspect-[16/9] w-full overflow-hidden bg-surface-low">
                      <img
                        src={project.media.src}
                        alt={project.media.alt}
                        width={project.media.width}
                        height={project.media.height}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="work-media-img h-full w-full object-cover"
                      />
                    </div>

                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                      <div className="lg:col-span-6">
                        <p className="work-meta-reveal mb-3 text-xs tracking-[0.16em] uppercase text-primary">
                          01 · {project.category}
                        </p>
                        <h3 className="work-title-mask font-display text-3xl leading-[1.08] text-ink sm:text-5xl">
                          <span className="work-title-inner">{project.name}</span>
                        </h3>
                      </div>

                      <div className="space-y-6 lg:col-span-6">
                        <p className="work-meta-reveal text-base leading-relaxed text-ink-dim sm:text-lg">
                          {project.summary}
                        </p>
                        <div className="work-meta-reveal flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-5">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <span className="block font-display text-2xl text-ink tabular sm:text-3xl">
                                {metric.value}
                              </span>
                              <span className="text-xs tracking-[0.12em] uppercase text-ink-faint">
                                {metric.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                    <div
                      className={`lg:col-span-7 ${
                        mediaFirst ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div className="work-media-mask aspect-[512/286] w-full overflow-hidden bg-surface-low">
                        <img
                          src={project.media.src}
                          alt={project.media.alt}
                          width={project.media.width}
                          height={project.media.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="work-media-img h-full w-full object-cover"
                        />
                      </div>
                    </div>

                    <div
                      className={`space-y-6 lg:col-span-5 ${
                        mediaFirst ? "lg:order-2" : "lg:order-1"
                      }`}
                    >
                      <p className="work-meta-reveal text-xs tracking-[0.16em] uppercase text-primary">
                        0{index + 1} · {project.category}
                      </p>

                      <h3 className="work-title-mask font-display text-3xl leading-[1.1] text-ink sm:text-4xl">
                        <span className="work-title-inner">{project.name}</span>
                      </h3>

                      <p className="work-meta-reveal text-base leading-relaxed text-ink-dim">
                        {project.summary}
                      </p>

                      <div className="work-meta-reveal flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <span className="block font-display text-2xl text-ink tabular">
                              {metric.value}
                            </span>
                            <span className="text-xs tracking-[0.12em] uppercase text-ink-faint">
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-16 flex justify-start border-t border-line pt-10 sm:mt-20">
          <Link to={ROUTES.work} className="editorial-link text-lg">
            <span>View All {CLIENT_PROJECTS.length} Client Case Studies</span>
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
      </Container>
    </section>
  );
}
