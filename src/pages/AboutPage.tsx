import { BRAND_MEDIA } from "@/assets/media";
import { Container } from "@/components/Container";
import { FooterSection } from "@/components/FooterSection";
import { ProjectInquirySection } from "@/components/ProjectInquirySection";
import {
  AnimatedLink,
  CircularStudioEmblem,
  MagneticButton,
  MorphingSVG,
  ParallaxImage,
  RevealImage,
  RevealText,
  SectionReveal,
  SectionSeparatorSVG,
  SVGPathDraw,
} from "@/components/motion";
import { ROUTES } from "@/config/routes";
import { BUSINESS_INFO } from "@/content/business";
import { CLIENT_PROJECTS, PUBLIC_CHANNELS } from "@/content/clients";
import { PRICING_INFO } from "@/content/pricing";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const STORY_STATEMENT =
  "Seven years of cameras, edit bays, and regional storytelling in Motihari — built to prove that local brands in Bihar can earn unignorable organic attention without paid ad shortcuts.";

const PHILOSOPHY_TENETS = [
  {
    number: "01",
    title: "Hook & Story Before Polish",
    body: "Every reel, vlog, or campaign opens with clarity. If the opening frame does not give a viewer in Bihar or across India a reason to stay, no amount of color grading saves it.",
  },
  {
    number: "02",
    title: "Organic Compounding Over Ad Bloat",
    body: "From zero-ad-spend creator launches to 350+ local driving school admissions, our production prioritizes retention, shareability, and search relevance that keep working after posting.",
  },
  {
    number: "03",
    title: "End-to-End In-House Execution",
    body: "Scripting, on-location 4K filming, clean dialogue audio, sound design, editing, and daily publishing run inside one studio team in Motihari—keeping visual voice and pacing unified.",
  },
  {
    number: "04",
    title: "Custom Scope, Zero Hidden Retainers",
    body: `${PRICING_INFO.initialConsultation} ${PRICING_INFO.retainerPolicy}`,
  },
] as const;

