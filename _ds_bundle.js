/* @ds-bundle: {"format":3,"namespace":"BoardAcumenDesignSystem_8e8e82","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Kicker","sourcePath":"components/core/Kicker.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"5818fa536e09","components/core/Badge.jsx":"8fa336a4b245","components/core/Button.jsx":"4f0f0ec4d8de","components/core/Card.jsx":"03e43677c985","components/core/Kicker.jsx":"b544233082c0","components/core/Stat.jsx":"752e6d04617c","components/forms/Checkbox.jsx":"58bd85716df3","components/forms/Input.jsx":"306c73b07c44","components/forms/Select.jsx":"e007238b7af6","components/forms/Switch.jsx":"94beb0c9d416","ui_kits/website/screens.jsx":"27946d634336","ui_kits/website/site-chrome.jsx":"ea34c0316c14"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.BoardAcumenDesignSystem_8e8e82 = window.BoardAcumenDesignSystem_8e8e82 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Avatar — composed initials or portrait on a cool field.
 * Editorial, restrained; supports a small status ring.
 */
function Avatar({
  name = "",
  src = "",
  size = 44,
  tone = "navy",
  style = {},
  ...rest
}) {
  const initials = name.split(" ").map(w => w[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
  const tones = {
    navy: {
      bg: "var(--ba-navy)",
      fg: "#FFFFFF"
    },
    field: {
      bg: "var(--gradient-deep)",
      fg: "#FFFFFF"
    },
    soft: {
      bg: "var(--ba-neutral-1)",
      fg: "var(--ba-navy)"
    },
    accent: {
      bg: "var(--ba-cyan)",
      fg: "#06343A"
    }
  };
  const t = tones[tone] || tones.navy;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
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
      ...style
    }
  }, rest), !src && initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Badge — a small status/label signal. Semantic colors are used
 * only here in genuine UI contexts (never decoratively in brand art).
 */
