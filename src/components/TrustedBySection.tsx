import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { BUSINESS_INFO } from "@/content/business";
import { PUBLIC_CHANNELS } from "@/content/clients";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function TrustedBySection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const channels = Array.from(sectionEl.querySelectorAll<HTMLElement>(".trusted-channel"));
    const reduced =
      reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      gsap.set(channels, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        channels,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top 82%",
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
      id="trusted-by"
      className="home-section border-t border-line"
      aria-labelledby="trusted-by-heading"
    >
      <Container width="wide">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-14">
          <h2 id="trusted-by-heading" className="home-kicker">
            <span className="home-kicker-num tabular">05</span>
            <span aria-hidden="true">/</span>
            <span>Trusted By</span>
          </h2>
          <p className="text-xs tracking-[0.14em] uppercase text-ink-faint">
            Creators &amp; Regional Businesses We Partner With
          </p>
        </div>

        {/* Genuine channel avatars & authentic community channels */}
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-14 md:grid-cols-3 md:gap-10">
          {PUBLIC_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="trusted-channel group flex items-center gap-5 py-2 text-left transition-opacity duration-200 hover:opacity-85"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden bg-surface-high">
                <img
                  src={channel.media.src}
                  alt={channel.media.alt}
                  width={channel.media.width}
                  height={channel.media.height}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-2xl text-ink transition-colors duration-200 group-hover:text-primary">
                  {channel.name}
                </p>
                <p className="mt-1 text-xs tracking-[0.12em] uppercase text-ink-faint">
                  {channel.platform} · {channel.metrics[0].value} {channel.metrics[0].label}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Restrained slow editorial partner marquee (pauses on hover, static on reduced-motion) */}
        <div className="trusted-marquee mt-12 overflow-hidden" aria-label="Brand partners">
          <div className="trusted-marquee-track">
            <ul className="trusted-marquee-group">
              {BUSINESS_INFO.partnerNames.map((partner) => (
                <li key={partner} className="trusted-partner-item">
                  <span>{partner}</span>
                  <span className="trusted-partner-sep" aria-hidden="true">
                    /
                  </span>
                </li>
              ))}
            </ul>
            <ul className="trusted-marquee-group" aria-hidden="true">
              {BUSINESS_INFO.partnerNames.map((partner) => (
                <li key={`${partner}-dup`} className="trusted-partner-item">
                  <span>{partner}</span>
                  <span className="trusted-partner-sep">/</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
