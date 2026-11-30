import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import type { CursorState } from "./MotionProvider";
import { useMotion } from "./MotionProvider";

type BaseProps = {
  readonly children: ReactNode;
  readonly variant?: "primary" | "secondary";
  readonly className?: string;
  readonly strength?: number;
  readonly withArrow?: boolean;
  readonly cursor?: CursorState;
  readonly ariaLabel?: string;
};

type RouterLinkProps = BaseProps & {
  readonly to: string;
  readonly href?: never;
  readonly onClick?: () => void;
};

type ExternalAnchorProps = BaseProps & {
  readonly href: string;
  readonly target?: string;
  readonly rel?: string;
  readonly to?: never;
  readonly onClick?: () => void;
};

type ButtonActionProps = BaseProps & {
  readonly type?: "button" | "submit" | "reset";
  readonly disabled?: boolean;
  readonly onClick?: () => void;
  readonly to?: never;
  readonly href?: never;
};

export type MagneticButtonProps =
  | RouterLinkProps
  | ExternalAnchorProps
  | ButtonActionProps;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = "primary",
    className = "",
    strength = 0.28,
    withArrow = false,
    cursor = "explore",
    ariaLabel,
  } = props;

  const { finePointer, reducedMotion } = useMotion();
  const elRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = elRef.current;
    const inner = innerRef.current;
    if (!el || !inner || !finePointer || reducedMotion) return;

    const moveBtnX = gsap.quickTo(el, "x", {
      duration: 0.45,
      ease: "power3.out",
      force3D: true,
    });
    const moveBtnY = gsap.quickTo(el, "y", {
      duration: 0.45,
      ease: "power3.out",
      force3D: true,
    });
    const moveInnerX = gsap.quickTo(inner, "x", {
      duration: 0.45,
      ease: "power3.out",
      force3D: true,
    });
    const moveInnerY = gsap.quickTo(inner, "y", {
      duration: 0.45,
      ease: "power3.out",
      force3D: true,
    });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      moveBtnX(relX * strength);
      moveBtnY(relY * strength);
      moveInnerX(relX * strength * 0.45);
      moveInnerY(relY * strength * 0.45);
    };

    const onLeave = () => {
      moveBtnX(0);
      moveBtnY(0);
      moveInnerX(0);
      moveInnerY(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      gsap.set([el, inner], { clearProps: "x,y" });
    };
  }, [finePointer, reducedMotion, strength]);

  const variantClass =
    variant === "primary" ? "hero-btn hero-btn-primary" : "hero-btn hero-btn-secondary";
  const combinedClassName = `${variantClass} ${className}`.trim();

  const content = (
    <span ref={innerRef} className="inline-flex items-center justify-center gap-2.5">
      <span>{children}</span>
      {withArrow && (
        <svg className="hero-btn-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );

  const setRef = (node: HTMLElement | null) => {
    elRef.current = node;
  };

  if ("to" in props && props.to !== undefined) {
    return (
      <Link
        ref={setRef}
        to={props.to}
        onClick={props.onClick}
        className={combinedClassName}
        data-cursor={cursor}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    return (
      <a
        ref={setRef}
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={combinedClassName}
        data-cursor={cursor}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={setRef}
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      className={combinedClassName}
      data-cursor={cursor}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