function Badge({
  children,
  tone = "neutral",
  variant = "soft",
  style = {},
  ...rest
}) {
  const tones = {
    neutral: {
      fg: "var(--ba-neutral-6)",
      soft: "var(--ba-neutral-1)",
      solid: "var(--ba-neutral-6)",
      border: "var(--border-default)"
    },
    navy: {
      fg: "var(--ba-navy)",
      soft: "#E4ECFa",
      solid: "var(--ba-navy)",
      border: "#C5D5EE"
    },
    accent: {
      fg: "#0B5057",
      soft: "#D7F2F4",
      solid: "var(--ba-cyan)",
      border: "#A9E2E7"
    },
    success: {
      fg: "#1C5C55",
      soft: "#D8ECE9",
      solid: "var(--ba-success)",
      border: "#AED6D0"
    },
    warning: {
      fg: "#7A5410",
      soft: "#F7ECD6",
      solid: "var(--ba-warning)",
      border: "#E8D2A2"
    },
    error: {
      fg: "#8A2F2F",
      soft: "#F5DEDE",
      solid: "var(--ba-error)",
      border: "#E4BcBc"
    }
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
    boxSizing: "border-box"
  };
  const styles = variant === "solid" ? {
    background: t.solid,
    color: tone === "accent" ? "#06343A" : "#FFFFFF",
    border: "1px solid transparent"
  } : variant === "outline" ? {
    background: "transparent",
    color: t.fg,
    border: `1px solid ${t.border}`
  } : {
    background: t.soft,
    color: t.fg,
    border: "1px solid transparent"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      ...base,
      ...styles,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Button — composed, editorial. Tight 10px radius, navy gravity.
 * Cyan is reserved as an accent and never used as a button fill.
 */
function Button({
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
  const heights = {
    sm: 36,
    md: 48,
    lg: 56
  };
  const fontSizes = {
    sm: 14,
    md: 15,
    lg: 16
  };
  const padX = {
    sm: 16,
    md: 24,
    lg: 28
  };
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
    boxSizing: "border-box"
  };
  const variants = {
    primary: {
      background: "var(--color-primary)",
      color: "var(--color-primary-fg)"
    },
    secondary: {
      background: "transparent",
      color: "var(--color-primary)",
      borderColor: "var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--color-primary)"
    },
    inverse: {
      background: "#FFFFFF",
      color: "var(--color-primary)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseEnter: e => {
      if (disabled) return;
      if (variant === "primary") e.currentTarget.style.background = "var(--color-primary-hover)";
      if (variant === "secondary") e.currentTarget.style.borderColor = "var(--color-primary)";
      if (variant === "ghost") e.currentTarget.style.background = "var(--surface-sunken)";
      if (variant === "inverse") e.currentTarget.style.background = "var(--ba-neutral-1)";
    },
    onMouseLeave: e => {
      if (disabled) return;
      e.currentTarget.style.background = variants[variant].background;
      e.currentTarget.style.borderColor = variants[variant].borderColor || "transparent";
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "translateY(1px)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "translateY(0)";
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Card — generous 24px radius, soft navy-tinted elevation,
 * fine rules. The default editorial surface for proof, stats, content.
 */
function Card({
  children,
  variant = "raised",
  padding = "lg",
  accentBar = false,
  interactive = false,
  style = {},
  ...rest
}) {
  const pads = {
    none: 0,
    sm: 16,
    md: 24,
    lg: 32
  };
  const variants = {
    raised: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "var(--shadow-md)"
    },
    flat: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-default)",
      boxShadow: "none"
    },
    sunken: {
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-subtle)",
      boxShadow: "none"
    },
    inverse: {
      background: "var(--gradient-deep)",
      border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: "var(--shadow-lg)",
      color: "var(--text-on-dark)"
    }
  };
  const base = {
    position: "relative",
    borderRadius: "var(--radius-card)",
    padding: pads[padding],
    overflow: "hidden",
    transition: "transform var(--dur-base) var(--ease), box-shadow var(--dur-base) var(--ease)",
    boxSizing: "border-box"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseEnter: e => {
      if (!interactive) return;
      e.currentTarget.style.transform = "translateY(-3px)";
      e.currentTarget.style.boxShadow = "var(--shadow-lg)";
    },
    onMouseLeave: e => {
      if (!interactive) return;
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = variants[variant].boxShadow;
    }
  }, rest), accentBar && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      height: "100%",
      width: 4,
      background: "var(--gradient-ribbon)"
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Kicker.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Kicker — the mono uppercase eyebrow that labels a section.
 * Cyan by default; one per block. Optional leading rule (editorial fine line).
 */
function Kicker({
  children,
  tone = "accent",
  rule = false,
  style = {},
  ...rest
}) {
  const colors = {
    accent: "var(--color-accent)",
    navy: "var(--ba-navy)",
    muted: "var(--text-muted)",
    onDark: "var(--ba-cyan-bright)"
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      fontFamily: "var(--font-mono)",
      fontWeight: 500,
      fontSize: 13,
      textTransform: "uppercase",
      letterSpacing: "0.14em",
      color: colors[tone] || colors.accent,
      ...style
    }
  }, rest), rule && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 1,
      background: "currentColor",
      opacity: 0.5
    }
  }), children);
}
Object.assign(__ds_scope, { Kicker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Kicker.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Stat — a big editorial figure with a mono label and sourced
 * citation. Figure in Cormorant serif, label/unit in mono. Always pair a
 * figure with a "source · year".
 */
function Stat({
  figure,
  unit = "",
  label,
  source = "",
  align = "left",
  onDark = false,
  style = {},
  ...rest
}) {
  const fig = onDark ? "#FFFFFF" : "var(--text-strong)";
  const lab = onDark ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "clamp(48px, 6vw, 72px)",
      lineHeight: 1,
      letterSpacing: "-0.02em",
      color: fig
    }
  }, figure, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.4em",
      fontFamily: "var(--font-mono)",
      fontWeight: 500,
      marginLeft: 4
    }
  }, unit)), label && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      fontSize: 15,
      color: onDark ? "var(--text-on-dark)" : "var(--text-body)",
      fontWeight: 500
    }
  }, label), source && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: lab
    }
  }, source));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Checkbox — square with a fine rule, navy fill + check when on.
 */
