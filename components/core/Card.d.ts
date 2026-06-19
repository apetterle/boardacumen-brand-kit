import * as React from "react";

/**
 * Editorial surface with a generous 24px radius and soft navy-tinted shadow —
 * the default container for proof, stats, and content.
 *
 * @startingPoint section="Core" subtitle="Editorial card surfaces" viewport="700x220"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Surface treatment. @default "raised" */
  variant?: "raised" | "flat" | "sunken" | "inverse";
  /** Inner padding. @default "lg" */
  padding?: "none" | "sm" | "md" | "lg";
  /** Show a ribbon-gradient accent bar on the left edge. */
  accentBar?: boolean;
  /** Lift on hover. */
  interactive?: boolean;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
