import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "@/animations/gsap";
import { useIntroState } from "@/hooks/useIntroState";

/**
 * Minimal 2px top gold scroll indicator showing document scroll progress.
 * Automatically suppressed while the cinematic intro curtain is active.
 */
export function ScrollProgress() {
  const { introRevealing } = useIntroState();
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    gsap.set(bar, { scaleX: 0 });

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.12,
          invalidateOnRefresh: true,
        },
      });
    });

    const onLoadOrResize = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoadOrResize, { passive: true });

    return () => {
      window.removeEventListener("load", onLoadOrResize);
      ctx.revert();
    };
  }, []);

  return (
    <div
      className="mc-scroll-progress-wrap"
      data-visible={introRevealing ? "true" : "false"}
      aria-hidden="true"
    >
      <div ref={barRef} className="mc-scroll-progress-bar" />
    </div>
  );
}
