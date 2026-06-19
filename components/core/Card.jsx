import React from "react";

/**
 * BoardAcumen Card — generous 24px radius, soft navy-tinted elevation,
 * fine rules. The default editorial surface for proof, stats, content.
 */
export function Card({
  children,
  variant = "raised",
  padding = "lg",
  accentBar = false,
  interactive = false,
  style = {},
  ...rest
}) {
  const pads = { none: 0, sm: 16, md: 24, lg: 32 };

  const variants = {
    raised: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-md)" },
    flat: { background: "var(--surface-card)", border: "1px solid var(--border-default)", boxShadow: "none" },
    sunken: { background: "var(--surface-sunken)", border: "1px solid var(--border-subtle)", boxShadow: "none" },
    inverse: { background: "var(--gradient-deep)", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "var(--shadow-lg)", color: "var(--text-on-dark)" },
  };

  const base = {
    position: "relative",
    borderRadius: "var(--radius-card)",
    padding: pads[padding],
    overflow: "hidden",
    transition: "transform var(--dur-base) var(--ease), box-shadow var(--dur-base) var(--ease)",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (!interactive) return;
        e.currentTarget.style.transform = "translateY(-3px)";
        e.currentTarget.style.boxShadow = "var(--shadow-lg)";
      }}
      onMouseLeave={(e) => {
        if (!interactive) return;
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = variants[variant].boxShadow;
      }}
      {...rest}
    >
      {accentBar && (
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            height: "100%",
            width: 4,
            background: "var(--gradient-ribbon)",
          }}
        />
      )}
      {children}
    </div>
  );
}
