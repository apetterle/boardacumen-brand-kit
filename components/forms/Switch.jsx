import React from "react";

/**
 * BoardAcumen Switch — a composed toggle. Navy when on, restrained motion.
 */
export function Switch({ checked = false, onChange, disabled = false, label, id, style = {}, ...rest }) {
  const switchId = id || (label ? `sw-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const w = 44, h = 26, knob = 20;

  return (
    <label
      htmlFor={switchId}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <span
        style={{
          position: "relative",
          width: w,
          height: h,
          borderRadius: "var(--radius-full)",
          background: checked ? "var(--color-primary)" : "var(--ba-neutral-3)",
          transition: "background var(--dur-base) var(--ease)",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            position: "absolute",
            top: (h - knob) / 2,
            left: checked ? w - knob - 3 : 3,
            width: knob,
            height: knob,
            borderRadius: "var(--radius-full)",
            background: "#FFFFFF",
            boxShadow: "var(--shadow-sm)",
            transition: "left var(--dur-base) var(--ease)",
          }}
        />
      </span>
      <input
        id={switchId}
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
