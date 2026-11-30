import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import type Lenis from "lenis";
import { createSmoothScroll } from "@/animations/lenis";
import { BrandMark } from "@/components/BrandMark";
import { CinematicIntro } from "@/components/CinematicIntro";
import {
  CustomCursor,
  markFolioMenuNavigation,
  MotionProvider,
  PageTransition,
  ScrollProgress,
} from "@/components/motion";
import { ScrollToTop } from "@/components/ScrollToTop";
import FolioFoldMenu, { type FoldLink } from "@/components/ui/folio-fold-menu";
import { ROUTES } from "@/config/routes";
import {
  hasIntroPlayedInSession,
  IntroContext,
  markIntroPlayedInSession,
} from "@/hooks/useIntroState";
import { LenisContext } from "@/hooks/useLenis";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const GLOBAL_NAV_LINKS: FoldLink[] = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Work", href: ROUTES.work },
  { label: "Contact", href: ROUTES.contact },
];

export function RootLayout() {
  const reducedMotion = useReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);

  const [introComplete, setIntroComplete] = useState<boolean>(() =>
    hasIntroPlayedInSession()
  );
  const [introRevealing, setIntroRevealing] = useState<boolean>(() =>
    hasIntroPlayedInSession()
  );

  useEffect(() => {
    if (reducedMotion) {
      setLenis(null);
      return;
    }

    const controller = createSmoothScroll();
    setLenis(controller.lenis);

    return () => {
      controller.destroy();
      setLenis(null);
    };
  }, [reducedMotion]);

  const handleIntroRevealStart = useCallback(() => {
    setIntroRevealing(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    markIntroPlayedInSession();
    setIntroRevealing(true);
    setIntroComplete(true);
  }, []);

  const introContextValue = useMemo(
    () => ({
      introRevealing,
      introComplete,
    }),
    [introRevealing, introComplete]
  );

  return (
    <MotionProvider>
      <LenisContext.Provider value={lenis}>
        <IntroContext.Provider value={introContextValue}>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <ScrollToTop />
          <ScrollProgress />
          <CustomCursor />

          <FolioFoldMenu
            accent="#f6d475"
            links={GLOBAL_NAV_LINKS}
            headerVisible={introRevealing}
            onNavigate={() => markFolioMenuNavigation()}
            brand={
              <Link
                to={ROUTES.home}
                onClick={() => markFolioMenuNavigation()}
                aria-label="Madhav Creatix — Home"
                className="inline-flex shrink-0 items-center transition-opacity duration-150 hover:opacity-85"
              >
                <BrandMark size="sm" />
              </Link>
            }
          >
            <div id="app-shell" className="relative min-h-[100svh] w-full bg-bg text-ink">
              <main id="main-content" className="w-full">
                <PageTransition>
                  <Outlet />
                </PageTransition>
              </main>
            </div>
          </FolioFoldMenu>

          {!introComplete && (
            <CinematicIntro
              active={!introComplete}
              onRevealStart={handleIntroRevealStart}
              onComplete={handleIntroComplete}
            />
          )}
        </IntroContext.Provider>
      </LenisContext.Provider>
    </MotionProvider>
  );
}
