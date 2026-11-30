import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface ProcessPhase {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

/* Validated directly against Madhav Creatix services, custom scoping, and monthly reporting */
const WORKFLOW_PHASES: readonly ProcessPhase[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Every engagement opens with a free initial consultation to understand your category, regional audience, budget, and timeline.",
  },
  {
    number: "02",
    title: "Strategize",
    description:
      "We map organic reach positioning, hook angles, shoot cadence, and a custom deliverable scope built around measurable goals.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Scripting, on-location 4K filming, clean dialogue audio, sound design, and color grading crafted for Reels and YouTube.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Day-to-day Instagram and channel operations with consistent publishing schedules and active audience engagement.",
  },
  {
    number: "05",
    title: "Grow",
    description:
      "Transparent monthly reporting and ongoing retention review to compound organic visibility month after month.",
  },
];

export function CreativeProcessSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const railFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const railEl = railFillRef.current;
    if (!sectionEl) return;

    const steps = Array.from(sectionEl.querySelectorAll<HTMLElement>(".proc-step"));
    const rules = Array.from(sectionEl.querySelectorAll<HTMLElement>(".proc-rule"));

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      if (railEl) gsap.set(railEl, { scaleY: 1 });
      gsap.set(steps, { opacity: 1, y: 0 });
      gsap.set(rules, { scaleX: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (railEl) {
        gsap.fromTo(
          railEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionEl.querySelector(".proc-list"),
              start: "top 75%",
              end: "bottom 65%",
              scrub: true,
            },
          }
        );
      }

      steps.forEach((step, idx) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 84%",
              once: true,
            },
          }
        );

        const rule = rules[idx];
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.85,
              ease: "power3.out",
              scrollTrigger: {
                trigger: step,
                start: "top 84%",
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
      id="creative-process"
      className="home-section border-t border-line"
      aria-labelledby="creative-process-heading"
    >
      <Container width="wide">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="creative-process-heading" className="home-kicker mb-6">
                <span className="home-kicker-num tabular">04</span>
                <span aria-hidden="true">/</span>
                <span>Creative Process</span>
              </h2>
              <p className="type-display-section text-ink">
                How every campaign takes shape.
              </p>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-ink-dim">
                One continuous studio pipeline—from your first strategic conversation through
                filming, publishing, and monthly review.
              </p>
            </div>
          </div>

          <div className="relative lg:col-span-8 lg:pl-10">
            {/* Continuous vertical connecting rail on desktop */}
            <div className="proc-rail" aria-hidden="true">
              <div ref={railFillRef} className="proc-rail-fill" />
            </div>

            <ol className="proc-list">
              {WORKFLOW_PHASES.map((phase, idx) => (
                <li key={phase.number} className="proc-step relative pb-10 pt-8 first:pt-2 sm:pb-12">
                  {idx > 0 && <div className="proc-rule" aria-hidden="true" />}

                  <div className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-6">
                    <span className="font-display text-4xl text-primary tabular sm:col-span-2 sm:text-5xl">
                      {phase.number}
                    </span>

                    <div className="space-y-2.5 sm:col-span-10">
                      <h3 className="font-display text-2xl text-ink sm:text-3xl">
                        <span className="mr-3 text-ink-faint" aria-hidden="true">
                          —
                        </span>
                        {phase.title}
                      </h3>
                      <p className="max-w-xl text-base leading-relaxed text-ink-dim">
                        {phase.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
