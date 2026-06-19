import * as React from "react";

/**
 * Small uppercase status/label signal in IBM Plex Mono. Semantic tones are
 * for genuine UI states only — never decorative brand art.
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color intent. @default "neutral" */
  tone?: "neutral" | "navy" | "accent" | "success" | "warning" | "error";
  /** Fill treatment. @default "soft" */
  variant?: "soft" | "solid" | "outline";
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
