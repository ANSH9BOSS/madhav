import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { BRAND_MEDIA } from "@/assets/media";
import { Container } from "@/components/Container";
import { ROUTES } from "@/config/routes";
import { BUSINESS_INFO } from "@/content/business";
import { PRICING_INFO } from "@/content/pricing";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const MANIFESTO_TEXT =
  "Rooted in Motihari, Bihar, Madhav Creatix unites cinematic video production, daily content craft, and organic growth strategy to build regional brands people actively seek out.";

const MANIFESTO_WORDS = MANIFESTO_TEXT.split(" ");

export function AboutStudioSection() {
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLParagraphElement | null>(null);
  const mediaMaskRef = useRef<HTMLDivElement | null>(null);
  const mediaImgRef = useRef<HTMLImageElement | null>(null);
  const sideContentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const statementEl = statementRef.current;
    const mediaMaskEl = mediaMaskRef.current;
    const mediaImgEl = mediaImgRef.current;
    const sideEl = sideContentRef.current;

    if (!sectionEl || !statementEl || !mediaMaskEl || !mediaImgEl || !sideEl) return;

    const wordEls = Array.from(statementEl.querySelectorAll<HTMLElement>(".about-word"));
    const sideItems = Array.from(sideEl.querySelectorAll<HTMLElement>(".about-reveal"));

    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(wordEls, { opacity: 1 });
      gsap.set(mediaMaskEl, { clipPath: "inset(0% 0% 0% 0%)" });
      gsap.set(mediaImgEl, { scale: 1, yPercent: 0 });
      gsap.set(sideItems, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      // Scroll-driven word-by-word illumination
      gsap.fromTo(
        wordEls,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: "none",
          scrollTrigger: {
            trigger: statementEl,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 0.5,
          },
        }
      );

      // Masked studio image shutter reveal
      gsap.fromTo(
        mediaMaskEl,
        { clipPath: "inset(14% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mediaMaskEl,
            start: "top 84%",
            once: true,
          },
        }
      );

      // Subtle scrubbed depth parallax on the studio frame
      gsap.fromTo(
        mediaImgEl,
        { scale: 1.1, yPercent: -5 },
        {
          scale: 1.03,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: mediaMaskEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Asymmetric copy & link entrance
      gsap.fromTo(
        sideItems,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sideEl,
            start: "top 85%",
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
      id="about-studio"
      className="home-section border-t border-line"
      aria-labelledby="about-studio-heading"
    >
      <Container width="wide">
        <div className="mb-10 flex items-baseline justify-between gap-4 border-b border-line pb-5 sm:mb-14">
          <h2 id="about-studio-heading" className="home-kicker">
            <span className="home-kicker-num tabular">01</span>
            <span aria-hidden="true">/</span>
            <span>About the Studio</span>
          </h2>
          <span className="text-xs tracking-[0.14em] uppercase text-ink-faint">
            {BUSINESS_INFO.location.city}, {BUSINESS_INFO.location.state}
          </span>
        </div>

        {/* Large editorial statement with scroll-driven word-by-word reveal */}
        <p ref={statementRef} className="about-statement">
          {MANIFESTO_WORDS.map((word, index) => (
            <span key={word + index} className="about-word">
              {word}
              {index < MANIFESTO_WORDS.length - 1 ? " " : ""}
            </span>
          ))}
        </p>

        {/* Asymmetrical composition: 5-col studio narrative + 7-col studio photograph */}
        <div className="mt-14 grid grid-cols-1 items-end gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          <div ref={sideContentRef} className="space-y-8 lg:col-span-5">
            <p className="about-reveal text-base leading-relaxed text-ink-dim sm:text-lg">
              Over {BUSINESS_INFO.facts.yearsExperience} years of hands-on filming, editing, and
              channel stewardship have taught us one rule: attention follows craft. From regional
              retailers and educators to creator-led channels, we build organic reach without empty
              shortcuts.
            </p>

            <dl className="about-reveal grid grid-cols-2 gap-8 border-t border-line pt-7">
              <div>
                <dt className="text-xs tracking-[0.16em] uppercase text-ink-faint">
                  Studio Experience
                </dt>
                <dd className="mt-2 font-display text-3xl text-ink tabular sm:text-4xl">
                  {BUSINESS_INFO.facts.yearsExperience} Years
                </dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.16em] uppercase text-ink-faint">
                  Creator Network
                </dt>
                <dd className="mt-2 font-display text-3xl text-primary tabular sm:text-4xl">
                  {BUSINESS_INFO.facts.verifiedYoutubeSubscribers}
                </dd>
              </div>
            </dl>

            <p className="about-reveal text-sm leading-relaxed text-ink-faint">
              {PRICING_INFO.customPackageNote}
            </p>

            <div className="about-reveal pt-1">
              <Link to={ROUTES.about} className="editorial-link">
                <span>Learn More</span>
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

          <div className="lg:col-span-7">
            <div ref={mediaMaskRef} className="about-media-mask aspect-[512/279] w-full overflow-hidden bg-surface-low">
              <img
                ref={mediaImgRef}
                src={BRAND_MEDIA.studioProduction.src}
                alt={BRAND_MEDIA.studioProduction.alt}
                width={BRAND_MEDIA.studioProduction.width}
                height={BRAND_MEDIA.studioProduction.height}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <p className="mt-3.5 text-xs tracking-[0.12em] uppercase text-ink-faint">
              In-house production floor — {BUSINESS_INFO.location.formatted}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
