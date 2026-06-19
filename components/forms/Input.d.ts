import * as React from "react";

/** Calm editorial text field with fine-rule border and navy focus ring. */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Field label above the control. */
  label?: string;
  /** Helper text below the field. */
  hint?: string;
  /** Error message — overrides hint and turns the field red. */
  error?: string;
  /** Control height. @default "md" */
  size?: "sm" | "md" | "lg";
  /** Optional leading icon node. */
  iconLeft?: React.ReactNode;
  disabled?: boolean;
}

export function Input(props: InputProps): JSX.Element;
