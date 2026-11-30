import { Link } from "react-router-dom";
import type { CursorState } from "./MotionProvider";

interface AnimatedLinkBaseProps {
  readonly label: string;
  readonly className?: string;
  readonly showArrow?: boolean;
  readonly cursor?: CursorState;
  readonly tabIndex?: number;
}

type RouterAnimatedLinkProps = AnimatedLinkBaseProps & {
  readonly to: string;
  readonly href?: never;
  readonly onClick?: () => void;
};

type AnchorAnimatedLinkProps = AnimatedLinkBaseProps & {
  readonly href: string;
  readonly target?: string;
  readonly rel?: string;
  readonly to?: never;
  readonly onClick?: () => void;
};

export type AnimatedLinkProps = RouterAnimatedLinkProps | AnchorAnimatedLinkProps;

/**
 * Editorial interactive link with dual-layer vertical rolling typography,
 * expanding underline, and animated directional arrow.
 */
export function AnimatedLink(props: AnimatedLinkProps) {
  const {
    label,
    className = "",
    showArrow = true,
    cursor = "click",
    tabIndex,
  } = props;

  const content = (
    <>
      <span className="mc-alink-track">
        <span className="mc-alink-slot">{label}</span>
        <span className="mc-alink-slot mc-alink-clone" aria-hidden="true">
          {label}
        </span>
      </span>
      {showArrow && (
        <svg className="editorial-link-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8h9m0 0-3.5-3.5M12.5 8 9 11.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="mc-alink-line" aria-hidden="true" />
    </>
  );

  const classes = `mc-alink ${className}`.trim();

  if ("to" in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        tabIndex={tabIndex}
        onClick={props.onClick}
        className={classes}
        data-cursor={cursor}
      >
        {content}
      </Link>
    );
  }

  return (
    <a
      href={props.href}
      target={props.target}
      rel={props.rel}
      tabIndex={tabIndex}
      onClick={props.onClick}
      className={classes}
      data-cursor={cursor}
    >
      {content}
    </a>
  );
}