function Checkbox({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style = {},
  ...rest
}) {
  const cbId = id || (label ? `cb-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: cbId,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: "var(--radius-sm)",
      border: `1.5px solid ${checked ? "var(--color-primary)" : "var(--border-strong)"}`,
      background: checked ? "var(--color-primary)" : "var(--surface-card)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "background var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease)",
      flexShrink: 0
    }
  }, checked && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12l4.5 4.5L19 7"
  }))), /*#__PURE__*/React.createElement("input", _extends({
    id: cbId,
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: "var(--text-body)"
    }
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Input — calm, editorial text field. Fine rule border,
 * navy focus ring, generous height. Optional label, hint, and error.
 */
function Input({
  label,
  hint,
  error,
  size = "md",
  iconLeft = null,
  disabled = false,
  style = {},
  id,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const heights = {
    sm: 40,
    md: 48,
    lg: 56
  };
  const inputId = id || (label ? `in-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const borderColor = error ? "var(--ba-error)" : focused ? "var(--color-primary)" : "var(--border-default)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-body)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      height: heights[size],
      padding: "0 14px",
      background: disabled ? "var(--surface-sunken)" : "var(--surface-card)",
      border: `1px solid ${borderColor}`,
      borderRadius: "var(--radius-md)",
      boxShadow: focused && !error ? "0 0 0 3px rgba(18,57,124,0.12)" : "none",
      transition: "border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease)",
      boxSizing: "border-box"
    }
  }, iconLeft && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      color: "var(--text-muted)"
    }
  }, iconLeft), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      color: "var(--text-strong)",
      minWidth: 0
    }
  }, rest))), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: error ? "var(--ba-error)" : "var(--text-muted)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Select — native select styled as a calm editorial field,
 * matching Input. Fine rule, navy focus, chevron affordance.
 */
function Select({
  label,
  hint,
  options = [],
  size = "md",
  disabled = false,
  id,
  style = {},
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const heights = {
    sm: 40,
    md: 48,
    lg: 56
  };
  const selId = id || (label ? `sel-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 6,
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: selId,
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-body)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: heights[size],
      border: `1px solid ${focused ? "var(--color-primary)" : "var(--border-default)"}`,
      borderRadius: "var(--radius-md)",
      background: disabled ? "var(--surface-sunken)" : "var(--surface-card)",
      boxShadow: focused ? "0 0 0 3px rgba(18,57,124,0.12)" : "none",
      transition: "border-color var(--dur-fast) var(--ease), box-shadow var(--dur-fast) var(--ease)",
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: selId,
    disabled: disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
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
      cursor: disabled ? "not-allowed" : "pointer"
    }
  }, rest), options.map(o => {
    const value = typeof o === "string" ? o : o.value;
    const text = typeof o === "string" ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: value,
      value: value
    }, text);
  })), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-muted)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      position: "absolute",
      right: 14,
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6"
  }))), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * BoardAcumen Switch — a composed toggle. Navy when on, restrained motion.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style = {},
  ...rest
}) {
  const switchId = id || (label ? `sw-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  const w = 44,
    h = 26,
    knob = 20;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: switchId,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      width: w,
      height: h,
      borderRadius: "var(--radius-full)",
      background: checked ? "var(--color-primary)" : "var(--ba-neutral-3)",
      transition: "background var(--dur-base) var(--ease)",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: (h - knob) / 2,
      left: checked ? w - knob - 3 : 3,
      width: knob,
      height: knob,
      borderRadius: "var(--radius-full)",
      background: "#FFFFFF",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--dur-base) var(--ease)"
    }
  })), /*#__PURE__*/React.createElement("input", _extends({
    id: switchId,
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e),
    style: {
      position: "absolute",
      opacity: 0,
      width: 0,
      height: 0
    }
  }, rest)), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: "var(--text-body)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/screens.jsx
