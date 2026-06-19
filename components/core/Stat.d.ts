import * as React from "react";

/**
 * A big editorial figure (Cormorant serif) with a mono label and sourced
 * citation. Always pair a figure with a "source · year".
 */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The headline figure, e.g. "+10.9" or "92%". */
  figure: React.ReactNode;
  /** Small unit appended to the figure, e.g. "pp" or "%". */
  unit?: string;
  /** Supporting label beneath the figure. */
  label?: React.ReactNode;
  /** Mono citation, e.g. "ROE · MIT, 2023". */
  source?: string;
  /** Text alignment. @default "left" */
  align?: "left" | "center" | "right";
  /** Render light for dark surfaces. */
  onDark?: boolean;
}

export function Stat(props: StatProps): JSX.Element;
