import * as React from "react";

/** Composed toggle — navy when on, restrained motion. */
export interface SwitchProps {
  checked?: boolean;
  /** Fires with (nextChecked, event). */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  /** Optional trailing label. */
  label?: string;
  id?: string;
  style?: React.CSSProperties;
}

export function Switch(props: SwitchProps): JSX.Element;