try { (() => {
/* Website UI kit — page screens. Composes BoardAcumen primitives + chrome.
   Exports Landing / Assessment / Request to window for index.html. */

const {
  Button,
  Badge,
  Card,
  Stat,
  Avatar,
  Kicker
} = window.BoardAcumenDesignSystem_8e8e82;
const WRAP = {
  maxWidth: "var(--container-max)",
  margin: "0 auto",
  padding: "0 40px"
};

/* Six governance competencies — the product's signal dimensions */
const COMPETENCIES = [{
  n: "01",
  h: "Digital fluency",
  d: "Reading technology risk and opportunity with the same ease as financial statements."
}, {
  n: "02",
  h: "Data governance",
  d: "Knowing what is collected, how it is stewarded, and where accountability sits."
}, {
  n: "03",
  h: "AI oversight",
  d: "Distinguishing capability from claim, and supervision from automation."
}, {
  n: "04",
  h: "Cyber posture",
  d: "Treating resilience as a standing agenda item, not an incident response."
}, {
  n: "05",
  h: "Transformation",
  d: "Sponsoring change with judgment about pace, sequence, and second-order effect."
}, {
  n: "06",
  h: "Talent & culture",
  d: "Assessing whether the organisation can absorb the strategy it has set."
}];
const TIERS = [{
  label: "Emerging",
  v: 34,
  tone: "warning"
}, {
  label: "Developing",
  v: 58,
  tone: "navy"
}, {
  label: "Established",
  v: 76,
  tone: "accent"
}, {
  label: "Distinguished",
  v: 91,
  tone: "success"
}];

/* ---------- Sample readiness gauge, built from primitives ---------- */
function SignalGauge({
  onDark = false
}) {
  const rows = [{
    k: "Digital fluency",
    v: 82
  }, {
    k: "Data governance",
    v: 71
  }, {
    k: "AI oversight",
    v: 58
  }, {
    k: "Cyber posture",
    v: 77
  }];
  const labelColor = onDark ? "var(--text-on-dark)" : "var(--text-body)";
  const trackBg = onDark ? "rgba(255,255,255,0.12)" : "var(--surface-sunken)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, rows.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.k
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: labelColor,
      fontWeight: 500
    }
  }, r.k), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: onDark ? "var(--ba-cyan-bright)" : "var(--color-primary)"
    }
  }, r.v)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      borderRadius: 999,
      background: trackBg,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: r.v + "%",
      height: "100%",
      borderRadius: 999,
      background: "var(--gradient-ribbon)"
    }
  })))));
}

