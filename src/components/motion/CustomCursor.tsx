import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { CursorState } from "./MotionProvider";
import { useMotion } from "./MotionProvider";

const STATE_LABELS: Record<CursorState, string> = {
  default: "",
  view: "View",
  explore: "Explore",
  click: "Open",
  drag: "Drag",
};

/**
 * Refined desktop-only pointer cursor synchronized via gsap.quickTo.
 * Automatically adapts state via `[data-cursor]` attributes on hovered targets
 * and disables itself completely on touch / coarse pointers or reduced motion.
 */
export function CustomCursor() {
  const { finePointer, reducedMotion, tabActive } = useMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorState>("default");

  const active = finePointer && !reducedMotion && tabActive;

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!active || !dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3.out", force3D: true });
    const moveDotY = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3.out", force3D: true });
    const moveRingX = gsap.quickTo(ring, "x", { duration: 0.24, ease: "power3.out", force3D: true });
    const moveRingY = gsap.quickTo(ring, "y", { duration: 0.24, ease: "power3.out", force3D: true });

    let isVisible = false;

    const resolveCursorMode = (target: EventTarget | null): CursorState => {
      if (!(target instanceof Element)) return "default";
      const marked = target.closest<HTMLElement>("[data-cursor]");
      if (marked) {
        const attr = marked.getAttribute("data-cursor") as CursorState | null;
        if (attr && attr in STATE_LABELS) return attr;
      }
      if (target.closest("a, button, [role='button']")) {
        return "click";
      }
      return "default";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        if (isVisible) {
          isVisible = false;
          setVisible(false);
        }
        return;
      }

      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }

      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      setMode(resolveCursorMode(e.target));
    };

    const onMouseLeave = () => {
      isVisible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [active]);

  if (!active) return null;

  const label = STATE_LABELS[mode];
  const isExpanded = mode === "view" || mode === "explore" || mode === "drag";

  return (
    <div
      className="mc-cursor-layer"
      data-visible={visible ? "true" : "false"}
      data-mode={mode}
      aria-hidden="true"
    >
      <div
        ref={ringRef}
        className={`mc-cursor-ring${isExpanded ? " mc-cursor-ring-expanded" : ""}${
          mode === "click" ? " mc-cursor-ring-interactive" : ""
        }`}
      >
        {label && isExpanded && <span className="mc-cursor-label">{label}</span>}
      </div>
      <div ref={dotRef} className="mc-cursor-dot" />
    </div>
  );
}
