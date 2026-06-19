import React from "react";

/**
 * BoardAcumen Badge — a small status/label signal. Semantic colors are used
 * only here in genuine UI contexts (never decoratively in brand art).
 */
export function Badge({ children, tone = "neutral", variant = "soft", style = {}, ...rest }) {
  const tones = {
    neutral: { fg: "var(--ba-neutral-6)", soft: "var(--ba-neutral-1)", solid: "var(--ba-neutral-6)", border: "var(--border-default)" },
    navy: { fg: "var(--ba-navy)", soft: "#E4ECFa", solid: "var(--ba-navy)", border: "#C5D5EE" },
    accent: { fg: "#0B5057", soft: "#D7F2F4", solid: "var(--ba-cyan)", border: "#A9E2E7" },
    success: { fg: "#1C5C55", soft: "#D8ECE9", solid: "var(--ba-success)", border: "#AED6D0" },
    warning: { fg: "#7A5410", soft: "#F7ECD6", solid: "var(--ba-warning)", border: "#E8D2A2" },
    error: { fg: "#8A2F2F", soft: "#F5DEDE", solid: "var(--ba-error)", border: "#E4BcBc" },
  };
  const t = tones[tone] || tones.neutral;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    height: 24,
    padding: "0 10px",
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    borderRadius: "var(--radius-full)",
    lineHeight: 1,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
  };

  const styles = variant === "solid"
    ? { background: t.solid, color: tone === "accent" ? "#06343A" : "#FFFFFF", border: "1px solid transparent" }
    : variant === "outline"
    ? { background: "transparent", color: t.fg, border: `1px solid ${t.border}` }
    : { background: t.soft, color: t.fg, border: "1px solid transparent" };

  return (
    <span style={{ ...base, ...styles, ...style }} {...rest}>
      {children}
    </span>
  );
}