export function AboutPage() {
  useDocumentTitle("About");

  return (
    <div className="bg-bg text-ink">
      {/* ====================================================================
          01. ABOUT HERO — Asymmetric Editorial Introduction
         ==================================================================== */}
      <section
        className="relative flex min-h-[92svh] flex-col justify-center overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
        aria-labelledby="about-hero-heading"
      >
        {/* Subtle studio aperture line illustration framing the upper right */}
        <div
          className="pointer-events-none absolute top-20 right-4 h-56 w-56 opacity-45 sm:right-12 sm:h-72 sm:w-72"
          aria-hidden="true"
        >
          <SVGPathDraw viewBox="0 0 240 240" trigger="mount" duration={1.4} stagger={0.14}>
            <circle cx="120" cy="120" r="108" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle
              cx="120"
              cy="120"
              r="72"
              stroke="#f6d475"
              strokeOpacity="0.32"
              strokeWidth="1"
            />
            <line x1="120" y1="0" x2="120" y2="240" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
            <line x1="0" y1="120" x2="240" y2="120" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </SVGPathDraw>
        </div>

        <Container width="wide" className="relative z-10">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 sm:mb-12">
            <p className="home-kicker">
              <span className="home-kicker-num tabular">01</span>
              <span aria-hidden="true">/</span>
              <span>About {BUSINESS_INFO.name}</span>
            </p>
            <span className="text-xs tracking-[0.16em] uppercase text-ink-faint">
              {BUSINESS_INFO.location.formatted}
            </span>
          </div>

          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <RevealText
                id="about-hero-heading"
                as="h1"
                mode="lines"
                trigger="mount"
                text={[
                  "Built in Motihari.",
                  "Crafted to make",
                  "brands unforgettable.",
                ]}
                italicIndices={[1]}
                className="about-hero-headline"
              />

              <p className="mt-8 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
                {BUSINESS_INFO.name} is {BUSINESS_INFO.tagline.toLowerCase()}—uniting on-location
                4K production, editorial editing, and organic channel stewardship across{" "}
                {BUSINESS_INFO.location.city}, {BUSINESS_INFO.location.state}, and beyond.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton to={ROUTES.work} variant="primary" withArrow cursor="explore">
                  Explore Client Work
                </MagneticButton>
                <AnimatedLink
                  to={ROUTES.contact}
                  label="Book Free Consultation"
                  cursor="click"
                  className="ml-1"
                />
              </div>
            </div>

            <div className="relative lg:col-span-5">
              <RevealImage
                src={BRAND_MEDIA.studioProduction.src}
                alt={BRAND_MEDIA.studioProduction.alt}
                width={BRAND_MEDIA.studioProduction.width}
                height={BRAND_MEDIA.studioProduction.height}
                aspectClassName="aspect-[4/3]"
                mode="svg-clip"
                loading="eager"
                cursor="view"
              />

              {/* Orbital SVG Studio Seal overlapping frame corner */}
              <div className="mt-5 flex items-center justify-between gap-4">
                <p className="text-xs tracking-[0.14em] uppercase text-ink-faint">
                  Studio Floor — {BUSINESS_INFO.location.city}
                </p>
                <div className="-mt-16 mr-2 hidden h-28 w-28 rounded-full bg-bg/90 p-1 sm:block lg:-mt-20 lg:h-32 lg:w-32">
                  <CircularStudioEmblem className="h-full w-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Scroll Cue */}
          <div className="mt-14 flex items-center gap-3 sm:mt-16" aria-hidden="true">
            <span className="h-px w-8 bg-primary/60" />
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-ink-faint">
              Scroll to read our story
            </span>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          02. OUR STORY — Grounded Regional Storytelling
         ==================================================================== */}
      <section
        id="our-story"
        className="home-section border-t border-line"
        aria-labelledby="our-story-heading"
      >
        <Container width="wide">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 sm:mb-14">
            <h2 id="our-story-heading" className="home-kicker">
              <span className="home-kicker-num tabular">02</span>
              <span aria-hidden="true">/</span>
              <span>Our Story</span>
            </h2>
            <span className="text-xs tracking-[0.14em] uppercase text-ink-faint">
              {BUSINESS_INFO.facts.yearsExperience} Years of Production &amp; Growth
            </span>
          </div>

          <RevealText
            as="p"
            mode="scrub-words"
            text={STORY_STATEMENT}
            className="about-statement"
          />

          <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ParallaxImage
                src={BRAND_MEDIA.btsStudio.src}
                alt={BRAND_MEDIA.btsStudio.alt}
                width={BRAND_MEDIA.btsStudio.width}
                height={BRAND_MEDIA.btsStudio.height}
                aspectClassName="aspect-[16/9]"
                parallaxRange={6}
                cursor="view"
              />
              <p className="mt-3.5 text-xs tracking-[0.12em] uppercase text-ink-faint">
                On-location shoot &amp; creative direction in Bihar
              </p>
            </div>

            <SectionReveal className="space-y-8 lg:col-span-5">
              <p data-reveal className="text-base leading-relaxed text-ink-dim sm:text-lg">
                Instead of outsourcing creative work to distant retainers, we built our cameras,
                lighting, editing workflow, and distribution intuition directly in Motihari.
              </p>

              <p data-reveal className="text-base leading-relaxed text-ink-dim">
                Across {CLIENT_PROJECTS.length} documented client partnerships—spanning real
                estate, handloom retail, heritage food, bridal artistry, automotive education, and
                wholesale commerce—and a creator channel network exceeding{" "}
                {BUSINESS_INFO.facts.verifiedYoutubeSubscribers} YouTube subscribers, every frame
                we ship is accountable to real audience response.
              </p>

              <dl
                data-reveal
                className="grid grid-cols-3 gap-6 border-t border-line pt-7"
              >
                <div>
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-ink-faint">
                    Experience
                  </dt>
                  <dd className="mt-2 font-display text-3xl text-ink tabular sm:text-4xl">
                    {BUSINESS_INFO.facts.yearsExperience}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-ink-faint">
                    YouTube Reach
                  </dt>
                  <dd className="mt-2 font-display text-3xl text-primary tabular sm:text-4xl">
                    {BUSINESS_INFO.facts.verifiedYoutubeSubscribers}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-ink-faint">
                    Case Studies
                  </dt>
                  <dd className="mt-2 font-display text-3xl text-ink tabular sm:text-4xl">
                    {BUSINESS_INFO.facts.featuredClientProjects}
                  </dd>
                </div>
              </dl>
            </SectionReveal>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          03. VISION & MISSION — Typography-Led with Bespoke SVG Line Work
         ==================================================================== */}
      <section
        id="vision-mission"
        className="home-section border-t border-line"
        aria-labelledby="vision-mission-heading"
      >
        <Container width="wide">
          <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 sm:mb-16">
            <h2 id="vision-mission-heading" className="home-kicker">
              <span className="home-kicker-num tabular">03</span>
              <span aria-hidden="true">/</span>
              <span>Vision &amp; Mission</span>
            </h2>
            <span className="text-xs tracking-[0.14em] uppercase text-ink-faint">
              Intentional Growth Architecture
            </span>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            {/* Vision Column */}
            <div className="border-t border-line pt-8 lg:col-span-6">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Vision
                </span>
                <SVGPathDraw viewBox="0 0 120 36" className="h-9 w-28" duration={1.1}>
                  <path
                    d="M4 18 C32 4, 88 4, 116 18 C88 32, 32 32, 4 18 Z"
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.2"
                  />
                  <circle cx="60" cy="18" r="6" stroke="#f6d475" strokeWidth="1.3" />
                </SVGPathDraw>
              </div>

              <RevealText
                as="h3"
                mode="lines"
                text={[
                  "Regional ambition deserves",
                  "cinema-grade authority.",
                ]}
                italicIndices={[1]}
                className="font-display text-3xl leading-[1.14] text-ink sm:text-5xl"
              />

              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-dim">
                Our vision is to elevate businesses and creators across Bihar and emerging Indian
                cities from overlooked local pages into category leaders—using storytelling and
                craft that compete anywhere.
              </p>
            </div>

            {/* Mission Column */}
            <div className="border-t border-line pt-8 lg:col-span-6">
              <div className="mb-8 flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-primary">
                  Mission
                </span>
                <SVGPathDraw viewBox="0 0 120 36" className="h-9 w-28" duration={1.1}>
                  <line x1="4" y1="18" x2="104" y2="18" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                  <polyline
                    points="92,8 108,18 92,28"
                    stroke="#f6d475"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="14" cy="18" r="3" stroke="#f6d475" strokeWidth="1.2" />
                </SVGPathDraw>
              </div>

              <RevealText
                as="h3"
                mode="lines"
                text={[
                  "Turn consistent craft into",
                  "measurable audience demand.",
                ]}
                italicIndices={[1]}
                className="font-display text-3xl leading-[1.14] text-ink sm:text-5xl"
              />

              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-dim">
                Our mission is practical: script sharper hooks, film clean 4K visuals, operate
                channels daily, and deliver honest monthly reporting scoped specifically to each
                client&apos;s goals, budget, and timeline.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ====================================================================
          04. STUDIO FLOOR & CREATORS — Genuine Photography & Verified Channels
         ==================================================================== */}
      <section
        id="studio-and-creators"
        className="home-section border-t border-line"
        aria-labelledby="studio-creators-heading"
      >
        <Container width="wide">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
            <div className="space-y-4">
              <h2 id="studio-creators-heading" className="home-kicker">
                <span className="home-kicker-num tabular">04</span>
                <span aria-hidden="true">/</span>
                <span>Studio Unit &amp; Creator Network</span>
              </h2>
              <RevealText
                as="p"
                mode="words"
                text="The crew, channels, and voices behind the lens."
                className="type-display-section max-w-3xl text-ink"
              />
            </div>

            <p className="max-w-xs text-xs leading-relaxed tracking-[0.1em] uppercase text-ink-faint">
              Verified studio production &amp; original creator partnerships
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {/* In-house Studio Production Floor */}
            <article className="about-portrait-card">
              <RevealImage
                src={BRAND_MEDIA.studioProduction.src}
                alt={BRAND_MEDIA.studioProduction.alt}
                width={BRAND_MEDIA.studioProduction.width}
                height={BRAND_MEDIA.studioProduction.height}
                aspectClassName="aspect-[4/5]"
                mode="curtain-up"
                cursor="view"
              />
              <div className="mt-5 space-y-2">
                <p className="text-[11px] tracking-[0.16em] uppercase text-primary">
                  In-House Production Unit
                </p>
                <h3 className="font-display text-2xl text-ink">
                  {BUSINESS_INFO.name} Crew
                </h3>
                <p className="text-sm leading-relaxed text-ink-dim">
                  4K filming, dialogue sound, color grading, editing &amp; channel operations in{" "}
                  {BUSINESS_INFO.location.city}.
                </p>
              </div>
            </article>

            {/* Verified Public Creator & Community Channels */}
            {PUBLIC_CHANNELS.map((channel) => (
              <article key={channel.id} className="about-portrait-card">
                <RevealImage
                  src={channel.media.src}
                  alt={channel.media.alt}
                  width={channel.media.width}
                  height={channel.media.height}
                  aspectClassName="aspect-[4/5]"
                  mode="curtain-up"
                  cursor="view"
                />
                <div className="mt-5 space-y-2">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-primary">
                    {channel.platform} · {channel.focus}
                  </p>
                  <h3 className="font-display text-2xl text-ink">{channel.name}</h3>
                  <p className="text-sm text-ink-dim tabular">
                    {channel.metrics
                      .slice(0, 2)
                      .map((m) => `${m.value} ${m.label}`)
                      .join("  ·  ")}
                  </p>
                  <div className="pt-2">
                    <AnimatedLink
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      label={`Visit ${channel.platform}`}
                      cursor="explore"
                      className="text-xs uppercase tracking-[0.12em]"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ====================================================================
          05. CREATIVE PHILOSOPHY — Oversized Type & Morphing Vector Storytelling
         ==================================================================== */}
      <section
        id="creative-philosophy"
        className="home-section border-t border-line"
        aria-labelledby="creative-philosophy-heading"
      >
        <Container width="wide">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28 space-y-8">
                <h2 id="creative-philosophy-heading" className="home-kicker">
                  <span className="home-kicker-num tabular">05</span>
                  <span aria-hidden="true">/</span>
                  <span>Creative Philosophy</span>
                </h2>

                <RevealText
                  as="p"
                  mode="lines"
                  text={["Discipline behind", "every single frame."]}
                  italicIndices={[1]}
                  className="type-display-section text-ink"
                />

                <div className="flex items-center gap-6 pt-2">
                  <MorphingSVG mode="scrub" className="h-32 w-32 shrink-0" />
                  <p className="text-sm leading-relaxed text-ink-faint">
                    Scroll-driven geometry shifting from aperture to editorial frame—mirroring how
                    raw footage becomes focused brand narrative.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-line border-y border-line">
                {PHILOSOPHY_TENETS.map((tenet) => (
                  <li key={tenet.number} className="py-10 first:pt-4 sm:py-12">
                    <SectionReveal className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12">
                      <span
                        data-reveal
                        className="about-philosophy-index tabular sm:col-span-3"
                      >
                        {tenet.number}
                      </span>
                      <div data-reveal className="space-y-3 sm:col-span-9">
                        <h3 className="font-display text-2xl text-ink sm:text-3xl">
                          {tenet.title}
                        </h3>
                        <p className="text-base leading-relaxed text-ink-dim">
                          {tenet.body}
                        </p>
                      </div>
                    </SectionReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <SectionSeparatorSVG className="mt-20 sm:mt-24" />
        </Container>
      </section>

      {/* ====================================================================
          06. CLOSING CTA & FOOTER
         ==================================================================== */}
      <ProjectInquirySection />
      <FooterSection />
    </div>
  );
}
