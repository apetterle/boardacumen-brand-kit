import * as React from "react";

/** Square checkbox — fine rule, navy fill and check when on. */
export interface CheckboxProps {
  checked?: boolean;
  /** Fires with (nextChecked, event). */
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  /** Optional trailing label. */
  label?: string;
  id?: string;
  style?: React.CSSProperties;
}

export function Checkbox(props: CheckboxProps): JSX.Element;
