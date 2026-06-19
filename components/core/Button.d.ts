import * as React from "react";

/**
 * Composed, editorial button with navy gravity and a tight 10px radius.
 * Cyan is never used as a button fill.
 *
 * @startingPoint section="Core" subtitle="Primary, secondary, ghost & inverse buttons" viewport="700x150"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  /** Control height. @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
  /** Optional leading icon node. */
  iconLeft?: React.ReactNode;
  /** Optional trailing icon node. */
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
