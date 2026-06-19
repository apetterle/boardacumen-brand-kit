import * as React from "react";

/** Mono uppercase eyebrow that labels a section. One per block; cyan by default. */
export interface KickerProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color. @default "accent" */
  tone?: "accent" | "navy" | "muted" | "onDark";
  /** Show a short leading rule (editorial fine line). */
  rule?: boolean;
  children?: React.ReactNode;
}

export function Kicker(props: KickerProps): JSX.Element;
