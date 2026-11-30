import type { ReactNode } from "react";

export type ContainerWidth = "full" | "wide" | "reading";

export interface ContainerProps {
  readonly children: ReactNode;
  readonly width?: ContainerWidth;
  readonly className?: string;
}

const WIDTH_CLASSES: Record<ContainerWidth, string> = {
  full: "w-full",
  wide: "mx-auto w-full max-w-[var(--container-max)]",
  reading: "mx-auto w-full max-w-[var(--container-reading)]",
};

export function Container({
  children,
  width = "wide",
  className = "",
}: ContainerProps) {
  return (
    <div className={`gutter-x ${WIDTH_CLASSES[width]} ${className}`.trim()}>
      {children}
    </div>
  );
}