/* ============================ LANDING ============================ */
function Landing({
  onNav
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingTop: 88,
      paddingBottom: 96,
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: 64,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-default)",
      borderRadius: 999,
      padding: "6px 14px",
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--ba-cyan)",
      fontFamily: "var(--font-mono)",
      letterSpacing: "0.1em",
      textTransform: "uppercase"
    }
  }, "Invitation-only platform")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 56,
      lineHeight: 1.06,
      letterSpacing: "-0.02em",
      margin: "0 0 0",
      maxWidth: 560
    }
  }, "The benchmark for digital and AI acumen on the board."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.65,
      color: "var(--text-muted)",
      maxWidth: 500,
      margin: "20px 0 0"
    }
  }, "BoardAcumen measures how prepared your directors are to govern in a world shaped by AI, data, and digital risk \u2014 across six domains, with evidence your board can defend."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      marginTop: 24
    }
  }, ["Scenario-based board dilemmas", "Explainable scoring anchored in rubrics", "Board + individual analytics", "Continuous learning rhythm"].map(t => /*#__PURE__*/React.createElement("span", {
    key: t,
    style: {
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-default)",
      borderRadius: 999,
      padding: "5px 14px",
      fontSize: 13,
      color: "var(--text-body)"
    }
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNav("request")
  }, "Request a board assessment \u2192"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNav("assessment")
  }, "See a sample report")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      marginTop: 14
    }
  }, "Read the research \u2192"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px 32px",
      marginTop: 32
    }
  }, [{
    n: "6",
    l: "Core Competencies"
  }, {
    n: "30%",
    l: "Performance Advantage*"
  }, {
    n: "3",
    l: "Research Pillars"
  }, {
    n: "100%",
    l: "Scenario-Based"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.l
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 36,
      fontWeight: 600,
      color: "var(--color-primary)",
      lineHeight: 1
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, s.l)))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-faint)",
      fontFamily: "var(--font-mono)",
      marginTop: 8
    }
  }, "*MIT CISR research: digitally-savvy boards outperform peers")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-lg)",
      border: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/mockups/chatgpt_insights_mac.png",
    alt: "BoardAcumen platform \u2014 My Insights dashboard",
    style: {
      width: "100%",
      display: "block"
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      borderTop: "1px solid var(--border-subtle)",
      borderBottom: "1px solid var(--border-subtle)",
      background: "var(--surface-card)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...WRAP,
      padding: "26px 40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-faint)"
    }
  }, "Applied across"), ["Audit committees", "Nominating boards", "Advisory firms", "Family offices", "Public bodies"].map(x => /*#__PURE__*/React.createElement("span", {
    key: x,
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 21,
      color: "var(--text-muted)"
    }
  }, x)))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingTop: 88,
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "The six competencies"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 44,
      lineHeight: 1.1,
      margin: "16px 0 0"
    }
  }, "A structured read on governance maturity."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--text-muted)",
      marginTop: 16
    }
  }, "Each dimension is scored against a published rubric, then interpreted by an advisor. The output is a signal to open a conversation \u2014 never an automated judgment of a person.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24,
      marginTop: 48
    }
  }, COMPETENCIES.map(c => /*#__PURE__*/React.createElement(Card, {
    key: c.n,
    variant: "flat",
    interactive: true,
    padding: "lg"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--color-accent)",
      letterSpacing: "0.1em"
    }
  }, c.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 24,
      margin: "12px 0 8px"
    }
  }, c.h), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      color: "var(--text-muted)",
      margin: 0,
      lineHeight: 1.6
    }
  }, c.d))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingTop: 72,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: "lg",
    style: {
      padding: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.8fr 1.2fr",
      gap: 48,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, null, "Maturity ladder"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 36,
      margin: "14px 0 0"
    }
  }, "Four tiers, plainly defined."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      color: "var(--text-muted)",
      marginTop: 14
    }
  }, "Boards rarely move in leaps. The ladder names where a board stands today and what distinguished practice looks like \u2014 so development has a direction.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, TIERS.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.label,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 132,
      fontFamily: "var(--font-display)",
      fontSize: 22,
      color: "var(--text-strong)"
    }
  }, t.label), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 10,
      borderRadius: 999,
      background: "var(--surface-card)",
      border: "1px solid var(--border-default)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: t.v + "%",
      height: "100%",
      background: "var(--gradient-ribbon)"
    }
  })), /*#__PURE__*/React.createElement(Badge, {
    tone: t.tone,
    variant: "soft"
  }, t.v))))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--gradient-deep)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...WRAP,
      padding: "80px 40px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 48,
      color: "#fff",
      margin: 0,
      lineHeight: 1.1
    }
  }, "Bring discernment to the board table."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--text-on-dark-muted)",
      maxWidth: 560,
      margin: "18px auto 0"
    }
  }, "A measured, evidence-based read on governance readiness \u2014 ready in two weeks."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 34,
      display: "flex",
      gap: 14,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    onClick: () => onNav("request")
  }, "Schedule a review"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    onClick: () => onNav("assessment"),
    style: {
      color: "#fff"
    }
  }, "How the signal works")))));
}

