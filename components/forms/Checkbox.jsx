import React from "react";

/**
 * BoardAcumen Checkbox — square with a fine rule, navy fill + check when on.
 */
export function Checkbox({ checked = false, onChange, disabled = false, label, id, style = {}, ...rest }) {
  const cbId = id || (label ? `cb-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <label
      htmlFor={cbId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <span
        style={{
          width: 20,
          height: 20,
          borderRadius: "var(--radius-sm)",
          border: `1.5px solid ${checked ? "var(--color-primary)" : "var(--border-strong)"}`,
          background: checked ? "var(--color-primary)" : "var(--surface-card)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease)",
          flexShrink: 0,
        }}
      >
        {checked && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l4.5 4.5L19 7" />
          </svg>
        )}
      </span>
      <input
        id={cbId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked, e)}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }}
        {...rest}
      />
      {label && <span style={{ fontSize: 15, color: "var(--text-body)" }}>{label}</span>}
    </label>
  );
}
