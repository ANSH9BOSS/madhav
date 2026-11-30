import type { ReactNode } from "react";

export type SectionSpacing = "none" | "sm" | "md" | "lg";

export interface SectionProps {
  readonly id?: string;
  readonly children: ReactNode;
  readonly spacing?: SectionSpacing;
  readonly bordered?: boolean;
  readonly className?: string;
  readonly ariaLabel?: string;
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  sm: "py-[var(--section-space-sm)]",
  md: "py-[var(--section-space-md)]",
  lg: "py-[var(--section-space-lg)]",
};

export function Section({
  id,
  children,
  spacing = "md",
  bordered = false,
  className = "",
  ariaLabel,
}: SectionProps) {
  const borderClass = bordered ? "border-t border-line" : "";
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`w-full ${SPACING_CLASSES[spacing]} ${borderClass} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
