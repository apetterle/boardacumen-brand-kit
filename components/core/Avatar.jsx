import React from "react";

/**
 * BoardAcumen Avatar — composed initials or portrait on a cool field.
 * Editorial, restrained; supports a small status ring.
 */
export function Avatar({ name = "", src = "", size = 44, tone = "navy", style = {}, ...rest }) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const tones = {
    navy: { bg: "var(--ba-navy)", fg: "#FFFFFF" },
    field: { bg: "var(--gradient-deep)", fg: "#FFFFFF" },
    soft: { bg: "var(--ba-neutral-1)", fg: "var(--ba-navy)" },
    accent: { bg: "var(--ba-cyan)", fg: "#06343A" },
  };
  const t = tones[tone] || tones.navy;

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: "var(--radius-full)",
        background: src ? `center/cover no-repeat url(${src})` : t.bg,
        color: t.fg,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: size * 0.36,
        letterSpacing: "0.02em",
        flexShrink: 0,
        boxShadow: "inset 0 0 0 1px rgba(17,35,56,0.08)",
        boxSizing: "border-box",
        ...style,
      }}
      {...rest}
    >
      {!src && initials}
    </div>
  );
}
