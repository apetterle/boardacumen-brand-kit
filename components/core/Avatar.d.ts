import * as React from "react";

/** Composed initials or portrait avatar on a cool field. */
export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Full name — initials are derived when no image is given. */
  name?: string;
  /** Optional image URL. */
  src?: string;
  /** Diameter in px. @default 44 */
  size?: number;
  /** Background treatment. @default "navy" */
  tone?: "navy" | "field" | "soft" | "accent";
}

export function Avatar(props: AvatarProps): JSX.Element;
