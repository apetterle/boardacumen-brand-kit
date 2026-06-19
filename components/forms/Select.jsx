import React from "react";

/**
 * BoardAcumen Select — native select styled as a calm editorial field,
 * matching Input. Fine rule, navy focus, chevron affordance.
 */
export function Select({ label, hint, options = [], size = "md", disabled = false, id, style = {}, ...rest }) {
  const [focused, setFocused] = React.useState(false);
  const heights = { sm: 40, md: 48, lg: 56 };
  const selId = id || (label ? `sel-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, ...style }}>
      {label && (
        <label htmlFor={selId} style={{ fontSize: 13, fontWeight: 600, color: "var(--text-body)" }}>
          {label}
        </label>
      )}
      <div
        style={{
          position: "relative",
          height: heights[size],
          border: `1px solid ${focused ? "var(--color-primary)" : "var(--border-default)"}`,
          borderRadius: "var(--radius-md)",
          background: disabled ? "var(--surface-sunken)" : "var(--surface-card)",
          boxShadow: focused ? "0 0 0 3px rgba(18,57,124,0.12)" : "none",
          transition: "border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease)",
          boxSizing: "border-box",
        }}
      >
        <select
          id={selId}
          disabled={disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            appearance: "none",
            WebkitAppearance: "none",
            width: "100%",
            height: "100%",
            padding: "0 40px 0 14px",
            border: "none",
            outline: "none",
            background: "transparent",
            fontFamily: "var(--font-body)",
            fontSize: 15,
            color: "var(--text-strong)",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
          {...rest}
        >
          {options.map((o) => {
            const value = typeof o === "string" ? o : o.value;
            const text = typeof o === "string" ? o : o.label;
            return <option key={value} value={value}>{text}</option>;
          })}
        </select>
        <svg
          width="16" height="16" viewBox="0 0 24 24" fill="none"
          stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      {hint && <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{hint}</span>}
    </div>
  );
}
