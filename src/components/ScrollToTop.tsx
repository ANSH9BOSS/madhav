import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLenis } from "@/hooks/useLenis";

export function ScrollToTop(): null {
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (document.body.classList.contains("ffm-scroll-locked")) {
      return;
    }
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [pathname, lenis]);

  return null;
}
