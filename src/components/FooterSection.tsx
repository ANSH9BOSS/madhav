import { Link } from "react-router-dom";
import { BrandMark } from "@/components/BrandMark";
import { Container } from "@/components/Container";
import { PRIMARY_ROUTES, ROUTES } from "@/config/routes";
import { BUSINESS_INFO } from "@/content/business";
import { PUBLIC_CHANNELS } from "@/content/clients";
import { useLenis } from "@/hooks/useLenis";

export function FooterSection() {
  const lenis = useLenis();
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-line bg-bg py-16 text-ink sm:py-20">
      <Container width="wide">
        <div className="grid grid-cols-1 gap-12 border-b border-line pb-14 md:grid-cols-12 md:gap-10">
          <div className="space-y-4 md:col-span-5">
            <Link
              to={ROUTES.home}
              aria-label="Madhav Creatix — Home"
              className="inline-flex items-center transition-opacity duration-200 hover:opacity-85"
            >
              <BrandMark size="md" />
            </Link>
            <p className="text-sm font-medium tracking-[0.14em] uppercase text-primary">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-ink-faint">
              {BUSINESS_INFO.location.formatted}
              <br />
              {BUSINESS_INFO.contact.hours}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="space-y-4 md:col-span-2">
            <p className="text-xs tracking-[0.18em] uppercase text-ink-faint">
              Studio
            </p>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_ROUTES.map((route) => (
                <li key={route.path}>
                  <Link
                    to={route.path}
                    className="text-ink-dim transition-colors duration-200 hover:text-ink"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4 md:col-span-3">
            <p className="text-xs tracking-[0.18em] uppercase text-ink-faint">
              Direct Contact
            </p>
            <ul className="space-y-2.5 text-sm text-ink-dim">
              <li>
                <a
                  href={BUSINESS_INFO.contact.phoneHref}
                  className="tabular transition-colors duration-200 hover:text-ink"
                >
                  {BUSINESS_INFO.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.contact.emailHref}
                  className="transition-colors duration-200 hover:text-ink"
                >
                  {BUSINESS_INFO.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary transition-opacity duration-200 hover:opacity-80"
                >
                  WhatsApp Studio
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4 md:col-span-2">
            <p className="text-xs tracking-[0.18em] uppercase text-ink-faint">
              Channels
            </p>
            <ul className="space-y-2.5 text-sm text-ink-dim">
              <li>
                <a
                  href={BUSINESS_INFO.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-ink"
                >
                  Instagram ({BUSINESS_INFO.social.instagramLabel})
                </a>
              </li>
              {PUBLIC_CHANNELS.filter((channel) => channel.platform === "YouTube").map(
                (channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors duration-200 hover:text-ink"
                    >
                      {channel.name} (YouTube)
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 text-xs text-ink-faint">
          <p className="tabular">
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 tracking-[0.16em] uppercase text-ink-dim transition-colors duration-200 hover:text-primary"
          >
            <span>Back to Top</span>
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 12.5v-9m0 0L4.5 7M8 3.5 11.5 7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </Container>
    </footer>
  );
}
