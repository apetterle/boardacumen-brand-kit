import React from "react";

/**
 * BoardAcumen Button — composed, editorial. Tight 10px radius, navy gravity.
 * Cyan is reserved as an accent and never used as a button fill.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  style = {},
  ...rest
}) {
  const heights = { sm: 36, md: 48, lg: 56 };
  const fontSizes = { sm: 14, md: 15, lg: 16 };
  const padX = { sm: 16, md: 24, lg: 28 };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    height: heights[size],
    padding: `0 ${padX[size]}px`,
    width: fullWidth ? "100%" : "auto",
    fontFamily: "var(--font-body)",
    fontSize: fontSizes[size],
    fontWeight: 600,
    letterSpacing: "0.01em",
    lineHeight: 1,
    borderRadius: "var(--radius-button)",
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease)",
    whiteSpace: "nowrap",
    textDecoration: "none",
    boxSizing: "border-box",
  };

  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--color-primary-fg)",
    },
    secondary: {
      background: "transparent",
      color: "var(--color-primary)",
      borderColor: "var(--border-strong)",
    },
    ghost: {
      background: "transparent",
      color: "var(--color-primary)",
    },
    inverse: {
      background: "#FFFFFF",
      color: "var(--color-primary)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === "primary") e.currentTarget.style.background = "var(--color-primary-hover)";
        if (variant === "secondary") e.currentTarget.style.borderColor = "var(--color-primary)";
        if (variant === "ghost") e.currentTarget.style.background = "var(--surface-sunken)";
        if (variant === "inverse") e.currentTarget.style.background = "var(--ba-neutral-1)";
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        e.currentTarget.style.background = variants[variant].background;
        e.currentTarget.style.borderColor = variants[variant].borderColor || "transparent";
      }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "translateY(1px)"; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