/* ============================ ASSESSMENT ============================ */
function Assessment({
  onNav
}) {
  const steps = [{
    n: "01",
    h: "Calibrate",
    d: "Agree the rubric and scope with the chair. No surprises, no hidden weighting."
  }, {
    n: "02",
    h: "Gather",
    d: "Structured self-assessment, board materials, and observed deliberation."
  }, {
    n: "03",
    h: "Interpret",
    d: "An advisor reads the evidence against the rubric — judgment, not a formula."
  }, {
    n: "04",
    h: "Present",
    d: "A composed signal and a development conversation the board will respect."
  }];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingTop: 80,
      paddingBottom: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    rule: true
  }, "The Signal"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 56,
      lineHeight: 1.05,
      margin: "20px 0 0",
      letterSpacing: "-0.02em"
    }
  }, "Evidence in. Judgment applied. A signal out."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 20,
      color: "var(--text-muted)",
      marginTop: 20,
      lineHeight: 1.6
    }
  }, "The assessment is a published rubric interpreted by a human advisor. It is directional and version-pinned \u2014 built to open a conversation, never to rank an individual."))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingBottom: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 1,
      background: "var(--border-default)",
      border: "1px solid var(--border-default)",
      borderRadius: "var(--radius-lg)",
      overflow: "hidden"
    }
  }, steps.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      background: "var(--surface-card)",
      padding: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 12,
      color: "var(--color-accent)",
      letterSpacing: "0.1em"
    }
  }, s.n), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 22,
      margin: "12px 0 8px"
    }
  }, s.h), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 14.5,
      color: "var(--text-muted)",
      margin: 0,
      lineHeight: 1.6
    }
  }, s.d))))), /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 32,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    variant: "raised",
    accentBar: true,
    padding: "lg",
    style: {
      padding: 40
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "Sample composite"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: 28,
      margin: "12px 0 24px"
    }
  }, "Acme Holdings \u2014 Audit Committee"), /*#__PURE__*/React.createElement(SignalGauge, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 26,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, "Composite 58"), /*#__PURE__*/React.createElement(Badge, {
    tone: "accent",
    variant: "outline"
  }, "Developing"), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral",
    variant: "outline"
  }, "Rubric v2.1"))), /*#__PURE__*/React.createElement(Card, {
    variant: "inverse",
    padding: "lg",
    style: {
      padding: 40,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    tone: "onDark"
  }, "What it is not"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "20px 0 0",
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, ["Not a pass/fail grade on a director", "Not an automated verdict", "Not a benchmark league table", "Not a substitute for the board's own judgment"].map(x => /*#__PURE__*/React.createElement("li", {
    key: x,
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start",
      color: "var(--text-on-dark)",
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ba-cyan-bright)",
      fontFamily: "var(--font-mono)"
    }
  }, "\u2014"), x))))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    onClick: () => onNav("request")
  }, "Request the full methodology"))));
}

