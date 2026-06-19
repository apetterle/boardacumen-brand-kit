import * as React from "react";

export type SelectOption = string | { value: string; label: string };

/** Native select styled to match Input — fine rule, navy focus, chevron. */
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label?: string;
  hint?: string;
  /** Options as strings or {value,label} objects. */
  options?: SelectOption[];
  /** Control height. @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

export function Select(props: SelectProps): JSX.Element;
