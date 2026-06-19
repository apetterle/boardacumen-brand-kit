import React from "react";

/**
 * BoardAcumen Stat — a big editorial figure with a mono label and sourced
 * citation. Figure in Cormorant serif, label/unit in mono. Always pair a
 * figure with a "source · year".
 */
export function Stat({ figure, unit = "", label, source = "", align = "left", onDark = false, style = {}, ...rest }) {
  const fig = onDark ? "#FFFFFF" : "var(--text-strong)";
  const lab = onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "clamp(48px, 6vw, 72px)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: fig,
        }}
      >
        {figure}
        {unit && (
          <span style={{ fontSize: "0.4em", fontFamily: "var(--font-mono)", fontWeight: 500, marginLeft: 4 }}>
            {unit}
          </span>
        )}
      </div>
      {label && (
        <div style={{ marginTop: 10, fontSize: 15, color: onDark ? "var(--text-on-dark)" : "var(--text-body)", fontWeight: 500 }}>
          {label}
        </div>
      )}
      {source && (
        <div
          style={{
            marginTop: 6,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: lab,
          }}
        >
          {source}
        </div>
      )}
    </div>
  );
}