/* ============================ REQUEST ============================ */
function Request({
  onNav,
  Input,
  Select,
  Checkbox
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      ...WRAP,
      paddingTop: 80,
      paddingBottom: 96,
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: 72,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, {
    rule: true
  }, "Advisory desk"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 48,
      lineHeight: 1.08,
      margin: "20px 0 0",
      letterSpacing: "-0.02em"
    }
  }, "Schedule a review."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      color: "var(--text-muted)",
      marginTop: 18,
      lineHeight: 1.6
    }
  }, "Tell us about the board. An advisor responds within two working days to agree scope and the rubric before any assessment begins."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Andiara Petterle",
    tone: "navy"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 600,
      color: "var(--text-strong)"
    }
  }, "Andiara Petterle"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--text-muted)"
    }
  }, "Lead advisor, Board Intelligence"))), /*#__PURE__*/React.createElement(Card, {
    variant: "sunken",
    padding: "md",
    style: {
      marginTop: 32,
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontStyle: "italic",
      fontFamily: "var(--font-display)",
      fontSize: 20,
      color: "var(--text-body)",
      lineHeight: 1.5
    }
  }, "\u201CWrite like a trusted advisor, not a promoter. Let insight land with space around it.\u201D"))), /*#__PURE__*/React.createElement(Card, {
    variant: "raised",
    padding: "lg",
    style: {
      padding: 40
    }
  }, /*#__PURE__*/React.createElement(FormBody, {
    Input: Input,
    Select: Select,
    Checkbox: Checkbox
  }))));
}
function FormBody({
  Input,
  Select,
  Checkbox
}) {
  const [sent, setSent] = React.useState(false);
  const [consent, setConsent] = React.useState(true);
  if (sent) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "40px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 56,
        height: 56,
        borderRadius: 999,
        background: "var(--surface-sunken)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 20px"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--ba-success)",
        fontSize: 28
      }
    }, "\u2713")), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: 28,
        margin: "0 0 8px"
      }
    }, "Request received."), /*#__PURE__*/React.createElement("p", {
      style: {
        color: "var(--text-muted)",
        margin: 0
      }
    }, "An advisor will respond within two working days."), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 24
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      onClick: () => setSent(false)
    }, "Submit another")));
  }
  return /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    placeholder: "Jane Director",
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    type: "email",
    placeholder: "jane@board.org",
    required: true
  })), /*#__PURE__*/React.createElement(Input, {
    label: "Organisation",
    placeholder: "Acme Holdings plc"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Board type",
    options: ["Audit committee", "Nominating board", "Full board", "Advisory board"]
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Timeframe",
    options: ["This quarter", "Next quarter", "Exploratory"]
  })), /*#__PURE__*/React.createElement(Input, {
    label: "What prompts the review?",
    placeholder: "A short note on context"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    checked: consent,
    onChange: setConsent,
    label: "I have authority to schedule a board review"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    type: "submit",
    style: {
      marginTop: 6
    }
  }, "Send to the advisory desk"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "var(--text-faint)",
      textAlign: "center",
      margin: 0,
      letterSpacing: "0.04em"
    }
  }, "De-identified \xB7 Consent-based \xB7 No automated verdicts"));
}
Object.assign(window, {
  Landing,
  Assessment,
  Request
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/site-chrome.jsx
try { (() => {
/* Website UI kit — shared chrome (Nav + Footer).
   Composes BoardAcumen design-system primitives. Exports to window. */

const {
  Button
} = window.BoardAcumenDesignSystem_8e8e82;
function Nav({
  onNav,
  current
}) {
  const links = [{
    id: "methodology",
    label: "Methodology",
    view: "landing"
  }, {
    id: "what-you-get",
    label: "What You Get",
    view: "assessment"
  }, {
    id: "pricing",
    label: "Pricing",
    view: "request"
  }, {
    id: "faq",
    label: "FAQ",
    view: "landing"
  }];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 500,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "var(--nav-height)",
      padding: "0 40px",
      background: "rgba(248,251,253,0.82)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/mono-black.png",
    alt: "BoardAcumen",
    style: {
      height: 28,
      cursor: "pointer"
    },
    onClick: () => onNav("landing")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 4
    }
  }, links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.id,
    onClick: () => onNav(l.view),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: 500,
      padding: "8px 16px",
      borderRadius: "var(--radius-md)",
      color: current === l.view ? "var(--color-primary)" : "var(--text-body)"
    }
  }, l.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNav("request"),
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: 500,
      color: "var(--text-body)"
    }
  }, "Sign In"), /*#__PURE__*/React.createElement("button", {
    onClick: () => onNav("request"),
    style: {
      background: "none",
      border: "1px solid var(--border-strong)",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-body)",
      padding: "8px 16px",
      borderRadius: "var(--radius-md)"
    }
  }, "Get Pricing"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => onNav("request")
  }, "Book a Demo \u2192")));
}
function Footer({
  onNav
}) {
  const cols = [{
    h: "Platform",
    items: ["Assessment", "Six competencies", "Maturity tiers", "Director reports"]
  }, {
    h: "Research",
    items: ["Academic foundation", "Methodology", "Rubric v2.1", "MIT CISR"]
  }, {
    h: "Contact",
    items: ["hello@boardacumen.com", "Advisory desk", "boardacumen.com"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--ba-field)",
      color: "var(--text-on-dark)",
      padding: "64px 40px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "2fr 1fr 1fr 1fr",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo/mono-white.png",
    alt: "BoardAcumen",
    style: {
      height: 30
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-on-dark-muted)",
      maxWidth: 280,
      marginTop: 18,
      fontSize: 14,
      lineHeight: 1.6
    }
  }, "A directional, evidence-based signal to open development conversations \u2014 never an automated verdict on a person.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      textTransform: "uppercase",
      letterSpacing: "0.12em",
      color: "var(--ba-cyan-bright)",
      marginBottom: 16
    }
  }, c.h), c.items.map(i => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      margin: "0 0 10px",
      fontSize: 14,
      color: "var(--text-on-dark-muted)"
    }
  }, i))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "40px auto 0",
      paddingTop: 24,
      borderTop: "1px solid rgba(255,255,255,0.1)",
      display: "flex",
      justifyContent: "space-between",
      fontSize: 12,
      color: "var(--text-on-dark-muted)",
      fontFamily: "var(--font-mono)",
      letterSpacing: "0.04em"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 BoardAcumen \xB7 Board Intelligence with Discernment"), /*#__PURE__*/React.createElement("span", null, "Directional \xB7 Human-interpreted \xB7 Version-pinned \xB7 Never a verdict")));
}
Object.assign(window, {
  Nav,
  Footer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/site-chrome.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Kicker = __ds_scope.Kicker;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

})();
