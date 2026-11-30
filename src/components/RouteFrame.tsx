import type { ReactNode } from "react";
import { Container } from "./Container";
import { Section } from "./Section";

export interface RouteFrameProps {
  readonly title: string;
  readonly kicker?: string;
  readonly children?: ReactNode;
}

export function RouteFrame({ title, kicker, children }: RouteFrameProps) {
  return (
    <Section spacing="lg" className="flex min-h-[100svh] items-center">
      <Container width="wide">
        <div className="max-w-3xl">
          {kicker && (
            <p className="mb-4 text-sm font-medium tracking-wide text-primary">{kicker}</p>
          )}
          <h1 className="type-display-section text-ink">{title}</h1>
          {children}
        </div>
      </Container>
    </Section>
  );
}
