import React from "react";

/**
 * BoardAcumen Kicker — the mono uppercase eyebrow that labels a section.
 * Cyan by default; one per block. Optional leading rule (editorial fine line).
 */
export function Kicker({ children, tone = "accent", rule = false, style = {}, ...rest }) {
  const colors = {
    accent: "var(--color-accent)",
    navy: "var(--ba-navy)",
    muted: "var(--text-muted)",
    onDark: "var(--ba-cyan-bright)",
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        fontFamily: "var(--font-mono)",
        fontWeight: 500,
        fontSize: 13,
        textTransform: "uppercase",
        letterSpacing: "0.14em",
        color: colors[tone] || colors.accent,
        ...style,
      }}
      {...rest}
    >
      {rule && <span style={{ width: 28, height: 1, background: "currentColor", opacity: 0.5 }} />}
      {children}
    </span>
  );
}
