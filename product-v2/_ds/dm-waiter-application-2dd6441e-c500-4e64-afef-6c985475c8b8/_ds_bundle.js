/* @ds-bundle: {"format":3,"namespace":"QlubDesignSystem_2dd644","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Money","sourcePath":"components/core/Money.jsx"},{"name":"ProgressBar","sourcePath":"components/core/ProgressBar.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ChecklistItem","sourcePath":"components/data/ChecklistItem.jsx"},{"name":"ListRow","sourcePath":"components/data/ListRow.jsx"},{"name":"BottomNav","sourcePath":"components/navigation/BottomNav.jsx"},{"name":"Fab","sourcePath":"components/navigation/Fab.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"f930cbbc4373","components/core/Badge.jsx":"20dbbef5b96e","components/core/Button.jsx":"259c6d1d455e","components/core/Card.jsx":"1cad589b940b","components/core/IconButton.jsx":"e2e00ee04aa3","components/core/Money.jsx":"759306903c76","components/core/ProgressBar.jsx":"59424d63bb8b","components/core/Switch.jsx":"9a7f748d4154","components/core/Tag.jsx":"77429c053a5d","components/data/ChecklistItem.jsx":"2e066902272c","components/data/ListRow.jsx":"a3fc696ad9f3","components/navigation/BottomNav.jsx":"cd1c7a4098e4","components/navigation/Fab.jsx":"e8ca3d80f142","ui_kits/merchant-app/App.jsx":"1812c76d16ab","ui_kits/merchant-app/Frame.jsx":"0e5840592d4f","ui_kits/merchant-app/finance.jsx":"18c0a89774d9","ui_kits/merchant-app/grow.jsx":"c1a787ad2167","ui_kits/merchant-app/home.jsx":"b219b9c1a70e","ui_kits/merchant-app/operate2.jsx":"0685814cd3f7","ui_kits/merchant-app/screens.jsx":"22694bcde7d3","ui_kits/merchant-app/secondary.jsx":"a3531ceb623a","ui_kits/merchant-app/waiters.jsx":"d4f054f55782","ui_kits/merchant-app/wizard.jsx":"abbede78142e","uploads/Qlub Merchant/ai-agent.jsx":"f31f83535432","uploads/Qlub Merchant/app.jsx":"c12a95a0d498","uploads/Qlub Merchant/competitors.jsx":"a842ece03f08","uploads/Qlub Merchant/detail-screens.jsx":"613883c8797f","uploads/Qlub Merchant/hubs.jsx":"30475b78f6db","uploads/Qlub Merchant/ios-frame.jsx":"d67eb3ffe562","uploads/Qlub Merchant/ops-sections.jsx":"79057e9f9e58","uploads/Qlub Merchant/pulse.jsx":"9e532316e835","uploads/Qlub Merchant/restaurant-screens.jsx":"081a33cc3e36","uploads/Qlub Merchant/screens.jsx":"e56455b483de","uploads/Qlub Merchant/shared.jsx":"4b3f81640f71","uploads/Qlub Merchant/team-finance.jsx":"0b1fafb0ab8a","uploads/Qlub Merchant/wizard.jsx":"85e4b10de2d3"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.QlubDesignSystem_2dd644 = window.QlubDesignSystem_2dd644 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  xs: 28,
  sm: 36,
  md: 44,
  lg: 56
};

/**
 * qlub Avatar — circular image. Falls back to initials on a tinted
 * disc when no `src` is given.
 */
function Avatar({
  src,
  name = '',
  size = 'md',
  ring = false,
  style = {},
  ...rest
}) {
  const px = SIZES[size] || size;
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: px,
      height: px,
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-sunken)',
      backgroundImage: src ? `url(${src})` : undefined,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      boxShadow: ring ? 'inset 0 0 0 2px var(--white), 0 0 0 1px var(--border-default)' : undefined,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color: 'var(--text-secondary)',
      fontFamily: 'var(--font-sans)',
      fontSize: px * 0.36,
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-tight)',
      overflow: 'hidden',
      ...style
    }
  }, rest), !src && initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  live: {
    fg: 'var(--status-live)',
    bg: 'var(--status-live-soft)'
  },
  alert: {
    fg: 'var(--status-alert)',
    bg: 'var(--status-alert-soft)'
  },
  warn: {
    fg: 'var(--status-warn)',
    bg: 'var(--status-warn-soft)'
  },
  accent: {
    fg: 'var(--accent)',
    bg: 'var(--accent-soft)'
  },
  neutral: {
    fg: 'var(--text-secondary)',
    bg: 'var(--surface-sunken)'
  }
};

/**
 * qlub Badge — small tinted status pill. Tone sets a 10%-alpha fill
 * with a matching hairline and colored text (e.g. green "Live",
 * orange "To Do" / "Needs Attention").
 */
function Badge({
  children,
  tone = 'neutral',
  icon = null,
  style = {},
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-1)',
      height: 22,
      padding: '0 8px',
      borderRadius: 'var(--radius-xs)',
      background: t.bg,
      boxShadow: `inset 0 0 0 1px ${t.bg}`,
      color: t.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-tight)',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Button — pill-shaped action.
 * Primary = solid near-black; secondary = white with hairline border;
 * ghost = transparent; accent = brand purple. Full-width by default
 * inside cards (the app stacks them edge-to-edge).
 */
function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  disabled = false,
  iconLeft = null,
  iconRight = null,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      height: 36,
      padding: '0 16px',
      font: 'var(--text-xs)'
    },
    md: {
      height: 48,
      padding: '0 24px',
      font: 'var(--text-sm)'
    },
    lg: {
      height: 56,
      padding: '0 28px',
      font: 'var(--text-base)'
    }
  };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary: {
      background: 'var(--surface-inverse)',
      color: 'var(--text-on-dark)',
      boxShadow: 'none'
    },
    secondary: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      boxShadow: 'inset 0 0 0 1px var(--border-default)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      boxShadow: 'none'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--text-on-dark)',
      boxShadow: 'none'
    }
  };
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 'var(--space-2)',
      width: block ? '100%' : 'auto',
      height: s.height,
      padding: s.padding,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-sans)',
      fontSize: s.font,
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-tight)',
      lineHeight: 1,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'transform var(--dur-fast) var(--ease-standard), opacity var(--dur-fast) var(--ease-standard)',
      whiteSpace: 'nowrap',
      ...v,
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(var(--press-scale))';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Card — white surface, 16px radius, wide soft shadow.
 * `frost` renders the translucent blurred variant used over imagery.
 * `pad` toggles the default 20px inset.
 */
function Card({
  children,
  frost = false,
  pad = true,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: frost ? 'var(--surface-frost)' : 'var(--surface-card)',
      backdropFilter: frost ? 'blur(var(--blur-frost))' : undefined,
      WebkitBackdropFilter: frost ? 'blur(var(--blur-frost))' : undefined,
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-card)',
      padding: pad ? 'var(--space-5)' : 0,
      boxSizing: 'border-box',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub IconButton — circular icon-only control. Default is the white
 * surface with hairline used for back / filter / search in headers.
 */
function IconButton({
  children,
  variant = 'surface',
  size = 44,
  style = {},
  ...rest
}) {
  const variants = {
    surface: {
      background: 'var(--surface-card)',
      color: 'var(--text-primary)',
      boxShadow: 'var(--shadow-card)'
    },
    inverse: {
      background: 'var(--surface-inverse)',
      color: 'var(--text-on-dark)',
      boxShadow: 'none'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-primary)',
      boxShadow: 'none'
    }
  };
  const v = variants[variant] || variants.surface;
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      borderRadius: 'var(--radius-full)',
      cursor: 'pointer',
      transition: 'transform var(--dur-fast) var(--ease-standard)',
      ...v,
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'scale(var(--press-scale))';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Money.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Money — currency display. A small, lighter symbol precedes a
 * bold figure (e.g. "£ 6,420"). Pass a pre-formatted `amount` string
 * or a number (grouped with commas).
 */
function Money({
  amount,
  currency = '£',
  size = 'md',
  style = {},
  ...rest
}) {
  const SIZES = {
    sm: {
      sym: 12,
      fig: 16
    },
    md: {
      sym: 16,
      fig: 22
    },
    lg: {
      sym: 20,
      fig: 28
    },
    xl: {
      sym: 24,
      fig: 40
    }
  };
  const s = SIZES[size] || SIZES.md;
  const figure = typeof amount === 'number' ? amount.toLocaleString('en-GB') : amount;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 'var(--space-1)',
      fontFamily: 'var(--font-sans)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-primary)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.sym,
      fontWeight: 'var(--weight-medium)'
    }
  }, currency), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: s.fig,
      fontWeight: 'var(--weight-bold)'
    }
  }, figure));
}
Object.assign(__ds_scope, { Money });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Money.jsx", error: String((e && e.message) || e) }); }

// components/core/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  accent: 'var(--accent)',
  live: 'var(--status-live)',
  alert: 'var(--status-alert)',
  warn: 'var(--status-warn)'
};

/**
 * qlub ProgressBar — rounded track with a tinted fill. Tone follows
 * the metric: purple (default/setup), green (healthy redemption),
 * orange (under-performing).
 */
function ProgressBar({
  value = 0,
  tone = 'accent',
  height = 8,
  style = {},
  ...rest
}) {
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      width: '100%',
      height,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--track)',
      overflow: 'hidden',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${pct}%`,
      height: '100%',
      borderRadius: 'var(--radius-pill)',
      background: TONES[tone] || TONES.accent,
      transition: 'width var(--dur-slow) var(--ease-out)'
    }
  }));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Switch — pill toggle. Purple track when on, white knob with a
 * soft float shadow. Controlled via `checked` + `onChange`.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      width: 52,
      height: 30,
      padding: 3,
      border: 'none',
      borderRadius: 'var(--radius-pill)',
      background: checked ? 'var(--accent)' : 'var(--border-default)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: checked ? 'flex-end' : 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background var(--dur-base) var(--ease-standard)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 'var(--radius-full)',
      background: 'var(--white)',
      boxShadow: 'var(--shadow-float)',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  }));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Tag — neutral filter/attribute chip (e.g. "Returning",
 * "Post-payment", "WhatsApp"). Light sunken fill, fully rounded.
 * `active` flips it to the dark selected state.
 */
function Tag({
  children,
  active = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 28,
      padding: '0 12px',
      borderRadius: 'var(--radius-pill)',
      background: active ? 'var(--surface-inverse)' : 'var(--surface-sunken)',
      color: active ? 'var(--text-on-dark)' : 'var(--text-secondary)',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-tight)',
      lineHeight: 1,
      whiteSpace: 'nowrap',
      cursor: 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/data/ChecklistItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub ChecklistItem — a row in a setup checklist. `done` shows a filled
 * green disc with a check; otherwise an orange alert disc, typically with
 * a "To Do" badge trailing.
 */
function ChecklistItem({
  label,
  done = false,
  trailing = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3) 0',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      height: 24,
      flexShrink: 0,
      borderRadius: 'var(--radius-full)',
      background: done ? 'var(--status-live)' : 'var(--status-alert)',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--white)'
    }
  }, done ? /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  })) : /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "13",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "3",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "7",
    x2: "12",
    y2: "13"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "17",
    x2: "12",
    y2: "17"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--weight-medium)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-heading)'
    }
  }, label), trailing);
}
Object.assign(__ds_scope, { ChecklistItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ChecklistItem.jsx", error: String((e && e.message) || e) }); }

// components/data/ListRow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub ListRow — the standard tappable row inside a card: an optional
 * leading visual (avatar / icon), a title + subtitle stack, and trailing
 * content (a value, badge, or chevron). Used for members, waiters,
 * settings, etc.
 */
function ListRow({
  leading = null,
  title,
  subtitle,
  trailing = null,
  onClick,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    onClick: onClick,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
      padding: 'var(--space-3) var(--space-4)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      cursor: onClick ? 'pointer' : 'default',
      ...style
    }
  }, rest), leading, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-base)',
      fontWeight: 'var(--weight-semibold)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-heading)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, title), subtitle != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--text-xs)',
      fontWeight: 'var(--weight-regular)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-secondary)'
    }
  }, subtitle)), trailing);
}
Object.assign(__ds_scope, { ListRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ListRow.jsx", error: String((e && e.message) || e) }); }

// components/navigation/BottomNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub BottomNav — floating white pill tab bar. The active item gets a
 * soft purple-tinted pill behind its icon + label. Pair with <Fab/>,
 * which floats to its right in the app.
 */
function BottomNav({
  items = [],
  activeIndex = 0,
  onSelect,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--space-1)',
      padding: 'var(--space-2)',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-pill)',
      boxShadow: 'var(--shadow-card)',
      ...style
    }
  }, rest), items.map((item, i) => {
    const active = i === activeIndex;
    return /*#__PURE__*/React.createElement("button", {
      key: (item.label || i) + (active ? '-on' : '-off'),
      "data-active": active ? 'true' : 'false',
      onClick: () => onSelect && onSelect(i),
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        minWidth: 60,
        height: 50,
        padding: '0 10px',
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        background: active ? 'var(--accent-soft)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--slate-600)',
        fontFamily: 'var(--font-label)',
        fontSize: 'var(--text-2xs)',
        fontWeight: active ? 'var(--weight-semibold)' : 'var(--weight-medium)',
        letterSpacing: 'var(--tracking-tight)',
        cursor: 'pointer',
        transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard)'
      }
    }, item.icon, /*#__PURE__*/React.createElement("span", null, item.label));
  }));
}
Object.assign(__ds_scope, { BottomNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/BottomNav.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Fab.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * qlub Fab — black circular floating action button with a float shadow.
 * Sits bottom-right beside the BottomNav. Defaults to a "+" if no
 * child icon is supplied.
 */
function Fab({
  children,
  size = 64,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    style: {
      width: size,
      height: size,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: 'none',
      borderRadius: 'var(--radius-full)',
      background: 'var(--surface-inverse)',
      color: 'var(--text-on-dark)',
      boxShadow: 'var(--shadow-float)',
      cursor: 'pointer',
      transition: 'transform var(--dur-fast) var(--ease-standard)',
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'scale(var(--press-scale))';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), children || /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "5",
    x2: "12",
    y2: "19"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  })));
}
Object.assign(__ds_scope, { Fab });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Fab.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/App.jsx
try { (() => {
/* global React, ReactDOM, PhoneFrame, BottomNav, Header,
   HomeScreen, OperateHub, GrowHub, MoneyHub,
   PulseScreen, RewardsScreen, MyClubScreen, AnalyticsScreen, MoreScreen,
   ActionCenterScreen, FinanceScreen, PaymentsScreen, ReviewsScreen, WaitersScreen,
   DevicesScreen, PricingScreen, PayAtTableScreen, ReportsScreen, NetworkScreen,
   CompetitorsScreen, ReferralScreen, TemplatesScreen, UsersScreen, SettingsScreen,
   ChannelsScreen, HelpScreen, MemberDetail, CampaignDetail, AccountSheet,
   CreateWizard, AIAgentSheet */
// qlub Merchant Console — routing shell.

const SECONDARY = ["actions", "finance", "payments", "reviews", "waiters", "devices", "pricing", "paytable", "reports", "network", "competitors", "referral", "templates", "users", "settings", "channels", "help", "more", "club"];
function App() {
  const [route, setRoute] = React.useState("home");
  const [secondary, setSecondary] = React.useState(null);
  const [drawer, setDrawer] = React.useState(null);
  const [navHidden, setNavHidden] = React.useState(false);
  const lastY = React.useRef(0);

  // hide bottom nav on scroll-down, show on scroll-up (capture descendant .qm-scroll)
  React.useEffect(() => {
    const onScroll = e => {
      const el = e.target;
      if (!el.classList || !el.classList.contains("qm-scroll")) return;
      const y = el.scrollTop;
      if (y > lastY.current + 6 && y > 40) setNavHidden(true);else if (y < lastY.current - 6) setNavHidden(false);
      lastY.current = y;
    };
    document.addEventListener("scroll", onScroll, true);
    return () => document.removeEventListener("scroll", onScroll, true);
  }, []);
  React.useEffect(() => {
    setNavHidden(false);
    lastY.current = 0;
  }, [route, secondary]);
  const openCreate = g => setDrawer({
    kind: "wizard",
    goal: g
  });
  const openAI = initial => setDrawer({
    kind: "ai",
    initial
  });
  const goalRouter = g => {
    if (g === "templates") setSecondary("templates");else if (g === "mission") setDrawer({
      kind: "mission"
    });else if (g === "custom-segment") setDrawer({
      kind: "wizard",
      goal: "loyalty"
    });else openCreate(g);
  };
  const handleRoute = k => {
    if (SECONDARY.includes(k)) setSecondary(k);else {
      setSecondary(null);
      setRoute(k);
    }
  };
  const pop = () => setSecondary(null);
  const primary = {
    home: /*#__PURE__*/React.createElement(HomeScreen, {
      onRoute: handleRoute,
      onCreate: () => openCreate(),
      onPickGoal: goalRouter,
      onOpenMember: n => setDrawer({
        kind: "member",
        name: n
      }),
      onAskAI: openAI,
      onOpenAccount: () => setDrawer({
        kind: "account"
      })
    }),
    operate: /*#__PURE__*/React.createElement(OperateHub, {
      onRoute: handleRoute
    }),
    grow: /*#__PURE__*/React.createElement(GrowHub, {
      onRoute: handleRoute,
      onCreate: () => openCreate(),
      onPickGoal: goalRouter
    }),
    money: /*#__PURE__*/React.createElement(MoneyHub, {
      onRoute: handleRoute
    }),
    pulse: /*#__PURE__*/React.createElement(PulseScreen, {
      onOpenMember: n => setDrawer({
        kind: "member",
        name: n
      }),
      onBack: () => setRoute("operate")
    }),
    campaigns: /*#__PURE__*/React.createElement(RewardsScreen, {
      onCreate: () => openCreate(),
      onPickGoal: goalRouter,
      onOpenCampaign: c => setDrawer({
        kind: "campaign",
        c
      }),
      onBack: () => setRoute("grow")
    }),
    myclub: /*#__PURE__*/React.createElement(MyClubScreen, {
      onOpenMember: n => setDrawer({
        kind: "member",
        name: n
      }),
      onPickGoal: goalRouter,
      onPickSegment: seg => setDrawer({
        kind: "wizard",
        goal: seg.goal || "loyalty",
        audience: {
          label: seg.label,
          count: seg.count
        }
      }),
      onBack: () => setRoute("grow")
    }),
    analytics: /*#__PURE__*/React.createElement(AnalyticsScreen, {
      onRoute: handleRoute,
      onBack: () => setRoute("money"),
      onAsk: q => setDrawer({
        kind: "ai",
        initial: q
      })
    })
  };
  const sec = {
    more: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
      title: "More",
      sub: "Workspace",
      onBack: pop
    }), /*#__PURE__*/React.createElement(MoreScreen, {
      onRoute: k => setSecondary(k)
    })),
    actions: /*#__PURE__*/React.createElement(ActionCenterScreen, {
      onBack: pop,
      onRoute: k => setSecondary(k),
      onAsk: a => setDrawer({
        kind: "ai",
        initial: "Explain this: " + a.t
      })
    }),
    finance: /*#__PURE__*/React.createElement(FinanceScreen, {
      onBack: pop,
      onRoute: k => setSecondary(k),
      onStatement: m => setDrawer({
        kind: "statement",
        month: m
      }),
      onBank: () => setDrawer({
        kind: "bank"
      })
    }),
    payments: /*#__PURE__*/React.createElement(PaymentsScreen, {
      onBack: pop
    }),
    reviews: /*#__PURE__*/React.createElement(ReviewsScreen, {
      onBack: pop,
      onPickGoal: g => {
        pop();
        openCreate(g);
      },
      onReply: r => setDrawer({
        kind: "reply",
        review: r
      })
    }),
    waiters: /*#__PURE__*/React.createElement(WaitersScreen, {
      onBack: pop,
      onNewMission: () => setDrawer({
        kind: "mission"
      })
    }),
    devices: /*#__PURE__*/React.createElement(DevicesScreen, {
      onBack: pop
    }),
    pricing: /*#__PURE__*/React.createElement(PricingScreen, {
      onBack: pop
    }),
    paytable: /*#__PURE__*/React.createElement(PayAtTableScreen, {
      onBack: pop
    }),
    reports: /*#__PURE__*/React.createElement(ReportsScreen, {
      onBack: pop,
      onGenerate: k => setDrawer({
        kind: "genreport",
        kindName: k
      }),
      onSchedule: () => setDrawer({
        kind: "schedule"
      })
    }),
    network: /*#__PURE__*/React.createElement(NetworkScreen, {
      onBack: pop
    }),
    competitors: /*#__PURE__*/React.createElement(CompetitorsScreen, {
      onBack: pop,
      onPickGoal: g => {
        pop();
        openCreate(g);
      },
      onAsk: q => setDrawer({
        kind: "ai",
        initial: q
      })
    }),
    referral: /*#__PURE__*/React.createElement(ReferralScreen, {
      onBack: pop
    }),
    templates: /*#__PURE__*/React.createElement(TemplatesScreen, {
      onBack: pop,
      onPickGoal: g => {
        pop();
        openCreate(g);
      }
    }),
    users: /*#__PURE__*/React.createElement(UsersScreen, {
      onBack: pop,
      onInvite: () => setDrawer({
        kind: "invite"
      }),
      onNewRole: () => setDrawer({
        kind: "newrole"
      })
    }),
    club: /*#__PURE__*/React.createElement(ClubScreen, {
      onBack: pop
    }),
    settings: /*#__PURE__*/React.createElement(SettingsScreen, {
      onBack: pop
    }),
    channels: /*#__PURE__*/React.createElement(ChannelsScreen, {
      onBack: pop
    }),
    help: /*#__PURE__*/React.createElement(HelpScreen, {
      onBack: pop
    })
  };
  return /*#__PURE__*/React.createElement(PhoneFrame, null, /*#__PURE__*/React.createElement("div", {
    key: "screen-" + route,
    style: {
      display: "flex",
      flexDirection: "column",
      flex: 1,
      minHeight: 0
    }
  }, primary[route] || primary.home), /*#__PURE__*/React.createElement(BottomNav, {
    key: "nav-" + (secondary || route),
    active: secondary || route,
    onRoute: handleRoute,
    onCreate: () => openCreate(),
    hidden: navHidden
  }), secondary && /*#__PURE__*/React.createElement("div", {
    key: "sec"
  }, sec[secondary]), drawer?.kind === "wizard" && /*#__PURE__*/React.createElement(CreateWizard, {
    initialGoal: drawer.goal,
    initialAudience: drawer.audience,
    onClose: () => setDrawer(null),
    onPublish: () => {
      setDrawer(null);
      setSecondary(null);
      setRoute("campaigns");
    },
    onMission: () => setDrawer({
      kind: "mission"
    }),
    onAskAI: () => setDrawer({
      kind: "ai"
    })
  }), drawer?.kind === "member" && /*#__PURE__*/React.createElement(MemberDetail, {
    name: drawer.name,
    onClose: () => setDrawer(null),
    onPickGoal: g => {
      setDrawer(null);
      openCreate(g);
    }
  }), drawer?.kind === "campaign" && /*#__PURE__*/React.createElement(CampaignDetail, {
    c: drawer.c,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "ai" && /*#__PURE__*/React.createElement(AIAgentSheet, {
    initialAsk: drawer.initial,
    onClose: () => setDrawer(null),
    onUseDraft: d => setDrawer({
      kind: "wizard",
      goal: d.goal,
      audience: d.audience
    })
  }), drawer?.kind === "account" && /*#__PURE__*/React.createElement(AccountSheet, {
    onClose: () => setDrawer(null),
    onRoute: handleRoute
  }), drawer?.kind === "mission" && /*#__PURE__*/React.createElement(NewMissionSheet, {
    onClose: () => setDrawer(null)
  }), drawer?.kind === "invite" && /*#__PURE__*/React.createElement(InviteUserSheet, {
    onClose: () => setDrawer(null)
  }), drawer?.kind === "newrole" && /*#__PURE__*/React.createElement(NewRoleSheet, {
    onClose: () => setDrawer(null)
  }), drawer?.kind === "reply" && /*#__PURE__*/React.createElement(ReplySheet, {
    review: drawer.review,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "statement" && /*#__PURE__*/React.createElement(StatementSheet, {
    month: drawer.month,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "bank" && /*#__PURE__*/React.createElement(BankSheet, {
    onClose: () => setDrawer(null)
  }), drawer?.kind === "genreport" && /*#__PURE__*/React.createElement(GenerateReportSheet, {
    kind: drawer.kindName,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "schedule" && /*#__PURE__*/React.createElement(ScheduleSheet, {
    onClose: () => setDrawer(null)
  }), /*#__PURE__*/React.createElement("div", {
    key: "home-ind",
    style: {
      position: "absolute",
      bottom: 9,
      left: "50%",
      transform: "translateX(-50%)",
      width: 139,
      height: 5,
      borderRadius: 100,
      background: "var(--ink-700)",
      opacity: 0.85,
      zIndex: 70,
      pointerEvents: "none"
    }
  }));
}
function Stage() {
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const fit = () => setScale(Math.min(1, (window.innerWidth - 40) / 402, (window.innerHeight - 40) / 868));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 402 * scale,
      height: 868 * scale
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      transform: `scale(${scale})`,
      transformOrigin: "top left",
      width: 402,
      height: 868
    }
  }, /*#__PURE__*/React.createElement(App, null)));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Stage, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/Frame.jsx
try { (() => {
/* global React */
// qlub Merchant Console — shared frame, icons, atoms, data.
// Loads the qlub design-system bundle components from window namespace.

const DS = window.QlubDesignSystem_2dd644 || {};

/* ============ ICON (Lucide data → inline React SVG) ============ */
// Map app-semantic names → Lucide PascalCase keys.
const ICO_MAP = {
  home: "House",
  pulse: "Activity",
  grow: "TrendingUp",
  money: "Banknote",
  plus: "Plus",
  x: "X",
  chevR: "ChevronRight",
  chevL: "ChevronLeft",
  chevD: "ChevronDown",
  chevU: "ChevronUp",
  search: "Search",
  bell: "Bell",
  filter: "ListFilter",
  calendar: "Calendar",
  clock: "Clock",
  gift: "Gift",
  trendUp: "TrendingUp",
  trendDn: "TrendingDown",
  store: "Store",
  diamond: "Gem",
  qr: "QrCode",
  edit: "Pencil",
  eye: "Eye",
  pause: "Pause",
  play: "Play",
  alert: "TriangleAlert",
  sparkles: "Sparkles",
  ai: "Sparkles",
  money2: "CreditCard",
  wallet: "Wallet",
  phone: "Smartphone",
  target: "Target",
  trophy: "Trophy",
  rocket: "Rocket",
  check: "Check",
  settings: "Settings",
  info: "Info",
  review: "MessageSquare",
  sunrise: "Sunrise",
  lightning: "Zap",
  external: "ExternalLink",
  share: "Share2",
  lock: "Lock",
  copy: "Copy",
  logout: "LogOut",
  globe: "Globe",
  percent: "Percent",
  receipt: "ReceiptText",
  link: "Link2",
  banknote: "Banknote",
  refund: "RotateCcw",
  crown: "Crown",
  medal: "Medal",
  flag: "Flag",
  device: "TabletSmartphone",
  idcard: "IdCard",
  shield: "ShieldCheck",
  report: "FileText",
  fire: "Flame",
  users: "Users",
  club: "Star",
  campaign: "Megaphone",
  chart: "ChartColumn",
  more: "Ellipsis",
  hi: "Hand",
  table: "Grid2x2",
  camera: "Camera",
  chat: "MessageCircle",
  send: "Send",
  mic: "Mic",
  restaurant: "Utensils",
  segments: "Layers",
  wifi: "Wifi",
  signal: "SignalHigh",
  battery: "BatteryMedium",
  star: "Star",
  arrowUp: "ArrowUpRight",
  bolt: "Zap",
  heart: "Heart",
  mapPin: "MapPin",
  tag: "Tag",
  clipboard: "ClipboardList",
  arrowR: "ArrowRight",
  menu: "Menu",
  google: "Chrome",
  mission: "Trophy",
  spark: "Sparkles",
  bag: "ShoppingBag",
  utensils: "Utensils",
  split: "Split",
  printer: "Printer",
  download: "Download",
  trash: "Trash2",
  dollar: "DollarSign",
  history: "History",
  key: "KeyRound",
  mail: "Mail",
  octagon: "OctagonAlert",
  rotate: "RotateCcw",
  ticket: "Ticket",
  badge: "BadgeCheck",
  cup: "CupSoda"
};
function Ico({
  name,
  size = 24,
  stroke = 2,
  color = "#0C0C0C",
  solid = false,
  style = {}
}) {
  // Linear/outline icons everywhere — `solid` is intentionally ignored.
  const key = ICO_MAP[name] || name;
  const base = {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: "inline-block",
      flexShrink: 0,
      ...style
    }
  };
  const lib = window.lucide && window.lucide.icons;
  const data = lib && (lib[key] || lib[name]);
  if (!data) return React.createElement("svg", base);
  const nodes = Array.isArray(data) ? data : data.toSvg ? null : data;
  const children = (nodes || []).map((node, i) => {
    if (!Array.isArray(node)) return null;
    const [tag, attrs] = node;
    const a = {
      key: i
    };
    for (const k in attrs) a[k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = attrs[k];
    return React.createElement(tag, a);
  });
  return React.createElement("svg", base, children);
}

/* ============ STATUS BAR + PHONE FRAME ============ */
function StatusBar() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 54,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 32px",
      flexShrink: 0,
      position: "relative",
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "#0C0C0C"
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "signal",
    size: 18,
    color: "#0C0C0C",
    solid: true
  }), /*#__PURE__*/React.createElement(Ico, {
    name: "wifi",
    size: 18,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement(Ico, {
    name: "battery",
    size: 26,
    color: "#0C0C0C"
  })));
}
function PhoneFrame({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 480,
      height: 1020,
      borderRadius: 60,
      background: "var(--surface-app)",
      boxShadow: "0 40px 90px rgba(33,32,46,0.32), inset 0 0 0 1px rgba(0,0,0,0.05)",
      overflow: "hidden",
      position: "relative",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 14,
      left: "50%",
      transform: "translateX(-50%)",
      width: 132,
      height: 38,
      background: "var(--ink-800)",
      borderRadius: 100,
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement(StatusBar, null), /*#__PURE__*/React.createElement("div", {
    className: "qm-app"
  }, children));
}

/* ============ HEADER ============ */
function Header({
  title,
  sub,
  onBack,
  right,
  flush
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-head" + (flush ? " flush" : "")
  }, onBack && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      width: 38,
      height: 38,
      borderRadius: "50%",
      background: "var(--surface-card)",
      boxShadow: "var(--shadow-card)",
      display: "grid",
      placeItems: "center",
      border: "none",
      color: "var(--text-primary)",
      flexShrink: 0,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "chevL",
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-head-mid"
  }, sub && /*#__PURE__*/React.createElement("div", {
    className: "sub"
  }, sub), /*#__PURE__*/React.createElement("h1", null, title)), right);
}
function HeaderIconBtn({
  name,
  onClick,
  dot
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: 40,
      height: 40,
      borderRadius: "50%",
      background: "var(--surface-card)",
      boxShadow: "var(--shadow-card)",
      display: "grid",
      placeItems: "center",
      border: "none",
      color: "var(--text-primary)",
      position: "relative",
      flexShrink: 0,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: name,
    size: 18
  }), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 8,
      right: 9,
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "var(--status-alert)",
      border: "2px solid var(--surface-card)"
    }
  }));
}

/* ============ SECTION HEAD ============ */
function Sect({
  title,
  link,
  onLink
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, title), link && /*#__PURE__*/React.createElement("span", {
    className: "qm-link",
    onClick: onLink
  }, link, " ", /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 14,
    color: "var(--text-link)"
  })));
}

/* ============ MONEY ============ */
function Money({
  v,
  sym = "£",
  size = 22,
  color = "var(--text-heading)"
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "baseline",
      gap: 3,
      color,
      letterSpacing: "-0.02em"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-money-sym",
    style: {
      fontSize: size * 0.62
    }
  }, sym), /*#__PURE__*/React.createElement("span", {
    className: "qm-money-fig",
    style: {
      fontSize: size
    }
  }, v));
}

/* ============ STATUS PILL ============ */
const STATUS = {
  live: {
    l: "Live",
    tone: "live"
  },
  draft: {
    l: "Draft",
    tone: "neutral"
  },
  scheduled: {
    l: "Scheduled",
    tone: "accent"
  },
  paused: {
    l: "Paused",
    tone: "warn"
  },
  attention: {
    l: "Needs attention",
    tone: "alert"
  },
  purple: {
    l: "Active",
    tone: "accent"
  }
};
function Status({
  status,
  label,
  icon
}) {
  const m = STATUS[status] || {
    l: label || status,
    tone: "neutral"
  };
  return /*#__PURE__*/React.createElement(DS.Badge, {
    tone: m.tone,
    icon: icon
  }, label || m.l);
}

/* ============ BOTTOM NAV + FAB ============ */
function BottomNav({
  active,
  onRoute,
  onCreate,
  hidden
}) {
  const tabs = [{
    key: "home",
    ic: "home",
    l: "Home",
    dot: "var(--status-alert)"
  }, {
    key: "grow",
    ic: "grow",
    l: "Grow"
  }, {
    key: "myclub",
    ic: "club",
    l: "My Club"
  }, {
    key: "money",
    ic: "banknote",
    l: "Finance"
  }, {
    key: "operate",
    ic: "pulse",
    l: "Operate",
    dot: "var(--status-live)"
  }];
  const owns = {
    home: ["home", "actions"],
    operate: ["operate", "pulse", "waiters", "paytable", "devices", "pricing", "users"],
    grow: ["grow", "campaigns", "reviews", "referral", "network", "competitors", "templates", "segments", "club"],
    myclub: ["myclub"],
    money: ["money", "finance", "payments", "analytics", "reports"]
  };
  const isOn = k => (owns[k] || []).includes(active);
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-navwrap" + (hidden ? " hidden" : "")
  }, /*#__PURE__*/React.createElement("nav", {
    className: "qm-tabbar"
  }, tabs.map(t => {
    const on = isOn(t.key);
    return /*#__PURE__*/React.createElement("button", {
      key: t.key,
      className: "qm-tab" + (on ? " on" : ""),
      onClick: () => onRoute(t.key)
    }, /*#__PURE__*/React.createElement(Ico, {
      name: t.ic,
      size: 22,
      solid: on,
      color: on ? "#0C0C0C" : "#616475",
      stroke: 1.9
    }), t.l, t.dot && !on && /*#__PURE__*/React.createElement("span", {
      className: "nd",
      style: {
        background: t.dot
      }
    }));
  })), /*#__PURE__*/React.createElement("button", {
    className: "qm-fab",
    onClick: onCreate
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "plus",
    size: 24,
    stroke: 2.2,
    color: "#fff"
  })));
}

/* ============ EMPTY ============ */
function Empty({
  ico,
  title,
  desc,
  cta,
  onCta
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-empty"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ec"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ico,
    size: 22
  })), /*#__PURE__*/React.createElement("h4", null, title), /*#__PURE__*/React.createElement("p", null, desc), cta && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    onClick: onCta
  }, cta)));
}

/* ============ DATA ============ */
const QM = {};
QM.members = [{
  n: "Eleanor Whitcombe",
  v: 24,
  s: "4,180",
  t: "Gold",
  seg: "Loyal regular",
  last: "Yesterday",
  reviews: 3
}, {
  n: "James Holloway",
  v: 14,
  s: "2,080",
  t: "Gold",
  seg: "Loyal regular",
  last: "3 days ago",
  reviews: 1
}, {
  n: "Charles Pemberton",
  v: 18,
  s: "3,140",
  t: "Gold",
  seg: "High-value",
  last: "1 week ago",
  reviews: 0
}, {
  n: "Charlotte Bramley",
  v: 5,
  s: "920",
  t: "Silver",
  seg: "Review advocate",
  last: "6 days ago",
  reviews: 2
}, {
  n: "Isabella Fairfax",
  v: 6,
  s: "1,080",
  t: "Silver",
  seg: "Review advocate",
  last: "5 days ago",
  reviews: 4
}, {
  n: "Thomas Ashby",
  v: 8,
  s: "1,420",
  t: "Silver",
  seg: "At-risk",
  last: "38 days ago",
  reviews: 0
}, {
  n: "Olivia Hartwell",
  v: 11,
  s: "1,920",
  t: "Silver",
  seg: "At-risk",
  last: "42 days ago",
  reviews: 1
}, {
  n: "Sophie Atkinson",
  v: 1,
  s: "62",
  t: "Bronze",
  seg: "First-timer",
  last: "2 hours ago",
  reviews: 0
}, {
  n: "Henry Pritchard",
  v: 1,
  s: "32",
  t: "Bronze",
  seg: "First-timer",
  last: "4 days ago",
  reviews: 0
}, {
  n: "Beatrice Mitford",
  v: 3,
  s: "352",
  t: "Bronze",
  seg: "Returning",
  last: "2 weeks ago",
  reviews: 0
}];
QM.avatarSrc = ["avatar-1", "avatar-2", "avatar-3", "avatar-4", "avatar-5"].map(n => `../../assets/avatars/${n}.png`);
QM.avatarFor = name => {
  const i = QM.members.findIndex(m => m.n === name);
  return i >= 0 && i < 5 ? QM.avatarSrc[i] : undefined;
};
QM.campaigns = [{
  id: "c1",
  n: "Tier 2 unlock — 3 visits in 30d",
  status: "live",
  aud: "Returning",
  ch: ["Post-payment", "In-app"],
  red: "142 / 220",
  redP: 65,
  infl: "18.9k",
  end: "in 11d",
  goal: "loyalty"
}, {
  id: "c2",
  n: "Review advocates · £10 credit",
  status: "live",
  aud: "Review advocates",
  ai: true,
  ch: ["WhatsApp", "Email"],
  red: "17 / 24",
  redP: 71,
  infl: "6.4k",
  end: "in 22d",
  goal: "reviews"
}, {
  id: "c3",
  n: "Quiet hours — Tue/Wed 2–5pm",
  status: "live",
  aud: "Everyone",
  ch: ["WhatsApp", "Discovery"],
  red: "38 / 90",
  redP: 42,
  infl: "6.4k",
  end: "recurring",
  goal: "offpeak"
}, {
  id: "c4",
  n: "Welcome — First Visit 15%",
  status: "attention",
  aud: "First-timers",
  ch: ["Restaurant page"],
  red: "11 / 64",
  redP: 17,
  infl: "2.2k",
  end: "in 16d",
  goal: "new"
}, {
  id: "c5",
  n: "Birthday treat — May",
  status: "scheduled",
  aud: "Birthday this month",
  ch: ["Email"],
  red: "— / 28",
  redP: 0,
  infl: "—",
  end: "starts May 18",
  goal: "loyalty"
}, {
  id: "c6",
  n: "Winback — 30+ day lapsed",
  status: "draft",
  aud: "At-risk regulars",
  ai: true,
  ch: ["WhatsApp"],
  red: "— / 42",
  redP: 0,
  infl: "—",
  end: "—",
  goal: "winback"
}, {
  id: "c7",
  n: "Wine pairing — Thursdays",
  status: "paused",
  aud: "Wine drinkers",
  ch: ["Post-payment"],
  red: "6 / 40",
  redP: 15,
  infl: "1.8k",
  end: "paused",
  goal: "loyalty"
}];
QM.goals = [{
  id: "new",
  ic: "users",
  t: "Bring new customers",
  d: "Welcome offer for net-new diners."
}, {
  id: "firstback",
  ic: "target",
  t: "Bring back guests",
  d: "Time-bound nudge after first visit."
}, {
  id: "loyalty",
  ic: "club",
  t: "Reward loyal guests",
  d: "Unlock perks for top tier members."
}, {
  id: "mission",
  ic: "trophy",
  t: "Run a mission",
  d: "Gamified ladder — spend or visit milestones each unlock a reward."
}, {
  id: "winback",
  ic: "sunrise",
  t: "Reactivate at-risk",
  d: "Welcome-back for drifting guests."
}, {
  id: "reviews",
  ic: "review",
  t: "Boost reviews",
  d: "Reward verified 5★ reviews."
}, {
  id: "offpeak",
  ic: "clock",
  t: "Fill quiet hours",
  d: "Auto-offer on slow days/slots."
}];
QM.benefits = [{
  id: "pctoff",
  l: "% off the bill",
  ex: "15% off",
  ic: "gift",
  d: "A straight percentage taken off the bill subtotal at checkout. Best for first-visit or quiet-hour pushes."
}, {
  id: "flatoff",
  l: "Flat £ off",
  ex: "£10 off",
  ic: "money2",
  d: "A fixed £ amount deducted from the bill. Predictable cost per redemption — easier to budget than %."
}, {
  id: "credit",
  l: "Wallet credit",
  ex: "£8 credit",
  ic: "wallet",
  d: "Issued as qlub wallet credit the diner can spend on their next visit. Strongest pull for repeat behaviour."
}, {
  id: "cashback",
  l: "Cashback",
  ex: "5% back",
  ic: "camera",
  d: "A percentage of the bill is returned to the diner's wallet after payment. Rewards spend instead of capping it."
}, {
  id: "free",
  l: "Free item",
  ex: "Free dessert",
  ic: "tag",
  d: "A specific menu item added at no charge — dessert, side, drink. Great surprise-and-delight, low perceived cost."
}, {
  id: "bogo",
  l: "BOGO (Buy One Get One)",
  ex: "2-for-1 mains",
  ic: "cup",
  d: "Buy one qualifying item, get a second free or half-price. Drives bigger orders and group visits."
}, {
  id: "upgrade",
  l: "Tier upgrade",
  ex: "Silver tier",
  ic: "badge",
  d: "Bumps the diner straight to a higher loyalty tier. Use to thank a milestone visit or kickstart a stuck segment."
}, {
  id: "booking",
  l: "Priority booking",
  ex: "24h early",
  ic: "ticket",
  d: "Members see your booking windows earlier than other diners. Soft, no-cost perk that scales infinitely."
}];
QM.segments = [{
  l: "All members",
  c: 1248,
  ic: "users"
}, {
  l: "First-timers",
  c: 286,
  ic: "bag"
}, {
  l: "Returning",
  c: 412,
  ic: "rotate"
}, {
  l: "Loyal regulars",
  c: 168,
  ic: "heart"
}, {
  l: "At-risk regulars",
  c: 42,
  ic: "octagon"
}, {
  l: "Review advocates",
  c: 17,
  ic: "chat"
}, {
  l: "High-value (>£240/visit)",
  c: 38,
  ic: "chart"
}, {
  l: "Birthday this month",
  c: 28,
  ic: "calendar"
}];
QM.channels = [{
  id: "resto",
  ic: "store",
  l: "Restaurant page",
  d: "Banner on your profile",
  free: true
}, {
  id: "checkout",
  ic: "qr",
  l: "Pay-at-table checkout",
  d: "Visible during payment",
  free: true
}, {
  id: "post",
  ic: "phone",
  l: "Post-payment",
  d: "Shown after a paid bill",
  free: true
}, {
  id: "disc",
  ic: "diamond",
  l: "qlub+ discovery",
  d: "Network discovery feed",
  free: true
}, {
  id: "wa",
  ic: "phone",
  l: "WhatsApp",
  d: "1-tap to opted-in members",
  perMsg: 0.04
}, {
  id: "email",
  ic: "external",
  l: "Email",
  d: "For opted-in members",
  perMsg: 0.01
}];
QM.audiencesByGoal = {
  new: {
    label: "First-timers",
    count: 286
  },
  firstback: {
    label: "First-time guests (last 7d)",
    count: 64
  },
  loyalty: {
    label: "Returning at 2 visits",
    count: 72
  },
  mission: {
    label: "All members",
    count: 1248
  },
  winback: {
    label: "At-risk regulars",
    count: 42
  },
  reviews: {
    label: "Review advocates",
    count: 17
  },
  offpeak: {
    label: "Everyone",
    count: 1248
  }
};

/* ============ TIER BADGE (uses brand images) ============ */
const TIER_IMG = {
  Gold: "../../assets/tiers/gold.png",
  Silver: "../../assets/tiers/silver.png",
  Bronze: "../../assets/tiers/bronze.png"
};
function TierBadge({
  tier,
  h = 24
}) {
  const src = TIER_IMG[tier];
  if (!src) return null;
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: tier,
    style: {
      height: h,
      width: "auto",
      display: "block",
      flexShrink: 0
    }
  });
}

/* ============ "ASK ANYTHING" PILL → CIRCLE (animated, video avatar) ============ */
function AskAnything({
  onClick
}) {
  const [collapsed, setCollapsed] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setCollapsed(true), 2400);
    return () => clearTimeout(t);
  }, []);
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      border: "none",
      cursor: "pointer",
      padding: 0,
      background: "transparent",
      height: 46,
      whiteSpace: "nowrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      borderRadius: "50%",
      flexShrink: 0,
      overflow: "hidden",
      boxShadow: "var(--shadow-card)",
      background: "#fff",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "assets/ai-video.mp4",
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    poster: "assets/assistant.png",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      borderRadius: "50%"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      height: 46,
      paddingRight: collapsed ? 0 : 16,
      background: collapsed ? "transparent" : "#fff",
      boxShadow: collapsed ? "none" : "var(--shadow-card)",
      borderRadius: 9999,
      marginLeft: collapsed ? 0 : -52,
      paddingLeft: collapsed ? 0 : 56,
      maxWidth: collapsed ? 0 : 180,
      opacity: collapsed ? 0 : 1,
      overflow: "hidden",
      transition: "max-width var(--dur-slow) var(--ease-out), opacity var(--dur-base) var(--ease-standard), padding var(--dur-slow) var(--ease-out)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: "var(--accent)",
      letterSpacing: "-0.02em"
    }
  }, "Ask Anything")));
}

/* ============ small inline AI explain chip ============ */
function AskAIChip({
  onClick,
  label = "Ask AI"
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      border: "none",
      cursor: "pointer",
      background: "var(--accent-soft)",
      color: "var(--accent)",
      borderRadius: 9999,
      padding: "5px 11px",
      fontSize: 11.5,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 13,
    color: "var(--accent)",
    solid: true
  }), " ", label);
}

/* ============ Hamburger / more button ============ */
function HamburgerBtn({
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      display: "grid",
      placeItems: "center",
      border: "none",
      color: "#0C0C0C",
      flexShrink: 0,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "menu",
    size: 20
  }));
}
Object.assign(window, {
  DS,
  Ico,
  StatusBar,
  PhoneFrame,
  Header,
  HeaderIconBtn,
  Sect,
  Money,
  Status,
  BottomNav,
  Empty,
  QM,
  TierBadge,
  AskAnything,
  AskAIChip,
  HamburgerBtn
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/Frame.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/finance.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM */
// Finance flow — Overview/Payouts/Statements, Reports, Payments + sheets.

function FFull({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, children);
}
function FSheet({
  title,
  children,
  foot,
  onClose
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: {
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 24px 6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)"
    }
  }, title), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body",
    style: {
      padding: "14px 24px 8px"
    }
  }, children), foot && /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot",
    style: {
      padding: "12px 24px 28px"
    }
  }, foot)));
}
function PickRow({
  label,
  opts,
  val,
  set,
  cols
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 10
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: cols ? "grid" : "flex",
      gridTemplateColumns: cols ? `repeat(${cols},1fr)` : undefined,
      gap: 10,
      flexWrap: cols ? undefined : "wrap"
    }
  }, opts.map(o => {
    const on = val === o;
    return /*#__PURE__*/React.createElement("button", {
      key: o,
      onClick: () => set(o),
      style: {
        padding: "13px 18px",
        borderRadius: 9999,
        border: on ? "none" : "1px solid #DEE4EB",
        background: on ? "#0C0C0C" : "#fff",
        color: on ? "#fff" : "#616475",
        fontSize: 14,
        fontWeight: 600,
        fontFamily: "var(--font-sans)",
        letterSpacing: "-0.02em",
        cursor: "pointer",
        whiteSpace: "nowrap"
      }
    }, o);
  })));
}
function PdfIcon() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 48,
      flexShrink: 0,
      borderRadius: 7,
      background: "#E8453C",
      position: "relative",
      display: "grid",
      placeItems: "center",
      boxShadow: "0 2px 6px rgba(232,69,60,0.3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      right: 0,
      width: 12,
      height: 12,
      background: "#fff",
      clipPath: "polygon(100% 0, 0 0, 100% 100%)",
      opacity: 0.35
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 800,
      color: "#fff",
      letterSpacing: "0.02em"
    }
  }, "PDF"));
}
function FinTabs({
  tab,
  setTab
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 8px",
      background: "var(--surface-card)",
      display: "flex",
      gap: 10
    }
  }, [["overview", "Overview"], ["payouts", "Payouts"], ["statements", "Statements"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    style: {
      flex: 1,
      padding: "12px 8px",
      borderRadius: 9999,
      border: tab === k ? "none" : "1px solid #DEE4EB",
      background: tab === k ? "#0C0C0C" : "#fff",
      color: tab === k ? "#fff" : "#616475",
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer"
    }
  }, l)));
}

/* ===================== FINANCE ===================== */
function FinanceScreen({
  onBack,
  onRoute,
  onStatement,
  onBank
}) {
  const [tab, setTab] = React.useState("overview");
  return /*#__PURE__*/React.createElement(FFull, null, /*#__PURE__*/React.createElement(Header, {
    title: "Finance",
    sub: "Payouts, fees & statements",
    onBack: onBack
  }), /*#__PURE__*/React.createElement(FinTabs, {
    tab: tab,
    setTab: setTab
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, tab === "overview" && /*#__PURE__*/React.createElement(FinOverview, {
    onRoute: onRoute
  }), tab === "payouts" && /*#__PURE__*/React.createElement(FinPayouts, {
    onBank: onBank
  }), tab === "statements" && /*#__PURE__*/React.createElement(FinStatements, {
    onStatement: onStatement
  })));
}
function FinOverview({
  onRoute
}) {
  const fees = [["qlub platform fee", "1.2% of GMV", "£748"], ["Card processing", "1.4% + £0.20", "£890"], ["Payout fee", "£0.50 per payout", "£12"], ["Chargebacks", "2 disputes", "£270"]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Next Payout"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 34,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)",
      marginTop: 6
    }
  }, "\xA38,420.60"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, "Mon 9 Jun \xB7 HSBC \u2022\u20224471"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, [["Gross", "£9,840"], ["Fees", "−£1,420"], ["Tips", "£1,200"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 4,
      letterSpacing: "-0.02em"
    }
  }, v))))), /*#__PURE__*/React.createElement(Sect, {
    title: "This Month"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, [["Net · 30d", "£62.4k"], ["Qlub Fees", "£1.9k"], ["Tips To Staff", "£4.8k"], ["Refunds", "£340"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "var(--surface-sunken)",
      borderRadius: 14,
      padding: "16px 16px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 6,
      letterSpacing: "-0.02em"
    }
  }, v))))), /*#__PURE__*/React.createElement(Sect, {
    title: "Fee Breakdown"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, fees.map(([t, d, v], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "16px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconRight: /*#__PURE__*/React.createElement(Ico, {
      name: "arrowR",
      size: 16
    }),
    onClick: () => onRoute("payments")
  }, "View All Transactions")));
}
function FinPayouts({
  onBank
}) {
  const payouts = [["£7,840.20", "2 Jun 2026"], ["£6,210.00", "26 May 2026"], ["£8,940.50", "19 May 2026"], ["£8,940.50", "12 May 2026"]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, "Payout History"), /*#__PURE__*/React.createElement("span", {
    className: "qm-link"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "share",
    size: 15,
    color: "var(--text-link)"
  }), " Export")), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      padding: "4px 18px"
    }
  }, payouts.map(([v, d], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "16px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d, " \xB7 HSBC \u2022\u20224471")), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live"
  }, "Paid")))), /*#__PURE__*/React.createElement(Sect, {
    title: "Payout Settings"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      paddingBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Schedule"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, "Weekly \xB7 Mondays")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      paddingBottom: 16,
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Bank account"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, "HSBC \u2022\u20224471")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconRight: /*#__PURE__*/React.createElement(Ico, {
      name: "arrowR",
      size: 16
    }),
    onClick: onBank
  }, "Manage Bank Details"))));
}
function FinStatements({
  onStatement
}) {
  const st = ["May 2026", "April 2026", "March 2026", "February 2026"];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Sect, {
    title: "Monthly Statements"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      padding: "6px 18px"
    }
  }, st.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m,
    onClick: () => onStatement(m),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(PdfIcon, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, m, " statement"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "PDF \xB7 VAT-ready")), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })))));
}

/* ===================== STATEMENT DETAIL ===================== */
function StatementSheet({
  month,
  onClose
}) {
  const rows = [["Gross sales", "£62,400.00", false], ["qlub fees", "−£1,920.00", true], ["Card processing", "−£890.00", true], ["Refunds", "−£340.00", true], ["Tips collected", "£4,820.00", false], ["VAT (20%)", "£10,400.00", false]];
  return /*#__PURE__*/React.createElement(FSheet, {
    title: (month || "May 2026") + " Statement",
    onClose: onClose,
    foot: /*#__PURE__*/React.createElement(DS.Button, {
      variant: "primary",
      block: true,
      iconLeft: /*#__PURE__*/React.createElement(Ico, {
        name: "mail",
        size: 15,
        color: "#fff"
      }),
      onClick: onClose
    }, "Email to Accountant")
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Net Payout"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)",
      marginTop: 6
    }
  }, "\xA348,210.40"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, month || "May 2026", " \xB7 4 payouts")), /*#__PURE__*/React.createElement(Sect, {
    title: "Breakdown"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, rows.map(([l, v, neg], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 500,
      color: "var(--text-heading)"
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: neg ? "var(--status-alert)" : "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    style: {
      flex: 1
    },
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "download",
      size: 14
    })
  }, "PDF"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    style: {
      flex: 1
    },
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "download",
      size: 14
    })
  }, "CSV")));
}

/* ===================== BANK DETAILS ===================== */
function BankSheet({
  onClose
}) {
  const [sched, setSched] = React.useState("Monthly");
  return /*#__PURE__*/React.createElement(FSheet, {
    title: "Bank Details",
    onClose: onClose,
    foot: /*#__PURE__*/React.createElement(DS.Button, {
      variant: "primary",
      block: true,
      iconLeft: /*#__PURE__*/React.createElement(Ico, {
        name: "check",
        size: 15,
        color: "#fff"
      }),
      onClick: onClose
    }, "Save Bank Details")
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 8
    }
  }, "Account Name ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--status-alert)"
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    defaultValue: "The LEDBURY Restaurants Ltd",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      margin: "18px 0 8px"
    }
  }, "Sort Code ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--status-alert)"
    }
  }, "*")), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    defaultValue: "40-12-08",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      margin: "18px 0 8px"
    }
  }, "Account No."), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    defaultValue: "\u2022\u2022\u2022\u2022 4471",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      margin: "18px 0 10px"
    }
  }, "Payout Schedule"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, ["Daily", "Weekly", "Monthly"].map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    onClick: () => setSched(o),
    style: {
      flex: 1,
      padding: "13px 8px",
      borderRadius: 9999,
      border: sched === o ? "none" : "1px solid #DEE4EB",
      background: sched === o ? "#0C0C0C" : "#fff",
      color: sched === o ? "#fff" : "#616475",
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      cursor: "pointer"
    }
  }, o)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 16,
      padding: "14px 16px",
      borderRadius: 14,
      background: "var(--accent-soft)"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "info",
    size: 18,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--accent)",
      lineHeight: 1.45,
      fontWeight: 500
    }
  }, "Bank changes require owner verification and take effect from the next payout cycle.")));
}

/* ===================== PAYMENTS ===================== */
function PaymentsScreen({
  onBack
}) {
  const [filter, setFilter] = React.useState("All");
  const txns = [{
    id: "#503739",
    t: "Table 1 · Today 19:22",
    st: "Accepted",
    paid: "£42.00",
    bill: "£42.00",
    tip: "£5.00"
  }, {
    id: "#503740",
    t: "Table 1 · Today 19:22",
    st: "Accepted",
    paid: "£128.53",
    bill: "£132.00",
    tip: "£0.00"
  }, {
    id: "#356121",
    t: "Table 4 · Today 19:21",
    st: "Accepted",
    paid: "£47.00",
    bill: "£47.00",
    tip: "£6.00"
  }, {
    id: "#723144",
    t: "Table 9 · Today 19:17",
    st: "Refunded",
    paid: "£18.00",
    bill: "£18.00",
    tip: "£0.00"
  }, {
    id: "#356118",
    t: "Table 2 · Today 19:04",
    st: "Accepted",
    paid: "£86.40",
    bill: "£82.00",
    tip: "£4.40"
  }];
  const list = filter === "All" ? txns : txns.filter(t => t.st === filter);
  return /*#__PURE__*/React.createElement(FFull, null, /*#__PURE__*/React.createElement(Header, {
    title: "Payments",
    sub: "Last 30 days \xB7 412 transactions",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "search"
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 10
    }
  }, ["All", "Accepted", "Pending", "Refunded"].map(k => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (filter === k ? " on" : ""),
    onClick: () => setFilter(k)
  }, k))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 10,
      marginBottom: 14
    }
  }, [["£3,820", "Today"], ["£148", "Tips"], ["£62", "Refunds"]].map(([v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-card",
    style: {
      padding: "16px 8px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginTop: 4
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, list.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.id,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, t.id), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, t.t)), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: t.st === "Refunded" ? "alert" : t.st === "Pending" ? "warn" : "live"
  }, t.st)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 14,
      paddingTop: 14,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, [["Paid", t.paid], ["Bill", t.bill], ["Tip", t.tip]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 3,
      letterSpacing: "-0.02em"
    }
  }, v)))))))));
}

/* ===================== REPORTS ===================== */
function ReportsScreen({
  onBack,
  onGenerate,
  onSchedule
}) {
  const gen = [["chart", "Revenue report", "Daily revenue, covers, avg spend"], ["bag", "Sales by item", "Best & worst sellers, margins"], ["utensils", "Staff performance", "Upsell, tips, ratings per server"], ["receipt", "Loyalty report", "Members, repeat rate, reward ROI"], ["report", "Tax & VAT report", "VAT-ready breakdown for accounting"], ["dollar", "Tips report", "Tip distribution by staff & period"]];
  const recent = [["Revenue report · May", "Exported 2 Jun · CSV + PDF"], ["Staff performance · May", "Exported 1 Jun · CSV + PDF"], ["Tax & VAT · Q1", "Exported 15 May · CSV + PDF"]];
  return /*#__PURE__*/React.createElement(FFull, null, /*#__PURE__*/React.createElement(Header, {
    title: "Reports",
    sub: "Scheduled & on-demand",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Auto-Reports"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 6,
      letterSpacing: "-0.02em",
      lineHeight: 1.25
    }
  }, "Weekly summary emailed every Monday 8am"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 6
    }
  }, "To eleanor@theledbury.co.uk \xB7 2 recipients"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconRight: /*#__PURE__*/React.createElement(Ico, {
      name: "arrowR",
      size: 16
    }),
    onClick: onSchedule
  }, "Manage Schedule"))), /*#__PURE__*/React.createElement(Sect, {
    title: "Generate A Report"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, gen.map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      cursor: "pointer"
    },
    onClick: () => onGenerate(t)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: "#0C0C0C",
      display: "grid",
      placeItems: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 20,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement(Sect, {
    title: "Recent Exports"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      padding: "6px 18px"
    }
  }, recent.map(([t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(PdfIcon, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  }))))));
}

/* ===================== GENERATE REPORT ===================== */
function GenerateReportSheet({
  kind,
  onClose
}) {
  const [range, setRange] = React.useState("This Month");
  const [branch, setBranch] = React.useState("Manchester");
  const [group, setGroup] = React.useState("Month");
  const [fmt, setFmt] = React.useState("PDF");
  return /*#__PURE__*/React.createElement(FSheet, {
    title: "Generate Report",
    onClose: onClose,
    foot: /*#__PURE__*/React.createElement(DS.Button, {
      variant: "primary",
      block: true,
      onClick: onClose
    }, "Generate")
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      background: "#0C0C0C",
      display: "grid",
      placeItems: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "chart",
    size: 22,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, kind || "Revenue report"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Daily revenue, covers, avg spend"))), /*#__PURE__*/React.createElement(PickRow, {
    label: "Date Range",
    opts: ["Last 7 Days", "Last 30 Days", "This Month", "This Quarter", "Custom Range"],
    val: range,
    set: setRange,
    cols: 2
  }), /*#__PURE__*/React.createElement(PickRow, {
    label: "Branch",
    opts: ["Manchester", "London", "All Branches"],
    val: branch,
    set: setBranch
  }), /*#__PURE__*/React.createElement(PickRow, {
    label: "Group By",
    opts: ["Day", "Week", "Month"],
    val: group,
    set: setGroup
  }), /*#__PURE__*/React.createElement(PickRow, {
    label: "Format",
    opts: ["PDF", "CSV", "Excel"],
    val: fmt,
    set: setFmt
  }));
}

/* ===================== REPORT SCHEDULE ===================== */
function ScheduleSheet({
  onClose
}) {
  const [on, setOn] = React.useState(true);
  const [freq, setFreq] = React.useState("Daily");
  const [day, setDay] = React.useState("Mon");
  const [emails, setEmails] = React.useState(["eleanor@theledbury.co.uk", "james@theledbury.co.uk"]);
  const [draft, setDraft] = React.useState("");
  return /*#__PURE__*/React.createElement(FSheet, {
    title: "Report Schedule",
    onClose: onClose,
    foot: /*#__PURE__*/React.createElement(DS.Button, {
      variant: "primary",
      block: true,
      onClick: onClose
    }, "Save Schedule")
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Auto-reports"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Email a summary on a schedule")), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: on,
    onChange: setOn
  })), /*#__PURE__*/React.createElement(PickRow, {
    label: "Frequency",
    opts: ["Daily", "Weekly", "Monthly"],
    val: freq,
    set: setFreq
  }), /*#__PURE__*/React.createElement(PickRow, {
    label: "Send On",
    opts: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    val: day,
    set: setDay,
    cols: 4
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 10
    }
  }, "Recipients"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, emails.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "var(--surface-card)",
      boxShadow: "var(--shadow-card)",
      borderRadius: 12,
      padding: "13px 16px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      color: "var(--text-heading)",
      fontWeight: 500
    }
  }, e), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEmails(emails.filter((_, j) => j !== i)),
    style: {
      border: "none",
      background: "none",
      cursor: "pointer",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 16,
    color: "var(--text-secondary)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: draft,
    onChange: e => setDraft(e.target.value),
    placeholder: "example@gmail.com",
    className: "qm-input",
    style: {
      flex: 1,
      padding: "13px 16px"
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (draft.trim()) {
        setEmails([...emails, draft.trim()]);
        setDraft("");
      }
    },
    style: {
      background: "var(--accent)",
      color: "#fff",
      border: "none",
      borderRadius: 14,
      padding: "0 20px",
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "plus",
    size: 15,
    color: "#fff"
  }), " Add"))));
}
Object.assign(window, {
  FinanceScreen,
  StatementSheet,
  BankSheet,
  PaymentsScreen,
  ReportsScreen,
  GenerateReportSheet,
  ScheduleSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/finance.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/grow.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM, TierBadge */
// Grow flow — Club (Overview/Identity/Tiers/Benefits/Visibility), Reviews, Competitors.

function Full({
  children,
  bg
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: bg ? {
      background: bg
    } : null
  }, children);
}

/* ===================== CLUB (tabbed) ===================== */
function ClubScreen({
  onBack
}) {
  const [tab, setTab] = React.useState("overview");
  const tabs = [["overview", "Overview"], ["identity", "Identity"], ["tiers", "Tiers"], ["benefits", "Benefits"], ["visibility", "Visibility"]];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "My Club",
    sub: "Loyalty programme",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      padding: "0 24px 10px",
      margin: 0,
      background: "var(--surface-card)"
    }
  }, tabs.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (tab === k ? " on" : ""),
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, tab === "overview" && /*#__PURE__*/React.createElement(ClubOverview, null), tab === "identity" && /*#__PURE__*/React.createElement(ClubIdentity, null), tab === "tiers" && /*#__PURE__*/React.createElement(ClubTiers, null), tab === "benefits" && /*#__PURE__*/React.createElement(ClubBenefits, null), tab === "visibility" && /*#__PURE__*/React.createElement(ClubVisibility, null)));
}
function ClubOverview() {
  const items = [["Name & Tagline", true], ["Tier Structure (3 Tiers)", true], ["Earn Rules, Visits + Spend", true], ["Default Tier Rewards", true], ["Customer-Facing Card Design", true], ["Welcome Message", true], ["Anti-Abuse Rules", false], ["Brand Pack For QR Posters", false]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Club Setup"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, "6 of 8 Done"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, "75%")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "14px 0 16px"
    }
  }, /*#__PURE__*/React.createElement(DS.ProgressBar, {
    value: 75,
    tone: "accent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, "Club Status"), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: "wifi",
      size: 11,
      color: "var(--status-live)"
    })
  }, "Live")), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: true,
    onChange: () => {}
  }))), /*#__PURE__*/React.createElement(Sect, {
    title: "Setup Checklist"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card",
    style: {
      padding: "6px 18px"
    }
  }, items.map(([l, done]) => /*#__PURE__*/React.createElement(DS.ChecklistItem, {
    key: l,
    label: l,
    done: done,
    trailing: done ? null : /*#__PURE__*/React.createElement(DS.Badge, {
      tone: "alert"
    }, "To Do")
  }))));
}
function Field({
  label,
  value,
  area
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 8
    }
  }, label), area ? /*#__PURE__*/React.createElement("textarea", {
    className: "qm-textarea",
    defaultValue: value,
    style: {
      padding: "14px 16px",
      minHeight: 90
    }
  }) : /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    defaultValue: value,
    style: {
      padding: "14px 16px"
    }
  }));
}
function ClubIdentity() {
  const colors = ["#7D00D4", "#0C0C0C", "#0E7A3C", "#F7561B", "#3C6FB1"];
  const [sel, setSel] = React.useState("#7D00D4");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Field, {
    label: "Club Name",
    value: "The LEDBURY Loyalty Club"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Tagline",
    value: "Quietly Rewarding The Regulars Who Matter.",
    area: true
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Welcome Message",
    value: "Welcome to The Ledbury Loyalty Club. We've reserved a small thank-you for your next visit.",
    area: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 10
    }
  }, "Brand Color"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14
    }
  }, colors.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    onClick: () => setSel(c),
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: c,
      border: "none",
      cursor: "pointer",
      boxShadow: sel === c ? `0 0 0 2px #fff, 0 0 0 4px ${c}` : "none"
    }
  }))));
}
function ClubTiers() {
  const tiers = [{
    t: "Bronze",
    rule: "1 Visit",
    members: 842,
    perks: ["Welcome 15% off", "5% credit-back"]
  }, {
    t: "Silver",
    rule: "3 Visits In 60d",
    members: 312,
    perks: ["10% off all visits", "Priority booking 24h"]
  }, {
    t: "Gold",
    rule: "6 Visits In 90d",
    members: 94,
    perks: ["15% off all visits", "Private booking 48h"]
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Earning Model"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 6,
      letterSpacing: "-0.02em"
    }
  }, "Visit Based")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm"
  }, "Change")), /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, "3 Tiers"), /*#__PURE__*/React.createElement("span", {
    className: "qm-link"
  }, "Add ", /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 14,
    color: "var(--text-link)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, tiers.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.t,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(TierBadge, {
    tier: t.t,
    h: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, t.rule, " | ", t.members, " Members")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm"
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 12,
      flexWrap: "wrap"
    }
  }, t.perks.map(p => /*#__PURE__*/React.createElement("span", {
    key: p,
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--status-live)",
      background: "var(--status-live-soft)",
      borderRadius: 8,
      padding: "5px 10px"
    }
  }, p)))))));
}
function ClubBenefits() {
  const benefits = [["% off the bill", "Discount on total", true], ["Wallet credit", "Cashback to qlub wallet", true], ["Free item", "Complimentary dish/drink", true], ["Priority booking", "Early access to tables", true], ["Birthday treat", "Auto reward in birthday month", false], ["Private events", "Invite to tasting nights", false]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, benefits.map(([t, d, on], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: on,
    onChange: () => {}
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    })
  }, "Add a Benefit")));
}
function ClubVisibility() {
  const surfaces = [["Restaurant page", "Banner on your qlub profile", true], ["Pay-at-table checkout", "Join prompt during payment", true], ["Post-payment", "Soft prompt after a paid bill", true], ["qlub+ discovery", "Featured to nearby diners", true], ["QR table posters", "Printable join codes", false]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Where members can join"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 6,
      lineHeight: 1.5
    }
  }, "Turn on the surfaces where diners can discover and join your club.")), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 12
    }
  }, surfaces.map(([t, d, on], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: on,
    onChange: () => {}
  })))));
}

/* ===================== REVIEWS ===================== */
function ReviewsScreen({
  onBack,
  onPickGoal,
  onReply
}) {
  const [tab, setTab] = React.useState("overall");
  const dist = [[5, 72], [4, 78], [3, 22], [2, 6], [1, 3]];
  const reviews = [{
    n: "James Holloway",
    av: 0,
    stars: 5,
    body: "Quiet corner, beautiful venison tartare. Service was warm without being intrusive.",
    when: "2d ago",
    replied: true,
    waiter: "James H"
  }, {
    n: "Thomas Ashby",
    av: 2,
    stars: 4,
    body: "Food was good but we waited 25 minutes for mains on a quiet Tuesday.",
    when: "3d ago",
    replied: false,
    waiter: "Charlotte B"
  }, {
    n: "Isabella Fairfax",
    av: 4,
    stars: 5,
    body: "Faultless tasting menu and the sommelier was a delight.",
    when: "5d ago",
    replied: false,
    waiter: "James H"
  }];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Reviews",
    sub: "Last 30 Days",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 10px",
      background: "var(--surface-card)",
      display: "flex",
      gap: 10
    }
  }, [["overall", "Overall"], ["waiter", "By Waiter"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    style: {
      padding: "11px 22px",
      borderRadius: 9999,
      border: tab === k ? "none" : "1px solid #DEE4EB",
      background: tab === k ? "#0C0C0C" : "#fff",
      color: tab === k ? "#fff" : "#616475",
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer"
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      gap: 18,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, dist.map(([s, pct]) => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      width: 8
    }
  }, s), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 8,
      borderRadius: 9999,
      background: "var(--track)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      height: "100%",
      width: pct + "%",
      background: "var(--status-warn)",
      borderRadius: 9999
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 44,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.03em",
      lineHeight: 1
    }
  }, "4.4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 1,
      justifyContent: "center",
      margin: "6px 0 4px"
    }
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Ico, {
    key: s,
    name: "star",
    size: 13,
    color: s <= 4 ? "var(--status-warn)" : "var(--border-default)",
    solid: s <= 4
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)"
    }
  }, "2,351 Ratings"))), /*#__PURE__*/React.createElement("div", {
    onClick: () => onPickGoal("reviews"),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 12,
      padding: 16,
      borderRadius: 16,
      background: "linear-gradient(135deg, #F3ECFb 0%, #FBF1F4 100%)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 20,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Boost Reviews"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 2
    }
  }, "Reward Verified Reviews To Lift Your Rating")), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, "Recent"), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "alert"
  }, "2 Need Reply")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, reviews.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarSrc[r.av],
    name: r.n,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, r.n), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 1,
      marginTop: 3
    }
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Ico, {
    key: s,
    name: "star",
    size: 13,
    color: s <= r.stars ? "var(--status-warn)" : "var(--border-default)",
    solid: s <= r.stars
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--text-tertiary)",
      whiteSpace: "nowrap"
    }
  }, r.when)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-strong)",
      lineHeight: 1.5,
      margin: "12px 0"
    }
  }, "\"", r.body, "\""), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      flexWrap: "wrap"
    }
  }, r.replied ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--status-live)",
      background: "var(--status-live-soft)",
      borderRadius: 8,
      padding: "6px 10px",
      display: "inline-flex",
      alignItems: "center",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "check",
    size: 13,
    color: "var(--status-live)"
  }), " Replied") : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--text-secondary)",
      background: "var(--surface-sunken)",
      borderRadius: 8,
      padding: "6px 10px"
    }
  }, "Served by ", r.waiter), !r.replied && /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: "auto"
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "chat",
      size: 13,
      color: "#fff"
    }),
    onClick: () => onReply(r)
  }, "Reply"))))))));
}
function ReplySheet({
  review,
  onClose
}) {
  const [text, setText] = React.useState("");
  const suggestions = ["Thank you so much — we're delighted you enjoyed it!", "We're sorry about the wait — thank you for the honest feedback, we're working on it."];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-scrim",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet",
    style: {
      maxHeight: "84%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Reply to ", review?.n), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "var(--surface-sunken)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      background: "var(--surface-sunken)",
      boxShadow: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 1,
      marginBottom: 8
    }
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Ico, {
    key: s,
    name: "star",
    size: 13,
    color: s <= (review?.stars || 5) ? "var(--status-warn)" : "var(--border-default)",
    solid: s <= (review?.stars || 5)
  }))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-strong)",
      lineHeight: 1.5
    }
  }, "\"", review?.body, "\"")), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)",
      margin: "16px 0 8px",
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 13,
    color: "var(--accent)",
    solid: true
  }), " AI suggestions"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      marginBottom: 16
    }
  }, suggestions.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onClick: () => setText(s),
    style: {
      textAlign: "left",
      border: "1px solid var(--border-default)",
      background: "var(--surface-card)",
      borderRadius: 12,
      padding: "12px 14px",
      fontSize: 13,
      color: "var(--text-strong)",
      cursor: "pointer",
      lineHeight: 1.45,
      fontFamily: "var(--font-sans)"
    }
  }, s))), /*#__PURE__*/React.createElement("textarea", {
    className: "qm-textarea",
    value: text,
    onChange: e => setText(e.target.value),
    placeholder: "Write your reply\u2026",
    style: {
      padding: "14px 16px",
      minHeight: 100
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "send",
      size: 14,
      color: "#fff"
    }),
    onClick: onClose
  }, "Post reply"))));
}

/* ===================== COMPETITORS ===================== */
function CompetitorsScreen({
  onBack,
  onPickGoal,
  onAsk
}) {
  const platforms = [["Google", "4.4", "#4285F4"], ["Tripadvisor", "4.2", "#00AF87"], ["Deliveroo", "4.1", "#00CCBC"]];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Competition",
    sub: "Your market intelligence",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: "../../assets/restaurant-logo.png",
    name: "The Ledbury",
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "The LEDBURY"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, "Modern European")), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, "4.3 ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, "(2,840)")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, "Across 6 Platforms"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, [["Local Rank", "4/12"], ["Total Reviews", "7.9k"], ["Reviews 30D", "+108"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 3,
      letterSpacing: "-0.02em"
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--border-subtle)",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, platforms.map(([n, r, c]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 6,
      background: c,
      display: "grid",
      placeItems: "center",
      color: "#fff",
      fontSize: 11,
      fontWeight: 700
    }
  }, n[0]), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-heading)"
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, r))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 18,
      overflow: "hidden",
      background: "linear-gradient(135deg, #F3ECFb 0%, #FBF1F4 100%)",
      padding: 18,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/ai-sparkle.png",
    alt: "",
    style: {
      position: "absolute",
      top: 6,
      right: -4,
      width: 92,
      height: 96,
      objectFit: "contain"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 16,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "AI Summary")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.2,
      maxWidth: "84%"
    }
  }, "You're losing ground to Dishoom and Bao, both stepped up reviews and off-peak."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 10,
      lineHeight: 1.5
    }
  }, "Two quick wins this week: launch a reviewer reward to close the 0.2\u2605 gap, and match Bao's 2\u20135pm offer to recover ~15 covers/day. Estimated combined upside: \xA310,300/month."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    onClick: () => onPickGoal("reviews")
  }, "Run the Catchup"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => onAsk("Explain my competitor position and what to do.")
  }, "Save Report"))), /*#__PURE__*/React.createElement(Sect, {
    title: "Dig In"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, [["receipt", "Compare with competitors", "See where you sit by neighbourhood, vibe, category and price tier."], ["sparkles", "Recommended actions", "Plain-language insights from market signals, each tied to a one-tap reward."], ["google", "Third-party platforms", "Track your ratings on Google, Tripadvisor, Deliveroo and more"]].map(([ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      cursor: "pointer"
    },
    onClick: () => onAsk("Tell me about: " + t)
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 24,
    color: "#0C0C0C",
    solid: ic === "sparkles"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3,
      lineHeight: 1.4
    }
  }, d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  }))))));
}
Object.assign(window, {
  ClubScreen,
  ReviewsScreen,
  ReplySheet,
  CompetitorsScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/grow.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/home.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM, TierBadge, AskAnything, AskAIChip, HamburgerBtn */
// Home command center + Operate / Grow / Finance hubs.

/* arrow CTA button used in Boost / Top Customers rows */
function ArrowBtn({
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: 52,
      height: 34,
      borderRadius: 9999,
      background: "#0C0C0C",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "arrowR",
    size: 17,
    color: "#fff"
  }));
}

/* ===================== HOME ===================== */
function HomeScreen({
  onRoute,
  onCreate,
  onPickGoal,
  onOpenMember,
  onAskAI,
  onOpenAccount
}) {
  const urgent = [{
    ic: "alert",
    tone: "warn",
    t: "3 refunds awaiting approval",
    d: "£86 · auto-approves in 22h",
    route: "payments"
  }, {
    ic: "alert",
    tone: "warn",
    t: "2 reviews need a reply",
    d: "A 3★ and a 4★ from this week",
    route: "reviews"
  }, {
    ic: "alert",
    tone: "warn",
    t: "\u201cFirst Visit 15%\u201d under-redeeming",
    d: "Recover ~£2,200",
    route: "campaigns"
  }];
  const floor = [["5", "In House"], ["2", "VIPs"], ["1", "First-timers"], ["8", "Actions"]];
  const kpis = [{
    l: "Revenue Today",
    v: "3,820",
    d: "+12% Vs Avg",
    up: true
  }, {
    l: "Revenue · 30d",
    v: "62.4k",
    d: "+12.4%",
    up: true
  }, {
    l: "Repeat Rate",
    v: "38%",
    d: "4.27%",
    up: true
  }, {
    l: "Est. ROI",
    v: "6.8×",
    d: "Loyalty Spend",
    up: true
  }];
  const boost = [{
    g: "new",
    ic: "users",
    t: "Bring new customers",
    d: "Welcome offer for first-timers"
  }, {
    g: "reviews",
    ic: "google",
    t: "Boost Google reviews",
    d: "Reward reviews | +£25 credit"
  }, {
    g: "offpeak",
    ic: "clock",
    t: "Fill quiet hours",
    d: "Auto-offer Tue–Thu 2 - 5pm"
  }, {
    g: "loyalty",
    ic: "club",
    t: "Reward loyal regulars",
    d: "Tier unlock for 3+ visits"
  }];
  const top = [{
    n: "Layla Haddad",
    d: "High-value loyal guest | 6 visits",
    rank: 1
  }, {
    n: "Julien Moreau",
    d: "High-value loyal guest | 5 visits",
    rank: 2
  }, {
    n: "Hans Schneider",
    d: "High-value loyal guest | 5 visits",
    rank: 3
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-head flush",
    style: {
      paddingBottom: 8,
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9,
      cursor: "pointer",
      flexShrink: 0
    },
    onClick: onOpenAccount
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: "../../assets/restaurant-logo.png",
    name: "The Ledbury",
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      whiteSpace: "nowrap"
    }
  }, "The Ledbury"), /*#__PURE__*/React.createElement(Ico, {
    name: "chevD",
    size: 15,
    color: "var(--text-secondary)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      whiteSpace: "nowrap"
    }
  }, "Modern European"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(AskAnything, {
    onClick: () => onAskAI()
  }), /*#__PURE__*/React.createElement(HamburgerBtn, {
    onClick: onOpenAccount
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      whiteSpace: "nowrap"
    }
  }, "Needs You Now"), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "alert",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: "flag",
      size: 11,
      color: "var(--status-alert)",
      solid: true
    })
  }, "3 Urgent")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, urgent.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => onRoute(a.route),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "13px 14px",
      background: "var(--surface-sunken)",
      borderRadius: 14,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "alert",
    size: 22,
    color: "var(--status-warn)",
    solid: true,
    style: {
      color: "var(--status-warn)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)",
      lineHeight: 1.3
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, a.d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: () => onRoute("actions"),
    style: {
      width: "100%",
      marginTop: 16,
      height: 52,
      borderRadius: 9999,
      border: "none",
      background: "var(--surface-inverse)",
      color: "#fff",
      fontSize: 15,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer"
    }
  }, "Open Action Center \xB7 6 Items")), /*#__PURE__*/React.createElement(Sect, {
    title: /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 9,
        height: 9,
        borderRadius: "50%",
        background: "var(--status-live)"
      }
    }), " Live Floor"),
    link: "Open Pulse",
    onLink: () => onRoute("pulse")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8,
      marginBottom: 10
    }
  }, floor.map(([v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-card",
    style: {
      textAlign: "center",
      padding: "16px 4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      lineHeight: 1,
      color: "var(--text-heading)"
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginTop: 6
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    onClick: () => onRoute("pulse")
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarFor("Eleanor Whitcombe"),
    name: "Eleanor Whitcombe",
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, "Eleanor Whitcombe"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      margin: "3px 0 6px",
      whiteSpace: "nowrap"
    }
  }, "Just Arrived \xB7 Suggest Chef's Amuse"), /*#__PURE__*/React.createElement(TierBadge, {
    tier: "Bronze",
    h: 22
  })), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })), /*#__PURE__*/React.createElement(Sect, {
    title: "Tonight & This Month",
    link: "Finance",
    onLink: () => onRoute("money")
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-kpi-grid"
  }, kpis.map((k, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "qm-kpi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, k.l), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, k.v), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--status-live)"
    }
  }, k.d))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      marginTop: 14,
      borderRadius: 20,
      overflow: "hidden",
      background: "linear-gradient(135deg, #F3ECFb 0%, #FBF1F4 100%)",
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/ai-sparkle.png",
    alt: "",
    style: {
      position: "absolute",
      top: -10,
      right: -6,
      width: 120,
      height: 125,
      objectFit: "contain",
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 18,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--accent)",
      letterSpacing: "-0.02em"
    }
  }, "Recommended Next")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 21,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.15,
      maxWidth: "82%"
    }
  }, "Send winback to 42 at-risk regulars"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: "var(--text-secondary)",
      marginTop: 10,
      lineHeight: 1.5
    }
  }, "Group grew +9 this week. A 20% welcome-back offer typically recovers 1 in 4 \u2014 about \xA33,200 in win-back revenue."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    onClick: () => onPickGoal("winback")
  }, "Launch Winback"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => onAskAI("Why send a winback to my 42 at-risk regulars?")
  }, "Why This?"))), /*#__PURE__*/React.createElement(Sect, {
    title: "Boost",
    link: "From Scratch",
    onLink: onCreate
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, boost.map(o => /*#__PURE__*/React.createElement("div", {
    key: o.t,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, o.ic === "google" ? /*#__PURE__*/React.createElement(GoogleG, null) : /*#__PURE__*/React.createElement(Ico, {
    name: o.ic,
    size: 24,
    color: "#0C0C0C",
    solid: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, o.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, o.d)), /*#__PURE__*/React.createElement(ArrowBtn, {
    onClick: () => o.g === "mission" ? onRoute("waiters") : onPickGoal(o.g)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, "Top Customers ", /*#__PURE__*/React.createElement(AskAIChip, {
    onClick: () => onAskAI("Summarise my top customers and what I should do for them.")
  })), /*#__PURE__*/React.createElement("span", {
    className: "qm-link",
    onClick: () => onRoute("myclub")
  }, "See All ", /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 14,
    color: "var(--text-link)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      margin: "-6px 2px 12px"
    }
  }, "Highest value guests by spend and repeat behavior."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, top.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.n,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(RankMedal, {
    rank: c.rank
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, c.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, c.d)), /*#__PURE__*/React.createElement(ArrowBtn, {
    onClick: () => onOpenMember(c.n)
  })))), /*#__PURE__*/React.createElement(Sect, {
    title: "qlub+ Network",
    link: "Manage",
    onLink: () => onRoute("network")
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "diamond",
    size: 18,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "qlub+ participation")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.2
    }
  }, "Seen by ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "84,200"), " qlub+ Members This Month."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, [["New Diners", "312"], ["Net Credits", "£ 4.8k"], ["Boost", "3.2X"]].map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      paddingTop: i ? 12 : 0,
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, v)))))));
}

/* Google "G" multicolor mark */
function GoogleG() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    fill: "#4285F4",
    d: "M22.5 12.2c0-.7-.06-1.4-.18-2.06H12v3.9h5.9a5.05 5.05 0 0 1-2.19 3.31v2.75h3.54c2.07-1.9 3.25-4.71 3.25-7.9z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#34A853",
    d: "M12 23c2.94 0 5.41-.97 7.21-2.64l-3.54-2.75c-.98.66-2.24 1.05-3.67 1.05-2.82 0-5.21-1.9-6.06-4.46H2.28v2.84A10.9 10.9 0 0 0 12 23z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#FBBC05",
    d: "M5.94 14.2a6.54 6.54 0 0 1 0-4.18V7.18H2.28a10.9 10.9 0 0 0 0 9.66l3.66-2.64z"
  }), /*#__PURE__*/React.createElement("path", {
    fill: "#EA4335",
    d: "M12 5.36c1.6 0 3.03.55 4.16 1.62l3.12-3.12C17.4 2.09 14.94 1 12 1 7.7 1 3.99 3.47 2.28 7.18l3.66 2.84C6.79 7.46 9.18 5.36 12 5.36z"
  }));
}

/* Rank medal (1/2/3) */
function RankMedal({
  rank
}) {
  const c = rank === 1 ? ["#F5A623", "#FCEBC9"] : rank === 2 ? ["#9AA3B2", "#ECEEF3"] : ["#C77B4A", "#F4E4D8"];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: c[1],
      display: "grid",
      placeItems: "center",
      flexShrink: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "medal",
    size: 18,
    color: c[0],
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      bottom: -2,
      right: -2,
      width: 16,
      height: 16,
      borderRadius: "50%",
      background: c[0],
      color: "#fff",
      fontSize: 9,
      fontWeight: 700,
      display: "grid",
      placeItems: "center",
      border: "2px solid var(--surface-card)"
    }
  }, rank));
}

/* ===================== HUB PRIMITIVES ===================== */
function HubRow({
  ic,
  t,
  d,
  badge,
  badgeTone,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-listrow",
    onClick: onClick
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 24,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      marginLeft: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 6
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    tone: badgeTone || "accent"
  }, badge)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  }));
}
function HubGroup({
  title,
  sub,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, title), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, sub)), /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, children));
}

/* ===================== OPERATE ===================== */
function OperateHub({
  onRoute
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Operate",
    sub: "Run service & the floor"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad",
    style: {
      cursor: "pointer"
    },
    onClick: () => onRoute("pulse")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow on-dark",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "#5fd08a",
      boxShadow: "0 0 0 3px rgba(95,208,138,0.3)"
    }
  }), " Live floor \xB7 Pulse"), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 15,
    color: "rgba(255,255,255,0.7)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, "5 club members in right now \xB7 8 staff actions suggested"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8,
      marginTop: 14
    }
  }, [["In house", "5"], ["VIPs", "2"], ["First", "1"], ["At-risk", "1"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,0.1)",
      borderRadius: 10,
      padding: "8px 6px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.75,
      marginTop: 2,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, l))))), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Service",
    sub: "happening today"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "pulse",
    t: "Live Floor (Pulse)",
    d: "Who's in, with staff actions per guest",
    badge: "5 in",
    badgeTone: "live",
    onClick: () => onRoute("pulse")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "qr",
    t: "Pay at Table",
    d: "QR ordering, tables, receipts, tipping",
    onClick: () => onRoute("paytable")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "device",
    t: "Devices & Staff",
    d: "POS, terminals, who's on shift",
    badge: "1 offline",
    badgeTone: "alert",
    onClick: () => onRoute("devices")
  })), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Team",
    sub: "motivate & manage"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "medal",
    t: "Waiters",
    d: "Missions, levels, leaderboard, rewards",
    badge: "8 missions",
    onClick: () => onRoute("waiters")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "shield",
    t: "User Management",
    d: "Admins, roles & permissions",
    onClick: () => onRoute("users")
  })), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Menu & pricing"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "percent",
    t: "Price Management",
    d: "Menu prices, dynamic rules, fees & VAT",
    onClick: () => onRoute("pricing")
  }))));
}

/* ===================== GROW ===================== */
function GrowHub({
  onRoute,
  onCreate,
  onPickGoal
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Grow",
    sub: "Make more money",
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "plus",
      onClick: onCreate
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, "Loyalty engine \xB7 last 30 days"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Money, {
    v: "62,400",
    size: 30
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 6
    }
  }, "3 rewards live \xB7 1,248 members \xB7 6.8\xD7 ROI"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 12
    }),
    onClick: onCreate
  }, "New reward"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => onPickGoal("templates")
  }, "Templates"))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad",
    style: {
      marginTop: 14,
      cursor: "pointer"
    },
    onClick: onCreate
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic on-dark",
    style: {
      width: 40,
      height: 40,
      borderRadius: 13
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "ai",
    size: 18,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Not sure what to launch?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      opacity: 0.78,
      marginTop: 3
    }
  }, "Tell the AI your goal \u2014 it drafts the whole reward.")), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 15,
    color: "rgba(255,255,255,0.7)"
  }))), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Rewards & loyalty"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "campaign",
    t: "Rewards",
    d: "Campaigns, missions, offers",
    badge: "3 live",
    badgeTone: "live",
    onClick: () => onRoute("campaigns")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "club",
    t: "My Club",
    d: "Members, segments, tiers",
    badge: "1,248",
    onClick: () => onRoute("myclub")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "settings",
    t: "Club setup",
    d: "Tiers, benefits, identity, visibility",
    onClick: () => onRoute("club")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "copy",
    t: "Templates",
    d: "Pre-built rewards by outcome",
    onClick: () => onPickGoal("templates")
  })), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Reputation & reach"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "review",
    t: "Reviews",
    d: "Overall, waiter & table ratings",
    badge: "2 to reply",
    badgeTone: "alert",
    onClick: () => onRoute("reviews")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "link",
    t: "Referral",
    d: "Diner & staff referral programs",
    onClick: () => onRoute("referral")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "diamond",
    t: "qlub+ Network",
    d: "Discovery & network visibility",
    onClick: () => onRoute("network")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "target",
    t: "Competitors",
    d: "Local market & third-party ratings",
    onClick: () => onRoute("competitors")
  }))));
}

/* ===================== MONEY ===================== */
function MoneyHub({
  onRoute
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Finance",
    sub: "Track every pound",
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "calendar"
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad",
    style: {
      cursor: "pointer"
    },
    onClick: () => onRoute("finance")
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow on-dark"
  }, "Next Payout"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Money, {
    v: "8,420.60",
    size: 28,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      opacity: 0.78,
      marginTop: 6
    }
  }, "Mon 9 Jun \xB7 HSBC \u2022\u20224471"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      marginTop: 14
    }
  }, [["Today", "£3,820"], ["Tips", "£148"], ["Refunds", "£62"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,0.1)",
      borderRadius: 10,
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.78,
      marginTop: 2,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "qm-kpi-grid",
    style: {
      marginTop: 14
    }
  }, [["Net · 30d", "£62.4k", "+12.4%"], ["qlub fees", "£1.9k", "−3.1%"], ["Tips to staff", "£4.8k", "+6%"], ["Refunds", "£340", "0.5%"]].map(([l, v, d]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-kpi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--text-secondary)"
    }
  }, d))))), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Cash & transactions"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "banknote",
    t: "Finance",
    d: "Payouts, fees, statements",
    onClick: () => onRoute("finance")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "receipt",
    t: "Payments",
    d: "Transactions & refunds",
    badge: "1 refund",
    badgeTone: "alert",
    onClick: () => onRoute("payments")
  })), /*#__PURE__*/React.createElement(HubGroup, {
    title: "Insight"
  }, /*#__PURE__*/React.createElement(HubRow, {
    ic: "chart",
    t: "Analytics",
    d: "Revenue, funnel, recommendations",
    onClick: () => onRoute("analytics")
  }), /*#__PURE__*/React.createElement(HubRow, {
    ic: "report",
    t: "Reports",
    d: "Revenue, staff, VAT, tips \u2014 exports",
    onClick: () => onRoute("reports")
  }))));
}
Object.assign(window, {
  HomeScreen,
  OperateHub,
  GrowHub,
  MoneyHub,
  HubRow,
  HubGroup
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/operate2.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM */
// User Management + Price Management (tabbed).

function PillTabs({
  tabs,
  tab,
  setTab
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 8px",
      background: "var(--surface-card)",
      display: "flex",
      gap: 10,
      overflowX: "auto"
    }
  }, tabs.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    style: {
      padding: "11px 18px",
      borderRadius: 9999,
      border: tab === k ? "none" : "1px solid #DEE4EB",
      background: tab === k ? "#0C0C0C" : "#fff",
      color: tab === k ? "#fff" : "#616475",
      fontSize: 13.5,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer",
      whiteSpace: "nowrap",
      flexShrink: 0
    }
  }, l)));
}

/* ===================== USER MANAGEMENT ===================== */
const ROLE_TONE = {
  Owner: "accent",
  Manager: "live",
  "Front of House": "sky",
  Kitchen: "warn"
};
function UsersScreen({
  onBack,
  onInvite,
  onNewRole
}) {
  const [tab, setTab] = React.useState("users");
  const users = [{
    n: "Eleanor Whitfield",
    e: "eleanor@theledbury.co.uk",
    role: "Owner",
    av: 1
  }, {
    n: "Isabella Fairfax",
    e: "isabella@theledbury.co.uk",
    role: "Manager",
    av: 4
  }, {
    n: "Charlotte Bramley",
    e: "charlotte@theledbury.co.uk",
    role: "Manager",
    av: 3
  }, {
    n: "Henry Pritchard",
    e: "henry@theledbury.co.uk",
    role: "Front of House",
    av: 2
  }];
  const roles = [{
    n: "Owner",
    d: "Full access to everything",
    count: 1,
    perms: "All permissions"
  }, {
    n: "Manager",
    d: "Operations, money & growth",
    count: 2,
    perms: "12 of 16 permissions"
  }, {
    n: "Front of House",
    d: "Pulse, reviews & pay-at-table",
    count: 5,
    perms: "5 of 16 permissions"
  }, {
    n: "Kitchen",
    d: "Devices & menu only",
    count: 3,
    perms: "3 of 16 permissions"
  }];
  const logs = [["Isabella Fairfax", "Approved a £18 refund", "2m ago"], ["Eleanor Whitfield", "Published 'Winback' reward", "1h ago"], ["Charlotte Bramley", "Edited menu price · Hummus", "3h ago"], ["Henry Pritchard", "Replied to a 3★ review", "Yesterday"], ["Eleanor Whitfield", "Invited tom@theledbury.co.uk", "Yesterday"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, /*#__PURE__*/React.createElement(Header, {
    title: "User Management",
    sub: "Admins, Roles & Permissions",
    onBack: onBack
  }), /*#__PURE__*/React.createElement(PillTabs, {
    tabs: [["users", "Users"], ["roles", "Roles"], ["log", "Access Log"]],
    tab: tab,
    setTab: setTab
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 12
    }
  }, tab === "users" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, users.map(u => /*#__PURE__*/React.createElement("div", {
    key: u.n,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarSrc[u.av],
    name: u.n,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, u.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, u.e)), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: ROLE_TONE[u.role]
  }, u.role)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    }),
    onClick: onInvite
  }, "Invite a User"))), tab === "roles" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, roles.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.n,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, r.n), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "neutral"
  }, r.count, " ", r.count === 1 ? "person" : "people")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, r.d), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-tertiary)",
      marginTop: 3
    }
  }, r.perms)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    }),
    onClick: onNewRole
  }, "Create a Role"))), tab === "log" && /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, logs.map(([n, act, when], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "qm-listrow",
    style: {
      cursor: "default"
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    name: n,
    size: 38
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, act)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: "var(--text-tertiary)",
      whiteSpace: "nowrap"
    }
  }, when))))));
}
const PERMISSIONS = ["View dashboard & analytics", "Create & edit rewards", "Approve refunds", "Manage menu & prices", "Manage devices & staff", "Reply to reviews", "View finance & payouts", "Manage users & roles"];
function InviteUserSheet({
  onClose
}) {
  const [role, setRole] = React.useState("Manager");
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: {
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)"
    }
  }, "Invite a User"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body",
    style: {
      padding: "20px 24px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label"
  }, "Email address"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    placeholder: "name@theledbury.co.uk",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-label",
    style: {
      marginTop: 18
    }
  }, "Full name"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    placeholder: "e.g. Tom Baker",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      margin: "22px 0 10px"
    }
  }, "Role"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, ["Owner", "Manager", "Front of House", "Kitchen"].map(r => /*#__PURE__*/React.createElement("div", {
    key: r,
    className: "qm-radio" + (role === r ? " on" : ""),
    onClick: () => setRole(r)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, r)), /*#__PURE__*/React.createElement("span", {
    className: "rc-check"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "check",
    size: 12,
    stroke: 2.4,
    color: "#fff"
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "send",
      size: 15,
      color: "#fff"
    }),
    onClick: onClose
  }, "Send Invite")));
}
function NewRoleSheet({
  onClose
}) {
  const [perms, setPerms] = React.useState({
    0: true,
    1: true,
    5: true
  });
  const toggle = i => setPerms({
    ...perms,
    [i]: !perms[i]
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: {
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)"
    }
  }, "New Role"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body",
    style: {
      padding: "20px 24px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label"
  }, "Role name"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    placeholder: "e.g. Shift Supervisor",
    style: {
      padding: "14px 16px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      margin: "22px 0 10px"
    }
  }, "Permissions"), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      padding: "4px 16px"
    }
  }, PERMISSIONS.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13.5,
      fontWeight: 500,
      color: "var(--text-heading)"
    }
  }, p), /*#__PURE__*/React.createElement("div", {
    style: {
      transform: "scale(0.82)",
      transformOrigin: "right center"
    }
  }, /*#__PURE__*/React.createElement(DS.Switch, {
    checked: !!perms[i],
    onChange: () => toggle(i)
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "check",
      size: 15,
      color: "#fff"
    }),
    onClick: onClose
  }, "Create Role")));
}

/* ===================== PRICE MANAGEMENT ===================== */
function PricingScreen({
  onBack
}) {
  const [tab, setTab] = React.useState("menu");
  const [cat, setCat] = React.useState("All");
  const items = [{
    n: "Margherita Pizza",
    p: "£28",
    c: "Mains",
    on: true
  }, {
    n: "Lebanese Burger",
    p: "£38",
    c: "Mains",
    on: true
  }, {
    n: "Kunafa",
    p: "£26",
    c: "Desserts",
    on: true
  }, {
    n: "Orange Juice",
    p: "£26",
    c: "Drinks",
    on: true
  }, {
    n: "Hummus",
    p: "£19",
    c: "Starters",
    on: true
  }, {
    n: "Baba Ganoush",
    p: "£17",
    c: "Starters",
    on: false
  }];
  const cats = [["All", 1248], ["Starters", 286], ["Mains", 412], ["Desserts", 124], ["Drinks", 426]];
  const shown = cat === "All" ? items : items.filter(i => i.c === cat);
  const [state, setState] = React.useState(Object.fromEntries(items.map((i, k) => [k, i.on])));
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, /*#__PURE__*/React.createElement(Header, {
    title: "Price Management",
    sub: "Menu Pricing, Fees & Rules",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "search"
    })
  }), /*#__PURE__*/React.createElement(PillTabs, {
    tabs: [["menu", "Menu Prices"], ["dynamic", "Dynamic Rules"], ["fees", "Fees & Charges"]],
    tab: tab,
    setTab: setTab
  }), tab === "menu" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 12
    }
  }, cats.map(([k, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (cat === k ? " on" : ""),
    onClick: () => setCat(k)
  }, k, " ", /*#__PURE__*/React.createElement("span", {
    className: "ct"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      margin: "4px 2px 14px"
    }
  }, cat === "All" ? "All Items" : cat), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, shown.map((it, k) => {
    const idx = items.indexOf(it);
    return /*#__PURE__*/React.createElement("div", {
      key: it.n,
      className: "qm-card pad",
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        height: 48,
        borderRadius: 12,
        background: "var(--surface-sunken)",
        display: "grid",
        placeItems: "center",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: "utensils",
      size: 20,
      color: "var(--text-tertiary)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: "var(--text-heading)"
      }
    }, it.n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: "var(--text-heading)",
        marginTop: 3
      }
    }, it.p)), /*#__PURE__*/React.createElement("button", {
      style: {
        width: 34,
        height: 34,
        borderRadius: "50%",
        border: "1px solid #DEE4EB",
        background: "#fff",
        display: "grid",
        placeItems: "center",
        cursor: "pointer",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: "edit",
      size: 15,
      color: "#0C0C0C"
    })), /*#__PURE__*/React.createElement(DS.Switch, {
      checked: state[idx],
      onChange: v => setState({
        ...state,
        [idx]: v
      })
    }));
  })))), tab === "dynamic" && /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, [["Quiet-hour 10% off", "Tue–Wed 2–5pm", true], ["Weekend service charge", "12.5% Fri–Sun", true], ["Happy hour drinks", "Daily 5–6pm", false]].map(([t, d, on], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: on,
    onChange: () => {}
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    })
  }, "Add a Rule"))), tab === "fees" && /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, [["VAT rate", "Standard rate", "20%"], ["Service charge", "Optional · auto-added", "12.5%"], ["qlub fee", "Per transaction", "1.2%"], ["Card processing", "Per transaction", "1.4% + 20p"]].map(([t, d, v], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, v))))));
}
Object.assign(window, {
  UsersScreen,
  InviteUserSheet,
  NewRoleSheet,
  PricingScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/operate2.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/screens.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, Status, QM, Empty */
// Main screens: Pulse, Rewards, My Club, Analytics, More.

/* ===================== PULSE ===================== */
const LIVE_TABLES = [{
  id: "t12",
  table: "Table 12",
  seats: 2,
  arrived: 4,
  state: "Just seated",
  value: "VIP regular",
  vtone: "accent",
  m: {
    n: "Eleanor Whitcombe",
    tier: "Gold",
    visits: 24,
    ltv: "4,180"
  },
  signals: ["8th visit this month", "Loves venison tartare", "Books Fridays · always on time"],
  actions: [{
    ic: "hi",
    l: "Greet by name",
    d: "Ms. Whitcombe · she's a Gold member"
  }, {
    ic: "gift",
    l: "Send chef's amuse",
    d: "Complimentary — Gold tier perk"
  }, {
    ic: "sparkles",
    l: "Mention Friday booking is held",
    d: "Pre-reserved corner banquette 8pm"
  }],
  ai: "Top 1% by spend. A small chef's touch increases her review rate 70%."
}, {
  id: "t04",
  table: "Table 4 — Window",
  seats: 4,
  arrived: 11,
  state: "Ordering",
  value: "Review advocate",
  vtone: "warn",
  m: {
    n: "Charlotte Bramley",
    tier: "Silver",
    visits: 5,
    ltv: "920"
  },
  signals: ["Posted 2× 5★ reviews", "Vegetarian · no dairy", "Avg party of 3"],
  actions: [{
    ic: "hi",
    l: "Acknowledge her last review",
    d: "\u201cQuiet corner, beautiful tartare.\u201d"
  }, {
    ic: "gift",
    l: "Offer dessert on the house",
    d: "Vegan options on tonight's menu"
  }],
  ai: "Review advocates bring 2.3× more first-timers. Make her feel seen."
}, {
  id: "t07",
  table: "Table 7",
  seats: 2,
  arrived: 1,
  state: "Just seated",
  value: "Winback moment",
  vtone: "alert",
  m: {
    n: "Thomas Ashby",
    tier: "Silver",
    visits: 8,
    ltv: "1,420"
  },
  signals: ["Hasn't been in 38 days", "Used to come every other week", "Likely tried a competitor"],
  actions: [{
    ic: "hi",
    l: "Welcome him back warmly",
    d: "\u201cGood to see you again, Mr. Ashby.\u201d"
  }, {
    ic: "gift",
    l: "Apply silent 15% courtesy",
    d: "Don't mention — surprise at bill"
  }],
  ai: "At-risk recovery moment. Don't sell — re-establish the relationship."
}, {
  id: "t02",
  table: "Table 2 — Counter",
  seats: 1,
  arrived: 18,
  state: "Eating",
  value: "First visit",
  vtone: "live",
  m: {
    n: "Sophie Atkinson",
    tier: "Bronze",
    visits: 1,
    ltv: "62"
  },
  signals: ["First visit — found you via qlub+", "Joined the club at the door", "Birthday next month"],
  actions: [{
    ic: "hi",
    l: "Introduce the chef briefly",
    d: "First-visit warmth ≫ a discount"
  }, {
    ic: "gift",
    l: "Send a small umami bite",
    d: "Welcome treat — 60 sec prep"
  }],
  ai: "First visits decide repeat. Aim for one memorable moment, not many."
}];
function PulseScreen({
  onOpenMember,
  onBack
}) {
  const [filter, setFilter] = React.useState("all");
  const [toast, setToast] = React.useState(null);
  const [acked, setAcked] = React.useState({});
  React.useEffect(() => {
    const t = setTimeout(() => {
      setToast(true);
      setTimeout(() => setToast(false), 6000);
    }, 1200);
    return () => clearTimeout(t);
  }, []);
  const filters = [["all", "All in", LIVE_TABLES.length], ["VIP regular", "VIPs", 1], ["First visit", "First-timers", 1], ["Winback moment", "At-risk", 1], ["Review advocate", "Reviewers", 1]];
  const list = filter === "all" ? LIVE_TABLES : LIVE_TABLES.filter(t => t.value === filter);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Pulse",
    onBack: onBack,
    sub: /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "var(--status-live)",
        boxShadow: "0 0 0 3px var(--status-live-soft)",
        animation: "qmLive 1.4s ease-in-out infinite"
      }
    }), " Live \xB7 in-restaurant guests")
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 14
    }
  }, filters.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (filter === k ? " on" : ""),
    onClick: () => setFilter(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "ct"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, list.map(t => /*#__PURE__*/React.createElement(PulseCard, {
    key: t.id,
    t: t,
    acked: acked[t.id] || [],
    onAck: i => setAcked({
      ...acked,
      [t.id]: [...(acked[t.id] || []), i]
    }),
    onOpenMember: () => onOpenMember(t.m.n)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "info",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow on-dark"
  }, "How Pulse works")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      opacity: 0.85,
      lineHeight: 1.5
    }
  }, "Pulse identifies club members the moment they sit, check in via QR, or pay. Staff get one small action to make the visit feel personal \u2014 without surfacing too much."))), toast && /*#__PURE__*/React.createElement("div", {
    className: "qm-toast"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic on-dark",
    style: {
      width: 34,
      height: 34,
      borderRadius: 11
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600
    }
  }, "Eleanor Whitcombe just sat down"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      opacity: 0.7
    }
  }, "Gold tier \xB7 Table 12 \xB7 VIP regular")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setToast(false),
    style: {
      background: "rgba(255,255,255,0.16)",
      borderRadius: 9999,
      padding: "5px 11px",
      fontSize: 11,
      fontWeight: 600,
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, "View")));
}
function PulseCard({
  t,
  acked,
  onAck,
  onOpenMember
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink-800)",
      color: "#fff",
      padding: "11px 16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontSize: 11,
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.1em"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 13
  }), " ", t.value), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      fontSize: 10.5,
      fontWeight: 600,
      padding: "3px 9px",
      borderRadius: 9999,
      background: "rgba(255,255,255,0.16)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#5fd08a"
    }
  }), " ", t.state)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "14px 16px 10px",
      display: "flex",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarFor(t.m.n),
    name: t.m.n,
    size: 56
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.15,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, t.m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      marginTop: 6,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(TierBadge, {
    tier: t.m.tier,
    h: 22
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, t.m.visits, " visits \xB7 \xA3", t.m.ltv, " LTV")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-tertiary)",
      marginTop: 6
    }
  }, t.table, " \xB7 ", t.seats, " ", t.seats === 1 ? "seat" : "seats", " \xB7 ", t.arrived, "m ago")), /*#__PURE__*/React.createElement("button", {
    onClick: onOpenMember,
    style: {
      width: 30,
      height: 30,
      borderRadius: "50%",
      background: "var(--surface-sunken)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 14
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 16px 12px",
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, t.signals.map((s, i) => /*#__PURE__*/React.createElement(DS.Tag, {
    key: i
  }, s))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 16px 12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-alert info"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "ai",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 600
    }
  }, "AI note."), " ", t.ai))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 16px 16px",
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)",
      marginBottom: 10
    }
  }, "Suggested for staff"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, t.actions.map((a, i) => {
    const done = acked.includes(i);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "10px 12px",
        borderRadius: 12,
        background: done ? "var(--status-live-soft)" : "var(--surface-sunken)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 9,
        display: "grid",
        placeItems: "center",
        flexShrink: 0,
        background: done ? "var(--status-live)" : "var(--surface-card)",
        color: done ? "#fff" : "var(--accent)",
        boxShadow: done ? "none" : "var(--shadow-card)"
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: done ? "check" : a.ic,
      size: 14
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "var(--text-heading)",
        textDecoration: done ? "line-through" : "none"
      }
    }, a.l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "var(--text-secondary)",
        marginTop: 2
      }
    }, a.d)), !done && /*#__PURE__*/React.createElement(DS.Button, {
      variant: "secondary",
      size: "sm",
      onClick: () => onAck(i)
    }, "Done"));
  }))));
}

/* ===================== REWARDS ===================== */
function RewardsScreen({
  onCreate,
  onPickGoal,
  onOpenCampaign,
  onBack
}) {
  const [tab, setTab] = React.useState("all");
  const tabs = [["all", "All", QM.campaigns.length], ["live", "Live", 3], ["attention", "Needs attention", 1], ["scheduled", "Scheduled", 1], ["draft", "Drafts", 1], ["paused", "Paused", 1]];
  const list = tab === "all" ? QM.campaigns : QM.campaigns.filter(c => c.status === tab);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Rewards",
    sub: "3 live \xB7 1 needs attention",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "search"
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 10
    }
  }, tabs.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (tab === k ? " on" : ""),
    onClick: () => setTab(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "ct"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 2
    }
  }, list.length === 0 ? /*#__PURE__*/React.createElement(Empty, {
    ico: "campaign",
    title: "No rewards in this state",
    desc: "Switch tabs to see other rewards, or launch something new.",
    cta: "Create reward",
    onCta: onCreate
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, list.map(c => /*#__PURE__*/React.createElement(CampaignCard, {
    key: c.id,
    c: c,
    onClick: () => onOpenCampaign(c)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic accent"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, "From a template")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "12 pre-built templates with sensible defaults."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, "Welcome, winback, off-peak, tier unlock, birthday, review reward & more."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    onClick: () => onPickGoal("templates")
  }, "Browse templates")))));
}
function CampaignCard({
  c,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      cursor: "pointer",
      display: "flex",
      flexDirection: "column",
      gap: 10
    },
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.25
    }
  }, c.n), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 6,
      marginTop: 6
    }
  }, c.ai ? /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "accent",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: "ai",
      size: 10
    })
  }, c.aud) : /*#__PURE__*/React.createElement(DS.Tag, null, c.aud), c.ch.slice(0, 2).map(x => /*#__PURE__*/React.createElement(DS.Tag, {
    key: x
  }, x)))), /*#__PURE__*/React.createElement(Status, {
    status: c.status
  })), c.redP > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, "Redemption"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, c.red)), /*#__PURE__*/React.createElement("div", {
    className: "qm-bar " + (c.redP < 25 ? "alert" : c.redP < 55 ? "warn" : "live")
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: c.redP + "%"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8,
      paddingTop: 10,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: "var(--text-secondary)",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Influence"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3
    }
  }, c.infl === "—" ? /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-tertiary)",
      fontWeight: 700
    }
  }, "\u2014") : /*#__PURE__*/React.createElement(Money, {
    v: c.infl,
    size: 15,
    color: "var(--status-live)"
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: "var(--text-secondary)",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Window"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 3
    }
  }, c.end))));
}

/* ===================== MY CLUB ===================== */
const TIERS = [["all", "All tiers", 1248], ["Bronze", "Bronze", 842], ["Silver", "Silver", 312], ["Gold", "Gold", 94]];
const SEGS = [["ai-advocates", "Review advocates", "Posted a 4★+ review in the last 60 days.", 17, "live", "review", "+5 this wk", "up"], ["ai-atrisk", "At-risk regulars", "Visited 3+ times then nothing for 30+ days.", 42, "alert", "sunrise", "+9 this wk", "down"], ["ai-tier2", "Tier 2 stuck", "In Bronze with 2 visits — one more unlocks Silver.", 72, "warn", "target", "+18 this wk", "up"], ["ai-vip", "High-value spenders", "Avg bill > £42 across 3+ visits.", 38, "accent", "sparkles", "+3 this wk", "up"]];
function MyClubScreen({
  onOpenMember,
  onPickGoal,
  onPickSegment,
  onBack
}) {
  const [view, setView] = React.useState("people");
  const [tier, setTier] = React.useState("all");
  const [q, setQ] = React.useState("");
  let list = QM.members;
  if (tier !== "all") list = list.filter(m => m.t === tier);
  if (q) list = list.filter(m => m.n.toLowerCase().includes(q.toLowerCase()));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "My Club",
    onBack: onBack,
    sub: view === "people" ? "1,248 members" : "7 audiences · 3 tiers"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 16px 8px",
      background: "var(--surface-card)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-seg"
  }, [["people", "People", "users"], ["segments", "Segments", "segments"], ["club", "Club", "club"]].map(([k, l, ic]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: view === k ? "on" : "",
    onClick: () => setView(k)
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 13
  }), " ", l)))), view === "people" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "8px 20px 10px",
      background: "var(--surface-card)",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      background: "var(--surface-sunken)",
      borderRadius: 12,
      padding: "10px 12px"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "search",
    size: 15,
    color: "var(--text-secondary)"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search name, phone, email",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5,
      fontFamily: "var(--font-sans)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 12
    }
  }, TIERS.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: "qm-chip" + (tier === k ? " on" : ""),
    onClick: () => setTier(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "ct"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 0
    }
  }, tier !== "all" && /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginBottom: 12,
      background: "var(--accent-soft)",
      boxShadow: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, list.length, " members selected"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Tier \xB7 ", tier)), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "gift",
      size: 11
    }),
    onClick: () => onPickSegment({
      label: tier + " tier · " + list.length,
      count: list.length,
      goal: "loyalty"
    })
  }, "Reward group")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, list.map((m, i) => /*#__PURE__*/React.createElement(DS.ListRow, {
    key: i,
    onClick: () => onOpenMember(m.n),
    style: {
      boxShadow: "var(--shadow-card)"
    },
    leading: /*#__PURE__*/React.createElement(DS.Avatar, {
      src: QM.avatarFor(m.n),
      name: m.n
    }),
    title: m.n,
    subtitle: /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(TierBadge, {
      tier: m.t,
      h: 20
    }), " ", m.v, " visits \xB7 ", m.last),
    trailing: /*#__PURE__*/React.createElement(Money, {
      v: m.s,
      size: 15
    })
  }))))), view === "segments" && /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-sect",
    style: {
      marginTop: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "ai",
    size: 11
  }), " AI-suggested"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, "Updated 4h ago")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, SEGS.map(s => /*#__PURE__*/React.createElement("div", {
    key: s[0],
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic " + s[4]
  }, /*#__PURE__*/React.createElement(Ico, {
    name: s[5],
    size: 14
  })), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: s[7] === "up" ? "live" : "alert",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: s[7] === "up" ? "trendUp" : "trendDn",
      size: 10
    })
  }, s[6])), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)"
    }
  }, s[1]), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 6,
      lineHeight: 1.5
    }
  }, s[2]), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 12,
      paddingTop: 10,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, s[3]), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)"
    }
  }, " members")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "gift",
      size: 11
    }),
    onClick: () => onPickSegment({
      label: s[1],
      count: s[3],
      goal: s[0] === "ai-atrisk" ? "winback" : s[0] === "ai-advocates" ? "reviews" : "loyalty"
    })
  }, "Reward"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 13
    }),
    onClick: () => onPickGoal("custom-segment")
  }, "Build custom segment"))), view === "club" && /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "6 of 8 done"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "75%")), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "14px 0 16px"
    }
  }, /*#__PURE__*/React.createElement(DS.ProgressBar, {
    value: 75,
    tone: "accent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, "Club status"), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: "wifi",
      size: 11
    })
  }, "Live")), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: true,
    onChange: () => {}
  }))), /*#__PURE__*/React.createElement(Sect, {
    title: "Setup checklist"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card",
    style: {
      padding: "8px 18px"
    }
  }, [["Name & tagline", true], ["Tier structure (3 tiers)", true], ["Earn rules, visits + spend", true], ["Default tier rewards", true], ["Customer-facing card design", true], ["Welcome message", true], ["Anti-abuse rules", false], ["Brand pack for QR posters", false]].map(([l, done]) => /*#__PURE__*/React.createElement(DS.ChecklistItem, {
    key: l,
    label: l,
    done: done,
    trailing: done ? null : /*#__PURE__*/React.createElement(DS.Badge, {
      tone: "alert"
    }, "To Do")
  })))));
}

/* ===================== ANALYTICS ===================== */
function AnalyticsScreen({
  onRoute,
  onBack,
  onAsk
}) {
  const fun = [["Discovery view", "12,480", 100], ["Restaurant page", "4,220", 34], ["Booking / pre-order", "1,680", 13.5], ["QR at table", "982", 7.9], ["Payment", "924", 7.4], ["Joined club", "312", 2.5]];
  const insights = [["club", "accent", "Tier 2 unlock brought 89 repeat visits.", "£18,900 attributed at 9.4× ROI — your strongest lever.", "Duplicate for Gold"], ["trendDn", "alert", "First-Visit 15% under-redeems.", "17% conversion — half your average. Try 25% off or tighten audience.", "Fix this reward"], ["sparkles", "warn", "VIP guests spend 2.4× more.", "38 high-value members account for 31% of revenue.", "Reward top spenders"], ["clock", "accent", "Tue–Thu 2–5pm is your softest slot.", "6% booking conversion. Off-peak offer moves 30–60 covers/wk.", "Fill quiet hours"]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Header, {
    title: "Analytics",
    sub: "Last 30 days",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "report",
      onClick: () => onRoute("reports")
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      borderRadius: 18,
      overflow: "hidden",
      background: "linear-gradient(135deg, #F3ECFb 0%, #FBF1F4 100%)",
      padding: 18,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 7,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 17,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "AI summary")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 13.5,
      color: "var(--text-strong)",
      lineHeight: 1.5
    }
  }, "Revenue is ", /*#__PURE__*/React.createElement("b", null, "+12.4%"), " this month, driven mostly by your tier-unlock reward (9.4\xD7 ROI). Weak spots: ", /*#__PURE__*/React.createElement("b", null, "First-Visit 15%"), " under-redeems and ", /*#__PURE__*/React.createElement("b", null, "Tue\u2013Thu afternoons"), " stay quiet."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "sparkles",
      size: 13,
      color: "#fff",
      solid: true
    }),
    onClick: () => onAsk("Summarise my analytics and recommend 3 actions.")
  }, "Recommended actions"))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer",
      marginBottom: 14
    },
    onClick: () => onRoute("reports")
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "report",
    size: 24,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Reports & exports"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Revenue, staff, VAT, tips \xB7 scheduled or on-demand")), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow on-dark"
  }, "Revenue influenced"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Money, {
    v: "62,400",
    size: 38,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "#5fd08a",
      display: "inline-flex",
      alignItems: "center",
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "trendUp",
    size: 11,
    color: "#5fd08a"
  }), " +12.4% vs last 30d"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      opacity: 0.7
    }
  }, "6.8\xD7 ROI"))), /*#__PURE__*/React.createElement(Sect, {
    title: "This month"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-kpi-grid"
  }, [["Members", "1,248", "+184", "up"], ["Reward cost", "£8.2k", "−3.1%", "up"], ["Repeat rate", "38%", "+4pt", "up"], ["Redemption", "42%", "−2pt", "down"]].map(([l, v, d, dir]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-kpi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "v"
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: dir === "up" ? "var(--status-live)" : "var(--status-alert)"
    }
  }, d))))), /*#__PURE__*/React.createElement(Sect, {
    title: "What this means"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, insights.map((i, k) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: i[0],
    size: 22,
    color: i[1] === "alert" ? "var(--status-alert)" : i[1] === "warn" ? "var(--status-warn)" : "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)",
      lineHeight: 1.25
    }
  }, i[2]), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 5,
      lineHeight: 1.45
    }
  }, i[3]))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      paddingLeft: 34
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "arrowR",
      size: 13
    }),
    onClick: () => onRoute("campaigns")
  }, i[4]))))), /*#__PURE__*/React.createElement(Sect, {
    title: "Diner funnel"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, fun.map(([l, v, p], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      marginBottom: i === fun.length - 1 ? 0 : 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, v, " \xB7 ", p, "%")), /*#__PURE__*/React.createElement("div", {
    className: "qm-bar",
    style: {
      height: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: p + "%"
    }
  })))))));
}

/* ===================== MORE ===================== */
function MoreScreen({
  onRoute
}) {
  const groups = [{
    label: "Operations",
    items: [["actions", "flag", "Action Center", "Everything that needs you", "6"], ["paytable", "qr", "Pay at Table", "QR, tables, receipts, tipping"], ["devices", "device", "Devices & Staff", "POS, terminals, team on shift"], ["pricing", "percent", "Price Management", "Menu prices, dynamic rules, fees"]]
  }, {
    label: "Team",
    items: [["waiters", "medal", "Waiters", "Missions, levels & leaderboard"], ["users", "shield", "User Management", "Admins, roles & permissions"]]
  }, {
    label: "Money",
    items: [["finance", "banknote", "Finance", "Payouts, fees & statements"], ["payments", "receipt", "Payments", "Transactions & refunds"]]
  }, {
    label: "Growth",
    items: [["analytics", "chart", "Analytics & Reports", "Revenue, funnel, exports"], ["reviews", "review", "Reviews", "Overall, waiter & table ratings"], ["referral", "link", "Referral", "Diner & staff referrals"], ["competitors", "target", "Competitors", "Local market & third-party"], ["network", "diamond", "qlub+ Network", "Participation & visibility"], ["templates", "copy", "Reward templates", "Pre-built rewards"]]
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: "../../assets/restaurant-logo.png",
    name: "The Albion",
    size: 56
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Soho \xB7 Eleanor Whitfield (Owner)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live",
    icon: /*#__PURE__*/React.createElement(Ico, {
      name: "wifi",
      size: 10
    })
  }, "Club live"), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "accent"
  }, "qlub+ active"))))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad",
    style: {
      marginTop: 14,
      cursor: "pointer"
    },
    onClick: () => onRoute("actions")
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic on-dark",
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "flag",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -4,
      right: -4,
      background: "var(--status-alert)",
      color: "#fff",
      fontSize: 9,
      fontWeight: 700,
      borderRadius: 9999,
      minWidth: 16,
      height: 16,
      display: "grid",
      placeItems: "center",
      padding: "0 4px"
    }
  }, "6")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600
    }
  }, "Action Center"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      marginTop: 3,
      opacity: 0.78
    }
  }, "3 urgent \xB7 3 worth a look today")), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 15,
    color: "rgba(255,255,255,0.7)"
  }))), groups.map(g => /*#__PURE__*/React.createElement(React.Fragment, {
    key: g.label
  }, /*#__PURE__*/React.createElement(Sect, {
    title: g.label
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, g.items.map(([key, ic, t, d, badge]) => /*#__PURE__*/React.createElement("div", {
    key: key,
    className: "qm-listrow",
    onClick: () => onRoute(key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic accent"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      marginRight: 6
    }
  }, /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "alert"
  }, badge)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 15,
    color: "var(--text-tertiary)"
  })))))), /*#__PURE__*/React.createElement(Sect, {
    title: "Restaurant"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, [["settings", "settings", "Settings", "Hours, locations, billing"], ["channels", "phone", "Channels & messaging", "WhatsApp, email, push, SMS"], ["help", "info", "Help & guides", "Best practices"]].map(([key, ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: key,
    className: "qm-listrow",
    onClick: () => onRoute(key)
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic neutral"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 15,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      color: "var(--text-tertiary)",
      fontSize: 11,
      marginTop: 18
    }
  }, "qlub Merchant Console \xB7 v4.0 \xB7 build 260"));
}
Object.assign(window, {
  PulseScreen,
  RewardsScreen,
  MyClubScreen,
  AnalyticsScreen,
  MoreScreen,
  CampaignCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/secondary.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, Status, QM */
// Secondary screens + Member / Campaign detail + Account sheet.

function Full({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, children);
}
function Tile({
  ic,
  tone = "accent",
  t,
  d,
  right,
  onClick
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-listrow",
    onClick: onClick
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 24,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      marginLeft: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), d && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), right, onClick && /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  }));
}
function HeroNum({
  eyebrow,
  value,
  sym = "£",
  note
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card inverse pad"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-eyebrow on-dark"
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement(Money, {
    v: value,
    sym: sym,
    size: 32,
    color: "#fff"
  })), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      opacity: 0.78,
      marginTop: 6
    }
  }, note));
}

/* ===================== ACTION CENTER ===================== */
function ActionCenterScreen({
  onBack,
  onRoute,
  onAsk
}) {
  const items = [{
    ic: "refund",
    tone: "alert",
    t: "3 refunds awaiting approval",
    d: "£86 total · auto-approves in 22h",
    route: "payments",
    urgent: true
  }, {
    ic: "review",
    tone: "warn",
    t: "2 reviews need a reply",
    d: "A 3★ and a 4★ from this week",
    route: "reviews",
    urgent: true
  }, {
    ic: "trendDn",
    tone: "alert",
    t: "\u201cFirst Visit 15%\u201d under-redeeming",
    d: "11/64 redeemed · recover ~£2,200",
    route: "campaigns",
    urgent: true
  }, {
    ic: "device",
    tone: "warn",
    t: "Terminal 2 went offline",
    d: "Back bar · last seen 40m ago",
    route: "devices"
  }, {
    ic: "club",
    tone: "accent",
    t: "72 members one visit from Silver",
    d: "A nudge could unlock the tier",
    route: "myclub"
  }, {
    ic: "sunrise",
    tone: "accent",
    t: "42 regulars drifting",
    d: "Launch a winback before they lapse",
    route: "campaigns"
  }];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Action Center",
    sub: "6 items \xB7 3 urgent",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      color: "var(--status-alert)",
      marginBottom: 10
    }
  }, "Urgent"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, items.filter(i => i.urgent).map((a, i) => /*#__PURE__*/React.createElement(ActionItem, {
    key: i,
    a: a,
    onRoute: onRoute,
    onAsk: onAsk
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      marginTop: 20,
      marginBottom: 10
    }
  }, "Worth a look"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, items.filter(i => !i.urgent).map((a, i) => /*#__PURE__*/React.createElement(ActionItem, {
    key: i,
    a: a,
    onRoute: onRoute,
    onAsk: onAsk
  })))));
}
function ActionItem({
  a,
  onRoute
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      display: "flex",
      gap: 12,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: a.ic,
    size: 22,
    color: a.tone === "alert" ? "var(--status-alert)" : a.tone === "warn" ? "var(--status-warn)" : "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)",
      lineHeight: 1.3
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, a.d), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 10,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    onClick: () => onRoute(a.route)
  }, "Resolve"), /*#__PURE__*/React.createElement(AskAIChip, {
    onClick: () => onAsk && onAsk(a),
    label: "Explain"
  }))));
}

/* ===================== FINANCE ===================== */
/* ===================== DEVICES & STAFF ===================== */
function DevicesScreen({
  onBack
}) {
  const [tab, setTab] = React.useState("devices");
  const devs = [{
    n: "Counter iPad",
    d: "iPad Pro 11 · Front Counter",
    when: "3H Ago",
    status: "offline"
  }, {
    n: "Server POS 1",
    d: "Sunmi T2 · Main Floor",
    when: "Now",
    status: "online"
  }, {
    n: "Server POS 2",
    d: "Sunmi T2 · Main Floor",
    when: "Now",
    status: "online"
  }, {
    n: "Kitchen Display",
    d: "Android Tablet · Pass",
    when: "Now",
    status: "online"
  }, {
    n: "Card Terminal",
    d: "Stripe BBPOS · Mobile",
    when: "2M Ago",
    status: "online"
  }];
  const staff = [{
    n: "Marco Rossi",
    d: "Floor lead · clocked in 5:30pm",
    status: "active"
  }, {
    n: "Aisha Khan",
    d: "Server · clocked in 5:30pm",
    status: "active"
  }, {
    n: "Tom Baker",
    d: "Server · clocked in 6:00pm",
    status: "active"
  }, {
    n: "Lena Park",
    d: "Bar · break",
    status: "break"
  }];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Devices & Staff",
    sub: "POS, Terminals & Team",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 8px",
      background: "var(--surface-card)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, [["devices", "Devices"], ["staff", "Staff"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    style: {
      padding: "11px 26px",
      borderRadius: 9999,
      border: tab === k ? "none" : "1px solid #DEE4EB",
      background: tab === k ? "#0C0C0C" : "#fff",
      color: tab === k ? "#fff" : "#616475",
      fontSize: 14,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer"
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 12
    }
  }, tab === "devices" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      margin: "4px 2px 14px"
    }
  }, "Connected Devices"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, devs.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.n,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "phone",
    size: 24,
    color: "#0C0C0C",
    solid: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, d.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d.d), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, d.status === "offline" ? /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "alert"
  }, "1 Offline") : /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live"
  }, "Online"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      fontWeight: 500,
      whiteSpace: "nowrap"
    }
  }, d.when)), d.status === "offline" && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "alert",
      size: 15,
      color: "#fff",
      solid: true
    })
  }, "Troubleshoot"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    })
  }, "Pair a New Device"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      margin: "4px 2px 14px"
    }
  }, "On Shift"), /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, staff.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    className: "qm-listrow"
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    name: s.n,
    size: 40
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, s.d)), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: s.status === "active" ? "live" : "warn"
  }, s.status === "active" ? "Active" : "Break")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    })
  }, "Add Team Member")))));
}

/* ===================== PRICE MANAGEMENT ===================== */
/* ===================== PAY AT TABLE ===================== */
function PayAtTableScreen({
  onBack
}) {
  const [feat, setFeat] = React.useState({
    qr: true,
    split: true,
    tip: true,
    join: false
  });
  const features = [{
    k: "qr",
    ic: "qr",
    t: "QR pay-at-table",
    d: "Diners scan and pay in 12s"
  }, {
    k: "split",
    ic: "split",
    t: "Split the bill",
    d: "By items or equal share"
  }, {
    k: "tip",
    ic: "star",
    t: "Tip after payment",
    d: "Better tipping"
  }, {
    k: "join",
    ic: "club",
    t: "Auto-join club",
    d: "Soft-prompt after a paid bill"
  }];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Pay at Table",
    sub: "QR Ordering & Tableside Payments",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Tonight"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      marginTop: 8,
      lineHeight: 1.1
    }
  }, "\xA33,820 paid via QR ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--border-default)"
    }
  }, "|"), " 47 bills"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 6
    }
  }, "78% of all bills | avg 12s to pay"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 16,
      paddingTop: 16,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, [["Avg Bill", "£81"], ["Avg Tip", "11.4%"], ["Splits", "18"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: "var(--text-heading)",
      marginTop: 4,
      letterSpacing: "-0.02em"
    }
  }, v))))), /*#__PURE__*/React.createElement(Sect, {
    title: "Features"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, features.map(f => /*#__PURE__*/React.createElement("div", {
    key: f.k,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: f.ic,
    size: 24,
    color: "#0C0C0C",
    solid: f.k === "tip" || f.k === "join"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, f.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, f.d)), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: feat[f.k],
    onChange: v => setFeat({
      ...feat,
      [f.k]: v
    })
  })))), /*#__PURE__*/React.createElement(Sect, {
    title: "Master QR"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 180,
      height: 180,
      margin: "8px auto 0",
      borderRadius: 16,
      background: "#fff",
      boxShadow: "inset 0 0 0 1px var(--border-subtle)",
      display: "grid",
      placeItems: "center",
      padding: 16,
      boxSizing: "border-box"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "qr",
    size: 150,
    color: "#0C0C0C",
    solid: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 16
    }
  }, "theledbury.qlub.io/notting-hill"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      justifyContent: "center",
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "printer",
      size: 14,
      color: "#fff"
    })
  }, "Print"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "copy",
      size: 14
    })
  }, "Copy Link")))));
}

/* ===================== GENERIC LIST SCREENS ===================== */
function ListScreen({
  title,
  sub,
  onBack,
  sections
}) {
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: title,
    sub: sub,
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, sections.map((sec, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, sec.title && /*#__PURE__*/React.createElement(Sect, {
    title: sec.title
  }), sec.hero && /*#__PURE__*/React.createElement(HeroNum, sec.hero), sec.rows && /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card",
    style: {
      marginTop: sec.title ? 0 : 4
    }
  }, sec.rows.map((r, j) => /*#__PURE__*/React.createElement(Tile, _extends({
    key: j
  }, r, {
    onClick: r.onClick || (() => {})
  }))))))));
}
function NetworkScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(ListScreen, {
    title: "qlub+ Network",
    sub: "Discovery & visibility",
    onBack: onBack,
    sections: [{
      hero: {
        eyebrow: "Discovery views · 30d",
        value: "12,480",
        sym: "",
        note: "+18% · 312 joined your club via qlub+"
      }
    }, {
      title: "Participation",
      rows: [{
        ic: "diamond",
        t: "Discovery feed",
        d: "Featured in the qlub+ app"
      }, {
        ic: "target",
        t: "Local boost",
        d: "Promoted to nearby diners"
      }, {
        ic: "gift",
        t: "Network offers",
        d: "Cross-venue reward pool"
      }]
    }]
  });
}
function ReferralScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(ListScreen, {
    title: "Referral",
    sub: "Diner & staff referrals",
    onBack: onBack,
    sections: [{
      hero: {
        eyebrow: "Referred this month",
        value: "48",
        sym: "",
        note: "£1,240 influenced · 12 joined the club"
      }
    }, {
      title: "Programs",
      rows: [{
        ic: "link",
        t: "Diner referral",
        d: "£10 each for both sides"
      }, {
        ic: "users",
        t: "Staff referral",
        d: "Bonus when a regular returns"
      }]
    }]
  });
}
function TemplatesScreen({
  onBack,
  onPickGoal
}) {
  const tpl = [["new", "users", "Welcome offer", "15% off first visit"], ["winback", "sunrise", "Winback", "We miss you — £10 credit"], ["offpeak", "clock", "Quiet hours", "Auto-offer slow slots"], ["loyalty", "club", "Tier unlock", "Reward 3+ visits"], ["loyalty", "gift", "Birthday treat", "Free dessert in birthday month"], ["reviews", "review", "Review reward", "£10 for a verified 5★"]];
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Templates",
    sub: "Pre-built rewards",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, tpl.map(([g, ic, t, d], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer"
    },
    onClick: () => onPickGoal(g)
  }, /*#__PURE__*/React.createElement("span", {
    className: "qm-ic accent"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    size: "sm"
  }, "Use"))))));
}
function SettingsScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(ListScreen, {
    title: "Settings",
    sub: "Profile, hours, billing",
    onBack: onBack,
    sections: [{
      title: "Restaurant",
      rows: [{
        ic: "store",
        t: "Profile & branding",
        d: "Name, logo, cuisine"
      }, {
        ic: "clock",
        t: "Opening hours",
        d: "Mon–Sun service times"
      }, {
        ic: "mapPin",
        t: "Locations",
        d: "1 branch · Notting Hill"
      }]
    }, {
      title: "Account",
      rows: [{
        ic: "receipt",
        t: "Billing & plan",
        d: "qlub Pro · £79/mo"
      }, {
        ic: "shield",
        t: "Security",
        d: "2FA, sessions"
      }]
    }]
  });
}
function ChannelsScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(Full, null, /*#__PURE__*/React.createElement(Header, {
    title: "Channels & messaging",
    sub: "WhatsApp, email, push, SMS",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, [["WhatsApp", "Connected · 842 opted in", true], ["Email", "Connected · 1,120 opted in", true], ["Push", "In-app notifications", true], ["SMS", "Not connected", false]].map(([t, d, on], i) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: on,
    onChange: () => {}
  }))))));
}
function HelpScreen({
  onBack
}) {
  return /*#__PURE__*/React.createElement(ListScreen, {
    title: "Help & guides",
    sub: "Best practices & support",
    onBack: onBack,
    sections: [{
      title: "Guides",
      rows: [{
        ic: "rocket",
        t: "Getting started",
        d: "Set up your club in 10 min"
      }, {
        ic: "club",
        t: "Loyalty playbook",
        d: "What works for restaurants"
      }, {
        ic: "review",
        t: "Growing reviews",
        d: "Stay on the right side of policy"
      }]
    }, {
      title: "Support",
      rows: [{
        ic: "chat",
        t: "Chat with us",
        d: "Replies in ~5 min"
      }, {
        ic: "info",
        t: "Status & uptime",
        d: "All systems operational"
      }]
    }]
  });
}

/* ===================== MEMBER DETAIL ===================== */
function MemberDetail({
  name,
  onClose,
  onPickGoal
}) {
  const m = QM.members.find(x => x.n === name) || QM.members[0];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-scrim",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet",
    style: {
      maxHeight: "90%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Member"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "var(--surface-sunken)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarFor(m.n),
    name: m.n,
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)"
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 6,
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(TierBadge, {
    tier: m.t,
    h: 22
  }), /*#__PURE__*/React.createElement(DS.Tag, null, m.seg)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-kpi-grid",
    style: {
      marginTop: 16
    }
  }, [["Visits", m.v], ["Lifetime spend", "£" + m.s], ["Last visit", m.last], ["Reviews", m.reviews]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-kpi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "v",
    style: {
      fontSize: 18
    }
  }, v)))), /*#__PURE__*/React.createElement(Sect, {
    title: "Quick actions"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "gift",
      size: 13
    }),
    onClick: () => onPickGoal(m.seg === "At-risk" ? "winback" : "loyalty")
  }, "Send a reward"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "chat",
      size: 13
    })
  }, "Message on WhatsApp")))));
}

/* ===================== CAMPAIGN DETAIL ===================== */
function CampaignDetail({
  c,
  onClose
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-scrim",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet",
    style: {
      maxHeight: "90%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Reward"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "var(--surface-sunken)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      lineHeight: 1.2
    }
  }, c.n), /*#__PURE__*/React.createElement(Status, {
    status: c.status
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      marginTop: 10,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, null, c.aud), c.ch.map(x => /*#__PURE__*/React.createElement(DS.Tag, {
    key: x
  }, x))), /*#__PURE__*/React.createElement("div", {
    className: "qm-kpi-grid",
    style: {
      marginTop: 16
    }
  }, [["Redemption", c.red], ["Influence", c.infl === "—" ? "—" : "£" + c.infl], ["Window", c.end], ["Status", c.status]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "qm-kpi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "v",
    style: {
      fontSize: 18
    }
  }, v)))), c.redP > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginBottom: 6
    }
  }, "Redemption progress"), /*#__PURE__*/React.createElement("div", {
    className: "qm-bar " + (c.redP < 25 ? "alert" : c.redP < 55 ? "warn" : "live")
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: c.redP + "%"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      marginTop: 18
    }
  }, (c.status === "live" || c.status === "paused") && /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    style: {
      flex: 1
    },
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: c.status === "live" ? "pause" : "play",
      size: 13
    })
  }, c.status === "live" ? "Pause" : "Resume"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    style: {
      flex: 1
    },
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "edit",
      size: 13
    })
  }, "Edit")))));
}

/* ===================== ACCOUNT SHEET ===================== */
function AccountSheet({
  onClose,
  onRoute
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-scrim",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet",
    style: {
      maxHeight: "88%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Account"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 36,
      height: 36,
      borderRadius: "50%",
      background: "var(--surface-sunken)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: "../../assets/restaurant-logo.png",
    name: "The Ledbury",
    size: "lg"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "The Ledbury"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "Modern European \xB7 Notting Hill"))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "store",
      size: 16
    })
  }, "Switch branch"))), /*#__PURE__*/React.createElement("div", {
    className: "qm-row-card"
  }, [["settings", "settings", "Settings", "Profile, hours, billing"], ["users", "shield", "User Management", "Admins, roles & permissions"], ["channels", "phone", "Channels & messaging", "WhatsApp, email, push"], ["help", "info", "Help & guides", "Best practices & support"]].map(([key, ic, t, d]) => /*#__PURE__*/React.createElement("div", {
    key: key,
    className: "qm-listrow",
    onClick: () => {
      onClose();
      onRoute(key);
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: ic,
    size: 22,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      marginLeft: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, d)), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "logout",
      size: 16,
      color: "var(--status-alert)"
    }),
    style: {
      color: "var(--status-alert)"
    }
  }, "Sign out")))));
}
Object.assign(window, {
  ActionCenterScreen,
  NetworkScreen,
  ReferralScreen,
  TemplatesScreen,
  SettingsScreen,
  ChannelsScreen,
  HelpScreen,
  MemberDetail,
  CampaignDetail,
  AccountSheet,
  DevicesScreen,
  PayAtTableScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/secondary.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/waiters.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM */
// Waiters — Leaderboard / Missions / Rewards + New Mission sheet.

function WaiterTabs({
  tab,
  setTab
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 24px 8px",
      background: "var(--surface-card)",
      display: "flex",
      gap: 10
    }
  }, [["leaderboard", "Leaderboard"], ["missions", "Missions"], ["rewards", "Rewards"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setTab(k),
    style: {
      padding: "11px 18px",
      borderRadius: 9999,
      border: tab === k ? "none" : "1px solid #DEE4EB",
      background: tab === k ? "#0C0C0C" : "#fff",
      color: tab === k ? "#fff" : "#616475",
      fontSize: 13.5,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer",
      whiteSpace: "nowrap"
    }
  }, l)));
}
const WAITERS = [{
  n: "James Holloway",
  xp: 2840,
  max: 3200,
  up: "4,210",
  rating: "4.8",
  streak: "12d Streak"
}, {
  n: "Isabella Fairfax",
  xp: 1680,
  max: 2000,
  up: "2,940",
  rating: "4.7",
  streak: "6d Streak"
}, {
  n: "Charlotte Bramley",
  xp: 1240,
  max: 1600,
  up: "1,820",
  rating: "4.4",
  streak: "3d Streak"
}, {
  n: "Henry Pritchard",
  xp: 480,
  max: 800,
  up: "640",
  rating: "4.1",
  streak: "No Streak"
}];
function WaitersScreen({
  onBack,
  onNewMission
}) {
  const [tab, setTab] = React.useState("leaderboard");
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, /*#__PURE__*/React.createElement(Header, {
    title: "Waiters",
    sub: "Missions, Levels & Performance",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "plus",
      onClick: onNewMission
    })
  }), /*#__PURE__*/React.createElement(WaiterTabs, {
    tab: tab,
    setTab: setTab
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-scroll",
    style: {
      paddingTop: 12
    }
  }, tab === "leaderboard" && /*#__PURE__*/React.createElement(WaiterLeaderboard, null), tab === "missions" && /*#__PURE__*/React.createElement(WaiterMissions, {
    onNewMission: onNewMission
  }), tab === "rewards" && /*#__PURE__*/React.createElement(WaiterRewards, null)));
}
function WaiterLeaderboard() {
  const podium = [{
    n: "Charlotte",
    xp: 1680,
    place: "2nd",
    h: 92,
    bg: "linear-gradient(180deg,#A9AFBD,#7E869A)",
    av: 1
  }, {
    n: "James",
    xp: 2840,
    place: "1st",
    h: 124,
    bg: "linear-gradient(180deg,#F4C038,#E3A008)",
    av: 0
  }, {
    n: "Isabella",
    xp: 1240,
    place: "3rd",
    h: 76,
    bg: "linear-gradient(180deg,#D89A6A,#C2703C)",
    av: 4
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: "var(--accent)",
      letterSpacing: "-0.02em"
    }
  }, "This Month's Leaders"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)"
    }
  }, "By XP Earned")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      alignItems: "end",
      marginTop: 20
    }
  }, podium.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.n,
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarSrc[p.av],
    name: p.n,
    size: p.place === "1st" ? 64 : 52,
    ring: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 8
    }
  }, p.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 2,
      marginBottom: 10
    }
  }, p.xp.toLocaleString(), " XP"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      height: p.h,
      borderRadius: "12px 12px 0 0",
      background: p.bg,
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "center",
      paddingTop: 12,
      color: "#fff",
      fontSize: p.place === "1st" ? 26 : 21,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      boxShadow: "var(--shadow-card)"
    }
  }, p.place))))), /*#__PURE__*/React.createElement(Sect, {
    title: "Performance"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, WAITERS.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: w.n,
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: i < 3 ? "var(--accent)" : "var(--text-tertiary)",
      width: 16
    }
  }, i + 1), /*#__PURE__*/React.createElement(DS.Avatar, {
    src: QM.avatarSrc[[0, 4, 1, 2][i]],
    name: w.n,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, w.n), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 3
    }
  }, "\xA3", w.up, " Upsell \xB7 ", w.rating, "\u2605 \xB7 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: w.streak === "No Streak" ? "var(--text-secondary)" : "var(--status-alert)"
    }
  }, w.streak !== "No Streak" && "🔥 ", w.streak))), /*#__PURE__*/React.createElement(Ico, {
    name: "chevR",
    size: 18,
    color: "var(--text-tertiary)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(DS.ProgressBar, {
    value: w.xp / w.max * 100,
    tone: "accent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 8
    }
  }, w.xp.toLocaleString(), "/", w.max.toLocaleString(), " XP")))));
}
function MissionCard({
  t,
  d,
  reward,
  cur,
  max,
  leading
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, d)), /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live"
  }, reward)), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "14px 0 10px"
    }
  }, /*#__PURE__*/React.createElement(DS.ProgressBar, {
    value: cur / max * 100,
    tone: "accent"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, cur, "/", max), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)"
    }
  }, "Leading: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--text-heading)",
      fontWeight: 600
    }
  }, leading))));
}
function WaiterMissions({
  onNewMission
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      color: "var(--accent)"
    }
  }, "Active Missions"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: "-0.02em",
      color: "var(--text-heading)",
      margin: "8px 0 16px",
      lineHeight: 1.15
    }
  }, "8 running \xB7 3 completed this week"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    }),
    onClick: onNewMission
  }, "New Mission")), /*#__PURE__*/React.createElement(Sect, {
    title: "Team Missions"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MissionCard, {
    t: "Upsell Champion",
    d: "Sell 50 desserts this week",
    reward: "300 XP + \xA340",
    cur: 38,
    max: 50,
    leading: "James H."
  }), /*#__PURE__*/React.createElement(MissionCard, {
    t: "5\u2605 Service",
    d: "Earn 20 five-star reviews",
    reward: "250 XP",
    cur: 14,
    max: 20,
    leading: "Isabella F."
  })), /*#__PURE__*/React.createElement(Sect, {
    title: "Individual Missions"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(MissionCard, {
    t: "Wine Pairing Push",
    d: "Henry \xB7 sell 15 wine pairings",
    reward: "250 XP",
    cur: 6,
    max: 15,
    leading: "Henry P."
  }), /*#__PURE__*/React.createElement(MissionCard, {
    t: "Table Turnaround",
    d: "Charlotte \xB7 avg < 75 min",
    reward: "180 XP",
    cur: 14,
    max: 20,
    leading: "Charlotte B."
  })));
}
function WaiterRewards() {
  const rewards = [["£40 cash bonus", "Redeem 600 XP", "4 Claimed"], ["Extra day off", "Redeem 1,200 XP", "1 Claimed"], ["Restaurant voucher £25", "Redeem 400 XP", "7 Claimed"], ["Employee of the month", "Top XP each month", "1 Claimed"]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "qm-sect"
  }, /*#__PURE__*/React.createElement("h2", null, "Reward Catalogue"), /*#__PURE__*/React.createElement("span", {
    className: "qm-link"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "plus",
    size: 14,
    color: "var(--text-link)"
  }), " Add")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, rewards.map(([t, d, claimed]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    className: "qm-card pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, d)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-secondary)",
      background: "var(--surface-sunken)",
      borderRadius: 8,
      padding: "6px 10px",
      whiteSpace: "nowrap"
    }
  }, claimed)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-alert info",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "info",
    size: 16,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("div", null, "Waiters redeem XP for rewards in their staff app. You approve high-value claims before they're paid out.")));
}

/* ===================== NEW MISSION SHEET ===================== */
function NewMissionSheet({
  onClose
}) {
  const [assign, setAssign] = React.useState("team");
  const [obj, setObj] = React.useState("upsell");
  const [target, setTarget] = React.useState(50);
  const [tf, setTf] = React.useState("week");
  const [xp, setXp] = React.useState(250);
  const [cash, setCash] = React.useState(true);
  const [waiter, setWaiter] = React.useState("James Holloway");
  const objs = [["upsell", "Upsell Items"], ["reviews", "Earn Reviews"], ["serve", "Serve Tables"], ["fast", "Fast Turnaround"], ["tips", "Tips Collected"]];
  const unit = {
    upsell: "Items",
    reviews: "Reviews",
    serve: "Tables",
    fast: "Tables",
    tips: "£"
  }[obj];
  const Seg = ({
    v,
    set,
    val,
    children
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: () => set(v),
    style: {
      flex: 1,
      padding: "16px 8px",
      borderRadius: 14,
      border: val === v ? "none" : "1px solid #DEE4EB",
      background: val === v ? "#0C0C0C" : "#fff",
      color: val === v ? "#fff" : "#616475",
      fontSize: 15,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer"
    }
  }, children);
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: {
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)"
    }
  }, "New Mission"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body",
    style: {
      padding: "20px 24px 8px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      marginBottom: 10
    }
  }, "Assign To"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Seg, {
    v: "team",
    set: setAssign,
    val: assign
  }, "Whole Team"), /*#__PURE__*/React.createElement(Seg, {
    v: "one",
    set: setAssign,
    val: assign
  }, "One Waiter")), assign === "one" && /*#__PURE__*/React.createElement("div", {
    className: "qm-chips",
    style: {
      paddingTop: 12,
      marginBottom: 0
    }
  }, WAITERS.map(w => /*#__PURE__*/React.createElement("button", {
    key: w.n,
    className: "qm-chip" + (waiter === w.n ? " on" : ""),
    onClick: () => setWaiter(w.n)
  }, w.n.split(" ")[0]))), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      margin: "22px 0 10px"
    }
  }, "Objective"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12
    }
  }, objs.map(([k, l]) => /*#__PURE__*/React.createElement(Seg, {
    key: k,
    v: k,
    set: setObj,
    val: obj
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      margin: "24px 0 8px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "Target"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--accent)",
      letterSpacing: "-0.02em"
    }
  }, unit === "£" ? "£" : "", target, " ", unit !== "£" ? unit : "")), /*#__PURE__*/React.createElement("input", {
    className: "qm-range",
    type: "range",
    min: "5",
    max: "100",
    step: "5",
    value: target,
    onChange: e => setTarget(+e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      margin: "24px 0 10px"
    }
  }, "Timeframe"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Seg, {
    v: "week",
    set: setTf,
    val: tf
  }, "This Week"), /*#__PURE__*/React.createElement(Seg, {
    v: "2week",
    set: setTf,
    val: tf
  }, "2 Weeks"), /*#__PURE__*/React.createElement(Seg, {
    v: "month",
    set: setTf,
    val: tf
  }, "This Month")), /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      margin: "24px 0 10px"
    }
  }, "Reward (XP)"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8
    }
  }, [100, 200, 250, 300, 500].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    onClick: () => setXp(v),
    style: {
      flex: 1,
      padding: "16px 4px",
      borderRadius: 14,
      border: xp === v ? "none" : "1px solid #DEE4EB",
      background: xp === v ? "#0C0C0C" : "#fff",
      color: xp === v ? "#fff" : "#616475",
      fontSize: 15,
      fontWeight: 700,
      fontFamily: "var(--font-sans)",
      cursor: "pointer"
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, "+ Cash Bonus On Completion"), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: cash,
    onChange: setCash
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "rocket",
      size: 15,
      color: "#fff"
    }),
    onClick: onClose
  }, "Launch Mission")));
}
Object.assign(window, {
  WaitersScreen,
  NewMissionSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/waiters.jsx", error: String((e && e.message) || e) }); }

// ui_kits/merchant-app/wizard.jsx
try { (() => {
/* global React, DS, Ico, Header, HeaderIconBtn, Sect, Money, QM */
// Create Wizard (5 steps) + AI agent sheet.

function CreateWizard({
  initialGoal,
  initialAudience,
  onClose,
  onPublish,
  onMission,
  onAskAI
}) {
  const startStep = initialGoal && initialGoal !== "templates" ? 1 : 0;
  const [step, setStep] = React.useState(startStep);
  const [goal, setGoal] = React.useState(initialGoal && initialGoal !== "templates" ? initialGoal : "winback");
  const [audience, setAudience] = React.useState(initialAudience || QM.audiencesByGoal[initialGoal] || QM.audiencesByGoal.winback);
  const [benefit, setBenefit] = React.useState("pctoff");
  const [pct, setPct] = React.useState(20);
  const [credit, setCredit] = React.useState(25);
  const [minSpend, setMinSpend] = React.useState(80);
  const [perCap, setPerCap] = React.useState(1);
  const [maxRed, setMaxRed] = React.useState(100);
  const [days, setDays] = React.useState(["Mon", "Tue", "Wed", "Thu", "Sun"]);
  const [timeWindow, setTimeWindow] = React.useState("All day");
  const [channels, setChannels] = React.useState({
    wa: true,
    post: true,
    resto: false,
    checkout: false,
    disc: false,
    email: false
  });
  const [previewSurface, setPreviewSurface] = React.useState("post");
  const [customOpen, setCustomOpen] = React.useState(false);
  const [name, setName] = React.useState(() => ({
    new: "Welcome — First Visit",
    firstback: "Come back this week",
    loyalty: "Tier 2 unlock",
    winback: "Welcome back — we miss you",
    reviews: "5★ thank-you",
    offpeak: "Quiet hours treat",
    mission: "Loyalty mission"
  })[initialGoal] || "New reward");
  const totalSteps = 5;
  const titles = ["Goal", "Audience", "Benefit", "Rules", "Preview & publish"];
  const tooBroad = audience.count > 800;
  const tooBig = benefit === "pctoff" && pct >= 30;
  const baseRate = benefit === "pctoff" ? Math.min(0.18 + pct / 200, 0.45) : 0.32;
  const estRecover = Math.max(1, Math.round(audience.count * baseRate));
  const estGmv = Math.round(estRecover * 220 * 1.4);
  const estCost = benefit === "pctoff" || benefit === "cashback" ? Math.round(estRecover * 220 * pct / 100) : benefit === "credit" || benefit === "flatoff" ? estRecover * credit : estRecover * 18;
  const roi = estCost ? (estGmv / estCost).toFixed(1) : "—";
  const channelCost = QM.channels.reduce((s, c) => channels[c.id] && c.perMsg ? s + c.perMsg * audience.count : s, 0);
  const benefitText = benefit === "pctoff" ? `${pct}% off your bill` : benefit === "cashback" ? `${pct}% cashback` : benefit === "credit" ? `£${credit} wallet credit` : benefit === "flatoff" ? `£${credit} off your bill` : QM.benefits.find(b => b.id === benefit).ex;
  const goodROI = audience.count >= 20 && audience.count <= 400 && (benefit !== "pctoff" || pct <= 25);
  const next = () => {
    if (step === 0 && goal === "mission" && onMission) {
      onMission();
      return;
    }
    return step < totalSteps - 1 ? setStep(step + 1) : onPublish ? onPublish() : onClose();
  };
  const back = () => step > 0 ? setStep(step - 1) : onClose();
  const sum = [["Goal", QM.goals.find(g => g.id === goal)?.t || goal, 0], ["Audience", `${audience.label} · ${audience.count}`, 1], ["Benefit", benefitText, 2], ["Rules", `Min £${minSpend} · ${perCap === 99 ? "Unlimited" : perCap + "/customer"} · ${maxRed} total`, 3], ["Days", `${days.length}/7 · ${timeWindow}`, 3], ["Channels", QM.channels.filter(c => channels[c.id]).map(c => c.l).join(", ") || "—", 3]];
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full"
  }, /*#__PURE__*/React.createElement(Header, {
    title: titles[step],
    sub: `Step ${step + 1} of ${totalSteps}`,
    onBack: back,
    right: /*#__PURE__*/React.createElement(HeaderIconBtn, {
      name: "x",
      onClick: onClose
    })
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-steps"
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: i < step ? "done" : i === step ? "active" : ""
  }))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-body"
  }, step === 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StepHead, {
    eyebrow: "Goal",
    title: "What outcome do you want?",
    sub: "Pick a goal, we'll suggest the audience, benefit and channels for you."
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onAskAI && onAskAI(),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      width: "100%",
      textAlign: "left",
      background: "var(--surface-card)",
      border: "none",
      boxShadow: "var(--shadow-card)",
      borderRadius: 18,
      padding: 16,
      marginTop: 16,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: "50%",
      overflow: "hidden",
      flexShrink: 0,
      background: "#fff"
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "assets/ai-video.mp4",
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    poster: "assets/assistant.png",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 700,
      color: "var(--accent)",
      letterSpacing: "-0.02em"
    }
  }, "Or describe it in your own words"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 4,
      lineHeight: 1.4
    }
  }, "Chat with the AI assistant, it drafts the whole reward for you."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginTop: 16
    }
  }, QM.goals.map(g => {
    const on = goal === g.id;
    return /*#__PURE__*/React.createElement("button", {
      key: g.id,
      onClick: () => {
        setGoal(g.id);
        setAudience(QM.audiencesByGoal[g.id] || audience);
      },
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        width: "100%",
        textAlign: "left",
        cursor: "pointer",
        background: "var(--surface-card)",
        borderRadius: 16,
        padding: "16px 16px",
        border: on ? "1.5px solid #0C0C0C" : "1.5px solid transparent",
        boxShadow: on ? "var(--shadow-card)" : "var(--shadow-card)"
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: g.ic,
      size: 24,
      color: "#0C0C0C"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, g.t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--text-secondary)",
        marginTop: 3,
        lineHeight: 1.4
      }
    }, g.d)), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background: on ? "#0C0C0C" : "transparent",
        border: on ? "none" : "1.5px solid var(--border-default)",
        color: "#fff"
      }
    }, on && /*#__PURE__*/React.createElement(Ico, {
      name: "check",
      size: 14,
      stroke: 2.6,
      color: "#fff"
    })));
  }))), step === 1 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StepHead, {
    eyebrow: "Audience",
    title: "Who is this for?",
    sub: "Pick a smart segment, or build your own. Audience size refreshes daily."
  }), (() => {
    const ai = QM.audiencesByGoal[goal] || audience;
    const aiOn = audience.label === ai.label;
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => setAudience(ai),
      style: {
        position: "relative",
        overflow: "hidden",
        display: "block",
        width: "100%",
        textAlign: "left",
        border: aiOn ? "1.5px solid #0C0C0C" : "1.5px solid transparent",
        cursor: "pointer",
        borderRadius: 18,
        padding: 18,
        marginTop: 16,
        background: "linear-gradient(120deg, #EFE7FB 0%, #F7EEF8 55%, #F3E9FB 100%)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "assets/ai-sparkle.png",
      alt: "",
      style: {
        position: "absolute",
        top: -8,
        right: -6,
        width: 104,
        height: 108,
        objectFit: "contain",
        pointerEvents: "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 7,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: "sparkles",
      size: 16,
      color: "var(--accent)"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        color: "var(--accent)"
      }
    }, "AI Suggestion For This Goal")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        color: "var(--text-heading)"
      }
    }, ai.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: "var(--text-secondary)",
        marginTop: 4
      }
    }, ai.count, " members match"));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginTop: 16
    }
  }, QM.segments.map(s => {
    const on = audience.label === s.l;
    return /*#__PURE__*/React.createElement("button", {
      key: s.l,
      onClick: () => setAudience({
        label: s.l,
        count: s.c
      }),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        width: "100%",
        textAlign: "left",
        cursor: "pointer",
        background: "var(--surface-card)",
        borderRadius: 16,
        padding: "14px 16px",
        border: on ? "1.5px solid #0C0C0C" : "1.5px solid transparent",
        boxShadow: "var(--shadow-card)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 44,
        height: 44,
        borderRadius: 12,
        background: "#0C0C0C",
        display: "grid",
        placeItems: "center",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: s.ic,
      size: 20,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, s.l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--text-secondary)",
        marginTop: 3
      }
    }, s.c, " members match")), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        background: on ? "#0C0C0C" : "transparent",
        border: on ? "none" : "1.5px solid var(--border-default)"
      }
    }, on && /*#__PURE__*/React.createElement(Ico, {
      name: "check",
      size: 14,
      stroke: 2.6,
      color: "#fff"
    })));
  })), tooBroad && /*#__PURE__*/React.createElement("div", {
    className: "qm-alert warn",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Audience is broad."), " Targeting everyone often hurts ROI. Try a narrower smart segment.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "accent",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 16,
      color: "#fff"
    }),
    onClick: () => setCustomOpen(!customOpen)
  }, "Build Custom Segment")), customOpen && /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginBottom: 10,
      lineHeight: 1.45
    }
  }, "Combine filters \u2014 we'll size it live."), /*#__PURE__*/React.createElement(CustomAudience, {
    onApply: a => setAudience(a),
    current: audience
  }))), step === 2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StepHead, {
    eyebrow: "Benefit",
    title: "What do they get?",
    sub: "Pick the reward type, then dial the value."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginTop: 16
    }
  }, QM.benefits.map(b => {
    const on = benefit === b.id;
    return /*#__PURE__*/React.createElement("button", {
      key: b.id,
      onClick: () => setBenefit(b.id),
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 14,
        width: "100%",
        textAlign: "left",
        cursor: "pointer",
        background: "var(--surface-card)",
        borderRadius: 16,
        padding: "16px 16px",
        border: on ? "1.5px solid #0C0C0C" : "1.5px solid transparent",
        boxShadow: "var(--shadow-card)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 44,
        height: 44,
        borderRadius: 12,
        background: "#0C0C0C",
        display: "grid",
        placeItems: "center",
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: b.ic,
      size: 20,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, b.l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--text-secondary)",
        marginTop: 4,
        lineHeight: 1.45
      }
    }, b.d)), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        marginTop: 2,
        background: on ? "#0C0C0C" : "transparent",
        border: on ? "none" : "1.5px solid var(--border-default)"
      }
    }, on && /*#__PURE__*/React.createElement(Ico, {
      name: "check",
      size: 14,
      stroke: 2.6,
      color: "#fff"
    })));
  })), benefit === "pctoff" && /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, "Discount value"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: "var(--accent)"
    }
  }, pct, "%")), /*#__PURE__*/React.createElement("input", {
    className: "qm-range",
    type: "range",
    min: "5",
    max: "50",
    step: "5",
    value: pct,
    onChange: e => setPct(+e.target.value),
    style: {
      marginTop: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 12,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "5%"), /*#__PURE__*/React.createElement("span", null, "25%"), /*#__PURE__*/React.createElement("span", null, "50%")), tooBig && /*#__PURE__*/React.createElement("div", {
    className: "qm-alert warn",
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, pct, "% is steep."), " Discounts above 25% rarely improve ROI. Consider lowering, or add a minimum spend."))), (benefit === "credit" || benefit === "flatoff") && /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label"
  }, benefit === "credit" ? "Credit amount" : "Discount amount"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, [10, 15, 20, 25, 50, 100].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: "qm-chip" + (credit === v ? " on" : ""),
    onClick: () => setCredit(v)
  }, "\xA3", v)))), benefit === "cashback" && /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "var(--text-secondary)"
    }
  }, "Cashback rate"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: "var(--accent)"
    }
  }, pct, "%")), /*#__PURE__*/React.createElement("input", {
    className: "qm-range",
    type: "range",
    min: "2",
    max: "20",
    step: "1",
    value: pct,
    onChange: e => setPct(+e.target.value),
    style: {
      marginTop: 10
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-alert info",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Cashback is credited to the diner's wallet ", /*#__PURE__*/React.createElement("b", null, "after"), " they pay \u2014 it rewards higher spend without capping the bill.")))), step === 3 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StepHead, {
    eyebrow: "Rules & schedule",
    title: "When does it apply?",
    sub: "Set the rules that protect margin and prevent abuse."
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label"
  }, "Minimum spend"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    type: "number",
    value: minSpend,
    onChange: e => setMinSpend(+e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-label",
    style: {
      marginTop: 14
    }
  }, "Per-customer cap"), /*#__PURE__*/React.createElement("select", {
    className: "qm-select",
    value: perCap,
    onChange: e => setPerCap(+e.target.value),
    style: {
      padding: "12px 16px"
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "1"
  }, "1 redemption"), /*#__PURE__*/React.createElement("option", {
    value: "2"
  }, "Up to 2"), /*#__PURE__*/React.createElement("option", {
    value: "99"
  }, "Unlimited")), /*#__PURE__*/React.createElement("div", {
    className: "qm-label",
    style: {
      marginTop: 14
    }
  }, "Total redemptions cap"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    type: "number",
    value: maxRed,
    onChange: e => setMaxRed(+e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label"
  }, "Eligible days"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    className: "qm-chip" + (days.includes(d) ? " on" : ""),
    onClick: () => setDays(days.includes(d) ? days.filter(x => x !== d) : [...days, d])
  }, d))), /*#__PURE__*/React.createElement("div", {
    className: "qm-label",
    style: {
      marginTop: 14
    }
  }, "Time window"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap"
    }
  }, ["All day", "12pm – 4pm", "2pm – 5pm", "5pm – 11pm"].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    className: "qm-chip" + (timeWindow === t ? " on" : ""),
    onClick: () => setTimeWindow(t)
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "qm-label",
    style: {
      margin: 0
    }
  }, "Channels"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)"
    }
  }, audience.count, " recipients")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      color: "var(--text-secondary)",
      marginBottom: 12,
      lineHeight: 1.45
    }
  }, "Owned surfaces are free. WhatsApp and email are charged per message."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, QM.channels.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: c.ic,
    size: 22,
    color: "#0C0C0C"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, c.l), c.perMsg ? /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "warn"
  }, "\xA3", c.perMsg.toFixed(2), "/msg") : /*#__PURE__*/React.createElement(DS.Badge, {
    tone: "live"
  }, "Free")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: "var(--text-secondary)",
      marginTop: 2
    }
  }, c.d)), /*#__PURE__*/React.createElement("div", {
    style: {
      transform: "scale(0.82)",
      transformOrigin: "right center"
    }
  }, /*#__PURE__*/React.createElement(DS.Switch, {
    checked: !!channels[c.id],
    onChange: () => setChannels({
      ...channels,
      [c.id]: !channels[c.id]
    })
  }))))), channelCost > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 12,
      padding: "10px 12px",
      background: "var(--surface-sunken)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600
    }
  }, "Estimated send cost"), /*#__PURE__*/React.createElement(Money, {
    v: channelCost.toFixed(2),
    size: 15,
    color: "var(--status-alert)"
  })))), step === 4 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(StepHead, {
    eyebrow: "Preview & Publish",
    title: "Looks good. Ship it?",
    sub: "Tap a surface to see exactly what the diner will see."
  }), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      fontWeight: 500,
      marginBottom: 8
    }
  }, "Reward Name"), /*#__PURE__*/React.createElement("input", {
    className: "qm-input",
    value: name,
    onChange: e => setName(e.target.value),
    style: {
      padding: "14px 16px"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em",
      marginBottom: 14
    }
  }, "Forecast"), [["Est. redemptions", String(estRecover), ""], ["Est. influenced GMV", "+£" + estGmv.toLocaleString(), "live"], ["Est. reward cost", "−£" + estCost.toLocaleString(), "warn"]].map(([l, v, tone]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: tone === "live" ? "var(--status-live)" : tone === "warn" ? "var(--amber-600)" : "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px dashed var(--border-default)",
      margin: "6px 0 14px"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, "Net"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em"
    }
  }, "\xA3", (estGmv - estCost - channelCost).toLocaleString(undefined, {
    maximumFractionDigits: 0
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, "Est. ROI"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: "var(--accent)"
    }
  }, roi, "X"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em",
      margin: "22px 0 12px"
    }
  }, "Diner Preview"), /*#__PURE__*/React.createElement(PreviewSurfaces, {
    channels: channels,
    previewSurface: previewSurface,
    setPreviewSurface: setPreviewSurface,
    benefitText: benefitText,
    minSpend: minSpend,
    name: name,
    pct: pct
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em",
      margin: "24px 0 12px"
    }
  }, "Summary"), /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      padding: "6px 18px"
    }
  }, sum.map(([l, v, si], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "14px 0",
      borderTop: i ? "1px solid var(--border-subtle)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      fontWeight: 500
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: "var(--text-heading)",
      marginTop: 3,
      letterSpacing: "-0.02em"
    }
  }, v)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setStep(si),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      height: 36,
      padding: "0 16px",
      borderRadius: 9999,
      background: "#fff",
      border: "1px solid #DEE4EB",
      color: "var(--text-heading)",
      fontSize: 13,
      fontWeight: 600,
      fontFamily: "var(--font-sans)",
      letterSpacing: "-0.02em",
      cursor: "pointer",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "edit",
    size: 13,
    color: "#0C0C0C"
  }), " Edit")))))), /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet-foot"
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary"
  }, "Save Draft"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    block: true,
    onClick: next,
    iconRight: step < totalSteps - 1 ? /*#__PURE__*/React.createElement(Ico, {
      name: "chevR",
      size: 14,
      color: "#fff"
    }) : /*#__PURE__*/React.createElement(Ico, {
      name: "chevR",
      size: 14,
      color: "#fff"
    })
  }, step < totalSteps - 1 ? "Continue" : "Create Reward")));
}
function StepHead({
  eyebrow,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "qm-eyebrow",
    style: {
      color: "var(--accent)"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1,
      color: "var(--text-heading)",
      marginTop: 6
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)",
      marginTop: 8,
      lineHeight: 1.45
    }
  }, sub));
}
function CustomAudience({
  onApply,
  current
}) {
  const [tier, setTier] = React.useState("Any tier");
  const [visits, setVisits] = React.useState("Any visits");
  const [recency, setRecency] = React.useState("Any time");
  const sizes = {
    "Any tier": 1248,
    Bronze: 842,
    Silver: 312,
    Gold: 94
  };
  const vmult = {
    "Any visits": 1,
    "1+": 0.9,
    "3+": 0.5,
    "6+": 0.18
  };
  const rmult = {
    "Any time": 1,
    "Last 30d": 0.6,
    "30–90d ago": 0.3,
    "90d+ ago": 0.15
  };
  const count = Math.max(1, Math.round(sizes[tier] * vmult[visits] * rmult[recency]));
  const label = [tier !== "Any tier" ? tier : null, visits !== "Any visits" ? visits + " visits" : null, recency !== "Any time" ? recency : null].filter(Boolean).join(" · ") || "Custom audience";
  const Group = ({
    opts,
    val,
    set
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 6,
      flexWrap: "wrap",
      marginBottom: 12
    }
  }, opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o,
    className: "qm-chip" + (val === o ? " on" : ""),
    onClick: () => set(o)
  }, o)));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-strong)",
      marginBottom: 6
    }
  }, "Tier"), /*#__PURE__*/React.createElement(Group, {
    opts: ["Any tier", "Bronze", "Silver", "Gold"],
    val: tier,
    set: setTier
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-strong)",
      marginBottom: 6
    }
  }, "Visits"), /*#__PURE__*/React.createElement(Group, {
    opts: ["Any visits", "1+", "3+", "6+"],
    val: visits,
    set: setVisits
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: "var(--text-strong)",
      marginBottom: 6
    }
  }, "Last visit"), /*#__PURE__*/React.createElement(Group, {
    opts: ["Any time", "Last 30d", "30–90d ago", "90d+ ago"],
    val: recency,
    set: setRecency
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      paddingTop: 8,
      borderTop: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: "var(--text-heading)"
    }
  }, count), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)"
    }
  }, " members")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: current.label === label ? "secondary" : "accent",
    size: "sm",
    onClick: () => onApply({
      label,
      count
    })
  }, current.label === label ? "Applied" : "Use this")));
}

/* Only show preview surfaces for the channels the user turned ON */
function PreviewSurfaces({
  channels,
  previewSurface,
  setPreviewSurface,
  benefitText,
  minSpend,
  name,
  pct
}) {
  const SURF = [["resto", "Restaurant"], ["checkout", "Checkout"], ["post", "Post Pay"], ["disc", "qlub+"], ["wa", "WhatsApp"], ["email", "Email"]];
  const on = SURF.filter(([k]) => channels[k]);
  React.useEffect(() => {
    if (on.length && !on.some(([k]) => k === previewSurface)) setPreviewSurface(on[0][0]);
  }, [channels]);
  if (!on.length) return /*#__PURE__*/React.createElement("div", {
    className: "qm-card pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-secondary)"
    }
  }, "Turn on a channel in the previous step to preview what diners will see."));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 22,
      overflowX: "auto",
      borderBottom: "1px solid var(--border-subtle)",
      margin: "0 -24px 16px",
      padding: "0 24px"
    },
    className: "qm-chips"
  }, on.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    onClick: () => setPreviewSurface(k),
    style: {
      flexShrink: 0,
      padding: "0 0 10px",
      border: "none",
      background: "none",
      cursor: "pointer",
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      color: previewSurface === k ? "var(--text-heading)" : "var(--text-tertiary)",
      borderBottom: previewSurface === k ? "2px solid #0C0C0C" : "2px solid transparent",
      marginBottom: -1
    }
  }, l))), /*#__PURE__*/React.createElement(SurfacePreview, {
    surface: previewSurface,
    benefitText: benefitText,
    minSpend: minSpend,
    name: name,
    pct: pct
  }));
}

/* Reusable reward banner (purple gradient + gift watermark) */
function RewardBanner({
  benefitText,
  minSpend
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      borderRadius: 16,
      padding: "16px 18px",
      background: "linear-gradient(100deg, #fff 0%, #F3E9FB 55%, #C9A0F0 100%)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/reward-bg.jpg",
    alt: "",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      opacity: 0.9,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      background: "var(--accent)",
      color: "#fff",
      borderRadius: 9999,
      padding: "4px 10px",
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: "0.02em"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "gift",
    size: 11,
    color: "#fff"
  }), " SPECIAL FOR YOU"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      color: "var(--text-heading)",
      letterSpacing: "-0.02em",
      marginTop: 10
    }
  }, benefitText), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, "Spend \xA3", minSpend, "+ | expires in 14 days")));
}
function SurfacePreview({
  surface,
  benefitText,
  minSpend,
  name,
  pct
}) {
  const off = Math.round(120 * (pct || 20) / 100);
  if (surface === "resto") {
    return /*#__PURE__*/React.createElement("div", {
      className: "qm-card pad"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        borderRadius: 16,
        overflow: "hidden",
        height: 150,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "assets/ledbury-interior.jpg",
      alt: "",
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "absolute",
        inset: 0,
        background: "rgba(12,12,12,0.42)"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "var(--ink-800)",
        display: "grid",
        placeItems: "center",
        color: "#fff",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.04em"
      }
    }, "LEDBURY"), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        color: "#fff",
        fontSize: 19,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        marginTop: 10
      }
    }, "The LEDBURY")), /*#__PURE__*/React.createElement(RewardBanner, {
      benefitText: benefitText,
      minSpend: minSpend
    }), /*#__PURE__*/React.createElement("button", {
      style: {
        width: "100%",
        marginTop: 14,
        height: 48,
        borderRadius: 9999,
        background: "var(--ink-800)",
        color: "#fff",
        border: "none",
        fontSize: 14.5,
        fontWeight: 600,
        fontFamily: "var(--font-sans)",
        letterSpacing: "-0.02em",
        cursor: "pointer"
      }
    }, "Save Reward"));
  }
  if (surface === "checkout") {
    return /*#__PURE__*/React.createElement("div", {
      className: "qm-card pad"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: "var(--text-heading)",
        fontWeight: 500
      }
    }, "Subtotal"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: "var(--text-heading)"
      }
    }, "\xA3120.00")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        paddingBottom: 14,
        borderBottom: "1px dashed var(--border-default)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: "var(--accent)",
        fontWeight: 500
      }
    }, "Reward"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: "var(--accent)"
      }
    }, "\u2212\xA3", off, ".00")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 19,
        fontWeight: 700,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, "You Pay"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 19,
        fontWeight: 700,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, "\xA3", 120 - off, ".00")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--accent)",
        marginTop: 8,
        lineHeight: 1.45
      }
    }, "Reward applied.", /*#__PURE__*/React.createElement("br", null), benefitText, " on your bill."));
  }
  if (surface === "post") {
    return /*#__PURE__*/React.createElement("div", {
      className: "qm-card pad"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        borderRadius: 16,
        background: "var(--status-live-soft)",
        padding: "24px 16px",
        textAlign: "center",
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 48,
        height: 48,
        borderRadius: "50%",
        background: "var(--status-live)",
        display: "inline-grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: "check",
      size: 26,
      stroke: 2.6,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 17,
        fontWeight: 700,
        color: "var(--text-heading)",
        marginTop: 12,
        letterSpacing: "-0.02em"
      }
    }, "Payment Successful"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: "var(--text-secondary)",
        marginTop: 4
      }
    }, "\xA3", 120 - off, ".00")), /*#__PURE__*/React.createElement(RewardBanner, {
      benefitText: benefitText,
      minSpend: minSpend
    }));
  }
  if (surface === "disc") {
    return /*#__PURE__*/React.createElement("div", {
      className: "qm-card pad"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: "var(--accent)",
        display: "grid",
        placeItems: "center"
      }
    }, /*#__PURE__*/React.createElement(Ico, {
      name: "plus",
      size: 15,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: "var(--accent)"
      }
    }, "qlub+ application")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontWeight: 700,
        color: "var(--text-heading)",
        letterSpacing: "-0.02em"
      }
    }, "The LEDBURY"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: "var(--text-secondary)",
        margin: "4px 0 14px"
      }
    }, "Modern British | Soho | 0.4 km"), /*#__PURE__*/React.createElement(RewardBanner, {
      benefitText: benefitText,
      minSpend: minSpend
    }));
  }
  if (surface === "wa") {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "var(--ink-800)",
        borderRadius: 18,
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement(DS.Avatar, {
      name: "The Ledbury",
      src: "../../assets/restaurant-logo.png",
      size: 36
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 600,
        color: "#fff"
      }
    }, "The LEDBURY"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: "rgba(255,255,255,0.6)"
      }
    }, "Business"))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#DCF8C6",
        padding: "12px 14px",
        borderRadius: 14,
        fontSize: 13,
        lineHeight: 1.5,
        color: "#1b1a1f"
      }
    }, "Hi Eleanor, here's ", benefitText, " at The Ledbury. Show this message at your table to claim, min spend \xA3", minSpend, ". Valid 14 days.", /*#__PURE__*/React.createElement("button", {
      style: {
        width: "100%",
        marginTop: 12,
        height: 42,
        borderRadius: 9999,
        background: "var(--ink-800)",
        color: "#fff",
        border: "none",
        fontSize: 13.5,
        fontWeight: 600,
        fontFamily: "var(--font-sans)",
        cursor: "pointer"
      }
    }, "View Reward")), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        fontSize: 11.5,
        color: "rgba(255,255,255,0.55)",
        marginTop: 12
      }
    }, "\xA30.04 per message \xB7 highest open rate"));
  }
  // email
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--accent)",
      padding: "16px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: "#fff",
      letterSpacing: "-0.02em"
    }
  }, benefitText), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: "rgba(255,255,255,0.85)",
      marginTop: 2
    }
  }, "The LEDBURY Club")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: "var(--text-strong)",
      lineHeight: 1.5,
      marginBottom: 14
    }
  }, "Hi Eleanor,", /*#__PURE__*/React.createElement("br", null), "We've saved ", benefitText, " for your next visit."), /*#__PURE__*/React.createElement(RewardBanner, {
    benefitText: benefitText,
    minSpend: minSpend
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontSize: 11.5,
      color: "var(--text-tertiary)",
      marginTop: 14
    }
  }, "\xA30.01 per email \xB7 unsubscribe anytime")));
}

/* ===================== AI AGENT SHEET ===================== */
const AI_SCENARIOS = {
  winback: {
    goal: "winback",
    audience: {
      label: "At-risk regulars",
      count: 42
    },
    name: "Welcome back — we miss you",
    reply: "I'd target your **42 at-risk regulars** (visited 3+ times, quiet for 30+ days) with **£10 wallet credit** via WhatsApp, valid 14 days. Estimated **~13 recovered visits · £2,080 influenced · 4.6× ROI**."
  },
  new: {
    goal: "new",
    audience: {
      label: "First-timers",
      count: 286
    },
    name: "Welcome — First Visit",
    reply: "For **new diners**, a **15% welcome offer** shown on your restaurant page and qlub+ discovery works best. Estimated **~58 first visits · £3,400 influenced**."
  },
  offpeak: {
    goal: "offpeak",
    audience: {
      label: "Everyone",
      count: 1248
    },
    name: "Quiet hours treat",
    reply: "To **fill Tuesday afternoons**, I'd auto-offer **20% off Tue 2–5pm** to everyone via WhatsApp + discovery. Estimated **30–60 extra covers/week**."
  },
  loyalty: {
    goal: "loyalty",
    audience: {
      label: "Top regulars",
      count: 72
    },
    name: "Reward my top regulars",
    reply: "I'd reward your **top 30 regulars** with a **free dessert** on their next visit — a low-cost, high-delight perk. Estimated **~22 redemptions · strong review lift**."
  },
  reviews: {
    goal: "reviews",
    audience: {
      label: "Review advocates",
      count: 17
    },
    name: "5★ thank-you",
    reply: "To **get more 5-star reviews**, reward a verified Google review with **£10 credit**, sent post-payment to happy guests. Estimated **+18 reviews/month · 0.2★ lift**."
  }
};
function matchScenario(text) {
  const t = (text || "").toLowerCase();
  if (/winback|win back|haven.?t seen|at.?risk|bring back|lapsed|month/.test(t)) return AI_SCENARIOS.winback;
  if (/new|first|attract|qlub\+|discover/.test(t)) return AI_SCENARIOS.new;
  if (/quiet|tuesday|afternoon|off.?peak|slow|fill/.test(t)) return AI_SCENARIOS.offpeak;
  if (/review|5.?star|star|google|rating/.test(t)) return AI_SCENARIOS.reviews;
  if (/regular|top|loyal|vip|reward my/.test(t)) return AI_SCENARIOS.loyalty;
  return AI_SCENARIOS.winback;
}
function AIAgentSheet({
  initialAsk,
  onClose,
  onUseDraft
}) {
  const prompts = ["Bring back guests we haven't seen in a month", "Fill tuesday afternoons", "Reward my top 30 regulars", "Get more 5-star reviews", "Attract new diners from qlub+"];
  const [msgs, setMsgs] = React.useState([]);
  const [started, setStarted] = React.useState(false);
  const [val, setVal] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const [draft, setDraft] = React.useState(null);
  const bodyRef = React.useRef(null);
  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [msgs, typing, started]);
  React.useEffect(() => {
    if (initialAsk) submit(initialAsk);
  }, []);
  const submit = ask => {
    if (!ask.trim()) return;
    setStarted(true);
    setMsgs(m => [...m, {
      who: "me",
      text: ask
    }]);
    setVal("");
    setTyping(true);
    const sc = matchScenario(ask);
    setTimeout(() => {
      setTyping(false);
      setDraft(sc);
      setMsgs(m => [...m, {
        who: "ai",
        text: sc.reply,
        draft: true
      }]);
    }, 1300);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "qm-sheet full",
    style: {
      background: "var(--surface-app)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      padding: "20px 24px 0"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: "-0.03em",
      color: "var(--text-heading)"
    }
  }, "Reward Assistant"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: "var(--text-secondary)",
      marginTop: 4
    }
  }, "Drafts a reward in seconds | always editable")), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      color: "#0C0C0C",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "x",
    size: 18
  }))), /*#__PURE__*/React.createElement("div", {
    ref: bodyRef,
    style: {
      flex: 1,
      overflowY: "auto",
      padding: "20px 24px 8px"
    }
  }, !started ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      margin: "12px 0 24px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 150,
      height: 150,
      borderRadius: "50%",
      overflow: "hidden",
      boxShadow: "var(--shadow-pop)",
      background: "#fff",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("video", {
    src: "assets/ai-video.mp4",
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    poster: "assets/assistant.png",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
      borderRadius: "50%"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: "var(--text-secondary)"
    }
  }, /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--text-heading)",
      fontWeight: 600
    }
  }, "Isabella"), " 1:45 PM"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 19,
      fontWeight: 500,
      color: "var(--text-heading)",
      lineHeight: 1.45,
      marginTop: 8,
      letterSpacing: "-0.01em"
    }
  }, "Hi I'm your reward assistant. Tell me what you're trying to do tonight, this week, this month, and I'll draft a reward you can edit or publish in one tap."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: "var(--text-heading)",
      margin: "28px 0 4px",
      letterSpacing: "-0.02em"
    }
  }, "Try One of These"), /*#__PURE__*/React.createElement("div", null, prompts.map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => submit(p),
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      width: "100%",
      textAlign: "left",
      background: "none",
      border: "none",
      padding: "16px 0",
      borderBottom: "1px solid var(--border-subtle)",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "sparkles",
    size: 20,
    color: "var(--accent)",
    solid: true
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 500,
      color: "var(--accent)",
      letterSpacing: "-0.01em"
    }
  }, p))))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, msgs.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      justifyContent: m.who === "me" ? "flex-end" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "86%",
      padding: "12px 15px",
      borderRadius: 20,
      fontSize: 14.5,
      lineHeight: 1.5,
      ...(m.who === "me" ? {
        background: "var(--accent)",
        color: "#fff",
        borderBottomRightRadius: 6
      } : {
        background: "#fff",
        color: "var(--text-primary)",
        boxShadow: "var(--shadow-card)",
        borderBottomLeftRadius: 6
      })
    }
  }, /*#__PURE__*/React.createElement("span", {
    dangerouslySetInnerHTML: {
      __html: m.text.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    }
  }), m.draft && draft && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "primary",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(Ico, {
      name: "rocket",
      size: 13,
      color: "#fff"
    }),
    onClick: () => onUseDraft(draft)
  }, "Use this draft"))))), typing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "13px 15px",
      borderRadius: 20,
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      display: "flex",
      gap: 4
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "var(--text-tertiary)",
      animation: `qmBlink 1.2s ${i * 0.15}s ease-in-out infinite`
    }
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 16px 28px",
      display: "flex",
      gap: 8,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      background: "#fff",
      boxShadow: "var(--shadow-card)",
      borderRadius: 9999,
      padding: "4px 8px 4px 20px",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: val,
    onChange: e => setVal(e.target.value),
    onKeyDown: e => e.key === "Enter" && submit(val),
    placeholder: "Ask me to create a reward...",
    style: {
      flex: 1,
      background: "transparent",
      border: "none",
      outline: "none",
      fontSize: 15,
      fontFamily: "var(--font-sans)",
      padding: "10px 0",
      color: "var(--text-primary)"
    }
  }), /*#__PURE__*/React.createElement(Ico, {
    name: "mic",
    size: 20,
    color: "var(--text-secondary)"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => submit(val),
    style: {
      width: 40,
      height: 40,
      borderRadius: "50%",
      background: val.trim() ? "var(--surface-inverse)" : "var(--surface-sunken)",
      color: val.trim() ? "#fff" : "var(--text-tertiary)",
      border: "none",
      display: "grid",
      placeItems: "center",
      cursor: "pointer",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "send",
    size: 16,
    color: val.trim() ? "#fff" : "var(--text-tertiary)"
  })))));
}
Object.assign(window, {
  CreateWizard,
  AIAgentSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/merchant-app/wizard.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/ai-agent.jsx
try { (() => {
// AI Agent — conversational reward creator
// Globals: AIAgentSheet

// Simple rule-based intent classifier from free-text + chips
const classifyIntent = text => {
  const t = text.toLowerCase();
  if (/(new|first.?time|attract|acquire|bring people|net.new|discover)/.test(t)) return "new";
  if (/(back|return|come back|second visit|repeat first)/.test(t)) return "firstback";
  if (/(loyal|regular|reward|vip|top|best customer)/.test(t)) return "loyalty";
  if (/(lost|lapsed|risk|drift|missed|haven['’]t|stopped|win.?back|reactivate)/.test(t)) return "winback";
  if (/(review|google|5.?star|rating|feedback)/.test(t)) return "reviews";
  if (/(slow|quiet|empty|off.?peak|tue|wed|thu|afternoon|lunch|fill)/.test(t)) return "offpeak";
  if (/(birthday|anniversary)/.test(t)) return "loyalty";
  return null;
};
const goalCopy = {
  new: {
    label: "Bring new customers",
    sub: "Welcome offer for first-time diners discovered via qlub+."
  },
  firstback: {
    label: "Bring back first-timers",
    sub: "Time-bound nudge after a guest's first visit."
  },
  loyalty: {
    label: "Reward loyal regulars",
    sub: "Recognise members who've already shown up."
  },
  winback: {
    label: "Reactivate at-risk regulars",
    sub: "A small olive branch to guests who've drifted."
  },
  reviews: {
    label: "Boost Google reviews",
    sub: "Reward verified 5★ reviews to lift ranking."
  },
  offpeak: {
    label: "Fill quiet hours",
    sub: "Auto-offer on slow days/slots."
  }
};
const buildDraft = (goal, audSel, bn) => {
  const baseAud = {
    new: {
      label: "First-timers from qlub+ discovery",
      count: 286
    },
    firstback: {
      label: "First-time guests · last 7 days",
      count: 64
    },
    loyalty: {
      label: "Silver tier members",
      count: 312
    },
    winback: {
      label: "At-risk regulars · no visit 30d+",
      count: 42
    },
    reviews: {
      label: "Review advocates",
      count: 17
    },
    offpeak: {
      label: "Everyone (auto-trigger Tue–Thu 2–5pm)",
      count: 1248
    }
  }[goal];
  const audience = audSel || baseAud;
  const benefit = {
    new: {
      id: "pctoff",
      label: "15% off the first bill",
      value: 15
    },
    firstback: {
      id: "flatoff",
      label: "£10 off · expires in 7d",
      value: 25
    },
    loyalty: {
      id: "upgrade",
      label: "Tier 2 unlock + £10 credit"
    },
    winback: {
      id: "pctoff",
      label: "20% off · welcome back",
      value: 20
    },
    reviews: {
      id: "credit",
      label: "£10 wallet credit · per verified review",
      value: 25
    },
    offpeak: {
      id: "pctoff",
      label: "15% off Tue–Thu, 2–5pm",
      value: 15
    }
  }[goal];
  const conditions = {
    new: {
      minSpend: 0,
      perCustomer: 1,
      total: 200,
      days: "Any",
      window: 14
    },
    firstback: {
      minSpend: 0,
      perCustomer: 1,
      total: 100,
      days: "Any",
      window: 7
    },
    loyalty: {
      minSpend: 0,
      perCustomer: 1,
      total: 120,
      days: "Any",
      window: 30
    },
    winback: {
      minSpend: 80,
      perCustomer: 1,
      total: 50,
      days: "Mon–Sun",
      window: 14
    },
    reviews: {
      minSpend: 0,
      perCustomer: 1,
      total: 60,
      days: "Any",
      window: 30
    },
    offpeak: {
      minSpend: 60,
      perCustomer: 2,
      total: 300,
      days: "Tue–Thu",
      window: 0
    }
  }[goal];
  const channels = {
    new: ["Restaurant page", "qlub+ discovery"],
    firstback: ["WhatsApp", "Email"],
    loyalty: ["Post-payment", "In-app"],
    winback: ["WhatsApp"],
    reviews: ["Email", "Post-payment"],
    offpeak: ["qlub+ discovery", "WhatsApp"]
  }[goal];
  const forecast = {
    new: {
      redeem: 48,
      gmv: 14800,
      cost: 2200,
      roi: 6.7
    },
    firstback: {
      redeem: 18,
      gmv: 4800,
      cost: 560,
      roi: 8.6
    },
    loyalty: {
      redeem: 68,
      gmv: 21000,
      cost: 2900,
      roi: 7.2
    },
    winback: {
      redeem: 11,
      gmv: 3200,
      cost: 640,
      roi: 5.0
    },
    reviews: {
      redeem: 14,
      gmv: 6800,
      cost: 350,
      roi: 19.4
    },
    offpeak: {
      redeem: 38,
      gmv: 6400,
      cost: 1280,
      roi: 5.0
    }
  }[goal];
  return {
    name: bn || `${goalCopy[goal].label} · suggested`,
    goal,
    audience,
    benefit,
    conditions,
    channels,
    forecast,
    why: [goal === "winback" && "We pick a 14-day window because 70% of recoveries happen by day 12.", goal === "new" && "15% off converts harder than 10%, without eating into bottom line.", goal === "loyalty" && "Unlocking a tier is a stronger pull than a one-time discount.", goal === "reviews" && "Wallet credit creates a return loop, not a one-off thank-you.", goal === "offpeak" && "Tue–Thu 2–5pm is your softest slot — 6% booking conversion.", goal === "firstback" && "Tight 7-day expiry is the most reliable lever to convert visit #2."].filter(Boolean)
  };
};
const initialMessages = [{
  role: "ai",
  t: "Hi — I'm your reward assistant. Tell me what you're trying to do tonight, this week, this month — and I'll draft a reward you can edit or publish in one tap."
}];
const quickSuggestions = ["Bring back guests we haven't seen in a month", "Fill Tuesday afternoons", "Reward my top 30 regulars", "Get more 5★ Google reviews", "Attract new diners from qlub+"];
const AIAgentSheet = ({
  onClose,
  onUseDraft,
  initialAsk
}) => {
  const [messages, setMessages] = React.useState(() => initialMessages);
  const [input, setInput] = React.useState(initialAsk || "");
  const [typing, setTyping] = React.useState(false);
  const [draft, setDraft] = React.useState(null);
  const [stage, setStage] = React.useState("intent"); // intent | refine | done
  const [askedAudience, setAskedAudience] = React.useState(false);
  const bodyRef = React.useRef(null);
  React.useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, typing, draft]);
  React.useEffect(() => {
    if (initialAsk) {
      setTimeout(() => sendUser(initialAsk), 300);
    }
    // eslint-disable-next-line
  }, []);
  const pushAI = (content, delay = 700) => {
    setTyping(true);
    return new Promise(res => {
      setTimeout(() => {
        setTyping(false);
        setMessages(m => [...m, {
          role: "ai",
          t: content
        }]);
        res();
      }, delay);
    });
  };
  const sendUser = async raw => {
    const text = (raw ?? input).trim();
    if (!text) return;
    setInput("");
    setMessages(m => [...m, {
      role: "me",
      t: text
    }]);

    // STAGE 1 — figure out intent
    if (stage === "intent") {
      const goal = classifyIntent(text);
      if (!goal) {
        await pushAI("Got it. To make sure I draft the right thing — are you trying to bring **new** diners in, bring **regulars back**, fill a **quiet slot**, or get more **reviews**?", 700);
        return;
      }
      const d = buildDraft(goal);
      await pushAI(`OK — sounds like you want to **${goalCopy[goal].label.toLowerCase()}**.`, 600);
      await pushAI(`A good fit here is **${d.audience.label}** — about ${d.audience.count} members. Should I target this group, or pick something different?`, 900);
      setDraft(d);
      setStage("refine");
      setAskedAudience(true);
      return;
    }

    // STAGE 2 — refine
    if (stage === "refine") {
      const t = text.toLowerCase();
      if (/(yes|yep|sure|sounds good|go|use it|ok|👍)/.test(t)) {
        await pushAI("Great. Here's the draft I'd publish. Tap **Use this draft** to load it into the editor and ship.", 700);
        setStage("done");
        return;
      }
      if (/(smaller|narrower|narrow|tight|tighter|fewer)/.test(t) && draft) {
        const newAud = {
          ...draft.audience,
          count: Math.max(8, Math.round(draft.audience.count * 0.4)),
          label: draft.audience.label + " (narrowed)"
        };
        const newDraft = {
          ...draft,
          audience: newAud,
          forecast: {
            ...draft.forecast,
            redeem: Math.max(3, Math.round(draft.forecast.redeem * 0.5)),
            gmv: Math.round(draft.forecast.gmv * 0.55),
            cost: Math.round(draft.forecast.cost * 0.5),
            roi: +(draft.forecast.roi * 1.1).toFixed(1)
          }
        };
        setDraft(newDraft);
        await pushAI(`Tightened to ${newAud.count} members — higher relevance, lower spend. Want to keep going or use the draft?`, 700);
        return;
      }
      if (/(broader|wider|more|larger|bigger|expand)/.test(t) && draft) {
        const newAud = {
          ...draft.audience,
          count: Math.round(draft.audience.count * 1.8),
          label: draft.audience.label + " (expanded)"
        };
        const newDraft = {
          ...draft,
          audience: newAud,
          forecast: {
            ...draft.forecast,
            redeem: Math.round(draft.forecast.redeem * 1.5),
            gmv: Math.round(draft.forecast.gmv * 1.4),
            cost: Math.round(draft.forecast.cost * 1.5),
            roi: +(draft.forecast.roi * 0.85).toFixed(1)
          }
        };
        setDraft(newDraft);
        await pushAI(`Widened to ${newAud.count} members. Reach is up, but ROI drops a touch. Use this draft?`, 700);
        return;
      }
      if (/(less|smaller|cut|cheap|lower).*(discount|off|%)|reduce/.test(t) && draft && draft.benefit?.value) {
        const newV = Math.max(5, draft.benefit.value - 5);
        setDraft({
          ...draft,
          benefit: {
            ...draft.benefit,
            value: newV,
            label: draft.benefit.label.replace(/\d+%/, newV + "%").replace(/£\d+/, "£" + newV)
          }
        });
        await pushAI(`Brought the offer down to ${newV}%. Margin's safer; redemption will drop slightly. Use this draft?`, 600);
        return;
      }
      if (/(more|bigger|raise|increase).*(discount|off|%)/.test(t) && draft && draft.benefit?.value) {
        const newV = Math.min(50, draft.benefit.value + 5);
        setDraft({
          ...draft,
          benefit: {
            ...draft.benefit,
            value: newV,
            label: draft.benefit.label.replace(/\d+%/, newV + "%").replace(/£\d+/, "£" + newV)
          }
        });
        await pushAI(`Pushed the offer to ${newV}%. Above 25% the ROI usually flattens — I'd cap there.`, 700);
        return;
      }
      // free-form fallback
      const newGoal = classifyIntent(text);
      if (newGoal && draft && newGoal !== draft.goal) {
        const d = buildDraft(newGoal);
        setDraft(d);
        await pushAI(`Switched to **${goalCopy[newGoal].label.toLowerCase()}**. New draft below — want to use it?`, 700);
        return;
      }
      await pushAI("I can adjust the audience (broader / tighter), the offer size, or the channels. Tell me what to change — or tap **Use this draft** to ship.", 800);
      return;
    }
    if (stage === "done") {
      await pushAI("Anything else? You can also change channels, schedule, or copy in the editor after you publish the draft.", 700);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 80
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-header"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevL",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-avatar"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1
    }
  }, "Reward Assistant"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Drafts a reward in seconds \xB7 always editable")))), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 16
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ai-body",
    ref: bodyRef
  }, messages.map((m, i) => /*#__PURE__*/React.createElement(Bubble, {
    key: i,
    role: m.role,
    text: m.t
  })), typing && /*#__PURE__*/React.createElement("div", {
    className: "ai-row",
    style: {
      justifyContent: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-bubble ai"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-typing"
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)))), stage === "intent" && messages.length <= 1 && !typing && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-8"
  }, "Try one of these"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, quickSuggestions.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: "card card-pad",
    style: {
      textAlign: "left",
      padding: "10px 12px",
      display: "flex",
      alignItems: "center",
      gap: 10
    },
    onClick: () => sendUser(s)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, s))))), draft && (stage === "refine" || stage === "done") && /*#__PURE__*/React.createElement(DraftCard, {
    draft: draft
  }), askedAudience && stage === "refine" && draft && messages.length < 6 && !typing && /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-10",
    style: {
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "chip active",
    onClick: () => sendUser("Yes, looks good")
  }, "Use this audience"), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => sendUser("Make it narrower")
  }, "Narrower"), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    onClick: () => sendUser("Make it broader")
  }, "Broader"))), /*#__PURE__*/React.createElement("div", {
    className: "ai-foot"
  }, draft && (stage === "refine" || stage === "done") ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: () => {
      setMessages(initialMessages);
      setDraft(null);
      setStage("intent");
      setAskedAudience(false);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 11
  }), " Start over"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: () => onUseDraft(draft)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Use this draft")) : /*#__PURE__*/React.createElement("div", {
    className: "ai-input"
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: e => setInput(e.target.value),
    onKeyDown: e => e.key === "Enter" && sendUser(),
    placeholder: "Ask me to create a reward\u2026"
  }), /*#__PURE__*/React.createElement("button", {
    className: "ai-mic"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "mic",
    size: 15
  })), /*#__PURE__*/React.createElement("button", {
    className: "ai-send",
    onClick: () => sendUser(),
    disabled: !input.trim()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send",
    size: 14
  })))));
};
const Bubble = ({
  role,
  text
}) => /*#__PURE__*/React.createElement("div", {
  className: `ai-row ${role === "me" ? "me" : ""}`
}, /*#__PURE__*/React.createElement("div", {
  className: `ai-bubble ${role === "me" ? "me" : "ai"}`
}, /*#__PURE__*/React.createElement(BubbleText, {
  text: text
})));
const BubbleText = ({
  text
}) => {
  // very small **bold** parser
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return /*#__PURE__*/React.createElement(React.Fragment, null, parts.map((p, i) => p.startsWith("**") && p.endsWith("**") ? /*#__PURE__*/React.createElement("strong", {
    key: i
  }, p.slice(2, -2)) : /*#__PURE__*/React.createElement("span", {
    key: i
  }, p)));
};
const DraftCard = ({
  draft
}) => /*#__PURE__*/React.createElement("div", {
  className: "card mt-10",
  style: {
    background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
    borderColor: "#e2cffd"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center mb-6"
}, /*#__PURE__*/React.createElement("span", {
  className: "eyebrow purple"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "ai",
  size: 11
}), " AI draft"), /*#__PURE__*/React.createElement("span", {
  className: "status purple",
  style: {
    padding: "2px 8px",
    fontSize: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), "Suggested")), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.15
  }
}, draft.name), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-6"
}, goalCopy[draft.goal].sub), /*#__PURE__*/React.createElement("div", {
  style: {
    borderTop: "1px solid rgba(111,58,232,.18)",
    margin: "12px 0"
  }
}), [["Audience", `${draft.audience.label} · ${draft.audience.count}`, "users"], ["Benefit", draft.benefit.label, "gift"], ["Rules", `Min £${draft.conditions.minSpend} · ${draft.conditions.perCustomer}/customer · ${draft.conditions.total} total · ${draft.conditions.days}${draft.conditions.window ? " · " + draft.conditions.window + "d" : ""}`, "settings"], ["Channels", draft.channels.join(", "), "phone"]].map(([l, v, ic]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  className: "row gap-10 center",
  style: {
    padding: "6px 0"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "action-ic purple",
  style: {
    width: 28,
    height: 28,
    borderRadius: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: ic,
  size: 12
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted fw-7",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".1em"
  }
}, l), /*#__PURE__*/React.createElement("div", {
  className: "f-12 fw-7 mt-4"
}, v)))), /*#__PURE__*/React.createElement("div", {
  style: {
    borderTop: "1px solid rgba(111,58,232,.18)",
    margin: "12px 0 10px"
  }
}), /*#__PURE__*/React.createElement("div", {
  style: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 8
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-10 text-muted fw-7",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".1em"
  }
}, "Redeem"), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 16,
    fontWeight: 600,
    marginTop: 2
  }
}, draft.forecast.redeem)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-10 text-muted fw-7",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".1em"
  }
}, "GMV"), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 16,
    fontWeight: 600,
    color: "var(--green)",
    marginTop: 2
  }
}, "\xA3", (draft.forecast.gmv / 1000).toFixed(1), "k")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-10 text-muted fw-7",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".1em"
  }
}, "ROI"), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 16,
    fontWeight: 600,
    color: "var(--primary)",
    marginTop: 2
  }
}, draft.forecast.roi, "\xD7"))), draft.why?.length > 0 && /*#__PURE__*/React.createElement("div", {
  className: "alert info",
  style: {
    marginTop: 12,
    fontSize: 11.5
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "info",
  size: 12
}), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Why this?"), " ", draft.why[0]))));
window.AIAgentSheet = AIAgentSheet;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/ai-agent.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/app.jsx
try { (() => {
// Main mobile app
const {
  useState
} = React;
const App = () => {
  const [route, setRoute] = useState("home");
  const [secondary, setSecondary] = useState(null); // pushed screen
  const [drawer, setDrawer] = useState(null); // sheet overlay

  const openCreate = g => setDrawer({
    kind: "wizard",
    goal: g
  });
  const openMember = n => setDrawer({
    kind: "member",
    name: n
  });
  const openCampaign = c => setDrawer({
    kind: "campaign",
    c
  });
  const openAI = initial => setDrawer({
    kind: "ai",
    initial
  });
  const pushScreen = k => setSecondary(k);
  const popScreen = () => setSecondary(null);
  const handleRoute = k => {
    if (k === "network" || k === "segments" || k === "templates" || k === "analytics" || k === "competitors" || k === "settings" || k === "paytable" || k === "channels" || k === "help" || k === "actions" || k === "pricing" || k === "reviews" || k === "referral" || k === "waiters" || k === "users" || k === "devices" || k === "finance" || k === "payments" || k === "reports") {
      setSecondary(k);
    } else {
      setRoute(k);
    }
  };
  const goalRouter = g => {
    if (g === "templates") setSecondary("templates");else if (g === "custom-segment") setDrawer({
      kind: "wizard",
      goal: "loyalty",
      openCustom: true
    });else openCreate(g);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "app",
    "data-screen-label": `Mobile / ${secondary || route}`
  }, route === "home" && /*#__PURE__*/React.createElement(HomeScreen, {
    onRoute: handleRoute,
    onCreate: () => openCreate(),
    onPickGoal: goalRouter,
    onOpenMember: openMember,
    onOpenCampaign: openCampaign,
    onAskAI: openAI,
    onOpenAccount: () => setDrawer({
      kind: "account"
    })
  }), route === "operate" && /*#__PURE__*/React.createElement(OperateHub, {
    onRoute: handleRoute,
    onOpenMember: openMember
  }), route === "grow" && /*#__PURE__*/React.createElement(GrowHub, {
    onRoute: handleRoute,
    onCreate: () => openCreate(),
    onPickGoal: goalRouter
  }), route === "money" && /*#__PURE__*/React.createElement(MoneyHub, {
    onRoute: handleRoute
  }), route === "pulse" && /*#__PURE__*/React.createElement(PulseScreen, {
    onOpenMember: openMember,
    onBack: () => setRoute("operate")
  }), route === "campaigns" && /*#__PURE__*/React.createElement(CampaignsScreen, {
    onCreate: () => openCreate(),
    onPickGoal: goalRouter,
    onOpenCampaign: openCampaign,
    onBack: () => setRoute("grow")
  }), route === "myclub" && /*#__PURE__*/React.createElement(MyClubScreen, {
    onOpenMember: openMember,
    onPickGoal: goalRouter,
    onPickSegment: seg => {
      setDrawer({
        kind: "wizard",
        goal: seg.goal || "loyalty",
        audience: {
          label: seg.label,
          count: seg.count
        }
      });
    },
    onBack: () => setRoute("grow")
  }), /*#__PURE__*/React.createElement(BottomNav, {
    route: route,
    onRoute: handleRoute,
    onCreate: () => openCreate()
  }), secondary === "more" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(MoreScreenWrapper, {
    onBack: popScreen,
    onRoute: k => {
      setSecondary(k);
    }
  })), secondary === "network" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(NetworkScreen, {
    onBack: popScreen
  })), secondary === "segments" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(SegmentsScreen, {
    onBack: popScreen,
    onPickGoal: g => {
      popScreen();
      openCreate(g);
    }
  })), secondary === "templates" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(TemplatesScreen, {
    onBack: popScreen,
    onPickGoal: g => {
      popScreen();
      openCreate(g);
    }
  })), secondary === "analytics" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(AnalyticsScreen, {
    onRoute: k => setSecondary(k)
  })), secondary === "competitors" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(CompetitorsScreen, {
    onBack: popScreen,
    onPickGoal: g => {
      popScreen();
      openCreate(g);
    }
  })), secondary === "settings" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(SettingsScreen, {
    onBack: popScreen
  })), secondary === "paytable" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(PayAtTableScreen, {
    onBack: popScreen
  })), secondary === "channels" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(ChannelsScreen, {
    onBack: popScreen
  })), secondary === "help" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(HelpScreen, {
    onBack: popScreen
  })), secondary === "actions" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(ActionCenterScreen, {
    onBack: popScreen,
    onRoute: k => setSecondary(k),
    onPickGoal: g => {
      popScreen();
      openCreate(g);
    }
  })), secondary === "pricing" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(PriceManagementScreen, {
    onBack: popScreen
  })), secondary === "reviews" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(ReviewsScreen, {
    onBack: popScreen,
    onPickGoal: g => {
      popScreen();
      openCreate(g);
    }
  })), secondary === "referral" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(ReferralScreen, {
    onBack: popScreen
  })), secondary === "waiters" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(WaitersScreen, {
    onBack: popScreen
  })), secondary === "users" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(UserManagementScreen, {
    onBack: popScreen
  })), secondary === "devices" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(DevicesStaffScreen, {
    onBack: popScreen
  })), secondary === "finance" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(FinanceScreen, {
    onBack: popScreen,
    onRoute: k => setSecondary(k)
  })), secondary === "payments" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(PaymentsScreen, {
    onBack: popScreen
  })), secondary === "reports" && /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(ReportsScreen, {
    onBack: popScreen
  })), drawer?.kind === "wizard" && /*#__PURE__*/React.createElement(CreateWizard, {
    initialGoal: drawer.goal,
    initialAudience: drawer.audience,
    initialCustomOpen: drawer.openCustom,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "member" && /*#__PURE__*/React.createElement(MemberDetail, {
    name: drawer.name,
    onClose: () => setDrawer(null),
    onPickGoal: g => {
      setDrawer(null);
      openCreate(g);
    }
  }), drawer?.kind === "campaign" && /*#__PURE__*/React.createElement(CampaignDetail, {
    c: drawer.c,
    onClose: () => setDrawer(null)
  }), drawer?.kind === "ai" && /*#__PURE__*/React.createElement(AIAgentSheet, {
    initialAsk: drawer.initial,
    onClose: () => setDrawer(null),
    onUseDraft: d => setDrawer({
      kind: "wizard",
      goal: d.goal,
      initialDraft: d
    })
  }), drawer?.kind === "account" && /*#__PURE__*/React.createElement(AccountSheet, {
    onClose: () => setDrawer(null),
    onRoute: handleRoute
  }));
};

// Wraps MoreScreen with an AppHeader so it has a back button when pushed as a sheet
const MoreScreenWrapper = ({
  onBack,
  onRoute
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
  title: "More",
  sub: "Workspace",
  onBack: onBack
}), /*#__PURE__*/React.createElement(MoreScreen, {
  onRoute: onRoute
}));

// Mount into IOSDevice frame
const Root = () => /*#__PURE__*/React.createElement("div", {
  className: "stage"
}, /*#__PURE__*/React.createElement(IOSDevice, {
  width: 402,
  height: 868,
  dark: false
}, /*#__PURE__*/React.createElement(App, null)));
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(Root, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/app.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/competitors.jsx
try { (() => {
// Competitors — restructured: overview hub + 3 sub-screens
// Globals: CompetitorsScreen

// ============== DATA ==============
const yourPlatforms = [{
  id: "google",
  n: "Google Maps",
  ic: "globe",
  col: "sky",
  r: 4.3,
  rv: 2840,
  rv30: 18,
  area: 4.5,
  status: "connected"
}, {
  id: "tripadvisor",
  n: "Tripadvisor",
  ic: "review",
  col: "green",
  r: 4.2,
  rv: 1680,
  rv30: 11,
  area: 4.4,
  status: "connected"
}, {
  id: "opentable",
  n: "OpenTable",
  ic: "calendar",
  col: "coral",
  r: 4.5,
  rv: 720,
  rv30: 14,
  area: 4.4,
  status: "connected"
}, {
  id: "uber",
  n: "Uber Eats",
  ic: "wallet",
  col: "green",
  r: 4.5,
  rv: 912,
  rv30: 22,
  area: 4.6,
  status: "connected"
}, {
  id: "deliveroo",
  n: "Deliveroo",
  ic: "rocket",
  col: "amber",
  r: 4.4,
  rv: 1240,
  rv30: 34,
  area: 4.5,
  status: "connected"
}, {
  id: "justeat",
  n: "Just Eat",
  ic: "phone",
  col: "coral",
  r: 4.2,
  rv: 480,
  rv30: 9,
  area: 4.4,
  status: "connected"
}];
const otherPlatforms = [{
  id: "resy",
  n: "Resy",
  ic: "calendar"
}, {
  id: "yelp",
  n: "Yelp",
  ic: "review"
}, {
  id: "thefork",
  n: "TheFork",
  ic: "users"
}, {
  id: "sevenrooms",
  n: "SevenRooms",
  ic: "club"
}, {
  id: "instagram",
  n: "Instagram",
  ic: "camera"
}];
const competitors = [{
  n: "Dishoom · Carnaby",
  cat: "Indian · Casual",
  vibe: "Lively · Family",
  price: "££",
  dist: 0.2,
  rating: 4.7,
  reviews: 8420,
  reviews30d: 142,
  trend: "up",
  tag: "Trending",
  col: "green",
  snap: "Strong family weekend traffic. TikTok moment on bacon naan rolls."
}, {
  n: "Bao · Soho",
  cat: "Taiwanese · Counter",
  vibe: "Intimate · Counter",
  price: "££",
  dist: 0.3,
  rating: 4.6,
  reviews: 3210,
  reviews30d: 74,
  trend: "up",
  tag: "Trending",
  col: "sky",
  snap: "Counter packed by 5pm — they ran a 2–5pm offer last week."
}, {
  n: "Quo Vadis",
  cat: "Modern British · Bistro",
  vibe: "Refined · Bistro",
  price: "£££",
  dist: 0.4,
  rating: 4.5,
  reviews: 2840,
  reviews30d: 38,
  trend: "flat",
  tag: "Direct rival",
  col: "amber",
  snap: "Same category, similar price. Older audience, stronger lunch."
}, {
  n: "Hoppers · Soho",
  cat: "Sri Lankan · Casual",
  vibe: "Lively · Counter",
  price: "££",
  dist: 0.3,
  rating: 4.4,
  reviews: 5100,
  reviews30d: 62,
  trend: "up",
  tag: "Rising",
  col: "coral",
  snap: "Strong Deliveroo game — 90+ orders/day."
}, {
  n: "The Palomar",
  cat: "Modern Med · Counter",
  vibe: "Intimate · Counter",
  price: "£££",
  dist: 0.4,
  rating: 4.5,
  reviews: 3450,
  reviews30d: 27,
  trend: "down",
  tag: "Slipping",
  col: "rose",
  snap: "Recent staff turnover — review velocity halved. Window to gain."
}, {
  n: "Berenjak",
  cat: "Persian · Casual",
  vibe: "Casual · Lively",
  price: "££",
  dist: 0.5,
  rating: 4.5,
  reviews: 1920,
  reviews30d: 42,
  trend: "up",
  tag: "Rising",
  col: "green",
  snap: "Word-of-mouth has them up 30% YoY."
}, {
  n: "Andrew Edmunds",
  cat: "Modern British · Bistro",
  vibe: "Romantic · Intimate",
  price: "£££",
  dist: 0.5,
  rating: 4.4,
  reviews: 2210,
  reviews30d: 14,
  trend: "flat",
  tag: "Direct rival",
  col: "sky",
  snap: "Booking-led — minimal walk-in. Old guard, loyal regulars."
}, {
  n: "Kiln · Brewer St",
  cat: "Thai · Counter",
  vibe: "Intimate · Counter",
  price: "££",
  dist: 0.2,
  rating: 4.6,
  reviews: 2680,
  reviews30d: 31,
  trend: "up",
  tag: "Rising",
  col: "amber",
  snap: "Critic-darling. Strong reviewer cohort despite small space."
}];
const yourProfile = {
  n: "The Albion",
  cat: "Modern British · Bistro",
  vibe: "Refined · Bistro",
  price: "£££",
  dist: 0,
  rating: 4.3,
  reviews: 2840,
  reviews30d: 18
};

// =============== MAIN SCREEN ===============
const CompetitorsScreen = ({
  onBack,
  onPickGoal
}) => {
  const [sub, setSub] = React.useState(null); // "compare" | "actions" | "platforms" | null

  if (sub === "compare") return /*#__PURE__*/React.createElement(CompareSub, {
    onBack: () => setSub(null),
    onPickGoal: onPickGoal
  });
  if (sub === "actions") return /*#__PURE__*/React.createElement(ActionsSub, {
    onBack: () => setSub(null),
    onPickGoal: onPickGoal
  });
  if (sub === "platforms") return /*#__PURE__*/React.createElement(PlatformsSub, {
    onBack: () => setSub(null)
  });

  // Aggregated metric averages for the "Your restaurant" card
  const avg = (yourPlatforms.reduce((s, p) => s + p.r, 0) / yourPlatforms.length).toFixed(2);
  const totalReviews = yourPlatforms.reduce((s, p) => s + p.rv, 0);
  const total30 = yourPlatforms.reduce((s, p) => s + p.rv30, 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Competitors",
    sub: "Your market intelligence \xB7 Soho",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f 0%, #3f1e95 60%, #6f3ae8 100%)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 13,
      background: "rgba(255,255,255,.18)",
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      fontSize: 14
    }
  }, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "Your restaurant"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.015em"
    }
  }, "The Albion"))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 26,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, avg, "\u2605"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .75
    }
  }, "Across ", yourPlatforms.length, " platforms"))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-14 mt-6",
    style: {
      paddingTop: 12,
      borderTop: "1px solid rgba(255,255,255,.18)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .78
    }
  }, "Local rank"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-4 center mt-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 18
    }
  }, "#4"), /*#__PURE__*/React.createElement("span", {
    className: "f-11",
    style: {
      opacity: .7
    }
  }, "of 12"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .78
    }
  }, "Total reviews"), /*#__PURE__*/React.createElement("div", {
    className: "serif fw-7",
    style: {
      fontSize: 18,
      marginTop: 4
    }
  }, (totalReviews / 1000).toFixed(1), "k")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .78
    }
  }, "Reviews 30d"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-4 center mt-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 18
    }
  }, "+", total30), /*#__PURE__*/React.createElement("span", {
    className: "f-11",
    style: {
      color: "#ff9aa2"
    }
  }, "vs +185 area")))), /*#__PURE__*/React.createElement("div", {
    className: "mt-14",
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 6
    }
  }, yourPlatforms.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      background: "rgba(255,255,255,.10)",
      borderRadius: 10,
      padding: "8px 9px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center",
    style: {
      fontSize: 10,
      fontWeight: 700,
      opacity: .85,
      letterSpacing: ".04em",
      textTransform: "uppercase"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: p.ic,
    size: 10
  }), /*#__PURE__*/React.createElement("span", null, p.n)), /*#__PURE__*/React.createElement("div", {
    className: "row between center mt-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 14
    }
  }, p.r, "\u2605"), /*#__PURE__*/React.createElement("span", {
    className: "f-10",
    style: {
      opacity: .75
    }
  }, p.rv.toLocaleString()))))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "rgba(255,255,255,.16)",
      color: "#fff",
      fontSize: 11
    }
  }, "Modern British"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "rgba(255,255,255,.16)",
      color: "#fff",
      fontSize: 11
    }
  }, "\xA3\xA3\xA3"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "rgba(255,255,255,.16)",
      color: "#fff",
      fontSize: 11
    }
  }, "Soho"))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-8"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "AI headline")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.2
    }
  }, "Dishoom & Bao stepped up reviews and off-peak. You can close the gap this week."), /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted mt-8",
    style: {
      lineHeight: 1.5
    }
  }, "Combined upside if you act: ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: "var(--ink)"
    }
  }, "\xA310,300/month"), ".")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Dig in")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, /*#__PURE__*/React.createElement(MenuCard, {
    ic: "users",
    col: "purple",
    t: "Compare with competitors",
    d: "See where you sit by neighbourhood, vibe, category and price tier.",
    badge: "8 nearby",
    onClick: () => setSub("compare")
  }), /*#__PURE__*/React.createElement(MenuCard, {
    ic: "ai",
    col: "green",
    t: "Recommended actions",
    d: "Plain-language insights from market signals \u2014 each tied to a one-tap reward.",
    badge: "4 new",
    badgeKind: "attention",
    onClick: () => setSub("actions")
  }), /*#__PURE__*/React.createElement(MenuCard, {
    ic: "diamond",
    col: "amber",
    t: "Third-party platforms",
    d: "Track your ratings on Google, Tripadvisor, Deliveroo and more. Add new platforms.",
    badge: `${yourPlatforms.length} connected`,
    onClick: () => setSub("platforms")
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};
const MenuCard = ({
  ic,
  col,
  t,
  d,
  badge,
  badgeKind,
  onClick
}) => /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: 14,
    cursor: "pointer"
  },
  onClick: onClick
}, /*#__PURE__*/React.createElement("div", {
  className: `action-ic ${col}`
}, /*#__PURE__*/React.createElement(Icon, {
  name: ic,
  size: 15
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center"
}, /*#__PURE__*/React.createElement("div", {
  className: "f-14 fw-7"
}, t), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 14,
  className: "text-mute"
})), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-4",
  style: {
    lineHeight: 1.45
  }
}, d), badge && /*#__PURE__*/React.createElement("span", {
  className: `status ${badgeKind || "purple"} mt-8`,
  style: {
    padding: "2px 8px",
    fontSize: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), badge)));

// =============== SUB: COMPARE ===============
const compareFilters = [["all", "All nearby"], ["category", "In your category"], ["vibe", "Same vibe"], ["price", "Same price tier"], ["nearest", "Closest first"], ["rating", "Highest rated"]];
const CompareSub = ({
  onBack,
  onPickGoal
}) => {
  const [f, setF] = React.useState("all");
  const [customCompetitors, setCustomCompetitors] = React.useState([]);
  const [addOpen, setAddOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const allCompetitors = [...customCompetitors, ...competitors];
  let list = allCompetitors;
  if (f === "custom") list = list.filter(c => c.custom);
  if (f === "category") list = list.filter(c => c.cat.includes("Modern British") || c.cat.includes("Bistro"));
  if (f === "vibe") list = list.filter(c => c.vibe.split(" · ").some(v => yourProfile.vibe.includes(v)));
  if (f === "price") list = list.filter(c => c.price === yourProfile.price);
  if (f === "nearest") list = [...list].sort((a, b) => a.dist - b.dist);
  if (f === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

  // For headline comparison: how do you stack on rating vs filtered avg
  const filteredAvgRating = list.length ? (list.reduce((s, c) => s + c.rating, 0) / list.length).toFixed(2) : "—";
  const filteredAvgRv30 = list.length ? Math.round(list.reduce((s, c) => s + c.reviews30d, 0) / list.length) : 0;
  const ratingGap = (yourProfile.rating - parseFloat(filteredAvgRating)).toFixed(2);
  const youAhead = parseFloat(ratingGap) >= 0;
  const filtersWithCustom = customCompetitors.length > 0 ? [...compareFilters, ["custom", "Your watchlist"]] : compareFilters;
  const removeCustom = id => setCustomCompetitors(cs => cs.filter(c => c.id !== id));
  const addCustom = c => setCustomCompetitors(cs => [{
    ...c,
    id: "custom-" + Date.now(),
    custom: true
  }, ...cs]);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Compare",
    sub: "With nearby restaurants",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => setAddOpen(true)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, filtersWithCustom.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${f === k ? "active" : ""}`,
    onClick: () => setF(k)
  }, l, k === "custom" && /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, customCompetitors.length)))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-12"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Your position"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, list.length === 0 ? "Nobody matches" : youAhead ? `Ahead by ${Math.abs(ratingGap)}★` : `Behind by ${Math.abs(ratingGap)}★`), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "vs ", list.length, " matched restaurants")), /*#__PURE__*/React.createElement("span", {
    className: `status ${youAhead ? "live" : "attention"}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: youAhead ? "trendUp" : "trendDn",
    size: 11
  }), youAhead ? "Outperforming" : "Catch-up")), /*#__PURE__*/React.createElement("div", {
    className: "mb-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted fw-7"
  }, "Rating"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, yourProfile.rating, "\u2605 ", /*#__PURE__*/React.createElement("span", {
    className: "text-muted"
  }, "vs ", filteredAvgRating, "\u2605 avg"))), /*#__PURE__*/React.createElement(ComparisonBar, {
    you: yourProfile.rating,
    avg: parseFloat(filteredAvgRating),
    max: 5,
    min: 3.5,
    good: youAhead
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted fw-7"
  }, "Reviews this month"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "+", yourProfile.reviews30d, " ", /*#__PURE__*/React.createElement("span", {
    className: "text-muted"
  }, "vs +", filteredAvgRv30, " avg"))), /*#__PURE__*/React.createElement(ComparisonBar, {
    you: yourProfile.reviews30d,
    avg: filteredAvgRv30,
    max: Math.max(filteredAvgRv30 * 2, 40),
    min: 0,
    good: yourProfile.reviews30d >= filteredAvgRv30
  }))), f === "custom" && customCompetitors.length === 0 && /*#__PURE__*/React.createElement(Empty, {
    ico: "target",
    title: "Your watchlist is empty",
    desc: "Track specific rivals to monitor against \u2014 useful for direct competitors or restaurants you admire.",
    ctaLabel: "Add a restaurant",
    onCta: () => setAddOpen(true)
  }), f !== "custom" && /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, list.length, " matched"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "filter: ", filtersWithCustom.find(([k]) => k === f)[1])), list.length === 0 && f !== "custom" ? /*#__PURE__*/React.createElement(Empty, {
    ico: "users",
    title: "No matches",
    desc: "Try a different filter \u2014 broaden the criteria."
  }) : list.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, list.map((c, i) => /*#__PURE__*/React.createElement(CompareCard, {
    key: c.id || i,
    c: c,
    you: yourProfile,
    onRemove: c.custom ? () => removeCustom(c.id) : null
  }))), /*#__PURE__*/React.createElement("button", {
    className: "card card-pad mt-14",
    style: {
      width: "100%",
      textAlign: "left",
      border: "1px dashed var(--line-2)",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer"
    },
    onClick: () => setAddOpen(true)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple",
    style: {
      width: 38,
      height: 38,
      borderRadius: 11
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Add a custom competitor"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Pin restaurants you want to watch \u2014 any neighbourhood, any size.")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "Quick take")), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, youAhead ? `You're ${Math.abs(ratingGap)}★ ahead of the filtered group — guard your review velocity.` : `The gap is ${Math.abs(ratingGap)}★. A small reviewer push closes about 0.15★/month.`), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm mt-12",
    onClick: () => onPickGoal("reviews")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rocket",
    size: 11
  }), " Launch reviewer push")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), addOpen && /*#__PURE__*/React.createElement(AddCompetitorSheet, {
    existing: allCompetitors,
    onClose: () => setAddOpen(false),
    onAdd: c => {
      addCustom(c);
      setAddOpen(false);
      setF("custom");
    }
  }));
};
const ComparisonBar = ({
  you,
  avg,
  max,
  min,
  good
}) => {
  const span = max - min || 1;
  const youPct = Math.max(0, Math.min(100, (you - min) / span * 100));
  const avgPct = Math.max(0, Math.min(100, (avg - min) / span * 100));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "7px 0 auto",
      height: 4,
      background: "var(--bg-2)",
      borderRadius: 9999
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "7px 0 auto",
      height: 4,
      background: good ? "var(--green)" : "var(--coral)",
      borderRadius: 9999,
      width: youPct + "%"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: `calc(${avgPct}% - 1px)`,
      top: 0,
      bottom: 0,
      width: 2,
      background: "var(--ink-2)",
      borderRadius: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: `calc(${avgPct}% - 16px)`,
      top: -2,
      fontSize: 9,
      color: "var(--ink-3)",
      fontWeight: 700,
      letterSpacing: ".06em"
    }
  }, "AVG"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: `calc(${youPct}% - 8px)`,
      top: 1,
      width: 16,
      height: 16,
      borderRadius: "50%",
      background: good ? "var(--green)" : "var(--coral)",
      border: "3px solid #fff",
      boxShadow: "0 1px 3px rgba(0,0,0,.15)"
    }
  }));
};
const CompareCard = ({
  c,
  you,
  onRemove
}) => {
  const ratingGap = (c.rating - you.rating).toFixed(1);
  const aheadOnRating = c.rating > you.rating;
  return /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center",
    style: {
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${c.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "store",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7",
    style: {
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, c.n), c.custom && /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10,
      background: "var(--primary-50)",
      color: "var(--primary)"
    }
  }, "Custom")), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, c.cat, " \xB7 ", c.dist, " mi"))), c.custom ? /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8
    },
    onClick: e => {
      e.stopPropagation();
      onRemove?.();
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 12
  })) : /*#__PURE__*/React.createElement("span", {
    className: `status ${c.trend === "up" ? "live" : c.trend === "down" ? "attention" : "draft"}`,
    style: {
      padding: "3px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.trend === "up" ? "trendUp" : c.trend === "down" ? "trendDn" : "clock",
    size: 10
  }), c.tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      padding: "10px 0",
      borderTop: "1px solid var(--line)",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(Metric, {
    l: "Rating",
    v: `${c.rating}★`,
    sub: aheadOnRating ? `+${ratingGap} vs you` : `${ratingGap} vs you`,
    bad: aheadOnRating
  }), /*#__PURE__*/React.createElement(Metric, {
    l: "Reviews \xB7 30d",
    v: `+${c.reviews30d}`,
    sub: `vs +${you.reviews30d}`,
    bad: c.reviews30d > you.reviews30d
  }), /*#__PURE__*/React.createElement(Metric, {
    l: "Price",
    v: c.price,
    sub: c.price === you.price ? "same" : "diff"
  })), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-10",
    style: {
      flexWrap: "wrap"
    }
  }, c.vibe.split(" · ").map(v => /*#__PURE__*/React.createElement("span", {
    key: v,
    className: "tag",
    style: {
      fontSize: 10.5
    }
  }, v))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-12",
    style: {
      margin: 0,
      fontSize: 11.5,
      padding: "10px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 12
  }), /*#__PURE__*/React.createElement("div", null, c.snap)));
};
const Metric = ({
  l,
  v,
  sub,
  bad
}) => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-10 text-muted fw-7",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".1em"
  }
}, l), /*#__PURE__*/React.createElement("div", {
  className: "f-14 fw-7 mt-4",
  style: {
    letterSpacing: "-0.005em"
  }
}, v), sub && /*#__PURE__*/React.createElement("div", {
  className: "f-10 mt-4",
  style: {
    color: bad ? "var(--coral)" : "var(--green)",
    fontWeight: 700
  }
}, sub));

// =============== SUB: ACTIONS ===============
const ActionsSub = ({
  onBack,
  onPickGoal
}) => {
  const headlineActions = [{
    ic: "trendDn",
    col: "coral",
    prio: "high",
    title: "Reviewer velocity is slipping",
    desc: "You get +18 reviews / 30 days. The five fastest movers near you average +85. Without a push your local rank slides further.",
    impact: "+0.2★ in 6–8 weeks",
    cost: "≈ £350 spend",
    roi: "~14× ROI",
    primary: {
      l: "Reward reviewers",
      goal: "reviews"
    },
    ghost: {
      l: "Snooze 7 days"
    }
  }, {
    ic: "clock",
    col: "sky",
    prio: "high",
    title: "Bao owns 2–5pm. You can take it back.",
    desc: "You sit at 6% booking conversion in that slot. Bao spiked 22% with a counter offer. £42 avg bill × 15 covers/day ≈ £8,100/month upside.",
    impact: "+15 covers/day",
    cost: "≈ £1,300 spend",
    roi: "~6× ROI",
    primary: {
      l: "Match off-peak",
      goal: "offpeak"
    },
    ghost: {
      l: "Why this?"
    }
  }, {
    ic: "target",
    col: "green",
    prio: "opp",
    title: "The Palomar is wobbling",
    desc: "Their reviewer pace halved post-staff-turnover. A two-week reviewer push lets you leapfrog them in local rank for \"Modern British, Soho\".",
    impact: "+1 local rank",
    cost: "≈ £200 spend",
    roi: "~22× ROI",
    primary: {
      l: "Counter-push",
      goal: "reviews"
    },
    ghost: {
      l: "Skip"
    }
  }, {
    ic: "review",
    col: "amber",
    prio: "med",
    title: "Your Tripadvisor lags Google",
    desc: "4.2★ on Tripadvisor vs 4.5★ on OpenTable. Tripadvisor is heavier for tourist discovery — Soho's 38% tourist mix means this matters.",
    impact: "+0.3★ Tripadvisor",
    cost: "≈ £180 spend",
    roi: "~10× ROI",
    primary: {
      l: "Tripadvisor push",
      goal: "reviews"
    },
    ghost: {
      l: "Read playbook"
    }
  }, {
    ic: "gift",
    col: "purple",
    prio: "opp",
    title: "Family weekend share to Dishoom",
    desc: "Saturday lunch share dropped 9% — Dishoom's family-friendly positioning is pulling weekend parents. A family-friendly reward could fight back.",
    impact: "+8 covers Sat",
    cost: "≈ £420 spend",
    roi: "~7× ROI",
    primary: {
      l: "Family reward",
      goal: "new"
    },
    ghost: {
      l: "See competitor"
    }
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Recommended actions",
    sub: "AI insights \xB7 refreshed 4h ago",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "settings",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "If you do all 5")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1
    }
  }, "~\xA312,800/month upside"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-6"
  }, "Estimated combined uplift across reviews, off-peak and weekend share."), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-12",
    style: {
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "#fff",
      color: "var(--coral)"
    }
  }, "2 high priority"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "#fff",
      color: "var(--primary)"
    }
  }, "2 opportunities"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "#fff",
      color: "var(--amber)"
    }
  }, "1 medium"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Actions to consider"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "5 insights")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-12"
  }, headlineActions.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${a.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    className: `status ${a.prio === "high" ? "attention" : a.prio === "opp" ? "purple" : "draft"}`,
    style: {
      padding: "2px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), a.prio === "high" ? "High priority" : a.prio === "opp" ? "Opportunity" : "Medium")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "more",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.2
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted mt-8",
    style: {
      lineHeight: 1.5
    }
  }, a.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 8,
      padding: "10px 0",
      borderTop: "1px solid var(--line)",
      borderBottom: "1px solid var(--line)",
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Metric, {
    l: "Impact",
    v: a.impact
  }), /*#__PURE__*/React.createElement(Metric, {
    l: "Cost",
    v: a.cost
  }), /*#__PURE__*/React.createElement(Metric, {
    l: "ROI",
    v: a.roi
  })), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-12"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickGoal(a.primary.goal)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rocket",
    size: 11
  }), " ", a.primary.l), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, a.ghost.l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};

// =============== SUB: PLATFORMS ===============
const PlatformsSub = ({
  onBack
}) => {
  const [addOpen, setAddOpen] = React.useState(false);
  const [connected, setConnected] = React.useState(yourPlatforms.map(p => p.id));
  const [pending, setPending] = React.useState([]);
  const isConnected = id => connected.includes(id);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Third-party platforms",
    sub: `${connected.length} connected`,
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => setAddOpen(true)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "This month"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, "+108 reviews across all platforms"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-6",
    style: {
      opacity: .78
    }
  }, "Area avg: +185 \xB7 gap \u221277")))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Connected"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "tap for detail")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, yourPlatforms.map(p => /*#__PURE__*/React.createElement(PlatformCard, {
    key: p.id,
    p: p
  }))), pending.length > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Connecting\u2026")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, pending.map(id => {
    const p = otherPlatforms.find(o => o.id === id);
    return /*#__PURE__*/React.createElement("div", {
      key: id,
      className: "card card-pad"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-10 center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic sky"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: p.ic,
      size: 13
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7"
    }, p.n), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-4"
    }, "Setting up OAuth \xB7 usually 1\u20132 minutes")), /*#__PURE__*/React.createElement("span", {
      className: "status scheduled",
      style: {
        padding: "3px 8px",
        fontSize: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), "Pending")));
  }))), /*#__PURE__*/React.createElement("button", {
    className: "card card-pad mt-14",
    style: {
      width: "100%",
      textAlign: "left",
      border: "1px dashed var(--line-2)",
      background: "#fff",
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    onClick: () => setAddOpen(true)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple",
    style: {
      width: 38,
      height: 38,
      borderRadius: 11
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, "Add another platform"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Resy, Yelp, TheFork, SevenRooms, Instagram and more.")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Connecting a platform lets us track ", /*#__PURE__*/React.createElement("b", null, "review velocity hourly"), " and surface ranking shifts in your insights feed.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), addOpen && /*#__PURE__*/React.createElement(AddPlatformSheet, {
    onClose: () => setAddOpen(false),
    onAdd: id => {
      setPending([...pending, id]);
      setTimeout(() => {
        setConnected(c => [...c, id]);
        setPending(p => p.filter(x => x !== id));
      }, 1800);
      setAddOpen(false);
    }
  }));
};
const PlatformCard = ({
  p
}) => /*#__PURE__*/React.createElement("div", {
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center mb-10"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-10 center"
}, /*#__PURE__*/React.createElement("div", {
  className: `action-ic ${p.col}`
}, /*#__PURE__*/React.createElement(Icon, {
  name: p.ic,
  size: 14
})), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, p.n), /*#__PURE__*/React.createElement("div", {
  className: "row gap-6 center mt-4"
}, /*#__PURE__*/React.createElement("span", {
  className: "status live",
  style: {
    padding: "2px 7px",
    fontSize: 9.5
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), "Connected"), /*#__PURE__*/React.createElement("span", {
  className: "f-11 text-muted"
}, "\xB7 hourly sync")))), /*#__PURE__*/React.createElement("button", {
  className: "icon-btn",
  style: {
    width: 28,
    height: 28,
    borderRadius: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "more",
  size: 12
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 8,
    paddingTop: 10,
    borderTop: "1px solid var(--line)"
  }
}, /*#__PURE__*/React.createElement(Metric, {
  l: "Your rating",
  v: `${p.r}★`,
  sub: `${p.rv.toLocaleString()} reviews`
}), /*#__PURE__*/React.createElement(Metric, {
  l: "Reviews \xB7 30d",
  v: `+${p.rv30}`,
  sub: "this month"
}), /*#__PURE__*/React.createElement(Metric, {
  l: "Area avg",
  v: `${p.area}★`,
  sub: p.r >= p.area ? "you ahead" : "behind",
  bad: p.r < p.area
})), /*#__PURE__*/React.createElement("div", {
  className: "mt-12"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between mb-6"
}, /*#__PURE__*/React.createElement("span", {
  className: "f-11 text-muted fw-7"
}, "Your rating vs area"), /*#__PURE__*/React.createElement("span", {
  className: "f-11 fw-7",
  style: {
    color: p.r >= p.area ? "var(--green)" : "var(--coral)"
  }
}, p.r - p.area >= 0 ? "+" : "", (p.r - p.area).toFixed(1), "\u2605")), /*#__PURE__*/React.createElement(ComparisonBar, {
  you: p.r,
  avg: p.area,
  max: 5,
  min: 3.5,
  good: p.r >= p.area
})));
const AddPlatformSheet = ({
  onClose,
  onAdd
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
  className: "scrim",
  onClick: onClose
}), /*#__PURE__*/React.createElement("div", {
  className: "sheet",
  style: {
    maxHeight: "75%"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "sheet-handle"
}), /*#__PURE__*/React.createElement("div", {
  className: "sheet-head"
}, /*#__PURE__*/React.createElement("h3", null, "Add a platform"), /*#__PURE__*/React.createElement("button", {
  className: "icon-btn",
  onClick: onClose
}, /*#__PURE__*/React.createElement(Icon, {
  name: "x",
  size: 15
}))), /*#__PURE__*/React.createElement("div", {
  className: "sheet-body"
}, /*#__PURE__*/React.createElement("p", {
  className: "f-12 text-muted mb-14",
  style: {
    lineHeight: 1.5
  }
}, "Connect another listing so we can track its ratings, reviews and ranking shifts alongside your existing platforms."), /*#__PURE__*/React.createElement("div", {
  className: "col gap-10"
}, otherPlatforms.map(p => /*#__PURE__*/React.createElement("div", {
  key: p.id,
  className: "card card-pad",
  style: {
    display: "flex",
    alignItems: "center",
    gap: 12
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "action-ic purple",
  style: {
    width: 38,
    height: 38,
    borderRadius: 11
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: p.ic,
  size: 14
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, p.n), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, "Hourly review sync \xB7 automatic rating tracking")), /*#__PURE__*/React.createElement("button", {
  className: "btn primary sm",
  onClick: () => onAdd(p.id)
}, /*#__PURE__*/React.createElement(Icon, {
  name: "plus",
  size: 11
}), " Connect")))), /*#__PURE__*/React.createElement("div", {
  className: "alert info mt-14"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "info",
  size: 13
}), /*#__PURE__*/React.createElement("div", null, "Don't see your platform? ", /*#__PURE__*/React.createElement("b", null, "Request integration"), " \u2014 we add new ones every 2\u20133 weeks.")))));
window.CompetitorsScreen = CompetitorsScreen;

// =============== ADD COMPETITOR SHEET ===============
const suggestedNearby = [{
  n: "Berenjak",
  cat: "Persian · Casual",
  vibe: "Casual · Lively",
  price: "££",
  dist: 0.5,
  rating: 4.5,
  reviews: 1920,
  reviews30d: 42,
  col: "green",
  tag: "Nearby",
  trend: "up"
}, {
  n: "Andrew Edmunds",
  cat: "Modern British · Bistro",
  vibe: "Romantic · Intimate",
  price: "£££",
  dist: 0.5,
  rating: 4.4,
  reviews: 2210,
  reviews30d: 14,
  col: "sky",
  tag: "Same category",
  trend: "flat"
}, {
  n: "Kiln · Brewer St",
  cat: "Thai · Counter",
  vibe: "Intimate · Counter",
  price: "££",
  dist: 0.2,
  rating: 4.6,
  reviews: 2680,
  reviews30d: 31,
  col: "amber",
  tag: "Nearby",
  trend: "up"
}, {
  n: "Spring",
  cat: "Modern British · Fine",
  vibe: "Refined · Intimate",
  price: "£££",
  dist: 1.1,
  rating: 4.6,
  reviews: 1820,
  reviews30d: 24,
  col: "purple",
  tag: "Aspirational",
  trend: "up"
}, {
  n: "St. John",
  cat: "Modern British · Bistro",
  vibe: "Refined · Intimate",
  price: "£££",
  dist: 0.9,
  rating: 4.5,
  reviews: 3120,
  reviews30d: 18,
  col: "green",
  tag: "Same category",
  trend: "flat"
}, {
  n: "Brat",
  cat: "Modern British · Counter",
  vibe: "Lively · Counter",
  price: "£££",
  dist: 1.2,
  rating: 4.6,
  reviews: 2940,
  reviews30d: 22,
  col: "coral",
  tag: "Aspirational",
  trend: "up"
}];
const colorCycle = ["purple", "green", "amber", "sky", "coral", "rose"];
const vibeOptions = ["Refined", "Lively", "Intimate", "Romantic", "Casual", "Family", "Counter", "Bistro", "Fine", "Bar", "Brunch"];
const priceOptions = ["£", "££", "£££", "££££"];
const categoryOptions = ["Modern British", "Italian", "Japanese", "French", "Indian", "Thai", "Chinese", "Mediterranean", "Mexican", "Steakhouse", "Seafood", "Vegetarian", "Bakery", "Café", "Pub", "Wine bar"];
const AddCompetitorSheet = ({
  existing,
  onClose,
  onAdd
}) => {
  const [mode, setMode] = React.useState("search"); // search | manual
  const [query, setQuery] = React.useState("");

  // Manual form
  const [n, setN] = React.useState("");
  const [cat, setCat] = React.useState("");
  const [vibes, setVibes] = React.useState([]);
  const [price, setPrice] = React.useState("£££");
  const [dist, setDist] = React.useState(0.5);
  const [rating, setRating] = React.useState(4.4);
  const [reviews, setReviews] = React.useState(1500);
  const existingNames = new Set(existing.map(e => e.n));
  const suggestions = suggestedNearby.filter(s => !existingNames.has(s.n)).filter(s => !query || s.n.toLowerCase().includes(query.toLowerCase()) || s.cat.toLowerCase().includes(query.toLowerCase()));
  const toggleVibe = v => setVibes(vibes.includes(v) ? vibes.filter(x => x !== v) : [...vibes, v]);
  const canSave = n.trim().length > 0 && cat;
  const handleManualAdd = () => {
    const reviews30d = Math.round(reviews * 0.025);
    onAdd({
      n: n.trim(),
      cat: cat + (vibes.length ? " · " + vibes[vibes.length - 1] : ""),
      vibe: vibes.length ? vibes.slice(0, 2).join(" · ") : "Casual · Bistro",
      price,
      dist: +dist,
      rating: +rating,
      reviews: +reviews,
      reviews30d,
      trend: "flat",
      tag: "Watchlist",
      col: colorCycle[Math.floor(Math.random() * colorCycle.length)],
      snap: "Added to your watchlist. We'll start tracking review velocity from today."
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Add a competitor",
    sub: "Pin a restaurant to your watchlist",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "club-tabs",
    style: {
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: mode === "search" ? "active" : "",
    onClick: () => setMode("search")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 13
  }), " Search"), /*#__PURE__*/React.createElement("button", {
    className: mode === "manual" ? "active" : "",
    onClick: () => setMode("manual")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 13
  }), " Add manually")), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body",
    style: {
      padding: "14px 16px 100px"
    }
  }, mode === "search" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-14",
    style: {
      background: "var(--bg-2)",
      borderRadius: 12,
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("input", {
    value: query,
    onChange: e => setQuery(e.target.value),
    placeholder: "Search by name or cuisine",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5
    }
  }), query && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQuery("")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  }))), suggestions.length === 0 ? /*#__PURE__*/React.createElement(Empty, {
    ico: "search",
    title: "No matches",
    desc: "Try a different name, or add the restaurant manually.",
    ctaLabel: "Add manually",
    onCta: () => setMode("manual")
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-10"
  }, "Suggested nearby"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, suggestions.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    style: {
      cursor: "pointer"
    },
    onClick: () => onAdd(s)
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center",
    style: {
      minWidth: 0,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${s.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "store",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7",
    style: {
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, s.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, s.cat, " \xB7 ", s.dist, " mi \xB7 ", s.price))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-14 mt-10",
    style: {
      paddingTop: 10,
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7"
  }, s.rating, "\u2605 ", /*#__PURE__*/React.createElement("span", {
    className: "text-muted"
  }, "(", s.reviews.toLocaleString(), ")")), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "+", s.reviews30d, " this month")))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Can't find the place? ", /*#__PURE__*/React.createElement("b", {
    onClick: () => setMode("manual"),
    style: {
      textDecoration: "underline",
      cursor: "pointer"
    }
  }, "Add it manually"), " \u2014 we'll start tracking from today."))), mode === "manual" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Restaurant name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: n,
    onChange: e => setN(e.target.value),
    placeholder: "e.g. The Quality Chop House"
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Category *"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, categoryOptions.map(c => /*#__PURE__*/React.createElement("button", {
    key: c,
    className: `chip ${cat === c ? "active" : ""}`,
    onClick: () => setCat(c)
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Vibe ", /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "tap to select")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, vibeOptions.map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${vibes.includes(v) ? "active" : ""}`,
    onClick: () => toggleVibe(v)
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Price tier"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6"
  }, priceOptions.map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    className: `chip ${price === p ? "active" : ""}`,
    onClick: () => setPrice(p),
    style: {
      minWidth: 54,
      justifyContent: "center"
    }
  }, p)))), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Distance from you", /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 14,
      color: "var(--primary)"
    }
  }, dist.toFixed(1), " mi")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0.1",
    max: "3",
    step: "0.1",
    value: dist,
    onChange: e => setDist(+e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between f-11 text-muted mt-4"
  }, /*#__PURE__*/React.createElement("span", null, "0.1 mi"), /*#__PURE__*/React.createElement("span", null, "1.5 mi"), /*#__PURE__*/React.createElement("span", null, "3 mi")))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-10"
  }, "Current performance (optional)"), /*#__PURE__*/React.createElement("p", {
    className: "f-11 text-muted mb-14",
    style: {
      lineHeight: 1.45
    }
  }, "Help us baseline. We'll track changes from this point forward."), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Public rating", /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 14,
      color: "var(--primary)"
    }
  }, rating.toFixed(1), "\u2605")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "3",
    max: "5",
    step: "0.1",
    value: rating,
    onChange: e => setRating(+e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Total reviews", /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 14,
      color: "var(--primary)"
    }
  }, reviews.toLocaleString())), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-6",
    style: {
      flexWrap: "wrap"
    }
  }, [500, 1000, 2500, 5000, 10000].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${reviews === v ? "active" : ""}`,
    onClick: () => setReviews(v)
  }, v.toLocaleString()))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "We'll auto-fetch fresh ratings nightly. You only need to add the restaurant once.")))), mode === "manual" && /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !canSave,
    onClick: handleManualAdd
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Add to watchlist")));
};
window.AddCompetitorSheet = AddCompetitorSheet;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/competitors.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/detail-screens.jsx
try { (() => {
// Detail screens: MyClub, NetworkPlus, MemberDetail, CampaignDetail, Segments, Templates
// Globals: MyClubScreen, NetworkScreen, MemberDetail, CampaignDetail, SegmentsScreen, TemplatesScreen

// =================== MY CLUB — settings body (embedded in merged MyClubScreen) ===================
const ClubSettingsBody = () => {
  const [tab, setTab] = React.useState("overview");
  const [active, setActive] = React.useState(true);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 4
    }
  }, [["overview", "Overview"], ["identity", "Identity"], ["tiers", "Tiers"], ["benefits", "Benefits"], ["visibility", "Visibility"], ["preview", "Preview"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "overview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Club setup"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em"
    }
  }, "6 of 8 done")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 26,
      fontWeight: 600
    }
  }, "75%")), /*#__PURE__*/React.createElement("div", {
    className: "progress mt-10",
    style: {
      height: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "75%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Club status"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: active ? "live" : "draft"
  }), /*#__PURE__*/React.createElement("div", {
    className: `switch ${active ? "on" : ""}`,
    onClick: () => setActive(!active)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Setup checklist")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Name & tagline", true], ["Tier structure (3 tiers)", true], ["Earn rules — visits + spend", true], ["Default tier rewards", true], ["Customer-facing card design", true], ["Welcome message", true], ["Anti-abuse rules", false], ["Brand pack for QR posters", false]].map(([l, done], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: done ? "var(--green-50)" : "var(--bg-2)",
      color: done ? "var(--green)" : "var(--ink-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: done ? "check" : "alert",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    },
    className: "f-13 fw-6"
  }, l), !done && /*#__PURE__*/React.createElement("span", {
    className: "status attention",
    style: {
      padding: "2px 7px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "To do"))))), tab === "identity" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Club name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    defaultValue: "The Albion Club"
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Tagline"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    defaultValue: "Quietly rewarding the regulars who matter."
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Welcome message"), /*#__PURE__*/React.createElement("textarea", {
    className: "textarea",
    defaultValue: "Welcome to The Albion Club. We've reserved a small thank-you for your next visit."
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Brand color"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, ["#6f3ae8", "#1b1a1f", "#d79b3d", "#1f8a5b", "#de7a38"].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: c,
      border: i === 0 ? "3px solid #fff" : "none",
      boxShadow: i === 0 ? "0 0 0 2px var(--primary)" : "none"
    }
  })), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    style: {
      borderStyle: "dashed"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 10
  }))))), tab === "tiers" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Earning model"), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7 mt-4"
  }, "Visit-based")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Change"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "3 tiers"), /*#__PURE__*/React.createElement("button", {
    className: "link"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add")), [{
    n: "Bronze",
    col: "#9a98a4",
    req: "1 visit",
    bens: ["Welcome 15% off", "5% credit-back"],
    c: 842
  }, {
    n: "Silver",
    col: "#d79b3d",
    req: "3 visits in 60d",
    bens: ["10% off all visits", "Priority booking 24h", "Birthday dessert"],
    c: 312
  }, {
    n: "Gold",
    col: "#6f3ae8",
    req: "6 visits in 90d",
    bens: ["15% off all visits", "Chef's amuse", "Private booking 48h"],
    c: 94
  }].map(t => /*#__PURE__*/React.createElement("div", {
    key: t.n,
    className: "card card-pad mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 12,
      background: t.col + "22",
      color: t.col,
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      fontFamily: "Fraunces",
      fontSize: 16
    }
  }, t.n[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, t.n), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted"
  }, t.req, " \xB7 ", t.c, " members")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, t.bens.map(b => /*#__PURE__*/React.createElement("span", {
    key: b,
    className: "tag"
  }, b)))))), tab === "benefits" && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Birthday treat", "Free dessert in birthday month", true, "gift", "coral"], ["Priority booking", "Members see slots 24h earlier", true, "clock", "sky"], ["Walk-in priority", "Skip the front of queue", false, "users", "amber"], ["5% credit-back", "Earn back as wallet credits", true, "wallet", "purple"], ["Bring-a-friend", "First friend visit on the house", false, "share", "green"]].map(([t, d, on, ic, col], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), tab === "visibility" && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Restaurant page", "Banner at top of profile", true, "store", "sky"], ["Pay-at-table receipt", "Shown after payment", true, "qr", "purple"], ["qlub+ Discovery", "Members Club shelf in feed", true, "diamond", "amber"], ["Pre-order checkout", "Next-tier nudge", false, "wallet", "green"], ["WhatsApp post-visit", "Soft invite 30min after", true, "phone", "coral"], ["Reviews follow-up", "Reward verified reviews", false, "review", "amber"]].map(([t, d, on, ic, col], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), tab === "preview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "preview-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: "active"
  }, "Card"), /*#__PURE__*/React.createElement("button", null, "Checkout"), /*#__PURE__*/React.createElement("button", null, "qlub+"), /*#__PURE__*/React.createElement("button", null, "Post-pay")), /*#__PURE__*/React.createElement(ClubPreviewCard, null), /*#__PURE__*/React.createElement("p", {
    className: "f-11 text-muted mt-10",
    style: {
      textAlign: "center"
    }
  }, "This is exactly what a Bronze-tier diner sees."))));
};

// =================== MY CLUB — old standalone (kept as a thin wrapper for legacy routing) ===================
const MyClubScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("overview");
  const [active, setActive] = React.useState(true);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "My Club",
    sub: "The Albion Club",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 8
    }
  }, [["overview", "Overview"], ["identity", "Identity"], ["tiers", "Tiers"], ["benefits", "Benefits"], ["visibility", "Visibility"], ["preview", "Preview"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, tab === "overview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Club setup"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em"
    }
  }, "6 of 8 done")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 26,
      fontWeight: 600
    }
  }, "75%")), /*#__PURE__*/React.createElement("div", {
    className: "progress mt-10",
    style: {
      height: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "75%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Club status"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: active ? "live" : "draft"
  }), /*#__PURE__*/React.createElement("div", {
    className: `switch ${active ? "on" : ""}`,
    onClick: () => setActive(!active)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Setup checklist")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Name & tagline", true], ["Tier structure (3 tiers)", true], ["Earn rules — visits + spend", true], ["Default tier rewards", true], ["Customer-facing card design", true], ["Welcome message", true], ["Anti-abuse rules", false], ["Brand pack for QR posters", false]].map(([l, done], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: done ? "var(--green-50)" : "var(--bg-2)",
      color: done ? "var(--green)" : "var(--ink-3)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: done ? "check" : "alert",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    },
    className: "f-13 fw-6"
  }, l), !done && /*#__PURE__*/React.createElement("span", {
    className: "status attention",
    style: {
      padding: "2px 7px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "To do"))))), tab === "identity" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Club name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    defaultValue: "The Albion Club"
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Tagline"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    defaultValue: "Quietly rewarding the regulars who matter."
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Welcome message"), /*#__PURE__*/React.createElement("textarea", {
    className: "textarea",
    defaultValue: "Welcome to The Albion Club. We've reserved a small thank-you for your next visit."
  })), /*#__PURE__*/React.createElement("div", {
    className: "mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Brand color"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, ["#6f3ae8", "#1b1a1f", "#d79b3d", "#1f8a5b", "#de7a38"].map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      background: c,
      border: i === 0 ? "3px solid #fff" : "none",
      boxShadow: i === 0 ? "0 0 0 2px var(--primary)" : "none"
    }
  })), /*#__PURE__*/React.createElement("button", {
    className: "chip",
    style: {
      borderStyle: "dashed"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 10
  })))))), tab === "tiers" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Earning model"), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7 mt-4"
  }, "Visit-based")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Change"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "3 tiers"), /*#__PURE__*/React.createElement("button", {
    className: "link"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add")), [{
    n: "Bronze",
    col: "#9a98a4",
    req: "1 visit",
    bens: ["Welcome 15% off", "5% credit-back"],
    c: 842
  }, {
    n: "Silver",
    col: "#d79b3d",
    req: "3 visits in 60d",
    bens: ["10% off all visits", "Priority booking 24h", "Birthday dessert"],
    c: 312
  }, {
    n: "Gold",
    col: "#6f3ae8",
    req: "6 visits in 90d",
    bens: ["15% off all visits", "Chef's amuse", "Private booking 48h"],
    c: 94
  }].map(t => /*#__PURE__*/React.createElement("div", {
    key: t.n,
    className: "card card-pad mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 12,
      background: t.col + "22",
      color: t.col,
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      fontFamily: "Fraunces",
      fontSize: 16
    }
  }, t.n[0]), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, t.n), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted"
  }, t.req, " \xB7 ", t.c, " members")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, t.bens.map(b => /*#__PURE__*/React.createElement("span", {
    key: b,
    className: "tag"
  }, b)))))), tab === "benefits" && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Birthday treat", "Free dessert in birthday month", true, "gift", "coral"], ["Priority booking", "Members see slots 24h earlier", true, "clock", "sky"], ["Walk-in priority", "Skip the front of queue", false, "users", "amber"], ["5% credit-back", "Earn back as wallet credits", true, "wallet", "purple"], ["Bring-a-friend", "First friend visit on the house", false, "share", "green"]].map(([t, d, on, ic, col], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), tab === "visibility" && /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Restaurant page", "Banner at top of profile", true, "store", "sky"], ["Pay-at-table receipt", "Shown after payment", true, "qr", "purple"], ["qlub+ Discovery", "Members Club shelf in feed", true, "diamond", "amber"], ["Pre-order checkout", "Next-tier nudge", false, "wallet", "green"], ["WhatsApp post-visit", "Soft invite 30min after", true, "phone", "coral"], ["Reviews follow-up", "Reward verified reviews", false, "review", "amber"]].map(([t, d, on, ic, col], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), tab === "preview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "preview-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: "active"
  }, "Card"), /*#__PURE__*/React.createElement("button", null, "Checkout"), /*#__PURE__*/React.createElement("button", null, "qlub+"), /*#__PURE__*/React.createElement("button", null, "Post-pay")), /*#__PURE__*/React.createElement(ClubPreviewCard, null), /*#__PURE__*/React.createElement("p", {
    className: "f-11 text-muted mt-10",
    style: {
      textAlign: "center"
    }
  }, "This is exactly what a Bronze-tier diner sees."))));
};
const ClubPreviewCard = () => /*#__PURE__*/React.createElement("div", {
  style: {
    padding: "4px 0"
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    background: "linear-gradient(135deg,#6f3ae8 0%,#9461f0 100%)",
    color: "#fff",
    borderRadius: 22,
    padding: 18,
    position: "relative",
    overflow: "hidden"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-10 mb-12"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 36,
    height: 36,
    borderRadius: 11,
    background: "rgba(255,255,255,.18)",
    display: "grid",
    placeItems: "center",
    fontWeight: 800
  }
}, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-11",
  style: {
    textTransform: "uppercase",
    letterSpacing: ".16em",
    opacity: .85
  }
}, "The Albion Club"), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 18,
    fontWeight: 600,
    letterSpacing: "-0.01em"
  }
}, "Sophie Atkinson"))), /*#__PURE__*/React.createElement("div", {
  className: "mb-12"
}, /*#__PURE__*/React.createElement("div", {
  className: "f-11 mb-6",
  style: {
    opacity: .9
  }
}, "Bronze tier \xB7 1 / 3 visits to Silver"), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 6,
    borderRadius: 9999,
    background: "rgba(255,255,255,.25)"
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: "33%",
    height: "100%",
    background: "#fff",
    borderRadius: 9999
  }
}))), [["gift", "Welcome treat", "15% off"], ["wallet", "Credit-back", "5%"], ["clock", "Priority booking", "24h early"]].map(([ic, l, v]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  className: "row between",
  style: {
    padding: "8px 0",
    borderTop: "1px solid rgba(255,255,255,.18)",
    fontSize: 12
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "row gap-8"
}, /*#__PURE__*/React.createElement(Icon, {
  name: ic,
  size: 13
}), l), /*#__PURE__*/React.createElement("span", {
  className: "fw-7"
}, v)))));

// =================== NETWORK (qlub+) ===================
const NetworkScreen = ({
  onBack
}) => {
  const [enrolled, setEnrolled] = React.useState(true);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "qlub+ Network",
    sub: "Participation",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      border: "none",
      color: "#fff",
      borderRadius: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-pad-lg"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "rgba(255,255,255,.16)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "diamond",
    size: 16
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "qlub+ participation"), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7 mt-4"
  }, "You're discoverable"))), /*#__PURE__*/React.createElement("div", {
    className: `switch ${enrolled ? "on" : ""}`,
    onClick: () => setEnrolled(!enrolled)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-14",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, "Seen by 84,200 qlub+ members this month."), /*#__PURE__*/React.createElement("p", {
    className: "f-12 mt-8",
    style: {
      opacity: .8,
      lineHeight: 1.5
    }
  }, "Diners discover you on the Members Club shelf in the diner app and via push notifications."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: 10,
      marginTop: 16
    }
  }, [["New diners", "312"], ["Credits", "£3.1k"], ["Boost", "3.2×"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,.10)",
      borderRadius: 12,
      padding: "10px 12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 17,
      fontWeight: 600
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .8,
      marginTop: 2
    }
  }, l)))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "How it differs from My Club")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "club",
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "My Club"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Your restaurant's own loyalty program \u2014 tiers, rewards, members."))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--line)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mt-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic sky"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "diamond",
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "qlub+ Network"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "qlub's diner-side membership \u2014 discovery, network credits, premium benefits. Layered on top of your club.")))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Benefits you offer qlub+ members")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    t: "5% credit-back",
    d: "Earned as wallet credit, usable in-network",
    on: true,
    ic: "wallet",
    col: "purple"
  }, {
    t: "Priority booking",
    d: "qlub+ sees slots 24h earlier",
    on: true,
    ic: "clock",
    col: "sky"
  }, {
    t: "Welcome discount",
    d: "15% off first visit for net-new diners",
    on: true,
    ic: "gift",
    col: "coral"
  }, {
    t: "Free chef's amuse",
    d: "On arrival for top-tier qlub+ Black",
    on: false,
    ic: "sparkles",
    col: "green"
  }, {
    t: "Premium seating",
    d: "Counter / window when available",
    on: false,
    ic: "store",
    col: "amber"
  }, {
    t: "VIP recognition",
    d: "Staff sees a banner when a qlub+ Black member arrives",
    on: true,
    ic: "sparkles",
    col: "purple"
  }].map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${b.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, b.t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, b.d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${b.on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "What you accept")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Wallet credits", "Diners can spend qlub+ credits here", true, "wallet"], ["Bank-partner offers", "NBD, FAB, etc.", true, "money"], ["Cross-restaurant promos", "Joint promos with neighbours", false, "share"]].map(([t, d, on, ic], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lightning",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Stacking rules."), " Credit-back stacks with one reward. Bank-partner offers are mutually exclusive with stacked rewards."))));
};

// =================== SEGMENTS ===================
const SegmentsScreen = ({
  onBack,
  onPickGoal
}) => {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Segments",
    sub: "Smart audiences",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 11
  }), " AI-suggested"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "Updated 4h ago")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, segmentSeed.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: `status ${s.trend === "up" ? "live" : "attention"}`,
    style: {
      padding: "3px 8px",
      fontSize: 10.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.trend === "up" ? "trendUp" : "trendDn",
    size: 10
  }), s.d2), /*#__PURE__*/React.createElement("span", {
    className: "tag ai",
    style: {
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 10
  }), " AI")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, s.n), /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted mt-6",
    style: {
      lineHeight: 1.5
    }
  }, s.d), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-12"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 20
    }
  }, s.c), " ", /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "members")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickGoal("from-segment")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 11
  }), " Reward"))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Manual segments"), /*#__PURE__*/React.createElement("button", {
    className: "link"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " New")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    n: "Birthday — this month",
    rule: "birthday MONTH = this",
    c: 28
  }, {
    n: "Diners with kids",
    rule: "family_friendly = true",
    c: 117
  }, {
    n: "Wine drinkers",
    rule: "top_category = wine AND visits ≥ 2",
    c: 54
  }].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, m.n), /*#__PURE__*/React.createElement("div", {
    className: "mono f-11 text-muted mt-4"
  }, m.rule)), /*#__PURE__*/React.createElement("div", {
    className: "member-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "member-spend",
    style: {
      fontSize: 14
    }
  }, m.c), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "members"))))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Build manual segment")));
};

// =================== TEMPLATES ===================
const TemplatesScreen = ({
  onBack,
  onPickGoal
}) => {
  const ts = [{
    g: "new",
    n: "First Visit Welcome",
    d: "15% off for net-new diners",
    m: "Conversion +23%",
    ic: "users",
    col: "green"
  }, {
    g: "firstback",
    n: "Come back this week",
    d: "Nudge 4 days after first visit",
    m: "Return +18%",
    ic: "target",
    col: "sky"
  }, {
    g: "loyalty",
    n: "Tier 2 Unlock",
    d: "3 visits in 30d unlocks 15%",
    m: "+1.4× visits",
    ic: "club",
    col: "purple"
  }, {
    g: "loyalty",
    n: "VIP Thank-you",
    d: "£20 credit for 6+ visit guests",
    m: "VIPs spend 2.1×",
    ic: "sparkles",
    col: "purple"
  }, {
    g: "winback",
    n: "Welcome back",
    d: "20% off for 30d+ silent",
    m: "Recovers 1 in 4",
    ic: "sunrise",
    col: "coral"
  }, {
    g: "reviews",
    n: "5★ Reward",
    d: "£10 for verified reviews",
    m: "Improves ranking",
    ic: "review",
    col: "amber"
  }, {
    g: "offpeak",
    n: "Slow-day Tuesday",
    d: "15% off Tue–Thu 2–5pm",
    m: "+38 covers/mo",
    ic: "clock",
    col: "sky"
  }, {
    g: "loyalty",
    n: "Birthday treat",
    d: "Free dessert + bubbly in birthday month",
    m: "+3.2 guests",
    ic: "gift",
    col: "coral"
  }, {
    g: "new",
    n: "Bring a friend",
    d: "First friend visit free",
    m: "+38% referred",
    ic: "share",
    col: "green"
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Templates",
    sub: "Pre-built rewards",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, ts.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    onClick: () => onPickGoal(t.g)
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${t.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.ic,
    size: 15
  })), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      textTransform: "capitalize"
    }
  }, t.g)), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7",
    style: {
      letterSpacing: "-0.005em"
    }
  }, t.n), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4",
    style: {
      lineHeight: 1.45
    }
  }, t.d), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-12"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7",
    style: {
      color: "var(--green)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 10
  }), " ", t.m), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      color: "var(--primary)"
    }
  }, "Use template ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 10
  }))))))));
};

// =================== MEMBER DETAIL ===================
const MemberDetail = ({
  name,
  onClose,
  onPickGoal
}) => {
  const m = members.find(x => x.n === name) || members[0];
  const [open, setOpen] = React.useState({
    activity: true,
    rewards: false,
    segments: false,
    prefs: false
  });
  const toggle = k => setOpen({
    ...open,
    [k]: !open[k]
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: m.n,
    sub: `${m.t} tier · ${m.seg}`,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "phone",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body",
    style: {
      padding: "14px 16px 100px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: m.n,
    color: m.color,
    lg: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: "-0.015em"
    }
  }, m.n), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, m.n.toLowerCase().replace(" ", "."), "@email.com"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted"
  }, "+44 7700 \u2022\u2022\u2022 1284"))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid mt-14",
    style: {
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8
    }
  }, [["Visits", m.v], ["Spent", m.s.replace("£", "")], ["Saved", "£68"], ["LTV", "£" + Math.floor(parseInt(m.s.replace(/[^0-9]/g, "")) * 1.8 / 100) * 100]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      textAlign: "left"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-10",
    style: {
      color: "var(--ink-3)",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: ".1em"
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.02em"
    }
  }, v))))), /*#__PURE__*/React.createElement("div", {
    className: "card mt-14",
    style: {
      background: "linear-gradient(120deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "Recommended action")), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, "Send a \"thank you\" + \xA310 credit"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, m.n.split(" ")[0], " is in your top 5% of reviewers. Thank-you usually triggers return within 14 days."), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-12"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickGoal("loyalty")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 11
  }), " Create reward"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Add to segment")))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-8"
  }, "Segments"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag ai"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 10
  }), " Review advocate"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "var(--primary-50)",
      color: "var(--primary)"
    }
  }, "Loyal regular"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      background: "var(--green-50)",
      color: "var(--green)"
    }
  }, "High-value"))), /*#__PURE__*/React.createElement(Accordion, {
    title: "Activity",
    defaultOpen: true,
    subtitle: "Last 90 days",
    icon: "clock"
  }, [{
    t: "Paid £62",
    when: "2h ago",
    d: "Table 12 · Pre-order + Dine-in",
    ic: "wallet",
    col: "green"
  }, {
    t: "Joined The Albion Club",
    when: "2h ago",
    d: "From restaurant page",
    ic: "club",
    col: "purple"
  }, {
    t: "Reviewed 5★ on Google",
    when: "8d ago",
    d: '"Quiet corner, beautiful venison tartare."',
    ic: "review",
    col: "green"
  }, {
    t: "Redeemed Welcome 15%",
    when: "12d ago",
    d: "Saved £12",
    ic: "gift",
    col: "coral"
  }, {
    t: "Booked for 2 · Friday 8pm",
    when: "14d ago",
    d: "Via qlub+",
    ic: "calendar",
    col: "sky"
  }].map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row gap-10",
    style: {
      padding: "10px 0",
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${e.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: e.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, e.t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, e.d)), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, e.when)))), /*#__PURE__*/React.createElement(Accordion, {
    title: "Rewards available",
    subtitle: "2 active",
    icon: "gift"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10",
    style: {
      padding: "10px 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "\xA310 credit"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Expires in 12 days")), /*#__PURE__*/React.createElement("span", {
    className: "status purple",
    style: {
      padding: "2px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "Active")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10",
    style: {
      padding: "10px 0",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic coral"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "diamond",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Silver tier \xB7 15% off"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Unlocks in 1 more visit")), /*#__PURE__*/React.createElement("span", {
    className: "status draft",
    style: {
      padding: "2px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "Locked"))), /*#__PURE__*/React.createElement(Accordion, {
    title: "Preferences & notes",
    icon: "info"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-10",
    style: {
      flexWrap: "wrap"
    }
  }, ["Sushi", "Vegetarian", "Counter seat", "Quiet table", "Weekday dinner"].map(c => /*#__PURE__*/React.createElement("span", {
    key: c,
    className: "tag"
  }, c))), /*#__PURE__*/React.createElement("div", {
    className: "alert info",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "AI note."), " Books on Friday nights \xB7 usually parties of 2 \xB7 100% on-time arrival rate."))), /*#__PURE__*/React.createElement(Accordion, {
    title: "Payments",
    icon: "wallet",
    subtitle: "3 in last 30d"
  }, [["£62", "Today · Table 12", "Card · ending 4421"], ["£74", "8d ago · Table 4", "qlub+ wallet"], ["£48", "21d ago · Bar", "Apple Pay"]].map(([a, t, m], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row between",
    style: {
      padding: "10px 0",
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, a), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, t)), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, m))))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 12
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: () => onPickGoal("loyalty")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 13
  }), " Send a reward")));
};
const Accordion = ({
  title,
  subtitle,
  icon,
  defaultOpen,
  children
}) => {
  const [open, setOpen] = React.useState(defaultOpen || false);
  return /*#__PURE__*/React.createElement("div", {
    className: "acc mt-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "acc-head",
    onClick: () => setOpen(!open)
  }, icon && /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)",
      width: 32,
      height: 32,
      borderRadius: 9
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    className: "a-title"
  }, /*#__PURE__*/React.createElement("div", null, title), subtitle && /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-6 mt-4"
  }, subtitle)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevD",
    size: 14,
    className: "text-mute",
    style: {
      transform: open ? "rotate(180deg)" : "none",
      transition: "transform .15s ease"
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    className: "acc-body"
  }, children));
};

// =================== CAMPAIGN DETAIL ===================
const CampaignDetail = ({
  c,
  onClose
}) => {
  const [paused, setPaused] = React.useState(c.status === "paused");
  const status = paused ? "paused" : c.status;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Reward",
    sub: c.n,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "more",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement(StatusPill, {
    status: status
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, c.end)), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-10",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.15
    }
  }, c.n), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-8",
    style: {
      flexWrap: "wrap"
    }
  }, c.ai ? /*#__PURE__*/React.createElement("span", {
    className: "tag ai"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 10
  }), " ", c.aud) : /*#__PURE__*/React.createElement("span", {
    className: "tag"
  }, c.aud), c.ch.map(x => /*#__PURE__*/React.createElement("span", {
    key: x,
    className: "tag"
  }, x)))), c.redP > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Performance")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em"
    }
  }, "Influence"), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: "var(--green)",
      marginTop: 6
    }
  }, c.infl)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em"
    }
  }, "Reward cost"), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: "var(--coral)",
      marginTop: 6
    }
  }, c.cost))), /*#__PURE__*/React.createElement("div", {
    className: "mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "Redemption"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, c.red)), /*#__PURE__*/React.createElement("div", {
    className: `bar ${c.redP < 25 ? "coral" : c.redP < 55 ? "amber" : "green"}`
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: c.redP + "%"
    }
  }))))), c.status === "attention" && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Under-redeeming."), " 17% conversion is half your average. Try raising to 25% off, or tightening to first-timers from qlub+ Discovery only.")), c.status === "live" && c.redP >= 55 && /*#__PURE__*/React.createElement("div", {
    className: "alert success mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Healthy."), " ", c.redP, "% redemption at ", c.id === "c1" ? "9.4×" : "7.2×", " ROI. Consider duplicating with a fresh audience next month.")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Setup")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Goal", c.goal], ["Audience", c.aud + (c.ai ? " (AI)" : "")], ["Benefit", "15% off the bill"], ["Min spend", "£30"], ["Per-customer", "1 redemption"], ["Window", c.end], ["Channels", c.ch.join(", ")]].map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em",
      minWidth: 96
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    },
    className: "f-13 fw-7"
  }, v), /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 13,
    className: "text-mute"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, status === "live" && /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: () => setPaused(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "pause",
    size: 12
  }), " Pause"), status === "paused" && /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: () => setPaused(false)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "play",
    size: 12
  }), " Resume"), status === "draft" && /*#__PURE__*/React.createElement("button", {
    className: "btn ghost"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 12
  }), " Duplicate"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 13
  }), " Edit reward")));
};
Object.assign(window, {
  ClubSettingsBody,
  NetworkScreen,
  SegmentsScreen,
  TemplatesScreen,
  MemberDetail,
  CampaignDetail,
  Accordion,
  ClubPreviewCard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/detail-screens.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/hubs.jsx
try { (() => {
// Category hub screens: Operate, Grow, Money + Account sheet
// Globals: OperateHub, GrowHub, MoneyHub, AccountSheet

const HubRow = ({
  ic,
  col,
  t,
  d,
  badge,
  badgeKind,
  onClick
}) => /*#__PURE__*/React.createElement("div", {
  className: "card-row",
  style: {
    cursor: "pointer"
  },
  onClick: onClick
}, /*#__PURE__*/React.createElement("div", {
  className: `action-ic ${col}`
}, /*#__PURE__*/React.createElement(Icon, {
  name: ic,
  size: 15
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, t), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, d)), badge && /*#__PURE__*/React.createElement("span", {
  className: `status ${badgeKind || "purple"}`,
  style: {
    padding: "2px 7px",
    fontSize: 10,
    marginRight: 6
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), badge), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 14,
  className: "text-mute"
}));
const HubGroup = ({
  title,
  sub,
  children
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, title), sub && /*#__PURE__*/React.createElement("span", {
  className: "f-11 text-muted"
}, sub)), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, children));

// ============================== OPERATE ==============================
const OperateHub = ({
  onRoute,
  onOpenMember
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
  title: "Operate",
  sub: "Run service & the floor"
}), /*#__PURE__*/React.createElement("div", {
  className: "scroll",
  style: {
    paddingTop: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad",
  style: {
    background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  onClick: () => onRoute("pulse")
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center mb-12"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-8 center"
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#7ee8a0",
    boxShadow: "0 0 0 3px rgba(126,232,160,.3)"
  }
}), /*#__PURE__*/React.createElement("span", {
  className: "eyebrow",
  style: {
    color: "#c4a7ff"
  }
}, "Live floor \xB7 Pulse")), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 14,
  style: {
    opacity: .8
  }
})), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.1
  }
}, "5 club members in right now \xB7 8 staff actions suggested"), /*#__PURE__*/React.createElement("div", {
  style: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: 8,
    marginTop: 14
  }
}, [["In house", "5"], ["VIPs", "2"], ["First", "1"], ["At-risk", "1"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  style: {
    background: "rgba(255,255,255,.10)",
    borderRadius: 10,
    padding: "8px 6px",
    textAlign: "center"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 16,
    fontWeight: 600
  }
}, v), /*#__PURE__*/React.createElement("div", {
  className: "f-10",
  style: {
    opacity: .78,
    marginTop: 2,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: ".08em"
  }
}, l))))), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Service",
  sub: "happening today"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "pulse",
  col: "green",
  t: "Live Floor (Pulse)",
  d: "Who's in, with staff actions per guest",
  badge: "5 in",
  badgeKind: "live",
  onClick: () => onRoute("pulse")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "qr",
  col: "purple",
  t: "Pay at Table",
  d: "QR ordering, tables, receipts, tipping",
  onClick: () => onRoute("paytable")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "device",
  col: "sky",
  t: "Devices & Staff",
  d: "POS, terminals, who's on shift",
  badge: "1 offline",
  badgeKind: "attention",
  onClick: () => onRoute("devices")
})), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Team",
  sub: "motivate & manage"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "medal",
  col: "amber",
  t: "Waiters",
  d: "Missions, levels, leaderboard, rewards",
  badge: "8 missions",
  onClick: () => onRoute("waiters")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "shield",
  col: "purple",
  t: "User Management",
  d: "Admins, roles & permissions",
  onClick: () => onRoute("users")
})), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Menu & pricing"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "percent",
  col: "green",
  t: "Price Management",
  d: "Menu prices, dynamic rules, fees & VAT",
  onClick: () => onRoute("pricing")
})), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 14
  }
})));

// ============================== GROW ==============================
const GrowHub = ({
  onRoute,
  onCreate,
  onPickGoal
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
  title: "Grow",
  sub: "Make more money",
  right: /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onCreate
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 16
  }))
}), /*#__PURE__*/React.createElement("div", {
  className: "scroll",
  style: {
    paddingTop: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad",
  style: {
    background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
    borderColor: "#e2cffd"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow purple"
}, "Loyalty engine \xB7 last 30 days"), /*#__PURE__*/React.createElement("div", {
  className: "serif mt-6",
  style: {
    fontSize: 26,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1
  }
}, "\xA362,400 influenced"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-6"
}, "3 rewards live \xB7 1,248 members \xB7 6.8\xD7 ROI"), /*#__PURE__*/React.createElement("div", {
  className: "row gap-8 mt-12"
}, /*#__PURE__*/React.createElement("button", {
  className: "btn primary sm",
  onClick: onCreate
}, /*#__PURE__*/React.createElement(Icon, {
  name: "plus",
  size: 11
}), " New reward"), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost sm",
  onClick: () => onPickGoal("templates")
}, "Templates"))), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Rewards & loyalty"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "campaign",
  col: "purple",
  t: "Rewards",
  d: "Campaigns, missions, offers",
  badge: "3 live",
  badgeKind: "live",
  onClick: () => onRoute("campaigns")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "club",
  col: "amber",
  t: "My Club",
  d: "Members, segments, tiers",
  badge: "1,248",
  onClick: () => onRoute("myclub")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "copy",
  col: "sky",
  t: "Templates",
  d: "Pre-built rewards by outcome",
  onClick: () => onPickGoal("templates")
})), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Reputation & reach"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "review",
  col: "amber",
  t: "Reviews",
  d: "Overall, waiter & table ratings",
  badge: "2 to reply",
  badgeKind: "attention",
  onClick: () => onRoute("reviews")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "link",
  col: "green",
  t: "Referral",
  d: "Diner & staff referral programs",
  onClick: () => onRoute("referral")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "diamond",
  col: "purple",
  t: "qlub+ Network",
  d: "Discovery & network visibility",
  onClick: () => onRoute("network")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "target",
  col: "coral",
  t: "Competitors",
  d: "Local market & third-party ratings",
  onClick: () => onRoute("competitors")
})), /*#__PURE__*/React.createElement("div", {
  className: "card card-pad mt-14",
  style: {
    background: "linear-gradient(120deg,#1b1a1f,#3f1e95,#6f3ae8)",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  onClick: onCreate
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-12 center"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 40,
    height: 40,
    borderRadius: 13,
    background: "rgba(255,255,255,.16)",
    display: "grid",
    placeItems: "center",
    flexShrink: 0
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "ai",
  size: 18
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-14 fw-7"
}, "Not sure what to launch?"), /*#__PURE__*/React.createElement("div", {
  className: "f-11 mt-4",
  style: {
    opacity: .78
  }
}, "Tell the AI your goal \u2014 it drafts the whole reward.")), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 14,
  style: {
    opacity: .8
  }
}))), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 14
  }
})));

// ============================== MONEY ==============================
const MoneyHub = ({
  onRoute
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
  title: "Money",
  sub: "Track every pound",
  right: /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 16
  }))
}), /*#__PURE__*/React.createElement("div", {
  className: "scroll",
  style: {
    paddingTop: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad",
  style: {
    background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
    color: "#fff",
    border: "none",
    cursor: "pointer"
  },
  onClick: () => onRoute("finance")
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow",
  style: {
    color: "#c4a7ff"
  }
}, "Next payout"), /*#__PURE__*/React.createElement("div", {
  className: "serif mt-6",
  style: {
    fontSize: 28,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1
  }
}, "\xA38,420.60"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 mt-6",
  style: {
    opacity: .78
  }
}, "Mon 9 Jun \xB7 HSBC \u2022\u20224471"), /*#__PURE__*/React.createElement("div", {
  style: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: 8,
    marginTop: 14
  }
}, [["Today", "£3,820"], ["Tips", "£148"], ["Refunds", "£62"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  style: {
    background: "rgba(255,255,255,.10)",
    borderRadius: 10,
    padding: "8px 10px"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 15,
    fontWeight: 600
  }
}, v), /*#__PURE__*/React.createElement("div", {
  className: "f-10",
  style: {
    opacity: .78,
    marginTop: 2,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: ".08em"
  }
}, l))))), /*#__PURE__*/React.createElement("div", {
  className: "kpi-grid mt-14"
}, [["Net · 30d", "£62.4k", "banknote", "green"], ["qlub fees", "£1.9k", "percent", "coral"], ["Tips to staff", "£4.8k", "gift", "purple"], ["Refunds", "£340", "refund", "amber"]].map(([l, v, ic, col]) => /*#__PURE__*/React.createElement("div", {
  key: l,
  className: "kpi-mini"
}, /*#__PURE__*/React.createElement("div", {
  className: "l"
}, /*#__PURE__*/React.createElement(Icon, {
  name: ic,
  size: 11
}), " ", l), /*#__PURE__*/React.createElement("div", {
  className: "v"
}, v)))), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Cash & transactions"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "banknote",
  col: "green",
  t: "Finance",
  d: "Payouts, fees, statements",
  onClick: () => onRoute("finance")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "receipt",
  col: "sky",
  t: "Payments",
  d: "Transactions & refunds",
  badge: "1 refund",
  badgeKind: "attention",
  onClick: () => onRoute("payments")
})), /*#__PURE__*/React.createElement(HubGroup, {
  title: "Insight"
}, /*#__PURE__*/React.createElement(HubRow, {
  ic: "chart",
  col: "purple",
  t: "Analytics",
  d: "Revenue, funnel, recommendations",
  onClick: () => onRoute("analytics")
}), /*#__PURE__*/React.createElement(HubRow, {
  ic: "report",
  col: "amber",
  t: "Reports",
  d: "Revenue, staff, VAT, tips \u2014 exports",
  onClick: () => onRoute("reports")
})), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 14
  }
})));

// ============================== ACCOUNT SHEET ==============================
const AccountSheet = ({
  onClose,
  onRoute
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
  className: "scrim",
  onClick: onClose
}), /*#__PURE__*/React.createElement("div", {
  className: "sheet",
  style: {
    maxHeight: "88%"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "sheet-handle"
}), /*#__PURE__*/React.createElement("div", {
  className: "sheet-head"
}, /*#__PURE__*/React.createElement("h3", null, "Account"), /*#__PURE__*/React.createElement("button", {
  className: "icon-btn",
  onClick: onClose
}, /*#__PURE__*/React.createElement(Icon, {
  name: "x",
  size: 15
}))), /*#__PURE__*/React.createElement("div", {
  className: "sheet-body"
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad mb-14"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-12 center"
}, /*#__PURE__*/React.createElement(Avatar, {
  name: "Eleanor Whitfield",
  color: "purple",
  lg: true
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 17,
    fontWeight: 600,
    letterSpacing: "-0.015em"
  }
}, "Eleanor Whitfield"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-4"
}, "Owner \xB7 The Albion, Soho"))), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost block mt-14"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "store",
  size: 13
}), " Switch branch")), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, [{
  key: "settings",
  ic: "settings",
  t: "Settings",
  d: "Profile, hours, locations, billing"
}, {
  key: "users",
  ic: "shield",
  t: "User Management",
  d: "Admins, roles & permissions"
}, {
  key: "channels",
  ic: "phone",
  t: "Channels & messaging",
  d: "WhatsApp, email, push, SMS"
}, {
  key: "help",
  ic: "info",
  t: "Help & guides",
  d: "Best practices & support"
}].map((it, i) => /*#__PURE__*/React.createElement("div", {
  key: it.key,
  className: "card-row",
  style: {
    borderTop: i ? "1px solid var(--line)" : "none",
    cursor: "pointer"
  },
  onClick: () => {
    onClose();
    onRoute(it.key);
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "action-ic",
  style: {
    background: "var(--bg-2)",
    color: "var(--ink-2)"
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: it.ic,
  size: 14
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, it.t), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, it.d)), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 14,
  className: "text-mute"
})))), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost block mt-14",
  style: {
    color: "var(--rose)"
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "logout",
  size: 13
}), " Sign out"), /*#__PURE__*/React.createElement("div", {
  className: "text-mute f-11 mt-14",
  style: {
    textAlign: "center"
  }
}, "Merchant Console \xB7 v4.0 \xB7 build 260"))));
Object.assign(window, {
  OperateHub,
  GrowHub,
  MoneyHub,
  AccountSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/hubs.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/ios-frame.jsx
try { (() => {
// iOS.jsx — Simplified iOS 26 (Liquid Glass) device frame
// Based on the iOS 26 UI Kit + Figma status bar spec. No assets, no deps.
// Exports: IOSDevice, IOSStatusBar, IOSNavBar, IOSGlassPill, IOSList, IOSListRow, IOSKeyboard

// ─────────────────────────────────────────────────────────────
// Status bar
// ─────────────────────────────────────────────────────────────
function IOSStatusBar({
  dark = false,
  time = '9:41'
}) {
  const c = dark ? '#fff' : '#000';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 154,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '21px 24px 19px',
      boxSizing: 'border-box',
      position: 'relative',
      zIndex: 20,
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 1.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: '-apple-system, "SF Pro", system-ui',
      fontWeight: 590,
      fontSize: 17,
      lineHeight: '22px',
      color: c
    }
  }, time)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 22,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      paddingTop: 1,
      paddingRight: 1
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "19",
    height: "12",
    viewBox: "0 0 19 12"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7.5",
    width: "3.2",
    height: "4.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.8",
    y: "5",
    width: "3.2",
    height: "7",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9.6",
    y: "2.5",
    width: "3.2",
    height: "9.5",
    rx: "0.7",
    fill: c
  }), /*#__PURE__*/React.createElement("rect", {
    x: "14.4",
    y: "0",
    width: "3.2",
    height: "12",
    rx: "0.7",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "12",
    viewBox: "0 0 17 12"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z",
    fill: c
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "8.5",
    cy: "10.5",
    r: "1.5",
    fill: c
  })), /*#__PURE__*/React.createElement("svg", {
    width: "27",
    height: "13",
    viewBox: "0 0 27 13"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "23",
    height: "12",
    rx: "3.5",
    stroke: c,
    strokeOpacity: "0.35",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "9",
    rx: "2",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M25 4.5V8.5C25.8 8.2 26.5 7.2 26.5 6.5C26.5 5.8 25.8 4.8 25 4.5Z",
    fill: c,
    fillOpacity: "0.4"
  }))));
}

// ─────────────────────────────────────────────────────────────
// Liquid glass pill — blur + tint + shine
// ─────────────────────────────────────────────────────────────
function IOSGlassPill({
  children,
  dark = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      height: 44,
      minWidth: 44,
      borderRadius: 9999,
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: dark ? '0 2px 6px rgba(0,0,0,0.35), 0 6px 16px rgba(0,0,0,0.2)' : '0 1px 3px rgba(0,0,0,0.07), 0 3px 10px rgba(0,0,0,0.06)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.28)' : 'rgba(255,255,255,0.5)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 9999,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15), inset -1px -1px 1px rgba(255,255,255,0.08)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: '0 4px'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Navigation bar — glass pills + large title
// ─────────────────────────────────────────────────────────────
function IOSNavBar({
  title = 'Title',
  dark = false,
  trailingIcon = true
}) {
  const muted = dark ? 'rgba(255,255,255,0.6)' : '#404040';
  const text = dark ? '#fff' : '#000';
  const pillIcon = content => /*#__PURE__*/React.createElement(IOSGlassPill, {
    dark: dark
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, content));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      paddingTop: 62,
      paddingBottom: 10,
      position: 'relative',
      zIndex: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 16px'
    }
  }, pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "20",
    viewBox: "0 0 12 20",
    fill: "none",
    style: {
      marginLeft: -1
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M10 2L2 10l8 8",
    stroke: muted,
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), trailingIcon && pillIcon(/*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "6",
    viewBox: "0 0 22 6"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "3",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "3",
    r: "2.5",
    fill: muted
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "19",
    cy: "3",
    r: "2.5",
    fill: muted
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px',
      fontFamily: '-apple-system, system-ui',
      fontSize: 34,
      fontWeight: 700,
      lineHeight: '41px',
      color: text,
      letterSpacing: 0.4
    }
  }, title));
}

// ─────────────────────────────────────────────────────────────
// Grouped list (inset card, r:26) + row (52px)
// ─────────────────────────────────────────────────────────────
function IOSListRow({
  title,
  detail,
  icon,
  chevron = true,
  isLast = false,
  dark = false
}) {
  const text = dark ? '#fff' : '#000';
  const sec = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const ter = dark ? 'rgba(235,235,245,0.3)' : 'rgba(60,60,67,0.3)';
  const sep = dark ? 'rgba(84,84,88,0.65)' : 'rgba(60,60,67,0.12)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      minHeight: 52,
      padding: '0 16px',
      position: 'relative',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      letterSpacing: -0.43
    }
  }, icon && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 7,
      background: icon,
      marginRight: 12,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      color: text
    }
  }, title), detail && /*#__PURE__*/React.createElement("span", {
    style: {
      color: sec,
      marginRight: 6
    }
  }, detail), chevron && /*#__PURE__*/React.createElement("svg", {
    width: "8",
    height: "14",
    viewBox: "0 0 8 14",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l6 6-6 6",
    stroke: ter,
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      left: icon ? 58 : 16,
      height: 0.5,
      background: sep
    }
  }));
}
function IOSList({
  header,
  children,
  dark = false
}) {
  const hc = dark ? 'rgba(235,235,245,0.6)' : 'rgba(60,60,67,0.6)';
  const bg = dark ? '#1C1C1E' : '#fff';
  return /*#__PURE__*/React.createElement("div", null, header && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '-apple-system, system-ui',
      fontSize: 13,
      color: hc,
      textTransform: 'uppercase',
      padding: '8px 36px 6px',
      letterSpacing: -0.08
    }
  }, header), /*#__PURE__*/React.createElement("div", {
    style: {
      background: bg,
      borderRadius: 26,
      margin: '0 16px',
      overflow: 'hidden'
    }
  }, children));
}

// ─────────────────────────────────────────────────────────────
// Device frame
// ─────────────────────────────────────────────────────────────
function IOSDevice({
  children,
  width = 402,
  height = 874,
  dark = false,
  title,
  keyboard = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      borderRadius: 48,
      overflow: 'hidden',
      position: 'relative',
      background: dark ? '#000' : '#F2F2F7',
      boxShadow: '0 40px 80px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.12)',
      fontFamily: '-apple-system, system-ui, sans-serif',
      WebkitFontSmoothing: 'antialiased'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 11,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 126,
      height: 37,
      borderRadius: 24,
      background: '#000',
      zIndex: 50
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement(IOSStatusBar, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, title !== undefined && /*#__PURE__*/React.createElement(IOSNavBar, {
    title: title,
    dark: dark
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      overflow: 'auto'
    }
  }, children), keyboard && /*#__PURE__*/React.createElement(IOSKeyboard, {
    dark: dark
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 60,
      height: 34,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'flex-end',
      paddingBottom: 8,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 139,
      height: 5,
      borderRadius: 100,
      background: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.25)'
    }
  })));
}

// ─────────────────────────────────────────────────────────────
// Keyboard — iOS 26 liquid glass
// ─────────────────────────────────────────────────────────────
function IOSKeyboard({
  dark = false
}) {
  const glyph = dark ? 'rgba(255,255,255,0.7)' : '#595959';
  const sugg = dark ? 'rgba(255,255,255,0.6)' : '#333';
  const keyBg = dark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.85)';

  // special-key icons
  const icons = {
    shift: /*#__PURE__*/React.createElement("svg", {
      width: "19",
      height: "17",
      viewBox: "0 0 19 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M9.5 1L1 9.5h4.5V16h8V9.5H18L9.5 1z",
      fill: glyph
    })),
    del: /*#__PURE__*/React.createElement("svg", {
      width: "23",
      height: "17",
      viewBox: "0 0 23 17"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M7 1h13a2 2 0 012 2v11a2 2 0 01-2 2H7l-6-7.5L7 1z",
      fill: "none",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M10 5l7 7M17 5l-7 7",
      stroke: glyph,
      strokeWidth: "1.6",
      strokeLinecap: "round"
    })),
    ret: /*#__PURE__*/React.createElement("svg", {
      width: "20",
      height: "14",
      viewBox: "0 0 20 14"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M18 1v6H4m0 0l4-4M4 7l4 4",
      fill: "none",
      stroke: "#fff",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }))
  };
  const key = (content, {
    w,
    flex,
    ret,
    fs = 25,
    k
  } = {}) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      height: 42,
      borderRadius: 8.5,
      flex: flex ? 1 : undefined,
      width: w,
      minWidth: 0,
      background: ret ? '#08f' : keyBg,
      boxShadow: '0 1px 0 rgba(0,0,0,0.075)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '-apple-system, "SF Compact", system-ui',
      fontSize: fs,
      fontWeight: 458,
      color: ret ? '#fff' : glyph
    }
  }, content);
  const row = (keys, pad = 0) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      justifyContent: 'center',
      padding: `0 ${pad}px`
    }
  }, keys.map(l => key(l, {
    flex: true,
    k: l
  })));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 15,
      borderRadius: 27,
      overflow: 'hidden',
      padding: '11px 0 2px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      boxShadow: dark ? '0 -2px 20px rgba(0,0,0,0.09)' : '0 -1px 6px rgba(0,0,0,0.018), 0 -3px 20px rgba(0,0,0,0.012)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      backdropFilter: 'blur(12px) saturate(180%)',
      WebkitBackdropFilter: 'blur(12px) saturate(180%)',
      background: dark ? 'rgba(120,120,128,0.14)' : 'rgba(255,255,255,0.25)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 27,
      boxShadow: dark ? 'inset 1.5px 1.5px 1px rgba(255,255,255,0.15)' : 'inset 1.5px 1.5px 1px rgba(255,255,255,0.7), inset -1px -1px 1px rgba(255,255,255,0.4)',
      border: dark ? '0.5px solid rgba(255,255,255,0.15)' : '0.5px solid rgba(0,0,0,0.06)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'center',
      padding: '8px 22px 13px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, ['"The"', 'the', 'to'].map((w, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1,
      height: 25,
      background: '#ccc',
      opacity: 0.3
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center',
      fontFamily: '-apple-system, system-ui',
      fontSize: 17,
      color: sugg,
      letterSpacing: -0.43,
      lineHeight: '22px'
    }
  }, w)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      padding: '0 6.5px',
      width: '100%',
      boxSizing: 'border-box',
      position: 'relative'
    }
  }, row(['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']), row(['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], 20), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14.25,
      alignItems: 'center'
    }
  }, key(icons.shift, {
    w: 45,
    k: 'shift'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6.5,
      flex: 1
    }
  }, ['z', 'x', 'c', 'v', 'b', 'n', 'm'].map(l => key(l, {
    flex: true,
    k: l
  }))), key(icons.del, {
    w: 45,
    k: 'del'
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center'
    }
  }, key('ABC', {
    w: 92.25,
    fs: 18,
    k: 'abc'
  }), key('', {
    flex: true,
    k: 'space'
  }), key(icons.ret, {
    w: 92.25,
    ret: true,
    k: 'ret'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 56,
      width: '100%',
      position: 'relative'
    }
  }));
}
Object.assign(window, {
  IOSDevice,
  IOSStatusBar,
  IOSNavBar,
  IOSGlassPill,
  IOSList,
  IOSListRow,
  IOSKeyboard
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/ios-frame.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/ops-sections.jsx
try { (() => {
// Operations sections: Action Center, Price Management, Reviews, Referral
// Globals: ActionCenterScreen, PriceManagementScreen, ReviewsScreen, ReferralScreen

// ============================== ACTION CENTER ==============================
const actionItems = [{
  id: "a1",
  group: "urgent",
  ic: "refund",
  col: "rose",
  title: "3 refund requests awaiting approval",
  d: "£86 total across Tables 4, 9, 12. Auto-approves in 22h if untouched.",
  meta: "Finance",
  cta: "Review refunds",
  kind: "finance"
}, {
  id: "a2",
  group: "urgent",
  ic: "trendDn",
  col: "coral",
  title: "\"First Visit 15%\" is under-redeeming",
  d: "11 of 64 redeemed — half your average. Lift the offer or tighten the audience.",
  meta: "Rewards",
  cta: "Open reward",
  kind: "reward"
}, {
  id: "a3",
  group: "urgent",
  ic: "review",
  col: "amber",
  title: "2 reviews need a reply",
  d: "A 3★ and a 4★ from this week are still unanswered. Replies lift re-visit by 1.7×.",
  meta: "Reviews",
  cta: "Reply now",
  kind: "reviews"
}, {
  id: "a4",
  group: "today",
  ic: "alert",
  col: "amber",
  title: "42 regulars haven't returned in 30+ days",
  d: "At-risk segment grew +9 this week. Est. recover £2,080.",
  meta: "Members",
  cta: "Launch winback",
  kind: "winback"
}, {
  id: "a5",
  group: "today",
  ic: "device",
  col: "sky",
  title: "Counter iPad is offline",
  d: "Last seen 3h ago. Table 2–8 QR scans may be failing.",
  meta: "Devices",
  cta: "Troubleshoot",
  kind: "devices"
}, {
  id: "a6",
  group: "today",
  ic: "idcard",
  col: "purple",
  title: "New staff invite pending",
  d: "Henry Pritchard hasn't accepted his invite (sent 2 days ago).",
  meta: "Users",
  cta: "Resend invite",
  kind: "users"
}, {
  id: "a7",
  group: "opp",
  ic: "clock",
  col: "sky",
  title: "Tue–Thu 2–5pm is your quietest window",
  d: "6% booking conversion. An off-peak reward could move 30–60 covers/week.",
  meta: "Rewards",
  cta: "Fill the gap",
  kind: "offpeak"
}, {
  id: "a8",
  group: "opp",
  ic: "medal",
  col: "amber",
  title: "James is 2 tables from a mission reward",
  d: "Your top waiter is close to completing \"Upsell Champion\". A nudge helps.",
  meta: "Waiters",
  cta: "View mission",
  kind: "waiters"
}];
const ActionCenterScreen = ({
  onBack,
  onRoute,
  onPickGoal
}) => {
  const [done, setDone] = React.useState({});
  const groups = [["urgent", "Needs attention now", "attention"], ["today", "Worth a look today", "scheduled"], ["opp", "Opportunities", "live"]];
  const route = it => {
    if (it.kind === "winback" || it.kind === "offpeak") onPickGoal(it.kind);else onRoute(it.kind === "reward" ? "campaigns" : it.kind === "finance" ? "finance" : it.kind === "reviews" ? "reviews" : it.kind === "devices" ? "devices" : it.kind === "users" ? "users" : it.kind === "waiters" ? "waiters" : "home");
  };
  const openCount = actionItems.filter(a => !done[a.id]).length;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Action Center",
    sub: `${openCount} open · everything that needs you`,
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8
    }
  }, [["Urgent", actionItems.filter(a => a.group === "urgent" && !done[a.id]).length, "rose"], ["Today", actionItems.filter(a => a.group === "today" && !done[a.id]).length, "amber"], ["Opportunities", actionItems.filter(a => a.group === "opp" && !done[a.id]).length, "green"]].map(([l, v, col]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card card-pad",
    style: {
      textAlign: "center",
      padding: "12px 6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: `var(--${col})`,
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7 mt-4",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".08em"
    }
  }, l)))), groups.map(([g, label, statusCls]) => {
    const items = actionItems.filter(a => a.group === g && !done[a.id]);
    if (items.length === 0) return null;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: g
    }, /*#__PURE__*/React.createElement("div", {
      className: "sect-head"
    }, /*#__PURE__*/React.createElement("h2", null, label), /*#__PURE__*/React.createElement("span", {
      className: `status ${statusCls}`,
      style: {
        padding: "2px 8px",
        fontSize: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), items.length)), /*#__PURE__*/React.createElement("div", {
      className: "col gap-10"
    }, items.map(it => /*#__PURE__*/React.createElement("div", {
      key: it.id,
      className: "card card-pad"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-12",
      style: {
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: `action-ic ${it.col}`
    }, /*#__PURE__*/React.createElement(Icon, {
      name: it.ic,
      size: 15
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7",
      style: {
        lineHeight: 1.3
      }
    }, it.title), /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted mt-4",
      style: {
        lineHeight: 1.45
      }
    }, it.d), /*#__PURE__*/React.createElement("span", {
      className: "tag mt-8",
      style: {
        fontSize: 10
      }
    }, it.meta))), /*#__PURE__*/React.createElement("div", {
      className: "row gap-8 mt-12"
    }, /*#__PURE__*/React.createElement("button", {
      className: "btn primary sm",
      onClick: () => route(it)
    }, it.cta), /*#__PURE__*/React.createElement("button", {
      className: "btn ghost sm",
      onClick: () => setDone({
        ...done,
        [it.id]: true
      })
    }, "Dismiss"))))));
  }), openCount === 0 && /*#__PURE__*/React.createElement("div", {
    className: "mt-18"
  }, /*#__PURE__*/React.createElement(Empty, {
    ico: "check",
    title: "You're all caught up",
    desc: "No actions need your attention right now. We'll surface new ones here as they come in."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};

// ============================== PRICE MANAGEMENT ==============================
const PriceManagementScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("menu");
  const [editItem, setEditItem] = React.useState(null);
  const [bulkOpen, setBulkOpen] = React.useState(false);
  const [newRuleOpen, setNewRuleOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Price Management",
    sub: "Menu pricing, fees & rules",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["menu", "Menu prices"], ["dynamic", "Dynamic rules"], ["fees", "Fees & charges"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "menu" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-12",
    style: {
      background: "var(--bg-2)",
      borderRadius: 12,
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search 86 menu items",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll"
  }, ["All", "Starters", "Mains", "Desserts", "Drinks", "Wine"].map((c, i) => /*#__PURE__*/React.createElement("button", {
    key: c,
    className: `chip ${i === 0 ? "active" : ""}`
  }, c))), [{
    cat: "Mains",
    items: [{
      n: "Roast venison",
      p: 28,
      was: 26,
      cost: 11,
      on: true
    }, {
      n: "Cod fillet",
      p: 26,
      cost: 9,
      on: true
    }, {
      n: "Wild mushroom pie",
      p: 19,
      cost: 6,
      on: true
    }, {
      n: "Dry-aged ribeye",
      p: 38,
      was: 34,
      cost: 17,
      on: true
    }]
  }, {
    cat: "Desserts",
    items: [{
      n: "Sticky toffee pudding",
      p: 9,
      cost: 2,
      on: true
    }, {
      n: "Cheese board",
      p: 14,
      cost: 6,
      on: false
    }]
  }].map(sec => /*#__PURE__*/React.createElement(React.Fragment, {
    key: sec.cat
  }, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, sec.cat), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, sec.items.length, " items")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, sec.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.n,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none",
      cursor: "pointer"
    },
    onClick: () => setEditItem({
      ...it,
      cat: sec.cat
    })
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, it.n), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center mt-4"
  }, it.was && /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-mute",
    style: {
      textDecoration: "line-through"
    }
  }, "\xA3", it.was), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      color: it.was ? "var(--green)" : "var(--ink)"
    }
  }, "\xA3", it.p), !it.on && /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5,
      background: "var(--bg-2)",
      color: "var(--ink-4)"
    }
  }, "Hidden"))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: e => {
      e.stopPropagation();
      setEditItem({
        ...it,
        cat: sec.cat
      });
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 11
  })), /*#__PURE__*/React.createElement("div", {
    className: `switch ${it.on ? "on" : ""}`,
    style: {
      marginLeft: 8
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setBulkOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "percent",
    size: 13
  }), " Bulk price update")), tab === "dynamic" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "Dynamic pricing")), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Auto-adjust prices by demand, time, or stock."), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "3 rules active \xB7 +\xA31,840 estimated uplift this month.")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Active rules"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11",
    onClick: () => setNewRuleOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " New")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Happy hour −20%",
    d: "Drinks · Mon–Thu 4–6pm",
    ic: "clock",
    col: "sky",
    on: true
  }, {
    n: "Weekend surge +10%",
    d: "All mains · Fri–Sat after 7pm",
    ic: "trendUp",
    col: "amber",
    on: true
  }, {
    n: "Low-stock markup",
    d: "+15% when <5 portions remain",
    ic: "fire",
    col: "coral",
    on: true
  }, {
    n: "Last-table discount",
    d: "−15% on covers booked <2h ahead off-peak",
    ic: "percent",
    col: "green",
    on: false
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${r.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.d))), /*#__PURE__*/React.createElement("div", {
    className: `switch ${r.on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Dynamic prices are shown to diners in real time on the QR menu. Surge rules above +15% can hurt reviews \u2014 test gradually."))), tab === "fees" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Charges shown to diners")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    n: "Service charge",
    v: "12.5%",
    d: "Auto-added, optional to remove",
    on: true
  }, {
    n: "Cover charge",
    v: "£2.00",
    d: "Per guest, dinner only",
    on: false
  }, {
    n: "qlub diner fee",
    v: "£0.99",
    d: "Platform fee on QR payment",
    on: true
  }, {
    n: "Card surcharge",
    v: "0%",
    d: "Absorbed by venue",
    on: false
  }].map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.n,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, f.n), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10
    }
  }, f.v)), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, f.d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${f.on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Tax")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "VAT rate"), /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 16
    }
  }, "20%")), /*#__PURE__*/React.createElement("div", {
    className: "row between center mt-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Prices include VAT"), /*#__PURE__*/React.createElement("div", {
    className: "switch on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), editItem && /*#__PURE__*/React.createElement(EditPriceSheet, {
    item: editItem,
    onClose: () => setEditItem(null)
  }), bulkOpen && /*#__PURE__*/React.createElement(BulkPriceSheet, {
    onClose: () => setBulkOpen(false)
  }), newRuleOpen && /*#__PURE__*/React.createElement(NewDynamicRuleSheet, {
    onClose: () => setNewRuleOpen(false)
  }));
};

// ============================== NEW DYNAMIC RULE ==============================
const NewDynamicRuleSheet = ({
  onClose
}) => {
  const [name, setName] = React.useState("");
  const [trigger, setTrigger] = React.useState("time");
  const [scope, setScope] = React.useState("drinks");
  const [dir, setDir] = React.useState("down");
  const [amount, setAmount] = React.useState(20);
  const triggers = [{
    k: "time",
    l: "Time of day",
    ic: "clock",
    d: "Happy hour, off-peak windows"
  }, {
    k: "demand",
    l: "Demand",
    ic: "trendUp",
    d: "Busy periods, surge pricing"
  }, {
    k: "stock",
    l: "Low stock",
    ic: "fire",
    d: "Mark up scarce items"
  }, {
    k: "weather",
    l: "Weather",
    ic: "globe",
    d: "Rainy-day offers"
  }, {
    k: "booking",
    l: "Last-minute",
    ic: "calendar",
    d: "Fill late availability"
  }];
  const scopes = [["all", "All items"], ["mains", "Mains"], ["drinks", "Drinks"], ["wine", "Wine"], ["desserts", "Desserts"]];
  const valid = name.trim().length > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "New pricing rule",
    sub: "Auto-adjust prices by condition",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Rule name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "e.g. Happy hour \u221220%"
  })), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Trigger"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mb-18"
  }, triggers.map(t => /*#__PURE__*/React.createElement("div", {
    key: t.k,
    className: `radio-card ${trigger === t.k ? "sel" : ""}`,
    style: {
      marginBottom: 0
    },
    onClick: () => setTrigger(t.k)
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-ic action-ic sky"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, t.l), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, t.d)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, trigger === t.k && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  }))))), trigger === "time" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Active window"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, ["Mon–Thu 4–6pm", "Tue–Thu 2–5pm", "Daily 9–11pm", "Weekends"].map((w, i) => /*#__PURE__*/React.createElement("button", {
    key: w,
    className: `chip ${i === 0 ? "active" : ""}`
  }, w)))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Applies to"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, scopes.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${scope === k ? "active" : ""}`,
    onClick: () => setScope(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-12"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${dir === "down" ? "active" : ""}`,
    onClick: () => setDir("down")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendDn",
    size: 11
  }), " Decrease"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${dir === "up" ? "active" : ""}`,
    onClick: () => setDir("up")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 11
  }), " Increase")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 36,
      height: 36
    },
    onClick: () => setAmount(Math.max(5, amount - 5))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 24
    }
  }, amount, "%")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 36,
      height: 36
    },
    onClick: () => setAmount(Math.min(50, amount + 5))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  })))), dir === "up" && amount > 15 && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Surge above +15% can hurt reviews. Diners see live prices on the QR menu."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Create rule")));
};

// ============================== EDIT PRICE ==============================
const EditPriceSheet = ({
  item,
  onClose
}) => {
  const [price, setPrice] = React.useState(item.p);
  const [hasSale, setHasSale] = React.useState(!!item.was);
  const [salePrice, setSalePrice] = React.useState(item.was ? item.p : Math.max(1, Math.round(item.p * 0.85)));
  const [on, setOn] = React.useState(item.on);
  const cost = item.cost || Math.round(item.p * 0.35);
  const effective = hasSale ? salePrice : price;
  const margin = effective > 0 ? Math.round((effective - cost) / effective * 100) : 0;
  const marginCol = margin >= 60 ? "var(--green)" : margin >= 40 ? "var(--amber)" : "var(--coral)";
  const Stepper = ({
    value,
    set,
    step = 1
  }) => /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 38,
      height: 38
    },
    onClick: () => set(Math.max(0, +(value - step).toFixed(2)))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 28
    }
  }, "\xA3", Number(value).toFixed(2))), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 38,
      height: 38
    },
    onClick: () => set(+(value + step).toFixed(2))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  })));
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Edit price",
    sub: `${item.cat} · ${item.n}`,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "menu2",
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, item.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, item.cat))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted fw-7"
  }, on ? "Visible" : "Hidden"), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`,
    onClick: () => setOn(!on)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Menu price"), /*#__PURE__*/React.createElement(Stepper, {
    value: price,
    set: setPrice,
    step: 0.5
  }), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-12",
    style: {
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, [item.p, Math.round(item.p) + 0.95, item.p + 2, item.p + 5].map((v, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: `chip ${price === v ? "active" : ""}`,
    onClick: () => setPrice(v)
  }, "\xA3", v.toFixed(2))))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Add a sale price"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Shows the old price struck through")), /*#__PURE__*/React.createElement("div", {
    className: `switch ${hasSale ? "on" : ""}`,
    onClick: () => setHasSale(!hasSale)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), hasSale && /*#__PURE__*/React.createElement("div", {
    className: "mt-14"
  }, /*#__PURE__*/React.createElement(Stepper, {
    value: salePrice,
    set: setSalePrice,
    step: 0.5
  }), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-8",
    style: {
      textAlign: "center"
    }
  }, Math.round((1 - salePrice / price) * 100), "% off \xB7 was \xA3", price.toFixed(2)))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "var(--bg-2)",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted fw-7"
  }, "Food cost"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "\xA3", cost.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted fw-7"
  }, "Diner pays"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "\xA3", effective.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--line-2)",
      margin: "8px 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Gross margin"), /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 18,
      color: marginCol
    }
  }, margin, "%")), margin < 40 && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-12",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Margin under 40% is thin for this category. Consider \xA3", (cost / 0.45).toFixed(2), "+ to hold 55%.")))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Save price")));
};

// ============================== BULK PRICE UPDATE ==============================
const BulkPriceSheet = ({
  onClose
}) => {
  const [scope, setScope] = React.useState("all");
  const [dir, setDir] = React.useState("up");
  const [mode, setMode] = React.useState("pct"); // pct | flat
  const [amount, setAmount] = React.useState(5);
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet",
    style: {
      maxHeight: "80%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Bulk price update"), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Apply to"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, [["all", "All items"], ["mains", "Mains"], ["drinks", "Drinks"], ["wine", "Wine"], ["desserts", "Desserts"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${scope === k ? "active" : ""}`,
    onClick: () => setScope(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Change"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-14"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${dir === "up" ? "active" : ""}`,
    onClick: () => setDir("up")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 11
  }), " Increase"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${dir === "down" ? "active" : ""}`,
    onClick: () => setDir("down")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendDn",
    size: 11
  }), " Decrease")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-12"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${mode === "pct" ? "active" : ""}`,
    onClick: () => setMode("pct")
  }, "By %"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${mode === "flat" ? "active" : ""}`,
    onClick: () => setMode("flat")
  }, "By \xA3")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 36,
      height: 36
    },
    onClick: () => setAmount(Math.max(0, amount - (mode === "pct" ? 1 : 0.5)))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 24
    }
  }, mode === "pct" ? `${amount}%` : `£${amount.toFixed(2)}`)), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 36,
      height: 36
    },
    onClick: () => setAmount(amount + (mode === "pct" ? 1 : 0.5))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  })))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Preview: a \xA320 main becomes ", /*#__PURE__*/React.createElement("b", null, "\xA3", (dir === "up" ? mode === "pct" ? 20 * (1 + amount / 100) : 20 + amount : mode === "pct" ? 20 * (1 - amount / 100) : 20 - amount).toFixed(2)), ". Rounding to .95 is applied automatically."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Apply to items")));
};

// ============================== REVIEWS ==============================
const ReviewsScreen = ({
  onBack,
  onPickGoal
}) => {
  const [tab, setTab] = React.useState("overall");
  const [replyTo, setReplyTo] = React.useState(null);
  const [repliedIds, setRepliedIds] = React.useState({});
  const dist = [[5, 142], [4, 68], [3, 18], [2, 7], [1, 4]];
  const total = dist.reduce((s, [, n]) => s + n, 0);
  const reviews = [{
    n: "Eleanor Whitcombe",
    stars: 5,
    when: "2d ago",
    txt: "Quiet corner, beautiful venison tartare. Service was warm without being intrusive.",
    waiter: "James H.",
    replied: true
  }, {
    n: "Thomas Ashby",
    stars: 3,
    when: "3d ago",
    txt: "Food was good but we waited 25 minutes for mains on a quiet Tuesday.",
    waiter: "Charlotte B.",
    replied: false
  }, {
    n: "Olivia Hartwell",
    stars: 4,
    when: "5d ago",
    txt: "Lovely spot. Wine list could be broader but mains were excellent.",
    waiter: "James H.",
    replied: false
  }, {
    n: "Henry Pritchard",
    stars: 5,
    when: "1w ago",
    txt: "Best Sunday roast in Soho. Will be back with the family.",
    waiter: "Isabella F.",
    replied: true
  }];
  const waiters = [{
    n: "James Holloway",
    avg: 4.8,
    count: 64,
    color: "coral"
  }, {
    n: "Isabella Fairfax",
    avg: 4.7,
    count: 48,
    color: "amber"
  }, {
    n: "Charlotte Bramley",
    avg: 4.4,
    count: 39,
    color: "green"
  }, {
    n: "Henry Pritchard",
    avg: 4.1,
    count: 22,
    color: "sky"
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Reviews",
    sub: "Last 30 days",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "external",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["overall", "Overall"], ["waiter", "By waiter"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "overall" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-18 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 40,
      fontWeight: 600,
      lineHeight: 1
    }
  }, "4.4"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-2 center mt-6",
    style: {
      justifyContent: "center"
    }
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Icon, {
    key: s,
    name: "review",
    size: 12,
    style: {
      color: s <= 4 ? "#e4b769" : "rgba(255,255,255,.3)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-6",
    style: {
      opacity: .75
    }
  }, total, " reviews")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, dist.map(([star, n]) => /*#__PURE__*/React.createElement("div", {
    key: star,
    className: "row gap-8 center mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-10",
    style: {
      opacity: .8,
      width: 8
    }
  }, star), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 6,
      borderRadius: 9999,
      background: "rgba(255,255,255,.18)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: n / total * 100 + "%",
      height: "100%",
      background: "#e4b769",
      borderRadius: 9999
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-10",
    style: {
      opacity: .7,
      width: 22,
      textAlign: "right"
    }
  }, n)))))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Boost reviews"), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7 mt-4"
  }, "Reward verified reviews to lift your rating")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickGoal("reviews")
  }, "Set up"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Recent"), /*#__PURE__*/React.createElement("span", {
    className: "status attention",
    style: {
      padding: "2px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), reviews.filter((r, i) => !r.replied && !repliedIds[i]).length, " need reply")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, reviews.map((r, i) => {
    const isReplied = r.replied || repliedIds[i];
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "card card-pad"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row between center mb-8"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-10 center"
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: r.n,
      color: ["coral", "sky", "amber", "green"][i % 4]
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7"
    }, r.n), /*#__PURE__*/React.createElement("div", {
      className: "row gap-2 center mt-4"
    }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Icon, {
      key: s,
      name: "review",
      size: 11,
      style: {
        color: s <= r.stars ? "var(--amber)" : "var(--line-2)"
      }
    }))))), /*#__PURE__*/React.createElement("span", {
      className: "f-11 text-muted"
    }, r.when)), /*#__PURE__*/React.createElement("p", {
      className: "f-12",
      style: {
        lineHeight: 1.5,
        color: "var(--ink-2)"
      }
    }, "\"", r.txt, "\""), isReplied && repliedIds[i] && /*#__PURE__*/React.createElement("div", {
      className: "mt-10",
      style: {
        padding: "10px 12px",
        background: "var(--bg-2)",
        borderRadius: 10,
        borderLeft: "3px solid var(--primary)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-10 fw-7 mb-4",
      style: {
        color: "var(--primary)",
        textTransform: "uppercase",
        letterSpacing: ".08em"
      }
    }, "The Albion replied"), /*#__PURE__*/React.createElement("div", {
      className: "f-12",
      style: {
        lineHeight: 1.45,
        color: "var(--ink-2)"
      }
    }, repliedIds[i])), /*#__PURE__*/React.createElement("div", {
      className: "row between center mt-10"
    }, /*#__PURE__*/React.createElement("span", {
      className: "tag",
      style: {
        fontSize: 10
      }
    }, "Served by ", r.waiter), isReplied ? /*#__PURE__*/React.createElement("span", {
      className: "status live",
      style: {
        padding: "2px 8px",
        fontSize: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "dot"
    }), "Replied") : /*#__PURE__*/React.createElement("button", {
      className: "btn primary sm",
      onClick: () => setReplyTo({
        ...r,
        idx: i
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chat",
      size: 11
    }), " Reply")));
  }))), tab === "waiter" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Ratings by waiter"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "avg of last 30d")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, waiters.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: w.n,
    color: w.color
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, w.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, w.count, " reviews"))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 18
    }
  }, w.avg), /*#__PURE__*/React.createElement(Icon, {
    name: "review",
    size: 14,
    style: {
      color: "var(--amber)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "progress amber mt-10",
    style: {
      height: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: w.avg / 5 * 100 + "%"
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Waiter reviews feed the ", /*#__PURE__*/React.createElement("b", null, "Service"), " missions \u2014 top-rated servers earn bonus points automatically."))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), replyTo && /*#__PURE__*/React.createElement(ReplyReviewSheet, {
    review: replyTo,
    onClose: () => setReplyTo(null),
    onSend: text => {
      setRepliedIds({
        ...repliedIds,
        [replyTo.idx]: text
      });
      setReplyTo(null);
    }
  }));
};

// ============================== REPLY TO REVIEW ==============================
const replyTemplates = {
  high: ["Thank you so much, {name} — we're thrilled you enjoyed it. We can't wait to welcome you back to The Albion.", "What a lovely note, {name}. {waiter} will be delighted to hear this. See you again soon!"],
  mid: ["Thank you for the honest feedback, {name}. We're glad you enjoyed the food and we're already looking at the wait times you mentioned.", "We appreciate you taking the time, {name}. We'd love another chance to get it just right — please ask for the manager next visit."],
  low: ["We're sorry this fell short, {name}. That's not the experience we want — please email eleanor@thealbion.co.uk so we can make it right.", "Thank you for letting us know, {name}. We take this seriously and would like to put things right — we'll be in touch."]
};
const ReplyReviewSheet = ({
  review,
  onClose,
  onSend
}) => {
  const band = review.stars >= 4 ? "high" : review.stars === 3 ? "mid" : "low";
  const fill = t => t.replace("{name}", review.n.split(" ")[0]).replace("{waiter}", review.waiter);
  const [text, setText] = React.useState("");
  const [aiBusy, setAiBusy] = React.useState(false);
  const useTemplate = t => setText(fill(t));
  const aiDraft = () => {
    setAiBusy(true);
    setTimeout(() => {
      setText(fill(replyTemplates[band][0]));
      setAiBusy(false);
    }, 700);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Reply to review",
    sub: `${review.n} · ${review.stars}★`,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: review.n,
    color: "coral"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, review.n), /*#__PURE__*/React.createElement("div", {
    className: "row gap-2 center mt-4"
  }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Icon, {
    key: s,
    name: "review",
    size: 11,
    style: {
      color: s <= review.stars ? "var(--amber)" : "var(--line-2)"
    }
  }))))), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, review.when)), /*#__PURE__*/React.createElement("p", {
    className: "f-12",
    style: {
      lineHeight: 1.5,
      color: "var(--ink-2)"
    }
  }, "\"", review.txt, "\""), /*#__PURE__*/React.createElement("span", {
    className: "tag mt-8",
    style: {
      fontSize: 10
    }
  }, "Served by ", review.waiter)), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14",
    style: {
      background: "linear-gradient(120deg,#1b1a1f,#3f1e95,#6f3ae8)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 11,
      background: "rgba(255,255,255,.16)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Draft with AI"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .78
    }
  }, band === "low" ? "Calm, make-it-right tone" : band === "mid" ? "Warm, acknowledge feedback" : "Warm thank-you"))), /*#__PURE__*/React.createElement("button", {
    className: "btn sm",
    style: {
      background: "rgba(255,255,255,.18)",
      color: "#fff"
    },
    onClick: aiDraft
  }, aiBusy ? "Writing…" : "Draft"))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Quick replies"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mb-14"
  }, replyTemplates[band].map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    style: {
      cursor: "pointer",
      padding: "10px 12px"
    },
    onClick: () => useTemplate(t)
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted",
    style: {
      lineHeight: 1.45
    }
  }, fill(t))))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Your reply ", /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, text.length, "/350 \xB7 public")), /*#__PURE__*/React.createElement("textarea", {
    className: "textarea",
    value: text,
    maxLength: 350,
    onChange: e => setText(e.target.value),
    placeholder: "Write a reply\u2026",
    style: {
      minHeight: 110
    }
  }), band === "low" && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-12"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "For low ratings, reply publicly but move the detail to private contact. Avoid getting defensive \u2014 future diners read this."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !text.trim(),
    onClick: () => onSend(text.trim())
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 13
  }), " Post reply")));
};

// ============================== REFERRAL ==============================
const ReferralScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("diner");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Referral",
    sub: "Grow by word of mouth",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["diner", "Diner referrals"], ["staff", "Staff referrals"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "This month"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1
    }
  }, tab === "diner" ? "84 new diners from referrals" : "6 staff hires from referrals"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-6",
    style: {
      opacity: .78
    }
  }, tab === "diner" ? "£3,180 attributed revenue · £8 avg reward cost" : "£2,400 paid in staff referral bonuses"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      marginTop: 14
    }
  }, (tab === "diner" ? [["Sent", "412"], ["Joined", "84"], ["Rate", "20%"]] : [["Invites", "18"], ["Hired", "6"], ["Rate", "33%"]]).map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,.10)",
      borderRadius: 10,
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 16,
      fontWeight: 600
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10",
    style: {
      opacity: .78,
      marginTop: 2,
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, l))))), tab === "diner" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Referral offer"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11"
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Give \xA38, get \xA38"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Friend gets \xA38 off first visit \xB7 referrer gets \xA38 credit once they pay")), /*#__PURE__*/React.createElement("div", {
    className: "switch on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Share link")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center",
    style: {
      background: "var(--bg-2)",
      borderRadius: 10,
      padding: "10px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "link",
    size: 14,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono f-12",
    style: {
      flex: 1,
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, "qlub.io/albion/r/eleanor"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 11
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-10"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn primary block"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "share",
    size: 12
  }), " Share"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "qr",
    size: 12
  }), " QR code"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Top referrers")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    n: "Eleanor Whitcombe",
    c: 12,
    col: "purple"
  }, {
    n: "Charles Pemberton",
    c: 8,
    col: "coral"
  }, {
    n: "Olivia Hartwell",
    c: 6,
    col: "green"
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: r.n,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      textAlign: "center"
    },
    className: "serif fw-7 text-muted"
  }, i + 1), /*#__PURE__*/React.createElement(Avatar, {
    name: r.n,
    color: r.col
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.c, " friends joined")), /*#__PURE__*/React.createElement("span", {
    className: "member-spend",
    style: {
      fontSize: 14
    }
  }, "\xA3", r.c * 8))))), tab === "staff" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Staff referral bonus"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11"
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic green"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "idcard",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "\xA3400 per successful hire"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Paid after the new hire completes 90 days")), /*#__PURE__*/React.createElement("div", {
    className: "switch on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Open referrals")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    ref: "James Holloway",
    cand: "Sophie Atkinson",
    role: "Front of House",
    status: "In trial",
    cls: "scheduled"
  }, {
    ref: "Thomas Ashby",
    cand: "Marcus Hellberg",
    role: "Commis Chef",
    status: "Interviewing",
    cls: "draft"
  }, {
    ref: "Isabella Fairfax",
    cand: "Beatrice Mitford",
    role: "Reservations",
    status: "Hired · day 64",
    cls: "live"
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.cand), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.role, " \xB7 referred by ", r.ref)), /*#__PURE__*/React.createElement("span", {
    className: `status ${r.cls}`,
    style: {
      padding: "2px 8px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), r.status))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};
Object.assign(window, {
  ActionCenterScreen,
  PriceManagementScreen,
  ReviewsScreen,
  ReferralScreen,
  EditPriceSheet,
  BulkPriceSheet,
  ReplyReviewSheet,
  NewDynamicRuleSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/ops-sections.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/pulse.jsx
try { (() => {
// Pulse — live in-restaurant guest feed for staff
// Globals: PulseScreen

const liveTables = [{
  id: "t12",
  table: "Table 12",
  seats: 2,
  arrivedMin: 4,
  state: "seated",
  // seated | ordering | eating | paying
  member: {
    n: "Eleanor Whitcombe",
    color: "purple",
    tier: "Gold",
    visits: 24,
    ltv: "£4,180",
    lastVisit: "Yesterday",
    seg: "Loyal regular",
    reviewer: true
  },
  value: "vip",
  // vip | birthday | first | atrisk | reviewer | regular | walkin
  signals: ["8th visit this month", "Loves venison tartare · corner banquette", "Books on Fridays · always on time"],
  actions: [{
    ic: "hi",
    l: "Greet by name",
    d: "Ms. Whitcombe · she's a Gold member"
  }, {
    ic: "gift",
    l: "Send chef's amuse",
    d: "Complimentary — Gold tier perk"
  }, {
    ic: "sparkles",
    l: "Mention Friday booking is held",
    d: "Pre-reserved corner banquette 8pm"
  }],
  aiNote: "Top 1% by spend. A small chef's touch increases her review rate 70%."
}, {
  id: "t04",
  table: "Table 4 — Window",
  seats: 4,
  arrivedMin: 11,
  state: "ordering",
  member: {
    n: "Charlotte Bramley",
    color: "amber",
    tier: "Silver",
    visits: 5,
    ltv: "£920",
    lastVisit: "6 days ago",
    seg: "Review advocate",
    reviewer: true,
    reviews: 2
  },
  value: "reviewer",
  signals: ["Posted 2× 5★ reviews", "Vegetarian · no dairy", "Avg party of 3"],
  actions: [{
    ic: "hi",
    l: "Acknowledge her last review",
    d: "\"Quiet corner, beautiful venison tartare.\""
  }, {
    ic: "gift",
    l: "Offer dessert on the house",
    d: "Vegan options on tonight's menu"
  }],
  aiNote: "Review advocates bring 2.3× more first-timers. Make her feel seen."
}, {
  id: "t07",
  table: "Table 7",
  seats: 2,
  arrivedMin: 1,
  state: "seated",
  member: {
    n: "Thomas Ashby",
    color: "coral",
    tier: "Silver",
    visits: 8,
    ltv: "£1,420",
    lastVisit: "38 days ago",
    seg: "At-risk",
    reviewer: false
  },
  value: "atrisk",
  signals: ["Hasn't been in 38 days", "Used to come every other week", "Likely tried a competitor"],
  actions: [{
    ic: "hi",
    l: "Welcome him back warmly",
    d: "\"Good to see you again, Mr. Ashby.\""
  }, {
    ic: "gift",
    l: "Apply silent 15% courtesy",
    d: "Don't mention — surprise at bill"
  }, {
    ic: "chat",
    l: "Ask what brought him back",
    d: "Useful signal for the team"
  }],
  aiNote: "At-risk recovery moment. Don't sell — re-establish the relationship."
}, {
  id: "t02",
  table: "Table 2 — Counter",
  seats: 1,
  arrivedMin: 18,
  state: "eating",
  member: {
    n: "Sophie Atkinson",
    color: "green",
    tier: "Bronze",
    visits: 1,
    ltv: "£62",
    lastVisit: "First visit",
    seg: "First-timer",
    reviewer: false
  },
  value: "first",
  signals: ["First visit — found you via qlub+", "Joined the club at the door", "Birthday next month"],
  actions: [{
    ic: "hi",
    l: "Introduce the chef briefly",
    d: "First-visit warmth ≫ a discount"
  }, {
    ic: "gift",
    l: "Send a small umami bite",
    d: "Welcome treat — 60 sec prep"
  }, {
    ic: "camera",
    l: "Offer to take a photo",
    d: "Low ask · high memorability"
  }],
  aiNote: "First visits decide repeat. Aim for one memorable moment, not many."
}, {
  id: "t09",
  table: "Table 9",
  seats: 5,
  arrivedMin: 34,
  state: "paying",
  member: {
    n: "Charles Pemberton",
    color: "green",
    tier: "Gold",
    visits: 18,
    ltv: "£3,140",
    lastVisit: "1 week ago",
    seg: "High-value",
    reviewer: false
  },
  value: "vip",
  signals: ["Tonight's bill: £820 (party of 5)", "Pays with corporate card · usually books for clients", "Silver → Gold last month"],
  actions: [{
    ic: "sparkBolt",
    l: "Walk the bill over personally",
    d: "Don't let him line up at the QR"
  }, {
    ic: "gift",
    l: "Print signed thank-you card",
    d: "By the chef · for the table"
  }, {
    ic: "club",
    l: "Mention his new Gold benefits",
    d: "Private booking 48h ahead"
  }],
  aiNote: "Hosts client dinners here. Every visit is a referral opportunity."
}];
const stateMeta = {
  seated: {
    l: "Just seated",
    c: "green"
  },
  ordering: {
    l: "Ordering",
    c: "sky"
  },
  eating: {
    l: "Eating",
    c: "amber"
  },
  paying: {
    l: "Paying",
    c: "purple"
  }
};
const valueMeta = {
  vip: {
    l: "VIP regular",
    ic: "sparkBolt",
    col: "purple",
    bg: "linear-gradient(135deg,#6f3ae8 0%,#9461f0 100%)",
    fg: "#fff"
  },
  birthday: {
    l: "Birthday week",
    ic: "gift",
    col: "coral",
    bg: "linear-gradient(135deg,#de7a38 0%,#e89c66 100%)",
    fg: "#fff"
  },
  first: {
    l: "First visit",
    ic: "sparkles",
    col: "green",
    bg: "linear-gradient(135deg,#1f8a5b 0%,#3eb47e 100%)",
    fg: "#fff"
  },
  atrisk: {
    l: "Winback moment",
    ic: "sunrise",
    col: "coral",
    bg: "linear-gradient(135deg,#c64a5b 0%,#e0747f 100%)",
    fg: "#fff"
  },
  reviewer: {
    l: "Review advocate",
    ic: "review",
    col: "amber",
    bg: "linear-gradient(135deg,#d79b3d 0%,#e4b769 100%)",
    fg: "#fff"
  },
  regular: {
    l: "Regular",
    ic: "users",
    col: "sky",
    bg: "linear-gradient(135deg,#3c6fb1 0%,#6892c8 100%)",
    fg: "#fff"
  }
};
const PulseScreen = ({
  onOpenMember,
  onBack
}) => {
  const [filter, setFilter] = React.useState("all");
  const [toast, setToast] = React.useState(null);
  const [acked, setAcked] = React.useState({}); // tableId -> [actionIdx]
  const [now, setNow] = React.useState(0);
  React.useEffect(() => {
    // simulate a new arrival toast 1.5s in
    const t = setTimeout(() => {
      setToast({
        n: "Eleanor Whitcombe",
        tier: "Gold",
        table: "Table 12",
        value: "vip"
      });
      setTimeout(() => setToast(null), 6000);
    }, 1500);
    return () => clearTimeout(t);
  }, []);
  React.useEffect(() => {
    const id = setInterval(() => setNow(n => n + 1), 30000);
    return () => clearInterval(id);
  }, []);
  const filters = [["all", "All in", liveTables.length], ["vip", "VIPs", liveTables.filter(t => t.value === "vip").length], ["first", "First-timers", liveTables.filter(t => t.value === "first").length], ["atrisk", "At-risk", liveTables.filter(t => t.value === "atrisk").length], ["reviewer", "Reviewers", liveTables.filter(t => t.value === "reviewer").length]];
  let list = liveTables;
  if (filter !== "all") list = list.filter(t => t.value === filter);
  const ackAction = (tid, idx) => {
    const cur = acked[tid] || [];
    setAcked({
      ...acked,
      [tid]: [...cur, idx]
    });
  };
  const stats = {
    inHouse: liveTables.length,
    vips: liveTables.filter(t => t.value === "vip").length,
    firstTimers: liveTables.filter(t => t.value === "first").length,
    actions: liveTables.reduce((s, t) => s + (t.actions.length - (acked[t.id]?.length || 0)), 0)
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Pulse",
    onBack: onBack,
    sub: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: "50%",
        background: "var(--green)",
        boxShadow: "0 0 0 3px rgba(31,138,91,.22)",
        animation: "livePulse 1.4s ease-in-out infinite"
      }
    }), "Live \xB7 in-restaurant guests")),
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 16px 10px",
      background: "#fff",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8
    }
  }, [["In house", stats.inHouse, "users", "purple"], ["VIPs tonight", stats.vips, "sparkBolt", "amber"], ["First-timers", stats.firstTimers, "sparkles", "green"], ["Open actions", stats.actions, "lightning", "coral"]].map(([l, v, ic, col]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      textAlign: "center",
      padding: "8px 4px",
      borderRadius: 10,
      background: "var(--bg-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: `var(--${col === "purple" ? "primary-50" : col + "-50"})`,
      color: `var(--${col === "purple" ? "primary" : col})`,
      width: 26,
      height: 26,
      borderRadius: 8,
      margin: "0 auto 4px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 12
  })), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7",
    style: {
      marginTop: 2
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, filters.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${filter === k ? "active" : ""}`,
    onClick: () => setFilter(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, list.length === 0 ? /*#__PURE__*/React.createElement(Empty, {
    ico: "users",
    title: "Nobody in right now",
    desc: "When a club member walks in, they'll appear here with personalised actions for the team."
  }) : /*#__PURE__*/React.createElement("div", {
    className: "col gap-12"
  }, list.map(t => /*#__PURE__*/React.createElement(PulseCard, {
    key: t.id,
    t: t,
    onOpenMember: () => onOpenMember(t.member.n),
    onAck: i => ackAction(t.id, i),
    acked: acked[t.id] || []
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mb-8"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 14
  }), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "How Pulse works")), /*#__PURE__*/React.createElement("p", {
    className: "f-12",
    style: {
      opacity: .85,
      lineHeight: 1.5
    }
  }, "Pulse identifies club members the moment they sit, check in via QR, or pay. Staff get one small action they can take to make the visit feel personal \u2014 without surfacing too much."))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 12,
      right: 12,
      top: 14,
      zIndex: 80,
      background: "#1b1a1f",
      color: "#fff",
      borderRadius: 16,
      padding: "12px 14px",
      boxShadow: "0 10px 30px rgba(0,0,0,.3)",
      display: "flex",
      alignItems: "center",
      gap: 12,
      animation: "slideToast .35s cubic-bezier(.2,.7,.2,1)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 11,
      background: valueMeta[toast.value].bg,
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: valueMeta[toast.value].ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, toast.n, " just sat down"), /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .7
    }
  }, toast.tier, " tier \xB7 ", toast.table, " \xB7 ", valueMeta[toast.value].l)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setToast(null),
    style: {
      background: "rgba(255,255,255,.16)",
      borderRadius: 9999,
      padding: "5px 11px",
      fontSize: 11,
      fontWeight: 700,
      color: "#fff"
    }
  }, "View")));
};
const PulseCard = ({
  t,
  onOpenMember,
  onAck,
  acked
}) => {
  const sm = stateMeta[t.state];
  const vm = valueMeta[t.value];
  const acks = acked || [];
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: vm.bg,
      color: vm.fg,
      padding: "12px 14px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: vm.ic,
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".14em"
    }
  }, vm.l)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      fontSize: 10.5,
      fontWeight: 700,
      padding: "3px 9px",
      borderRadius: 9999,
      background: "rgba(255,255,255,.16)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: sm.c === "green" ? "#7ee8a0" : "#fff"
    }
  }), sm.l))), /*#__PURE__*/React.createElement("div", {
    className: "card-pad",
    style: {
      paddingBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: t.member.n,
    color: t.member.color,
    lg: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.15
    }
  }, t.member.n), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-4",
    style: {
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      padding: "2px 8px",
      fontSize: 10.5,
      background: t.member.tier === "Gold" ? "var(--amber-50)" : t.member.tier === "Silver" ? "var(--bg-2)" : "var(--coral-50)",
      color: t.member.tier === "Gold" ? "var(--amber)" : t.member.tier === "Silver" ? "var(--ink-3)" : "var(--coral)"
    }
  }, t.member.tier, " tier"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, t.member.visits, " visits \xB7 ", t.member.ltv, " LTV")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-mute"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "table",
    size: 10
  }), " ", t.table, " \xB7 ", t.seats, " ", t.seats === 1 ? "seat" : "seats"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-mute"
  }, "\xB7 ", t.arrivedMin, "m ago"))), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 30,
      height: 30
    },
    onClick: onOpenMember
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 14px 12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, t.signals.map((s, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "tag",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)"
    }
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 14px 12px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "alert info",
    style: {
      margin: 0,
      fontSize: 11.5,
      padding: "10px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", {
    style: {
      fontWeight: 700
    }
  }, "AI note."), " ", t.aiNote))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 14px 14px",
      borderTop: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mt-10 mb-8"
  }, "Suggested for staff"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, t.actions.map((a, i) => {
    const done = acks.includes(i);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "row center gap-12",
      style: {
        padding: "10px 12px",
        borderRadius: 12,
        background: done ? "var(--green-50)" : "var(--bg-2)",
        opacity: done ? .8 : 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic",
      style: {
        width: 30,
        height: 30,
        borderRadius: 9,
        background: done ? "var(--green)" : "#fff",
        color: done ? "#fff" : "var(--primary)",
        boxShadow: done ? "none" : "0 1px 2px rgba(20,18,12,.06)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: done ? "check" : a.ic,
      size: 13
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7",
      style: {
        textDecoration: done ? "line-through" : "none",
        textDecorationColor: "rgba(0,0,0,.3)"
      }
    }, a.l), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-4"
    }, a.d)), !done && /*#__PURE__*/React.createElement("button", {
      className: "btn sm",
      style: {
        background: "#fff",
        color: "var(--ink)",
        padding: "6px 11px"
      },
      onClick: () => onAck(i)
    }, "Done"));
  }))));
};
window.PulseScreen = PulseScreen;
window.PulseCard = PulseCard;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/pulse.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/restaurant-screens.jsx
try { (() => {
// Restaurant screens: Settings, Pay-at-table, Channels, Help (trimmed)
// Globals: SettingsScreen, PayAtTableScreen, ChannelsScreen, HelpScreen

// ============================== SETTINGS ==============================
const SettingsScreen = ({
  onBack
}) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
  title: "Settings",
  sub: "Restaurant \xB7 The Albion",
  onBack: onBack
}), /*#__PURE__*/React.createElement("div", {
  className: "scroll"
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-12"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    width: 60,
    height: 60,
    borderRadius: 18,
    background: "linear-gradient(135deg,#7c4cf0,#4e22a6)",
    color: "#fff",
    display: "grid",
    placeItems: "center",
    fontWeight: 800,
    fontSize: 20,
    flexShrink: 0
  }
}, "TA"), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 19,
    fontWeight: 600,
    letterSpacing: "-0.015em"
  }
}, "The Albion"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-4"
}, "Modern British \xB7 Soho"), /*#__PURE__*/React.createElement("div", {
  className: "row gap-6 mt-8"
}, /*#__PURE__*/React.createElement("span", {
  className: "status live",
  style: {
    padding: "2px 8px",
    fontSize: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), "Open now"), /*#__PURE__*/React.createElement("span", {
  className: "tag",
  style: {
    fontSize: 10.5
  }
}, "\xA3\xA3\xA3"))), /*#__PURE__*/React.createElement("button", {
  className: "icon-btn"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "edit",
  size: 14
})))), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Opening hours"), /*#__PURE__*/React.createElement("span", {
  className: "link f-11"
}, "Edit")), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, [["Mon – Thu", "12:00 – 23:00"], ["Fri – Sat", "12:00 – 00:00"], ["Sunday", "11:00 – 22:00"]].map(([d, h], i) => /*#__PURE__*/React.createElement("div", {
  key: d,
  className: "card-row",
  style: {
    borderTop: i ? "1px solid var(--line)" : "none"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7",
  style: {
    width: 90
  }
}, d), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  },
  className: "f-12 text-muted"
}, h), /*#__PURE__*/React.createElement("div", {
  className: "switch on"
}, /*#__PURE__*/React.createElement("div", {
  className: "thumb"
}))))), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Locations"), /*#__PURE__*/React.createElement("span", {
  className: "link f-11"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "plus",
  size: 11
}), " Add")), /*#__PURE__*/React.createElement("div", {
  className: "col gap-10"
}, [{
  n: "The Albion — Soho",
  addr: "42 Lexington Street, W1F 0LR",
  main: true,
  status: "Open"
}, {
  n: "The Albion — Marylebone",
  addr: "18 Crawford Street, W1H 1BS",
  main: false,
  status: "Open"
}].map((b, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-10 center",
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "action-ic purple"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "store",
  size: 14
})), /*#__PURE__*/React.createElement("div", {
  style: {
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-6 center"
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, b.n), b.main && /*#__PURE__*/React.createElement("span", {
  className: "tag",
  style: {
    fontSize: 10
  }
}, "Main")), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, b.addr))), /*#__PURE__*/React.createElement("span", {
  className: "status live",
  style: {
    padding: "2px 8px",
    fontSize: 10
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), b.status))))), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Team"), /*#__PURE__*/React.createElement("span", {
  className: "link f-11"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "plus",
  size: 11
}), " Invite")), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, [{
  n: "Eleanor Whitfield",
  r: "Owner",
  c: "purple"
}, {
  n: "James Holloway",
  r: "General Manager",
  c: "coral"
}, {
  n: "Thomas Ashby",
  r: "Head Chef",
  c: "green"
}].map((p, i) => /*#__PURE__*/React.createElement("div", {
  key: p.n,
  className: "card-row",
  style: {
    borderTop: i ? "1px solid var(--line)" : "none"
  }
}, /*#__PURE__*/React.createElement(Avatar, {
  name: p.n,
  color: p.c
}), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, p.n), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, p.r)), /*#__PURE__*/React.createElement("button", {
  className: "icon-btn",
  style: {
    width: 28,
    height: 28,
    borderRadius: 8
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: "more",
  size: 12
}))))), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Billing")), /*#__PURE__*/React.createElement("div", {
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow purple"
}, "Plan"), /*#__PURE__*/React.createElement("div", {
  className: "serif mt-4",
  style: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-0.02em"
  }
}, "Growth \xB7 \xA389/month"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 text-muted mt-4"
}, "+ 1.2% of qlub-attributed GMV")), /*#__PURE__*/React.createElement("span", {
  className: "status live",
  style: {
    padding: "3px 9px",
    fontSize: 11
  }
}, /*#__PURE__*/React.createElement("span", {
  className: "dot"
}), "Active")), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost block mt-14"
}, "Manage billing")), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Account")), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, [{
  ic: "phone",
  t: "Notifications",
  d: "Push, email & SMS"
}, {
  ic: "lock",
  t: "Privacy & data",
  d: "Member data & exports"
}, {
  ic: "logout",
  t: "Sign out",
  d: ""
}].map((it, i) => /*#__PURE__*/React.createElement("div", {
  key: it.t,
  className: "card-row",
  style: {
    borderTop: i ? "1px solid var(--line)" : "none"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "action-ic",
  style: {
    background: "var(--bg-2)",
    color: "var(--ink-2)"
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: it.ic,
  size: 13
})), /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, it.t), it.d && /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, it.d)), /*#__PURE__*/React.createElement(Icon, {
  name: "chevR",
  size: 13,
  className: "text-mute"
})))), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 14
  }
})));

// ============================== PAY-AT-TABLE ==============================
const PayAtTableScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("overview");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Pay at Table",
    sub: "QR ordering & tableside payments",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["overview", "Overview"], ["tables", "Tables"], ["posters", "QR posters"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "overview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "Tonight"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1
    }
  }, "\xA33,820 paid via QR \xB7 47 bills"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-6",
    style: {
      opacity: .78
    }
  }, "78% of all bills \xB7 avg 12s to pay"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      marginTop: 14
    }
  }, [["Avg bill", "£81"], ["Avg tip", "11.4%"], ["Splits", "18"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,.10)",
      borderRadius: 10,
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 16,
      fontWeight: 600
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10",
    style: {
      opacity: .78,
      marginTop: 2,
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Features")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["QR pay-at-table", "Diners scan and pay in 12s", true, "qr", "purple"], ["Split the bill", "By items or equal share", true, "share", "sky"], ["Tip after payment", "Better tipping", true, "gift", "coral"], ["Auto-join club", "Soft-prompt after a paid bill", true, "club", "amber"]].map(([t, d, on, ic, col], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Master QR")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 130,
      height: 130,
      margin: "4px auto 12px",
      background: "#fff",
      border: "1px solid var(--line)",
      borderRadius: 14,
      padding: 12,
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(QrSquare, null)), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "albion.qlub.io/soho"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-12",
    style: {
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 11
  }), " Print"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "copy",
    size: 11
  }), " Copy link")))), tab === "tables" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-14"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Floor map"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.015em"
    }
  }, "48 covers \xB7 18 tables")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8,
      marginBottom: 14
    }
  }, [{
    n: "1",
    seats: 2,
    state: "paid"
  }, {
    n: "2",
    seats: 2,
    state: "empty"
  }, {
    n: "3",
    seats: 4,
    state: "eating"
  }, {
    n: "4",
    seats: 4,
    state: "ordering"
  }, {
    n: "5",
    seats: 2,
    state: "paid"
  }, {
    n: "6",
    seats: 6,
    state: "eating"
  }, {
    n: "7",
    seats: 2,
    state: "empty"
  }, {
    n: "8",
    seats: 4,
    state: "ordering"
  }, {
    n: "9",
    seats: 5,
    state: "paying"
  }, {
    n: "10",
    seats: 2,
    state: "empty"
  }, {
    n: "11",
    seats: 2,
    state: "eating"
  }, {
    n: "12",
    seats: 2,
    state: "seated"
  }].map(t => {
    const m = {
      empty: ["#fff", "var(--line)", "var(--ink-4)"],
      seated: ["var(--green-50)", "#b7e1c8", "var(--green)"],
      ordering: ["var(--sky-50)", "#bfd4ec", "var(--sky)"],
      eating: ["var(--amber-50)", "#ecd99a", "var(--amber)"],
      paying: ["var(--primary-50)", "#d8c4fa", "var(--primary)"],
      paid: ["var(--bg-2)", "var(--line)", "var(--ink-3)"]
    };
    const [bg, br, fg] = m[t.state];
    return /*#__PURE__*/React.createElement("div", {
      key: t.n,
      style: {
        background: bg,
        border: `1px solid ${br}`,
        borderRadius: 10,
        padding: "10px 6px",
        textAlign: "center",
        color: fg
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "serif fw-7",
      style: {
        fontSize: 15
      }
    }, t.n), /*#__PURE__*/React.createElement("div", {
      className: "f-10 fw-7 mt-4",
      style: {
        opacity: .8
      }
    }, t.seats, " ", t.seats === 1 ? "seat" : "seats"));
  })), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      flexWrap: "wrap"
    }
  }, [["#fff", "var(--line)", "Empty"], ["var(--green-50)", "#b7e1c8", "Seated"], ["var(--sky-50)", "#bfd4ec", "Ordering"], ["var(--amber-50)", "#ecd99a", "Eating"], ["var(--primary-50)", "#d8c4fa", "Paying"], ["var(--bg-2)", "var(--line)", "Paid"]].map(([bg, br, l]) => /*#__PURE__*/React.createElement("span", {
    key: l,
    className: "row gap-6 center",
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: "var(--ink-3)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: 3,
      background: bg,
      border: `1px solid ${br}`
    }
  }), l)))), tab === "posters" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-8"
  }, "Branded QR posters"), /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted mb-14"
  }, "Print-ready PDFs for tables and counter."), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      flexWrap: "wrap"
    }
  }, [{
    n: "Counter A4",
    bg: "linear-gradient(135deg,#6f3ae8,#9461f0)",
    fg: "#fff"
  }, {
    n: "Tabletop A6",
    bg: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
    fg: "#fff"
  }].map(p => /*#__PURE__*/React.createElement("div", {
    key: p.n,
    style: {
      flex: "1 1 calc(50% - 4px)",
      borderRadius: 12,
      overflow: "hidden",
      border: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: p.bg,
      color: p.fg,
      padding: "22px 14px 14px",
      aspectRatio: "3/4",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-10 fw-7",
    style: {
      opacity: .7,
      textTransform: "uppercase",
      letterSpacing: ".14em"
    }
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 13,
      fontWeight: 600,
      marginTop: 6,
      lineHeight: 1.15
    }
  }, "Scan to pay")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      padding: 6,
      borderRadius: 6
    }
  }, /*#__PURE__*/React.createElement(QrSquare, {
    size: 42
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontSize: 8.5,
      opacity: .7
    }
  }, "qlub.io/albion")), /*#__PURE__*/React.createElement("div", {
    className: "row between center",
    style: {
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7"
  }, p.n), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    style: {
      padding: "4px 9px",
      fontSize: 10
    }
  }, "Get")))))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Counter pack"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "20 \xD7 A4, 30 \xD7 tabletop")), /*#__PURE__*/React.createElement("div", {
    className: "serif fw-7",
    style: {
      fontSize: 17
    }
  }, "\xA348")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rocket",
    size: 13
  }), " Order pack"))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};
const QrSquare = ({
  size = 110
}) => {
  const cells = 21;
  const cs = size / cells;
  const cellsOn = [];
  let seed = 7;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      seed = (seed * 9301 + 49297) % 233280;
      if (seed / 233280 < 0.48) cellsOn.push([r, c]);
    }
  }
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`
  }, cellsOn.map(([r, c], i) => /*#__PURE__*/React.createElement("rect", {
    key: i,
    x: c * cs,
    y: r * cs,
    width: cs,
    height: cs,
    fill: "#1b1a1f"
  })), [[0, 0], [0, 14], [14, 0]].map(([r, c], i) => /*#__PURE__*/React.createElement("g", {
    key: i,
    transform: `translate(${c * cs},${r * cs})`
  }, /*#__PURE__*/React.createElement("rect", {
    width: cs * 7,
    height: cs * 7,
    fill: "#fff"
  }), /*#__PURE__*/React.createElement("rect", {
    width: cs * 7,
    height: cs * 7,
    fill: "none",
    stroke: "#1b1a1f",
    strokeWidth: cs
  }), /*#__PURE__*/React.createElement("rect", {
    x: cs * 2,
    y: cs * 2,
    width: cs * 3,
    height: cs * 3,
    fill: "#1b1a1f"
  }))));
};

// ============================== CHANNELS & MESSAGING ==============================
const ChannelsScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("channels");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Channels & Messaging",
    sub: "How you reach your members",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["channels", "Channels"], ["templates", "Templates"], ["preview", "Preview"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "channels" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "This month"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1
    }
  }, "1,842 sent \xB7 22% redeemed"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-6",
    style: {
      opacity: .78
    }
  }, "Industry avg 14%")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Connected channels")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    ic: "phone",
    col: "green",
    n: "WhatsApp Business",
    d: "68% open rate. Best for offers.",
    on: true,
    meta: "+44 7700 900184"
  }, {
    ic: "external",
    col: "sky",
    n: "Email",
    d: "Receipts and weekly digests.",
    on: true,
    meta: "hello@thealbion.co.uk"
  }, {
    ic: "bell",
    col: "amber",
    n: "Push notifications",
    d: "In-app only. Lowest friction.",
    on: true,
    meta: "iOS · Android"
  }, {
    ic: "phone",
    col: "coral",
    n: "SMS",
    d: "Universal fallback. £0.04/msg.",
    on: false,
    meta: "Not connected"
  }].map(c => /*#__PURE__*/React.createElement("div", {
    key: c.n,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${c.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, c.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, c.meta))), /*#__PURE__*/React.createElement("div", {
    className: `switch ${c.on ? "on" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-10",
    style: {
      lineHeight: 1.45
    }
  }, c.d)))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "We auto-pick the best channel per member \u2014 WhatsApp first, email fallback."))), tab === "templates" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Message templates"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " New")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Welcome new member",
    ch: "WhatsApp",
    uses: 284,
    preview: "Hi {first_name} — welcome to The Albion Club. We've saved a treat for your next visit ✨"
  }, {
    n: "Reward unlocked",
    ch: "WhatsApp",
    uses: 142,
    preview: "You've unlocked {reward}. Use it by {expiry}."
  }, {
    n: "Winback · 30+ days",
    ch: "WhatsApp",
    uses: 21,
    preview: "We've missed you. Here's £8 on the house for your return."
  }].map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, t.n), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10.5
    }
  }, t.ch), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, t.uses, " sends"))), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted",
    style: {
      padding: "10px 12px",
      background: "var(--bg-2)",
      borderRadius: 10,
      lineHeight: 1.45,
      fontStyle: "italic"
    }
  }, "\"", t.preview, "\""))))), tab === "preview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "WhatsApp")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#0b1217",
      borderRadius: 18,
      padding: 14,
      maxWidth: 280,
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#075E54",
      margin: "-14px -14px 10px",
      padding: "10px 14px",
      color: "#fff",
      borderRadius: "18px 18px 0 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "avatar",
    style: {
      width: 30,
      height: 30,
      background: "#fff",
      color: "#075E54",
      fontSize: 11,
      fontWeight: 800
    }
  }, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-12 fw-7"
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    className: "f-10",
    style: {
      opacity: .85
    }
  }, "Business \xB7 online")))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#DCF8C6",
      padding: "8px 11px",
      borderRadius: 12,
      maxWidth: "86%",
      fontSize: 12,
      lineHeight: 1.4,
      color: "#1b1a1f"
    }
  }, "Hi Eleanor \u2014 welcome to ", /*#__PURE__*/React.createElement("b", null, "The Albion Club"), ". \xA36 off your next visit, valid 14 days.", /*#__PURE__*/React.createElement("div", {
    style: {
      color: "#5e5e5e",
      fontSize: 9.5,
      textAlign: "right",
      marginTop: 6
    }
  }, "10:24 \u2713\u2713")))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Email")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      padding: 0,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(135deg,#6f3ae8,#9461f0)",
      color: "#fff",
      padding: "22px 18px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 20,
      fontWeight: 600,
      letterSpacing: "-0.02em"
    }
  }, "Welcome to The Albion Club")), /*#__PURE__*/React.createElement("div", {
    className: "card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "var(--primary-50)",
      borderColor: "#d8c4fa"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-11 fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em",
      color: "var(--primary)"
    }
  }, "Your welcome treat"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.02em"
    }
  }, "\xA36 off your next visit"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Min spend \xA325 \xB7 valid 14 days"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mt-12"
  }, "Show at table"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};

// ============================== HELP & GUIDES ==============================
const HelpScreen = ({
  onBack
}) => {
  const [q, setQ] = React.useState("");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Help & Guides",
    sub: "Best practices \xB7 how-to \xB7 support",
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 16px 12px",
      background: "#fff",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      background: "var(--bg-2)",
      borderRadius: 12,
      padding: "10px 14px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search guides & FAQs",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5
    }
  }), q && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQ("")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#6f3ae8,#9461f0)",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chat",
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-10",
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.2
    }
  }, "Chat with us"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-6",
    style: {
      opacity: .82
    }
  }, "Avg reply 3 min")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3a3942)",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-10",
    style: {
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: "-0.015em",
      lineHeight: 1.2
    }
  }, "Book a call"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-6",
    style: {
      opacity: .78
    }
  }, "15-min slot"))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12",
    style: {
      background: "linear-gradient(120deg,#1b1a1f 0%, #3f1e95 60%, #6f3ae8 100%)",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 13,
      background: "rgba(255,255,255,.18)",
      display: "grid",
      placeItems: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7",
    style: {
      letterSpacing: "-0.005em"
    }
  }, "Ask the qlub assistant"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .78
    }
  }, "\"How do I get more 5\u2605 reviews?\"")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    style: {
      opacity: .8
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Essential guides")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    ic: "club",
    t: "Set up your first loyalty club",
    r: "6 min"
  }, {
    ic: "gift",
    t: "How to design rewards that work",
    r: "8 min"
  }, {
    ic: "qr",
    t: "How pay-at-table works",
    r: "60s · video"
  }, {
    ic: "pulse",
    t: "Using Pulse on the floor",
    r: "4 min"
  }, {
    ic: "review",
    t: "Earning more 5★ Google reviews",
    r: "5 min"
  }].map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.t,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7",
    style: {
      lineHeight: 1.25
    }
  }, it.t), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, it.r)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 13,
    className: "text-mute"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Frequently asked")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    q: "How long until rewards show ROI?",
    a: "Most see ROI within 2–3 weeks. We surface every reward's ROI on the home dashboard so you can pause underperformers early."
  }, {
    q: "Will my members get spammed?",
    a: "No. We cap messages at 3/week and 1/day per member, and pick the best channel automatically."
  }, {
    q: "Can I export my member list?",
    a: "Yes — Settings → Privacy & data → Export. Fully GDPR-compliant."
  }].map((f, i) => /*#__PURE__*/React.createElement(FaqRow, {
    key: i,
    q: f.q,
    a: f.a
  }))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Still stuck? ", /*#__PURE__*/React.createElement("b", null, "support@qlub.io"), " \xB7 reply within 4 hours.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};
const FaqRow = ({
  q,
  a
}) => {
  const [open, setOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-row",
    style: {
      cursor: "pointer"
    },
    onClick: () => setOpen(!open)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    },
    className: "f-13 fw-7"
  }, q), /*#__PURE__*/React.createElement(Icon, {
    name: "chevD",
    size: 13,
    className: "text-mute",
    style: {
      transform: open ? "rotate(180deg)" : "none",
      transition: "transform .15s ease"
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 16px 14px",
      borderTop: "1px solid var(--line)",
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted",
    style: {
      lineHeight: 1.55
    }
  }, a)));
};
Object.assign(window, {
  SettingsScreen,
  PayAtTableScreen,
  ChannelsScreen,
  HelpScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/restaurant-screens.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/screens.jsx
try { (() => {
// Main screens: Home, Campaigns, Members, Analytics, More
// Globals: HomeScreen, CampaignsScreen, MembersScreen, AnalyticsScreen, MoreScreen

// Swipable Action carousel
const ActionCarousel = ({
  items
}) => {
  const trackRef = React.useRef(null);
  const [idx, setIdx] = React.useState(0);
  const onScroll = () => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.children[0];
    if (!card) return;
    const w = card.getBoundingClientRect().width + 10;
    setIdx(Math.round(t.scrollLeft / w));
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "act-carousel",
    ref: trackRef,
    onScroll: onScroll
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "act-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ac-band",
    style: {
      background: it.band
    }
  }, /*#__PURE__*/React.createElement("span", null, it.label), /*#__PURE__*/React.createElement("span", {
    className: "ac-status"
  }, it.status)), /*#__PURE__*/React.createElement("div", {
    className: "ac-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ac-title"
  }, it.title), /*#__PURE__*/React.createElement("div", {
    className: "ac-desc"
  }, it.desc), /*#__PURE__*/React.createElement("div", {
    className: "ac-stats"
  }, it.stats.map(([l, v], j) => /*#__PURE__*/React.createElement("div", {
    className: "ac-stat",
    key: j
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "ac-cta"
  }, it.primary && /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: it.primary.onClick
  }, it.primary.label), it.ghost && /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: it.ghost.onClick
  }, it.ghost.label)))))), /*#__PURE__*/React.createElement("div", {
    className: "carousel-dots"
  }, items.map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `carousel-dot ${i === idx ? "on" : ""}`
  }))));
};

// =================== HOME (Command Center) ===================
const HomeScreen = ({
  onRoute,
  onCreate,
  onPickGoal,
  onOpenMember,
  onOpenCampaign,
  onAskAI,
  onOpenAccount
}) => {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "app-header no-border",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-mid"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8
    },
    onClick: onOpenAccount
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      background: "linear-gradient(135deg,#7c4cf0,#4e22a6)",
      display: "grid",
      placeItems: "center",
      color: "#fff",
      fontWeight: 800,
      fontSize: 13
    }
  }, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted"
  }, "Soho \xB7 Owner view")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevD",
    size: 14,
    className: "text-muted",
    style: {
      marginLeft: 2
    }
  }))), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: () => onAskAI()
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 17
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onOpenAccount
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 17
  }))), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1.1
    }
  }, "Good evening, Eleanor."), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Friday \xB7 service is live \xB7 here's what needs you.")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "Needs you now")), /*#__PURE__*/React.createElement("span", {
    style: {
      background: "var(--coral)",
      color: "#fff",
      fontSize: 10,
      fontWeight: 800,
      borderRadius: 9999,
      padding: "2px 8px"
    }
  }, "3 urgent")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    ic: "refund",
    col: "#e0747f",
    t: "3 refunds awaiting approval",
    d: "£86 · auto-approves in 22h",
    route: "finance"
  }, {
    ic: "review",
    col: "#e4b769",
    t: "2 reviews need a reply",
    d: "A 3★ and a 4★ from this week",
    route: "reviews"
  }, {
    ic: "trendDn",
    col: "#e89c66",
    t: "\"First Visit 15%\" under-redeeming",
    d: "Recover ~£2,200",
    goal: null,
    route: "campaigns"
  }].map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row gap-10 center",
    style: {
      padding: "10px 12px",
      background: "rgba(255,255,255,.08)",
      borderRadius: 12,
      cursor: "pointer"
    },
    onClick: () => onRoute(a.route)
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      background: "rgba(255,255,255,.12)",
      color: a.col,
      display: "grid",
      placeItems: "center",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: a.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-12 fw-7",
    style: {
      color: "#fff",
      lineHeight: 1.3
    }
  }, a.t), /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .7,
      marginTop: 2
    }
  }, a.d)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 13,
    style: {
      opacity: .6
    }
  })))), /*#__PURE__*/React.createElement("button", {
    className: "btn block mt-12",
    style: {
      background: "rgba(255,255,255,.16)",
      color: "#fff"
    },
    onClick: () => onRoute("actions")
  }, "Open Action Center \xB7 6 items")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "var(--green)",
      boxShadow: "0 0 0 3px rgba(31,138,91,.22)"
    }
  }), "Live floor")), /*#__PURE__*/React.createElement("span", {
    className: "link",
    onClick: () => onRoute("pulse")
  }, "Open Pulse ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 11
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 8,
      marginBottom: 10
    }
  }, [["In house", "5", "users", "purple"], ["VIPs", "2", "crown", "amber"], ["First-timers", "1", "sparkles", "green"], ["Actions", "8", "lightning", "coral"]].map(([l, v, ic, col]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card card-pad",
    style: {
      textAlign: "center",
      padding: "10px 4px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: `var(--${col === "purple" ? "primary-50" : col + "-50"})`,
      color: `var(--${col === "purple" ? "primary" : col})`,
      width: 26,
      height: 26,
      borderRadius: 8,
      margin: "0 auto 4px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 12
  })), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 17,
      fontWeight: 600,
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7",
    style: {
      marginTop: 2
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      cursor: "pointer"
    },
    onClick: () => onRoute("pulse")
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Eleanor Whitcombe",
    color: "purple"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Eleanor Whitcombe"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5,
      background: "var(--primary-50)",
      color: "var(--primary)"
    }
  }, "VIP \xB7 Table 12")), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Just seated \xB7 suggest chef's amuse")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Tonight & this month"), /*#__PURE__*/React.createElement("span", {
    className: "link",
    onClick: () => onRoute("money")
  }, "Money ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 11
  }))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid"
  }, [{
    l: "Revenue today",
    v: "£3,820",
    d: "+12% vs avg",
    up: true,
    ic: "banknote",
    col: "green"
  }, {
    l: "Revenue · 30d",
    v: "£62.4k",
    d: "+12.4%",
    up: true,
    ic: "trendUp",
    col: "purple"
  }, {
    l: "Repeat rate",
    v: "38%",
    d: "+4pt",
    up: true,
    ic: "club",
    col: "amber"
  }, {
    l: "Est. ROI",
    v: "6.8×",
    d: "loyalty spend",
    up: true,
    ic: "target",
    col: "sky"
  }].map((k, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: k.ic,
    size: 11
  }), " ", k.l), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, k.v), /*#__PURE__*/React.createElement("div", {
    className: `d ${k.up ? "up" : "down"}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: k.up ? "trendUp" : "trendDn",
    size: 11
  }), k.d)))), /*#__PURE__*/React.createElement("div", {
    className: "card mt-14",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Make more this week")), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7",
    style: {
      lineHeight: 1.3
    }
  }, "Send winback to 42 at-risk regulars"), /*#__PURE__*/React.createElement("p", {
    className: "f-12 text-muted mt-6",
    style: {
      lineHeight: 1.5
    }
  }, "Recovers about 1 in 4 \u2014 roughly \xA32,080 in win-back revenue."), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-12"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickGoal("winback")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rocket",
    size: 12
  }), " Launch winback"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: onAskAI
  }, "Ask AI")))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Quick launch"), /*#__PURE__*/React.createElement("span", {
    className: "link",
    onClick: onCreate
  }, "All goals ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 11
  }))), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    g: "new",
    ic: "users",
    col: "green",
    t: "Bring new customers",
    d: "Welcome offer for first-timers"
  }, {
    g: "reviews",
    ic: "review",
    col: "amber",
    t: "Boost Google reviews",
    d: "Reward 5★ reviews · +£10 credit"
  }, {
    g: "mission",
    ic: "medal",
    col: "coral",
    t: "Run a waiter mission",
    d: "Motivate staff with XP & rewards"
  }, {
    g: "loyalty",
    ic: "club",
    col: "purple",
    t: "Reward loyal regulars",
    d: "Tier unlock for 3+ visits"
  }].map(o => /*#__PURE__*/React.createElement("div", {
    key: o.g,
    className: "card",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: 14
    },
    onClick: () => o.g === "mission" ? onRoute("waiters") : onPickGoal(o.g)
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${o.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: o.ic,
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, o.t), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, o.d)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  }))))), /*#__PURE__*/React.createElement("button", {
    className: "ai-fab",
    onClick: () => onAskAI(),
    "aria-label": "Ask AI"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 22,
    stroke: 1.8
  }), /*#__PURE__*/React.createElement("span", {
    className: "ai-fab-badge"
  }, "AI")));
};

// =================== CAMPAIGNS ===================
const campaignTabs = [["all", "All", campaignSeed.length], ["live", "Live", 3], ["attention", "Needs attention", 1], ["scheduled", "Scheduled", 1], ["draft", "Drafts", 1], ["paused", "Paused", 1]];
const CampaignsScreen = ({
  onCreate,
  onPickGoal,
  onOpenCampaign,
  onBack
}) => {
  const [tab, setTab] = React.useState("all");
  const filtered = tab === "all" ? campaignSeed : campaignSeed.filter(c => c.status === tab);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Rewards",
    sub: "3 live \xB7 1 needs attention",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 8
    }
  }, campaignTabs.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, filtered.length === 0 ? /*#__PURE__*/React.createElement(Empty, {
    ico: "campaign",
    title: "No rewards in this state",
    desc: "Switch tabs to see other rewards, or launch something new from a template.",
    ctaLabel: "Create reward",
    onCta: onCreate
  }) : /*#__PURE__*/React.createElement("div", {
    className: "col gap-12"
  }, filtered.map(c => /*#__PURE__*/React.createElement(CampaignCard, {
    key: c.id,
    c: c,
    onClick: () => onOpenCampaign(c)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card mt-14",
    style: {
      background: "var(--primary-50)",
      borderColor: "#d8c4fa"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center mb-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "From a template")), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "12 pre-built templates with sensible defaults."), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Welcome offer, winback, off-peak, tier unlock, birthday treat, review reward, and more."), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mt-12",
    onClick: () => onPickGoal("templates")
  }, "Browse templates")))));
};
const CampaignCard = ({
  c,
  onClick
}) => /*#__PURE__*/React.createElement("div", {
  className: "camp-card",
  onClick: onClick
}, /*#__PURE__*/React.createElement("div", {
  className: "camp-head"
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1,
    minWidth: 0
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "camp-name"
}, c.n), /*#__PURE__*/React.createElement("div", {
  className: "camp-meta"
}, c.ai ? /*#__PURE__*/React.createElement("span", {
  className: "tag ai"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "ai",
  size: 10
}), c.aud) : /*#__PURE__*/React.createElement("span", {
  className: "tag"
}, c.aud), c.ch.slice(0, 2).map(x => /*#__PURE__*/React.createElement("span", {
  key: x,
  className: "tag",
  style: {
    fontSize: 10.5
  }
}, x)))), /*#__PURE__*/React.createElement(StatusPill, {
  status: c.status
})), c.redP > 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "row between mb-6"
}, /*#__PURE__*/React.createElement("span", {
  className: "f-11 text-muted fw-6"
}, "Redemption"), /*#__PURE__*/React.createElement("span", {
  className: "f-12 fw-7"
}, c.red)), /*#__PURE__*/React.createElement("div", {
  className: `bar ${c.redP < 25 ? "coral" : c.redP < 55 ? "amber" : "green"}`
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: c.redP + "%"
  }
}))), /*#__PURE__*/React.createElement("div", {
  className: "camp-stats"
}, /*#__PURE__*/React.createElement("div", {
  className: "camp-stat"
}, /*#__PURE__*/React.createElement("div", {
  className: "l"
}, "Influence"), /*#__PURE__*/React.createElement("div", {
  className: "v",
  style: {
    color: c.infl === "—" ? "var(--ink-3)" : "var(--green)"
  }
}, c.infl)), /*#__PURE__*/React.createElement("div", {
  className: "camp-stat"
}, /*#__PURE__*/React.createElement("div", {
  className: "l"
}, "Window"), /*#__PURE__*/React.createElement("div", {
  className: "v",
  style: {
    fontSize: 13
  }
}, c.end))), (c.status === "live" || c.status === "paused") && /*#__PURE__*/React.createElement("div", {
  className: "row gap-8",
  style: {
    borderTop: "1px solid var(--line)",
    paddingTop: 10,
    marginTop: 2
  }
}, /*#__PURE__*/React.createElement("button", {
  className: "btn sm ghost"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "eye",
  size: 12
}), " View"), /*#__PURE__*/React.createElement("button", {
  className: "btn sm ghost"
}, c.status === "live" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
  name: "pause",
  size: 12
}), " Pause") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
  name: "play",
  size: 12
}), " Resume")), /*#__PURE__*/React.createElement("button", {
  className: "btn sm ghost"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "edit",
  size: 12
}), " Edit")));

// =================== MEMBERS ===================
const memberFilters = [["all", "All", 1248], ["new", "First-timers", 286], ["returning", "Returning", 412], ["loyal", "Loyal", 168], ["risk", "At-risk", 42], ["vip", "High-value", 38], ["adv", "Review advocates", 17]];
const tierFilters = [["all", "All tiers", 1248, null], ["Bronze", "Bronze", 842, "#9a98a4"], ["Silver", "Silver", 312, "#d79b3d"], ["Gold", "Gold", 94, "#6f3ae8"]];
const segCardData = [
// tier rollups
{
  id: "tier-Bronze",
  kind: "tier",
  n: "Bronze · entry tier",
  d: "1+ visit. Diners just getting to know you. Welcome offers, first-visit nudges.",
  c: 842,
  col: "sky",
  ic: "sparkles",
  tier: "Bronze"
}, {
  id: "tier-Silver",
  kind: "tier",
  n: "Silver · loyal tier",
  d: "3+ visits in 60d. Reliable regulars. Tier perks, priority booking, soft VIP touches.",
  c: 312,
  col: "amber",
  ic: "club",
  tier: "Silver"
}, {
  id: "tier-Gold",
  kind: "tier",
  n: "Gold · top tier",
  d: "6+ visits in 90d. Your most valuable customers. Surprise & delight, recognition.",
  c: 94,
  col: "purple",
  ic: "sparkles",
  tier: "Gold"
},
// AI segments
{
  id: "ai-advocates",
  kind: "ai",
  n: "Review advocates",
  d: "Posted a 4★+ review in the last 60 days. Likely to revisit within 21 days.",
  c: 17,
  col: "green",
  ic: "review",
  goal: "reviews",
  d2: "+5 this wk",
  trend: "up"
}, {
  id: "ai-atrisk",
  kind: "ai",
  n: "At-risk regulars",
  d: "Visited 3+ times then nothing for 30+ days. Bring them back before they lapse.",
  c: 42,
  col: "coral",
  ic: "sunrise",
  goal: "winback",
  d2: "+9 this wk",
  trend: "down"
}, {
  id: "ai-tier2",
  kind: "ai",
  n: "Tier 2 stuck",
  d: "In Bronze with 2 visits — one more unlocks Silver. Easiest cohort to push.",
  c: 72,
  col: "amber",
  ic: "target",
  goal: "loyalty",
  d2: "+18 this wk",
  trend: "up"
}, {
  id: "ai-vip",
  kind: "ai",
  n: "High-value spenders",
  d: "Avg bill > £42 across 3+ visits. Surprise-and-delight cohort.",
  c: 38,
  col: "purple",
  ic: "sparkles",
  goal: "loyalty",
  d2: "+3 this wk",
  trend: "up"
}];
const MyClubScreen = ({
  onOpenMember,
  onPickGoal,
  onPickSegment,
  onBack
}) => {
  const [view, setView] = React.useState("club"); // club | people | segments
  const [tier, setTier] = React.useState("all"); // all | Bronze | Silver | Gold
  const [seg, setSeg] = React.useState("all"); // lifecycle
  const [q, setQ] = React.useState("");
  const [filterOpen, setFilterOpen] = React.useState(false);

  // Advanced filters (from sheet)
  const [advFilters, setAdvFilters] = React.useState({
    lastVisit: "any",
    minSpend: 0,
    minVisits: 0,
    reviews: false,
    sortBy: "recent"
  });

  // Build list
  let list = members;
  if (tier !== "all") list = list.filter(m => m.t === tier);
  const segMap = {
    new: "First-timer",
    returning: "Returning",
    loyal: "Loyal regular",
    risk: "At-risk",
    vip: "High-value",
    adv: "Review advocate"
  };
  if (seg !== "all" && segMap[seg]) list = list.filter(m => m.seg === segMap[seg]);
  if (q) list = list.filter(m => m.n.toLowerCase().includes(q.toLowerCase()));
  if (advFilters.minSpend > 0) list = list.filter(m => parseInt(m.s.replace(/[^0-9]/g, "")) >= advFilters.minSpend);
  if (advFilters.minVisits > 0) list = list.filter(m => m.v >= advFilters.minVisits);
  if (advFilters.reviews) list = list.filter(m => m.reviews > 0);
  if (advFilters.lastVisit !== "any") {
    const days = +advFilters.lastVisit;
    list = list.filter(m => {
      const t = m.last;
      const n = parseInt(t) || 0;
      if (t.includes("hour")) return true;
      if (t.includes("Yesterday")) return 1 <= days;
      if (t.includes("day")) return n <= days;
      if (t.includes("week")) return n * 7 <= days;
      return false;
    });
  }
  if (advFilters.sortBy === "spend") list = [...list].sort((a, b) => parseInt(b.s.replace(/[^0-9]/g, "")) - parseInt(a.s.replace(/[^0-9]/g, "")));
  if (advFilters.sortBy === "visits") list = [...list].sort((a, b) => b.v - a.v);
  if (advFilters.sortBy === "risk") list = [...list].sort((a, b) => (b.seg === "At-risk" ? 1 : 0) - (a.seg === "At-risk" ? 1 : 0));

  // Count of active extra filters (for the filter dot)
  const advCount = (advFilters.lastVisit !== "any" ? 1 : 0) + (advFilters.minSpend > 0 ? 1 : 0) + (advFilters.minVisits > 0 ? 1 : 0) + (advFilters.reviews ? 1 : 0) + (advFilters.sortBy !== "recent" ? 1 : 0);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "My Club",
    onBack: onBack,
    sub: view === "club" ? "The Albion Club · 3 tiers" : view === "people" ? "1,248 members" : "7 audiences · 3 tiers",
    right: view !== "club" ? /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => setFilterOpen(true),
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 16
    }), advCount > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: 6,
        right: 7,
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: "var(--primary)",
        border: "2px solid #fff"
      }
    })) : /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 0 6px",
      background: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "club-tabs"
  }, /*#__PURE__*/React.createElement("button", {
    className: view === "club" ? "active" : "",
    onClick: () => setView("club")
  }, "     ", /*#__PURE__*/React.createElement(Icon, {
    name: "club",
    size: 13
  }), " Club"), /*#__PURE__*/React.createElement("button", {
    className: view === "people" ? "active" : "",
    onClick: () => setView("people")
  }, "   ", /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 13
  }), " People"), /*#__PURE__*/React.createElement("button", {
    className: view === "segments" ? "active" : "",
    onClick: () => setView("segments")
  }, " ", /*#__PURE__*/React.createElement(Icon, {
    name: "segments",
    size: 13
  }), " Segments"))), view === "club" && /*#__PURE__*/React.createElement(ClubSettingsBody, null), view === "people" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 16px 10px",
      background: "#fff",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      background: "var(--bg-2)",
      borderRadius: 12,
      padding: "9px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: e => setQ(e.target.value),
    placeholder: "Search name, phone, email",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5
    }
  }), q && /*#__PURE__*/React.createElement("button", {
    onClick: () => setQ("")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14
  })))), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, tierFilters.map(([k, l, c, col]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tier === k ? "active" : ""}`,
    onClick: () => setTier(k),
    style: col ? {
      borderLeft: `3px solid ${col}`,
      paddingLeft: 11
    } : {}
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, c)))), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll"
  }, memberFilters.map(([k, l, c]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${seg === k ? "active" : ""}`,
    onClick: () => setSeg(k)
  }, l, " ", /*#__PURE__*/React.createElement("span", {
    className: "count"
  }, c)))), (tier !== "all" || seg !== "all") && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 16px 10px",
      background: "var(--bg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "var(--primary-50)",
      borderColor: "#d8c4fa",
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-12 fw-7",
    style: {
      color: "var(--primary)"
    }
  }, list.length, " member", list.length !== 1 ? "s" : "", " selected"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, tier !== "all" ? `Tier · ${tier}` : "", tier !== "all" && seg !== "all" ? " · " : "", seg !== "all" ? memberFilters.find(([k]) => k === seg)?.[1] : "")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickSegment({
      label: tier !== "all" ? `${tier} tier · ${list.length}` : memberFilters.find(([k]) => k === seg)?.[1] + " · " + list.length,
      count: list.length,
      goal: seg === "risk" ? "winback" : seg === "adv" ? "reviews" : seg === "new" ? "new" : "loyalty"
    })
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 11
  }), " Reward this group")))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 0
    }
  }, list.length === 0 ? /*#__PURE__*/React.createElement(Empty, {
    ico: "users",
    title: "No members match",
    desc: "Try a different filter or clear the search.",
    ctaLabel: "Clear filters",
    onCta: () => {
      setTier("all");
      setSeg("all");
      setQ("");
      setAdvFilters({
        lastVisit: "any",
        minSpend: 0,
        minVisits: 0,
        reviews: false,
        sortBy: "recent"
      });
    }
  }) : /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, list.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "member-row",
    onClick: () => onOpenMember(m.n)
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: m.n,
    color: m.color
  }), /*#__PURE__*/React.createElement("div", {
    className: "member-meta"
  }, /*#__PURE__*/React.createElement("div", {
    className: "member-name"
  }, m.n), /*#__PURE__*/React.createElement("div", {
    className: "member-sub"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      padding: "1px 7px",
      fontSize: 10.5,
      background: m.t === "Gold" ? "var(--amber-50)" : m.t === "Silver" ? "var(--bg-2)" : "var(--coral-50)",
      color: m.t === "Gold" ? "var(--amber)" : m.t === "Silver" ? "var(--ink-3)" : "var(--coral)"
    }
  }, m.t), /*#__PURE__*/React.createElement("span", null, "\xB7 ", m.v, " visits"), /*#__PURE__*/React.createElement("span", null, "\xB7 ", m.last))), /*#__PURE__*/React.createElement("div", {
    className: "member-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "member-spend"
  }, m.s), m.seg === "At-risk" && /*#__PURE__*/React.createElement("span", {
    className: "status attention",
    style: {
      padding: "2px 7px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "at-risk"), m.seg === "Review advocate" && /*#__PURE__*/React.createElement("span", {
    className: "status live",
    style: {
      padding: "2px 7px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "\u2605 ", m.reviews), m.seg === "High-value" && /*#__PURE__*/React.createElement("span", {
    className: "status purple",
    style: {
      padding: "2px 7px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "VIP"))))))), view === "segments" && /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "club",
    size: 11
  }), " By tier"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "3 tiers \xB7 1,248 members")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, segCardData.filter(s => s.kind === "tier").map(s => /*#__PURE__*/React.createElement(SegmentCard, {
    key: s.id,
    s: s,
    onCreate: () => onPickSegment({
      label: s.n.split(" · ")[0] + " tier",
      count: s.c,
      goal: "loyalty",
      tier: s.tier
    }),
    onView: () => {
      setView("people");
      setTier(s.tier);
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-18 mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 11
  }), " AI-suggested"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "Updated 4h ago")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, segCardData.filter(s => s.kind === "ai").map(s => /*#__PURE__*/React.createElement(SegmentCard, {
    key: s.id,
    s: s,
    onCreate: () => onPickSegment({
      label: s.n,
      count: s.c,
      goal: s.goal
    }),
    onView: () => {
      setView("people");
      if (s.id === "ai-atrisk") setSeg("risk");else if (s.id === "ai-advocates") setSeg("adv");else if (s.id === "ai-vip") setSeg("vip");
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-18 mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "filter",
    size: 11
  }), " Your segments"), /*#__PURE__*/React.createElement("span", {
    className: "link",
    onClick: () => onPickGoal("custom-segment")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Build")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    n: "Birthday — this month",
    rule: "birthday MONTH = this",
    c: 28
  }, {
    n: "Diners with kids",
    rule: "family_friendly = true",
    c: 117
  }, {
    n: "Wine drinkers",
    rule: "top_category = wine AND visits ≥ 2",
    c: 54
  }].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, m.n), /*#__PURE__*/React.createElement("div", {
    className: "mono f-11 text-muted mt-4"
  }, m.rule)), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: "member-spend",
    style: {
      fontSize: 14
    }
  }, m.c), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => onPickSegment({
      label: m.n,
      count: m.c,
      goal: "loyalty"
    })
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 10
  })))))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => onPickGoal("custom-segment")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Build custom segment")), filterOpen && /*#__PURE__*/React.createElement(MemberFilterSheet, {
    values: advFilters,
    onClose: () => setFilterOpen(false),
    onApply: v => {
      setAdvFilters(v);
      setFilterOpen(false);
    },
    onClear: () => {
      setAdvFilters({
        lastVisit: "any",
        minSpend: 0,
        minVisits: 0,
        reviews: false,
        sortBy: "recent"
      });
      setFilterOpen(false);
    }
  }));
};
const SegmentCard = ({
  s,
  onCreate,
  onView
}) => /*#__PURE__*/React.createElement("div", {
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between mb-10"
}, /*#__PURE__*/React.createElement("div", {
  className: `action-ic ${s.col}`
}, /*#__PURE__*/React.createElement(Icon, {
  name: s.ic,
  size: 14
})), s.kind === "ai" ? /*#__PURE__*/React.createElement("span", {
  className: `status ${s.trend === "up" ? "live" : "attention"}`,
  style: {
    padding: "3px 8px",
    fontSize: 10.5
  }
}, /*#__PURE__*/React.createElement(Icon, {
  name: s.trend === "up" ? "trendUp" : "trendDn",
  size: 10
}), s.d2) : /*#__PURE__*/React.createElement("span", {
  className: "tag",
  style: {
    background: "var(--primary-50)",
    color: "var(--primary)"
  }
}, "Tier")), /*#__PURE__*/React.createElement("div", {
  className: "serif",
  style: {
    fontSize: 18,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1.15
  }
}, s.n), /*#__PURE__*/React.createElement("p", {
  className: "f-12 text-muted mt-6",
  style: {
    lineHeight: 1.5
  }
}, s.d), /*#__PURE__*/React.createElement("div", {
  className: "row between mt-12",
  style: {
    paddingTop: 10,
    borderTop: "1px solid var(--line)"
  }
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "serif fw-7",
  style: {
    fontSize: 20
  }
}, s.c), /*#__PURE__*/React.createElement("span", {
  className: "f-12 text-muted"
}, " members")), /*#__PURE__*/React.createElement("div", {
  className: "row gap-8"
}, /*#__PURE__*/React.createElement("button", {
  className: "btn ghost sm",
  onClick: onView
}, /*#__PURE__*/React.createElement(Icon, {
  name: "users",
  size: 11
}), " View"), /*#__PURE__*/React.createElement("button", {
  className: "btn primary sm",
  onClick: onCreate
}, /*#__PURE__*/React.createElement(Icon, {
  name: "gift",
  size: 11
}), " Reward"))));
const MemberFilterSheet = ({
  values,
  onClose,
  onApply,
  onClear
}) => {
  const [v, setV] = React.useState(values);
  const set = (k, val) => setV({
    ...v,
    [k]: val
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "scrim",
    onClick: onClose
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet",
    style: {
      maxHeight: "86%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Filter members"), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Last visit within"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, [["any", "Any time"], ["7", "7 days"], ["30", "30 days"], ["60", "60 days"], ["90", "90 days"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${v.lastVisit === k ? "active" : ""}`,
    onClick: () => set("lastVisit", k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Minimum total spend", /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      color: "var(--primary)"
    }
  }, v.minSpend ? `£${v.minSpend}+` : "Any")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0",
    max: "5000",
    step: "100",
    value: v.minSpend,
    onChange: e => set("minSpend", +e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between f-11 text-muted mb-18 mt-4"
  }, /*#__PURE__*/React.createElement("span", null, "Any"), /*#__PURE__*/React.createElement("span", null, "\xA32,500"), /*#__PURE__*/React.createElement("span", null, "\xA35,000+")), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Minimum visits", /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      color: "var(--primary)"
    }
  }, v.minVisits ? `${v.minVisits}+` : "Any")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "0",
    max: "20",
    step: "1",
    value: v.minVisits,
    onChange: e => set("minVisits", +e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between f-11 text-muted mb-18 mt-4"
  }, /*#__PURE__*/React.createElement("span", null, "Any"), /*#__PURE__*/React.createElement("span", null, "10"), /*#__PURE__*/React.createElement("span", null, "20+")), /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-18"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 4
    }
  }, "Only members with reviews"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted"
  }, "Posted a Google review")), /*#__PURE__*/React.createElement("div", {
    className: `switch ${v.reviews ? "on" : ""}`,
    onClick: () => set("reviews", !v.reviews)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Sort by"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, [["recent", "Recently joined"], ["spend", "Highest spend"], ["visits", "Most visits"], ["risk", "At-risk first"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${v.sortBy === k ? "active" : ""}`,
    onClick: () => set("sortBy", k)
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClear
  }, "Clear all"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: () => onApply(v)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Apply filters"))));
};

// =================== ANALYTICS ===================
const AnalyticsScreen = ({
  onRoute
}) => {
  const sparkA = [40, 42, 38, 46, 49, 52, 55, 58, 60, 63, 68, 72];
  const sparkB = [60, 64, 72, 80, 92, 110, 124, 148, 184];
  const sparkC = [12, 11, 13, 10, 12, 11, 10, 11, 10, 9, 8, 9];
  const fun = [["Discovery view", 12480, 100], ["Restaurant page", 4220, 33.8], ["Booking / pre-order", 1680, 13.5], ["QR at table", 982, 7.9], ["Payment", 924, 7.4], ["Joined club", 312, 2.5]];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Analytics",
    sub: "Last 30 days",
    onBack: onRoute ? undefined : undefined,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => onRoute && onRoute("reports")
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "report",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      cursor: "pointer",
      marginBottom: 14
    },
    onClick: () => onRoute && onRoute("reports")
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "report",
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Reports & exports"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Revenue, staff, VAT, tips \xB7 scheduled or on-demand")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad-lg",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Revenue influenced"), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 38,
      fontWeight: 600,
      letterSpacing: "-0.025em",
      lineHeight: 1,
      marginTop: 6
    }
  }, "\xA362,400"), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      color: "var(--green)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 11
  }), " +12.4% vs last 30d"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "6.8\xD7 ROI")), /*#__PURE__*/React.createElement("div", {
    className: "mt-10",
    style: {
      height: 36,
      color: "var(--primary)"
    }
  }, /*#__PURE__*/React.createElement(Sparkline, {
    data: sparkA,
    height: 36
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "This month")), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 11
  }), " Members"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "1,248"), /*#__PURE__*/React.createElement("div", {
    className: "d up"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 11
  }), "+184"), /*#__PURE__*/React.createElement("div", {
    className: "spark",
    style: {
      color: "var(--green)"
    }
  }, /*#__PURE__*/React.createElement(Sparkline, {
    data: sparkB,
    color: "var(--green)"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 11
  }), " Reward cost"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "\xA38.2k"), /*#__PURE__*/React.createElement("div", {
    className: "d up"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendDn",
    size: 11
  }), "\u22123.1%"), /*#__PURE__*/React.createElement("div", {
    className: "spark",
    style: {
      color: "var(--coral)"
    }
  }, /*#__PURE__*/React.createElement(Sparkline, {
    data: sparkC,
    color: "var(--coral)"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "club",
    size: 11
  }), " Repeat rate"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "38%"), /*#__PURE__*/React.createElement("div", {
    className: "d up"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendUp",
    size: 11
  }), "+4pt"), /*#__PURE__*/React.createElement("div", {
    className: "progress mt-8",
    style: {
      height: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "38%"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 11
  }), " Redemption"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "42%"), /*#__PURE__*/React.createElement("div", {
    className: "d down"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trendDn",
    size: 11
  }), "\u22122pt"), /*#__PURE__*/React.createElement("div", {
    className: "progress amber mt-8",
    style: {
      height: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: "42%"
    }
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "What this means")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    ic: "club",
    col: "purple",
    t: "Tier 2 unlock brought 89 repeat visits.",
    d: "That's £18,900 of attributed revenue at 9.4× ROI — your strongest lever."
  }, {
    ic: "trendDn",
    col: "coral",
    t: "First-Visit 15% under-redeems.",
    d: "17% conversion — half your average. Try 25% off or tighten audience."
  }, {
    ic: "sparkles",
    col: "amber",
    t: "VIP guests spend 2.4× more.",
    d: "38 high-value members account for 31% of revenue. Reward them next."
  }, {
    ic: "clock",
    col: "sky",
    t: "Tue–Thu 2–5pm is your softest slot.",
    d: "6% booking conversion. Off-peak offer typically moves 30–60 covers/wk."
  }].map((i, k) => /*#__PURE__*/React.createElement("div", {
    key: k,
    className: "action-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${i.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: i.ic,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    className: "action-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-title"
  }, i.t), /*#__PURE__*/React.createElement("div", {
    className: "action-desc"
  }, i.d))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Diner funnel"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11"
  }, "View as %")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, fun.map(([l, v, p], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between mb-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, l), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, v.toLocaleString(), " \xB7 ", p, "%")), /*#__PURE__*/React.createElement("div", {
    className: "progress",
    style: {
      height: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: p + "%"
    }
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Top performer")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "var(--green-50)",
      borderColor: "#b7e1c8"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow green"
  }, "Highest ROI"), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7 mt-4"
  }, "Tier 2 unlock \u2014 3 visits in 30d"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "89 repeat visits \xB7 \xA318.9k influenced")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: "var(--green)"
    }
  }, "9.4\xD7"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Needs attention")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "var(--coral-50)",
      borderColor: "#efc3ca"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow coral"
  }, "Lowest ROI"), /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7 mt-4"
  }, "First Visit 15% off"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "11/64 redeemed \xB7 \xA32.2k influenced")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: "var(--coral)"
    }
  }, "2.1\xD7")))));
};

// =================== MORE ===================
const MoreScreen = ({
  onRoute
}) => {
  const groups = [{
    label: "Operations",
    items: [{
      key: "actions",
      ic: "flag",
      col: "coral",
      t: "Action Center",
      d: "Everything that needs you",
      badge: "6"
    }, {
      key: "paytable",
      ic: "qr",
      col: "purple",
      t: "Pay at Table",
      d: "QR, tables, receipts, tipping"
    }, {
      key: "devices",
      ic: "device",
      col: "sky",
      t: "Devices & Staff",
      d: "POS, terminals, team on shift"
    }, {
      key: "pricing",
      ic: "percent",
      col: "green",
      t: "Price Management",
      d: "Menu prices, dynamic rules, fees"
    }]
  }, {
    label: "Team",
    items: [{
      key: "waiters",
      ic: "medal",
      col: "amber",
      t: "Waiters",
      d: "Missions, levels & leaderboard"
    }, {
      key: "users",
      ic: "shield",
      col: "purple",
      t: "User Management",
      d: "Admins, roles & permissions"
    }]
  }, {
    label: "Money",
    items: [{
      key: "finance",
      ic: "banknote",
      col: "green",
      t: "Finance",
      d: "Payouts, fees & statements"
    }, {
      key: "payments",
      ic: "receipt",
      col: "sky",
      t: "Payments",
      d: "Transactions & refunds"
    }]
  }, {
    label: "Growth",
    items: [{
      key: "analytics",
      ic: "chart",
      col: "green",
      t: "Analytics & Reports",
      d: "Revenue, funnel, exports"
    }, {
      key: "reviews",
      ic: "review",
      col: "amber",
      t: "Reviews",
      d: "Overall, waiter & table ratings"
    }, {
      key: "referral",
      ic: "link",
      col: "purple",
      t: "Referral",
      d: "Diner & staff referrals"
    }, {
      key: "competitors",
      ic: "target",
      col: "coral",
      t: "Competitors",
      d: "Local market & third-party"
    }, {
      key: "network",
      ic: "diamond",
      col: "sky",
      t: "qlub+ Network",
      d: "Participation & visibility"
    }, {
      key: "templates",
      ic: "copy",
      col: "amber",
      t: "Reward templates",
      d: "Pre-built rewards"
    }]
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "The Albion",
    color: "purple",
    lg: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: "-0.015em"
    }
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Soho \xB7 Eleanor Whitfield (Owner)"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-8"
  }, /*#__PURE__*/React.createElement("span", {
    className: "status live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "Club live"), /*#__PURE__*/React.createElement("span", {
    className: "status purple"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "qlub+ active")))), /*#__PURE__*/React.createElement("button", {
    className: "btn block ghost mt-14"
  }, "Switch branch")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none",
      cursor: "pointer"
    },
    onClick: () => onRoute("actions")
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: "rgba(255,255,255,.16)",
      display: "grid",
      placeItems: "center",
      flexShrink: 0,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -4,
      right: -4,
      background: "var(--coral)",
      color: "#fff",
      fontSize: 9,
      fontWeight: 800,
      borderRadius: 9999,
      minWidth: 16,
      height: 16,
      display: "grid",
      placeItems: "center",
      padding: "0 4px"
    }
  }, "6")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, "Action Center"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .78
    }
  }, "3 urgent \xB7 3 worth a look today")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    style: {
      opacity: .8
    }
  }))), groups.map(g => /*#__PURE__*/React.createElement(React.Fragment, {
    key: g.label
  }, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, g.label)), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, g.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.key,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none",
      cursor: "pointer"
    },
    onClick: () => onRoute(it.key)
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${it.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.ic,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, it.t), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, it.d)), it.badge && /*#__PURE__*/React.createElement("span", {
    className: "status attention",
    style: {
      padding: "2px 7px",
      fontSize: 10,
      marginRight: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), it.badge), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Restaurant")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    key: "settings",
    ic: "settings",
    t: "Settings",
    d: "Hours, locations, billing"
  }, {
    key: "channels",
    ic: "phone",
    t: "Channels & messaging",
    d: "WhatsApp, email, push, SMS"
  }, {
    key: "help",
    ic: "info",
    t: "Help & guides",
    d: "Best practices"
  }, {
    key: "signout",
    ic: "logout",
    t: "Sign out",
    d: ""
  }].map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.t,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none",
      cursor: "pointer"
    },
    onClick: () => it.key !== "signout" && onRoute(it.key)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, it.t), it.d && /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, it.d)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "text-mute f-11 mt-18",
    style: {
      textAlign: "center"
    }
  }, "Merchant Console \xB7 v3.4 \xB7 build 248")));
};

// =================== EMPTY ===================
const Empty = ({
  ico,
  title,
  desc,
  ctaLabel,
  onCta,
  secondaryLabel,
  onSecondary
}) => /*#__PURE__*/React.createElement("div", {
  className: "empty"
}, /*#__PURE__*/React.createElement("div", {
  className: "empty-ico"
}, /*#__PURE__*/React.createElement(Icon, {
  name: ico,
  size: 22
})), /*#__PURE__*/React.createElement("h4", null, title), /*#__PURE__*/React.createElement("p", null, desc), ctaLabel && /*#__PURE__*/React.createElement("button", {
  className: "btn primary sm mt-8",
  onClick: onCta
}, ctaLabel), secondaryLabel && /*#__PURE__*/React.createElement("button", {
  className: "btn ghost sm",
  onClick: onSecondary
}, secondaryLabel));
Object.assign(window, {
  HomeScreen,
  CampaignsScreen,
  MyClubScreen,
  AnalyticsScreen,
  MoreScreen,
  Empty,
  CampaignCard,
  SegmentCard,
  MemberFilterSheet,
  ActionCarousel
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/screens.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/shared.jsx
try { (() => {
// Icons + atoms + data + bottom nav for mobile
// Globals: Icon, Sparkline, Avatar, StatusPill, BottomNav, AppHeader, BigTitle, members, campaignSeed, segmentSeed, goals, benefitsList, channelsList

const Icon = ({
  name,
  size = 16,
  stroke = 1.7,
  className = ""
}) => {
  const c = "currentColor";
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className
  };
  switch (name) {
    case "pulse":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 12h4l3 -8 4 16 3 -8h4"
      }));
    case "sparkBolt":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M13 2L4 14h6l-1 8 9-12h-6l1-8z"
      }));
    case "send":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M22 2L11 13"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M22 2l-7 20-4-9-9-4 20-7z"
      }));
    case "mic":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "9",
        y: "3",
        width: "6",
        height: "12",
        rx: "3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 11a7 7 0 0 0 14 0M12 18v3"
      }));
    case "chat":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M21 12c0 4-4 7-9 7-1.4 0-2.7-.2-3.9-.6L3 20l1.5-4.3C3.5 14.5 3 13.3 3 12c0-4 4-7 9-7s9 3 9 7z"
      }));
    case "restaurant":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 3v8a3 3 0 0 0 3 3v7M8 3v5M5 8h6M16 3v18M16 14c2.5 0 4-2.5 4-6s-1.5-5-4-5"
      }));
    case "table":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 9h18M5 9v11M19 9v11M9 9V5h6v4"
      }));
    case "hi":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M9 11V5a2 2 0 0 1 4 0v6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M13 11V4a2 2 0 0 1 4 0v9a8 8 0 0 1-14 4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 13l-2-2a2 2 0 0 1 3-3l2 2"
      }));
    case "clock":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 7v5l3 2"
      }));
    case "camera":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "6",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "13",
        r: "4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 6l2-3h4l2 3"
      }));
    case "home":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 11l9-8 9 8"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 10v10h14V10"
      }));
    case "club":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 2l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L4.8 7.3l5-.7L12 2z"
      }));
    case "users":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "9",
        cy: "8",
        r: "3.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M2.5 19c.6-3 3.4-5 6.5-5s5.9 2 6.5 5"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "17",
        cy: "7",
        r: "2.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M21.5 17c-.4-2-2-3.4-4-3.4"
      }));
    case "campaign":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 11v2l13-6v12L3 13"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 13v4a2 2 0 0 0 4 0v-3"
      }));
    case "chart":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 21h18"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M6 17v-5M10 17V8M14 17v-7M18 17V5"
      }));
    case "more":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "5",
        cy: "12",
        r: "1.4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "1.4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "19",
        cy: "12",
        r: "1.4"
      }));
    case "plus":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 12h14M12 5v14"
      }));
    case "x":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 6l12 12M18 6L6 18"
      }));
    case "chevR":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M9 6l6 6-6 6"
      }));
    case "chevL":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M15 6l-6 6 6 6"
      }));
    case "chevD":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 9l6 6 6-6"
      }));
    case "search":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "11",
        cy: "11",
        r: "6.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M20 20l-3.5-3.5"
      }));
    case "bell":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M10 20a2 2 0 0 0 4 0"
      }));
    case "filter":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 5h18l-7 9v6l-4-2v-4L3 5z"
      }));
    case "calendar":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "16",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 10h18M8 3v4M16 3v4"
      }));
    case "clock":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 7v5l3 2"
      }));
    case "gift":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "8",
        width: "18",
        height: "5",
        rx: "1"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 13v8h14v-8M12 8V21M8 8a3 3 0 1 1 4-3 3 3 0 1 1 4 3"
      }));
    case "trendUp":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 17l6-6 4 4 8-8"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 7h7v7"
      }));
    case "trendDn":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 7l6 6 4-4 8 8"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 17h7v-7"
      }));
    case "store":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 9l1-4h16l1 4v2a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0V9z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 11v10h14V11"
      }));
    case "diamond":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 3h12l3 5-9 13L3 8z"
      }));
    case "qr":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "3",
        width: "7",
        height: "7"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "14",
        y: "3",
        width: "7",
        height: "7"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "14",
        width: "7",
        height: "7"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 14h3v3h-3zM20 14h1v1h-1zM14 20h1v1h-1zM18 18h3v3h-3z"
      }));
    case "edit":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 20h4l11-11-4-4L4 16z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 6l4 4"
      }));
    case "eye":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      }));
    case "pause":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "6",
        y: "5",
        width: "4",
        height: "14"
      }), /*#__PURE__*/React.createElement("rect", {
        x: "14",
        y: "5",
        width: "4",
        height: "14"
      }));
    case "play":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 4v16l14-8z"
      }));
    case "alert":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 9v4M12 17h.01"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M10.3 3.6l-8 13.8A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.6l-8-13.8a2 2 0 0 0-3.4 0z"
      }));
    case "sparkles":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5l3 3M15.5 15.5l3 3M5.5 18.5l3-3M15.5 8.5l3-3"
      }));
    case "ai":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 2l1.8 4.7L18 8l-3.6 3 1 4.8L12 13.6 8.6 16l1-4.8L6 8l4.2-1.3z"
      }));
    case "money":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "6",
        width: "18",
        height: "12",
        rx: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "2.5"
      }));
    case "wallet":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "6",
        width: "18",
        height: "13",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 10h18M16 14h2"
      }));
    case "phone":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "7",
        y: "2",
        width: "10",
        height: "20",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M11 18h2"
      }));
    case "target":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "5"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "1.4"
      }));
    case "trophy":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M7 4h10v4a5 5 0 0 1-10 0V4z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M9 18h6M10 18v-3M14 18v-3M8 21h8"
      }));
    case "ladder":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"
      }));
    case "rocket":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M4 14c0-6 5-11 11-11l5 5c0 6-5 11-11 11l-5-5z"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "14",
        cy: "9",
        r: "1.6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 14l-3 3M5 19l-1 1"
      }));
    case "check":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 12l4 4 10-10"
      }));
    case "settings":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19 12a7 7 0 0 0-.2-1.7l2-1.6-2-3.4-2.5.9a7 7 0 0 0-3-1.7L13 2h-4l-.3 2.5a7 7 0 0 0-3 1.7L3.2 5.3l-2 3.4 2 1.6A7 7 0 0 0 3 12c0 .6.1 1.2.2 1.7l-2 1.6 2 3.4 2.5-.9a7 7 0 0 0 3 1.7L11 22h4l.3-2.5a7 7 0 0 0 3-1.7l2.5.9 2-3.4-2-1.6c.1-.5.2-1.1.2-1.7z"
      }));
    case "info":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 8h.01M11 12h1v5h1"
      }));
    case "review":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M21 12c0 4-4 7-9 7-1.4 0-2.7-.2-3.9-.6L3 20l1.5-4.3C3.5 14.5 3 13.3 3 12c0-4 4-7 9-7s9 3 9 7z"
      }));
    case "sunrise":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 18h18M12 4v6M8 8l4-4 4 4M2 22h20M5 14a7 7 0 0 1 14 0"
      }));
    case "lightning":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M13 2L4 14h6l-1 8 9-12h-6l1-8z"
      }));
    case "external":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M14 4h6v6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M10 14L20 4"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"
      }));
    case "share":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "6",
        cy: "12",
        r: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "18",
        cy: "6",
        r: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "18",
        cy: "18",
        r: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 11l8-4M8 13l8 4"
      }));
    case "lock":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "5",
        y: "11",
        width: "14",
        height: "9",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 11V8a4 4 0 0 1 8 0v3"
      }));
    case "copy":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "9",
        y: "9",
        width: "11",
        height: "11",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 15V5a2 2 0 0 1 2-2h8"
      }));
    case "logout":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M16 17l5-5-5-5M21 12H9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
      }));
    case "globe":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "9"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"
      }));
    case "percent":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M19 5L5 19"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "7.5",
        cy: "7.5",
        r: "2.5"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "16.5",
        cy: "16.5",
        r: "2.5"
      }));
    case "receipt":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 3v18l2-1.5L9 21l2-1.5L13 21l2-1.5L17 21l2-1.5V3l-2 1.5L15 3l-2 1.5L11 3 9 4.5 7 3 5 4.5z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M8 8h8M8 12h8M8 16h5"
      }));
    case "link":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"
      }));
    case "banknote":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "2",
        y: "6",
        width: "20",
        height: "12",
        rx: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "12",
        r: "2.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M6 9v6M18 9v6"
      }));
    case "refund":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 7v6h6"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 13a9 9 0 1 0 3-7.7L3 7"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 8v4l3 2"
      }));
    case "crown":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M3 8l4 4 5-7 5 7 4-4v9H3z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M3 21h18"
      }));
    case "medal":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("circle", {
        cx: "12",
        cy: "15",
        r: "5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 11L7 3M15 11l2-8M10.5 3h3"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M12 13.5l.7 1.4 1.5.2-1.1 1 .3 1.5-1.4-.8-1.4.8.3-1.5-1.1-1 1.5-.2z"
      }));
    case "flag":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M5 21V4M5 4h12l-2 4 2 4H5"
      }));
    case "device":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "4",
        y: "2",
        width: "16",
        height: "20",
        rx: "2.5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M10 19h4"
      }));
    case "idcard":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "5",
        width: "18",
        height: "14",
        rx: "2"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "8",
        cy: "11",
        r: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M5 16c.5-1.5 1.7-2.3 3-2.3s2.5.8 3 2.3M14 9h4M14 12h4M14 15h2"
      }));
    case "shield":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 3l8 3v6c0 4.5-3.2 7.7-8 9-4.8-1.3-8-4.5-8-9V6z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 12l2 2 4-4"
      }));
    case "report":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M6 2h9l5 5v15H6z"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M14 2v5h5"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M9 13l2 2 3-4"
      }));
    case "fire":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("path", {
        d: "M12 2c1 3-1 4-2 6-1.5 3 .5 5 2 5s3-1.5 3-4c2 1.5 2 4 2 5a5 5 0 0 1-10 0c0-3 2-5 3-7 1-2 2-3 2-5z"
      }));
    case "menu2":
      return /*#__PURE__*/React.createElement("svg", p, /*#__PURE__*/React.createElement("rect", {
        x: "3",
        y: "4",
        width: "18",
        height: "16",
        rx: "2"
      }), /*#__PURE__*/React.createElement("path", {
        d: "M7 9h6M7 13h4"
      }), /*#__PURE__*/React.createElement("circle", {
        cx: "16.5",
        cy: "10",
        r: "1"
      }));
    default:
      return null;
  }
};
const Sparkline = ({
  data,
  color = "var(--primary)",
  height = 22
}) => {
  const max = Math.max(...data),
    min = Math.min(...data);
  const w = 100,
    h = height;
  const pts = data.map((v, i) => {
    const x = i / (data.length - 1) * w;
    const y = h - (v - min) / (max - min || 1) * (h - 3) - 1.5;
    return `${x},${y}`;
  }).join(" ");
  const [lx, ly] = pts.split(" ").slice(-1)[0].split(",");
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: `0 0 ${w} ${h}`,
    preserveAspectRatio: "none",
    style: {
      width: "100%",
      height: h,
      color
    }
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    points: pts
  }), /*#__PURE__*/React.createElement("circle", {
    cx: lx,
    cy: ly,
    r: "1.8",
    fill: "currentColor"
  }));
};
const Avatar = ({
  name,
  color = "purple",
  lg = false
}) => {
  const i = name.split(" ").map(s => s[0]).slice(0, 2).join("").toUpperCase();
  const cls = {
    purple: "",
    coral: "coral",
    amber: "amber",
    green: "green",
    sky: "sky"
  }[color] || "";
  return /*#__PURE__*/React.createElement("div", {
    className: `avatar ${cls} ${lg ? "lg" : ""}`
  }, i);
};
const StatusPill = ({
  status
}) => {
  const map = {
    live: "Live",
    draft: "Draft",
    scheduled: "Scheduled",
    paused: "Paused",
    expired: "Expired",
    attention: "Needs attention",
    purple: "Active"
  };
  return /*#__PURE__*/React.createElement("span", {
    className: `status ${status}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), map[status] || status);
};

// =============== DATA ===============
const members = [{
  n: "Eleanor Whitcombe",
  v: 24,
  s: "£4,180",
  t: "Gold",
  seg: "Loyal regular",
  last: "Yesterday",
  reviews: 3,
  color: "purple"
}, {
  n: "James Holloway",
  v: 14,
  s: "£2,080",
  t: "Gold",
  seg: "Loyal regular",
  last: "3 days ago",
  reviews: 1,
  color: "coral"
}, {
  n: "Charles Pemberton",
  v: 18,
  s: "£3,140",
  t: "Gold",
  seg: "High-value",
  last: "1 week ago",
  reviews: 0,
  color: "green"
}, {
  n: "Charlotte Bramley",
  v: 5,
  s: "£920",
  t: "Silver",
  seg: "Review advocate",
  last: "6 days ago",
  reviews: 2,
  color: "amber"
}, {
  n: "Isabella Fairfax",
  v: 6,
  s: "£1,080",
  t: "Silver",
  seg: "Review advocate",
  last: "5 days ago",
  reviews: 4,
  color: "amber"
}, {
  n: "Thomas Ashby",
  v: 8,
  s: "£1,420",
  t: "Silver",
  seg: "At-risk",
  last: "38 days ago",
  reviews: 0,
  color: "coral"
}, {
  n: "Olivia Hartwell",
  v: 11,
  s: "£1,920",
  t: "Silver",
  seg: "At-risk",
  last: "42 days ago",
  reviews: 1,
  color: "purple"
}, {
  n: "Sophie Atkinson",
  v: 1,
  s: "£62",
  t: "Bronze",
  seg: "First-timer",
  last: "2 hours ago",
  reviews: 0,
  color: "green"
}, {
  n: "Henry Pritchard",
  v: 1,
  s: "£32",
  t: "Bronze",
  seg: "First-timer",
  last: "4 days ago",
  reviews: 0,
  color: "sky"
}, {
  n: "Beatrice Mitford",
  v: 3,
  s: "£352",
  t: "Bronze",
  seg: "Returning",
  last: "2 weeks ago",
  reviews: 0,
  color: "sky"
}];
const campaignSeed = [{
  id: "c1",
  n: "Tier 2 unlock — 3 visits in 30d",
  status: "live",
  aud: "Returning",
  ch: ["Post-payment", "In-app"],
  red: "142 / 220",
  redP: 65,
  infl: "£18.9k",
  cost: "£3.0k",
  end: "in 11d",
  goal: "loyalty"
}, {
  id: "c2",
  n: "Review advocates · £10 credit",
  status: "live",
  aud: "Review advocates",
  ai: true,
  ch: ["WhatsApp", "Email"],
  red: "17 / 24",
  redP: 71,
  infl: "£6.4k",
  cost: "£1.4k",
  end: "in 22d",
  goal: "reviews"
}, {
  id: "c3",
  n: "Quiet hours — Tue/Wed 2–5pm",
  status: "live",
  aud: "Everyone",
  ch: ["WhatsApp", "Discovery"],
  red: "38 / 90",
  redP: 42,
  infl: "£6.4k",
  cost: "£1.3k",
  end: "recurring",
  goal: "offpeak"
}, {
  id: "c4",
  n: "Welcome — First Visit 15%",
  status: "attention",
  aud: "First-timers",
  ch: ["Restaurant page"],
  red: "11 / 64",
  redP: 17,
  infl: "£2.2k",
  cost: "£0.5k",
  end: "in 16d",
  goal: "new"
}, {
  id: "c5",
  n: "Birthday treat — May",
  status: "scheduled",
  aud: "Birthday this month",
  ch: ["Email"],
  red: "— / 28",
  redP: 0,
  infl: "—",
  cost: "—",
  end: "starts May 18",
  goal: "loyalty"
}, {
  id: "c6",
  n: "Winback — 30+ day lapsed",
  status: "draft",
  aud: "At-risk regulars",
  ai: true,
  ch: ["WhatsApp"],
  red: "— / 42",
  redP: 0,
  infl: "—",
  cost: "—",
  end: "—",
  goal: "winback"
}, {
  id: "c7",
  n: "Wine pairing — Thursdays",
  status: "paused",
  aud: "Wine drinkers",
  ch: ["Post-payment"],
  red: "6 / 40",
  redP: 15,
  infl: "£1.8k",
  cost: "£0.4k",
  end: "paused",
  goal: "loyalty"
}];
const segmentSeed = [{
  n: "Review advocates",
  d: "Posted 4★+ review in last 60d",
  c: 17,
  ai: true,
  col: "green",
  trend: "up",
  d2: "+5 this wk"
}, {
  n: "At-risk regulars",
  d: "3+ visits then 30+ days silent",
  c: 42,
  ai: true,
  col: "coral",
  trend: "down",
  d2: "+9 this wk"
}, {
  n: "Tier-2 stuck",
  d: "In Bronze with 2 visits",
  c: 72,
  ai: true,
  col: "amber",
  trend: "up",
  d2: "+18 this wk"
}, {
  n: "High average spend",
  d: "Avg bill > £42, 3+ visits",
  c: 38,
  ai: true,
  col: "purple",
  trend: "up",
  d2: "+3 this wk"
}, {
  n: "Bill-splitters",
  d: "Split a bill 2+ times",
  c: 84,
  ai: true,
  col: "sky",
  trend: "up",
  d2: "+12 this wk"
}];
const goals = [{
  id: "new",
  ic: "users",
  col: "green",
  t: "Bring new customers",
  d: "Welcome offer for net-new diners."
}, {
  id: "firstback",
  ic: "target",
  col: "sky",
  t: "Bring back guests",
  d: "Time-bound nudge after first visit."
}, {
  id: "loyalty",
  ic: "club",
  col: "purple",
  t: "Reward loyal guests",
  d: "Unlock perks for top tier members."
}, {
  id: "mission",
  ic: "trophy",
  col: "amber",
  t: "Run a mission",
  d: "Gamified ladder — spend or visit milestones each unlock a reward."
}, {
  id: "winback",
  ic: "sunrise",
  col: "coral",
  t: "Reactivate at-risk",
  d: "Welcome-back for drifting guests."
}, {
  id: "reviews",
  ic: "review",
  col: "amber",
  t: "Boost reviews",
  d: "Reward verified 5★ reviews."
}, {
  id: "offpeak",
  ic: "clock",
  col: "sky",
  t: "Fill quiet hours",
  d: "Auto-offer on slow days/slots."
}];
const benefitsList = [{
  id: "pctoff",
  l: "% off the bill",
  d: "A straight percentage taken off the bill subtotal at checkout. Best for first-visit or quiet-hour pushes.",
  ex: "15% off",
  ic: "gift"
}, {
  id: "flatoff",
  l: "Flat £off",
  d: "A fixed £amount deducted from the bill. Predictable cost per redemption — easier to budget than %.",
  ex: "£10 off",
  ic: "money"
}, {
  id: "credit",
  l: "Wallet credit",
  d: "Issued as qlub wallet credit the diner can spend on their next visit. Strongest pull for repeat behaviour.",
  ex: "£8 credit",
  ic: "wallet"
}, {
  id: "cashback",
  l: "Cashback",
  d: "A percentage of the bill is returned to the diner's wallet after payment. Rewards spend instead of capping it.",
  ex: "5% back",
  ic: "money"
}, {
  id: "free",
  l: "Free item",
  d: "A specific menu item added at no charge — dessert, side, drink. Great surprise-and-delight, low perceived cost.",
  ex: "Free dessert",
  ic: "gift"
}, {
  id: "bogo",
  l: "BOGO (Buy One Get One)",
  d: "Buy one qualifying item, get a second free or half-price. Drives bigger orders and group visits.",
  ex: "2-for-1 mains",
  ic: "gift"
}, {
  id: "upgrade",
  l: "Tier upgrade",
  d: "Bumps the diner straight to a higher loyalty tier. Use to thank a milestone visit or kickstart a stuck segment.",
  ex: "Silver tier",
  ic: "club"
}, {
  id: "booking",
  l: "Priority booking",
  d: "Members see your booking windows earlier than other diners. Soft, no-cost perk that scales infinitely.",
  ex: "24h early",
  ic: "clock"
}];
const channelsList = [{
  id: "resto",
  ic: "store",
  l: "Restaurant page",
  d: "Banner on your profile",
  cost: "free"
}, {
  id: "checkout",
  ic: "qr",
  l: "Pay-at-table checkout",
  d: "Visible during payment",
  cost: "free"
}, {
  id: "post",
  ic: "phone",
  l: "Post-payment",
  d: "Shown after a paid bill",
  cost: "free"
}, {
  id: "disc",
  ic: "diamond",
  l: "qlub+ discovery",
  d: "Network discovery feed",
  cost: "free"
}, {
  id: "wa",
  ic: "phone",
  l: "WhatsApp",
  d: "1-tap to opted-in members",
  perMsg: 0.04
}, {
  id: "email",
  ic: "external",
  l: "Email",
  d: "For opted-in members",
  perMsg: 0.01
}];
const audiencesByGoal = {
  new: {
    label: "First-timers",
    count: 286
  },
  firstback: {
    label: "First-time guests (last 7d)",
    count: 64
  },
  loyalty: {
    label: "Returning at 2 visits",
    count: 72
  },
  mission: {
    label: "All members",
    count: 1248
  },
  winback: {
    label: "At-risk regulars",
    count: 42
  },
  reviews: {
    label: "Review advocates",
    count: 17
  },
  offpeak: {
    label: "Everyone",
    count: 1248
  }
};

// =============== UI ATOMS ===============
const AppHeader = ({
  title,
  sub,
  onBack,
  right
}) => /*#__PURE__*/React.createElement("div", {
  className: "app-header"
}, onBack && /*#__PURE__*/React.createElement("button", {
  className: "back",
  onClick: onBack
}, /*#__PURE__*/React.createElement(Icon, {
  name: "chevL",
  size: 18
})), /*#__PURE__*/React.createElement("div", {
  className: "h-mid"
}, sub && /*#__PURE__*/React.createElement("div", {
  className: "h-sub"
}, sub), /*#__PURE__*/React.createElement("h1", null, title)), right);
const BigTitle = ({
  eyebrow,
  title,
  sub
}) => /*#__PURE__*/React.createElement("div", {
  className: "bigtitle"
}, eyebrow && /*#__PURE__*/React.createElement("div", {
  className: "eyebrow"
}, eyebrow), /*#__PURE__*/React.createElement("h1", null, title), sub && /*#__PURE__*/React.createElement("div", {
  className: "sub"
}, sub));
const BottomNav = ({
  route,
  onRoute,
  onCreate
}) => {
  const items = [{
    key: "home",
    ic: "home",
    l: "Home",
    dot: true
  }, {
    key: "operate",
    ic: "pulse",
    l: "Operate",
    live: true
  }, {
    key: "_create",
    create: true
  }, {
    key: "grow",
    ic: "trendUp",
    l: "Grow"
  }, {
    key: "money",
    ic: "banknote",
    l: "Money"
  }];
  // highlight the tab whose category owns the current route
  const operateRoutes = ["operate", "pulse", "waiters", "paytable", "devices", "pricing"];
  const growRoutes = ["grow", "campaigns", "myclub", "reviews", "referral", "network", "competitors", "templates", "segments"];
  const moneyRoutes = ["money", "finance", "payments", "analytics", "reports"];
  const activeFor = k => k === "home" ? route === "home" || route === "actions" : k === "operate" ? operateRoutes.includes(route) : k === "grow" ? growRoutes.includes(route) : k === "money" ? moneyRoutes.includes(route) : false;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "fab",
    onClick: onCreate
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 22,
    stroke: 2.2
  })), /*#__PURE__*/React.createElement("nav", {
    className: "tabbar"
  }, items.map(it => it.create ? /*#__PURE__*/React.createElement("div", {
    key: it.key,
    style: {
      flex: 1
    }
  }) : /*#__PURE__*/React.createElement("button", {
    key: it.key,
    className: `tab ${activeFor(it.key) ? "active" : ""}`,
    onClick: () => onRoute(it.key)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: it.ic,
    size: 20,
    className: "tab-ic",
    stroke: 1.9
  }), it.l, it.dot && !activeFor(it.key) && /*#__PURE__*/React.createElement("span", {
    className: "tab-dot",
    style: {
      background: "var(--coral)"
    }
  }), it.live && !activeFor(it.key) && /*#__PURE__*/React.createElement("span", {
    className: "tab-dot",
    style: {
      background: "var(--green)"
    }
  })))));
};
Object.assign(window, {
  Icon,
  Sparkline,
  Avatar,
  StatusPill,
  AppHeader,
  BigTitle,
  BottomNav,
  members,
  campaignSeed,
  segmentSeed,
  goals,
  benefitsList,
  channelsList,
  audiencesByGoal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/shared.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/team-finance.jsx
try { (() => {
// Team & Finance sections: Waiters (missions/levels), User Management, Devices & Staff, Finance, Payments, Reports
// Globals: WaitersScreen, UserManagementScreen, DevicesStaffScreen, FinanceScreen, PaymentsScreen, ReportsScreen

const waiterRoster = [{
  id: "w1",
  n: "James Holloway",
  role: "Senior Server",
  color: "coral",
  level: 7,
  levelName: "Gold",
  xp: 2840,
  xpNext: 3200,
  rating: 4.8,
  upsell: "£4,210",
  tables: 312,
  missions: 3,
  streak: 12
}, {
  id: "w2",
  n: "Isabella Fairfax",
  role: "Server",
  color: "amber",
  level: 5,
  levelName: "Silver",
  xp: 1680,
  xpNext: 2000,
  rating: 4.7,
  upsell: "£2,940",
  tables: 248,
  missions: 2,
  streak: 6
}, {
  id: "w3",
  n: "Charlotte Bramley",
  role: "Front of House",
  color: "green",
  level: 4,
  levelName: "Silver",
  xp: 1240,
  xpNext: 1600,
  rating: 4.4,
  upsell: "£1,820",
  tables: 196,
  missions: 2,
  streak: 3
}, {
  id: "w4",
  n: "Henry Pritchard",
  role: "Junior Server",
  color: "sky",
  level: 2,
  levelName: "Bronze",
  xp: 480,
  xpNext: 800,
  rating: 4.1,
  upsell: "£640",
  tables: 88,
  missions: 1,
  streak: 0
}];
const levelColors = {
  Gold: "#d79b3d",
  Silver: "#9a98a4",
  Bronze: "#c07a4a"
};

// ============================== WAITERS ==============================
const WaitersScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("leaderboard");
  const [detail, setDetail] = React.useState(null);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [rewardAddOpen, setRewardAddOpen] = React.useState(false);
  if (detail) return /*#__PURE__*/React.createElement(WaiterDetail, {
    w: detail,
    onBack: () => setDetail(null)
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Waiters",
    sub: "Missions, levels & performance",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => setCreateOpen(true)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["leaderboard", "Leaderboard"], ["missions", "Missions"], ["rewards", "Rewards"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "leaderboard" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-12"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "This month's leaders"), /*#__PURE__*/React.createElement("span", {
    className: "f-11",
    style: {
      opacity: .7
    }
  }, "by XP earned")), /*#__PURE__*/React.createElement("div", {
    className: "row",
    style: {
      alignItems: "flex-end",
      justifyContent: "center",
      gap: 10
    }
  }, [waiterRoster[1], waiterRoster[0], waiterRoster[2]].map((w, i) => {
    const place = i === 1 ? 1 : i === 0 ? 2 : 3;
    const h = place === 1 ? 70 : place === 2 ? 52 : 40;
    return /*#__PURE__*/React.createElement("div", {
      key: w.id,
      style: {
        flex: 1,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: w.n,
      color: w.color,
      lg: place === 1
    }), /*#__PURE__*/React.createElement("div", {
      className: "f-11 fw-7 mt-6",
      style: {
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, w.n.split(" ")[0]), /*#__PURE__*/React.createElement("div", {
      className: "f-10",
      style: {
        opacity: .7
      }
    }, w.xp, " XP"), /*#__PURE__*/React.createElement("div", {
      style: {
        height: h,
        background: place === 1 ? "linear-gradient(180deg,#e4b769,#d79b3d)" : "rgba(255,255,255,.16)",
        borderRadius: "8px 8px 0 0",
        marginTop: 8,
        display: "grid",
        placeItems: "center",
        fontFamily: "Fraunces",
        fontWeight: 700,
        fontSize: 16
      }
    }, place));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "All waiters"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, waiterRoster.length, " active")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, waiterRoster.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: w.id,
    className: "card card-pad",
    onClick: () => setDetail(w),
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif fw-7 text-muted",
    style: {
      width: 18,
      textAlign: "center"
    }
  }, i + 1), /*#__PURE__*/React.createElement(Avatar, {
    name: w.n,
    color: w.color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, w.n), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5,
      background: levelColors[w.levelName] + "22",
      color: levelColors[w.levelName]
    }
  }, "Lv ", w.level, " \xB7 ", w.levelName)), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, w.upsell, " upsell \xB7 ", w.rating, "\u2605 \xB7 ", w.streak > 0 ? `🔥 ${w.streak}d streak` : "no streak")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    className: "text-mute"
  })), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center mt-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "progress amber",
    style: {
      flex: 1,
      height: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: w.xp / w.xpNext * 100 + "%"
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-10 text-muted fw-7"
  }, w.xp, "/", w.xpNext, " XP")))))), tab === "missions" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Active missions"), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7 mt-4"
  }, "8 running \xB7 3 completed this week")), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: () => setCreateOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " New"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Team missions"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "everyone")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Upsell Champion",
    d: "Sell 50 desserts this week",
    ic: "fire",
    col: "coral",
    prog: 38,
    goal: 50,
    reward: "300 XP + £40 bonus",
    lead: "James H."
  }, {
    n: "5★ Service",
    d: "Earn 20 five-star reviews",
    ic: "medal",
    col: "amber",
    prog: 14,
    goal: 20,
    reward: "250 XP",
    lead: "Isabella F."
  }].map((m, i) => /*#__PURE__*/React.createElement(MissionCard, {
    key: i,
    m: m
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Individual missions"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "assigned")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Wine pairing push",
    d: "Henry · sell 15 wine pairings",
    ic: "banknote",
    col: "purple",
    prog: 6,
    goal: 15,
    reward: "200 XP",
    lead: "Henry P."
  }, {
    n: "Table turnaround",
    d: "Charlotte · avg < 75 min",
    ic: "clock",
    col: "sky",
    prog: 9,
    goal: 12,
    reward: "180 XP",
    lead: "Charlotte B."
  }].map((m, i) => /*#__PURE__*/React.createElement(MissionCard, {
    key: i,
    m: m
  })))), tab === "rewards" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Reward catalogue"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11",
    onClick: () => setRewardAddOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "£40 cash bonus",
    d: "Redeem 600 XP",
    ic: "banknote",
    col: "green",
    claimed: 4
  }, {
    n: "Extra day off",
    d: "Redeem 1,200 XP",
    ic: "calendar",
    col: "sky",
    claimed: 1
  }, {
    n: "Restaurant voucher £25",
    d: "Redeem 400 XP",
    ic: "gift",
    col: "coral",
    claimed: 7
  }, {
    n: "Employee of the month",
    d: "Top XP each month",
    ic: "crown",
    col: "amber",
    claimed: 1
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${r.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.d))), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10
    }
  }, r.claimed, " claimed"))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trophy",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Waiters redeem XP for rewards in their staff app. You approve high-value claims before they're paid out."))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), createOpen && /*#__PURE__*/React.createElement(CreateMissionSheet, {
    onClose: () => setCreateOpen(false)
  }), rewardAddOpen && /*#__PURE__*/React.createElement(AddRewardSheet, {
    onClose: () => setRewardAddOpen(false)
  }));
};
const MissionCard = ({
  m
}) => /*#__PURE__*/React.createElement("div", {
  className: "card card-pad"
}, /*#__PURE__*/React.createElement("div", {
  className: "row between center mb-10"
}, /*#__PURE__*/React.createElement("div", {
  className: "row gap-10 center"
}, /*#__PURE__*/React.createElement("div", {
  className: `action-ic ${m.col}`
}, /*#__PURE__*/React.createElement(Icon, {
  name: m.ic,
  size: 14
})), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "f-13 fw-7"
}, m.n), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-4"
}, m.d))), /*#__PURE__*/React.createElement("span", {
  className: "tag",
  style: {
    fontSize: 9.5,
    background: "var(--primary-50)",
    color: "var(--primary)"
  }
}, m.reward)), /*#__PURE__*/React.createElement("div", {
  className: "row gap-8 center"
}, /*#__PURE__*/React.createElement("div", {
  className: "progress amber",
  style: {
    flex: 1,
    height: 7
  }
}, /*#__PURE__*/React.createElement("span", {
  style: {
    width: m.prog / m.goal * 100 + "%"
  }
})), /*#__PURE__*/React.createElement("span", {
  className: "f-11 fw-7"
}, m.prog, "/", m.goal)), /*#__PURE__*/React.createElement("div", {
  className: "f-11 text-muted mt-8"
}, "Leading: ", /*#__PURE__*/React.createElement("b", {
  style: {
    color: "var(--ink)"
  }
}, m.lead)));
const WaiterDetail = ({
  w,
  onBack
}) => {
  const [assignOpen, setAssignOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: w.n,
    sub: `${w.role} · Level ${w.level}`,
    onBack: onBack
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: `linear-gradient(135deg,${levelColors[w.levelName]},#1b1a1f)`,
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: w.n,
    color: w.color,
    lg: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "medal",
    size: 15
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Level ", w.level, " \xB7 ", w.levelName)), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .8
    }
  }, w.streak > 0 ? `🔥 ${w.streak}-day streak` : "Build a streak this week"))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 8,
      borderRadius: 9999,
      background: "rgba(255,255,255,.2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: w.xp / w.xpNext * 100 + "%",
      height: "100%",
      background: "#fff",
      borderRadius: 9999
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7"
  }, w.xp, "/", w.xpNext, " XP")), /*#__PURE__*/React.createElement("div", {
    className: "f-10 mt-6",
    style: {
      opacity: .7
    }
  }, w.xpNext - w.xp, " XP to Level ", w.level + 1)), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid mt-14"
  }, [["Upsell", w.upsell, "banknote"], ["Rating", w.rating + "★", "review"], ["Tables", w.tables, "table"], ["Missions", w.missions + " active", "flag"]].map(([l, v, ic]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 11
  }), " ", l), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Assigned missions"), /*#__PURE__*/React.createElement("button", {
    className: "link f-11",
    onClick: () => setAssignOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Assign")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Wine pairing push",
    prog: 6,
    goal: 15,
    reward: "200 XP",
    ic: "banknote",
    col: "purple"
  }, {
    n: "Upsell Champion",
    prog: 11,
    goal: 15,
    reward: "300 XP + £40",
    ic: "fire",
    col: "coral"
  }, {
    n: "5★ Service",
    prog: 8,
    goal: 10,
    reward: "250 XP",
    ic: "medal",
    col: "amber"
  }].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${m.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: m.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, m.n)), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5,
      background: "var(--primary-50)",
      color: "var(--primary)"
    }
  }, m.reward)), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "progress amber",
    style: {
      flex: 1,
      height: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: m.prog / m.goal * 100 + "%"
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7"
  }, m.prog, "/", m.goal))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Rewards earned")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    n: "£40 cash bonus",
    when: "Last week",
    ic: "banknote",
    col: "green"
  }, {
    n: "Employee of the month",
    when: "May",
    ic: "crown",
    col: "amber"
  }, {
    n: "£25 voucher",
    when: "2 weeks ago",
    ic: "gift",
    col: "coral"
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${r.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.when)), /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    style: {
      color: "var(--green)"
    }
  })))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mt-14",
    onClick: () => setAssignOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 13
  }), " Assign new mission"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), assignOpen && /*#__PURE__*/React.createElement(CreateMissionSheet, {
    onClose: () => setAssignOpen(false),
    presetWaiter: w
  }));
};
const CreateMissionSheet = ({
  onClose,
  presetWaiter
}) => {
  const [assignTo, setAssignTo] = React.useState(presetWaiter ? "one" : "team");
  const [waiter, setWaiter] = React.useState(presetWaiter ? presetWaiter.id : "w1");
  const [type, setType] = React.useState("upsell");
  const [target, setTarget] = React.useState(50);
  const [xp, setXp] = React.useState(250);
  const types = [{
    k: "upsell",
    l: "Upsell items",
    ic: "banknote",
    unit: "items"
  }, {
    k: "reviews",
    l: "Earn reviews",
    ic: "medal",
    unit: "reviews"
  }, {
    k: "tables",
    l: "Serve tables",
    ic: "table",
    unit: "tables"
  }, {
    k: "speed",
    l: "Fast turnaround",
    ic: "clock",
    unit: "min avg"
  }, {
    k: "tips",
    l: "Tips collected",
    ic: "gift",
    unit: "£"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "New mission",
    sub: "Set an objective & reward",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Assign to"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-18"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${assignTo === "team" ? "active" : ""}`,
    onClick: () => setAssignTo("team")
  }, "Whole team"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${assignTo === "one" ? "active" : ""}`,
    onClick: () => setAssignTo("one")
  }, "One waiter")), assignTo === "one" && /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mb-18"
  }, waiterRoster.map(w => /*#__PURE__*/React.createElement("div", {
    key: w.id,
    className: `radio-card ${waiter === w.id ? "sel" : ""}`,
    style: {
      marginBottom: 0
    },
    onClick: () => setWaiter(w.id)
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: w.n,
    color: w.color
  }), /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, w.n), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, w.role, " \xB7 Lv ", w.level)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, waiter === w.id && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Objective"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, types.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.k,
    className: `chip ${type === t.k ? "active" : ""}`,
    onClick: () => setType(t.k)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: t.ic,
    size: 11
  }), " ", t.l))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Target ", /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 14,
      color: "var(--primary)"
    }
  }, target, " ", types.find(t => t.k === type).unit)), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "5",
    max: "100",
    step: "5",
    value: target,
    onChange: e => setTarget(+e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "field-label mt-14 mb-8"
  }, "Timeframe"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6"
  }, ["This week", "2 weeks", "This month"].map((t, i) => /*#__PURE__*/React.createElement("button", {
    key: t,
    className: `chip ${i === 0 ? "active" : ""}`
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Reward"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-12"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted fw-7",
    style: {
      minWidth: 54
    }
  }, "XP"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, [100, 200, 250, 300, 500].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${xp === v ? "active" : ""}`,
    onClick: () => setXp(v)
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "+ Cash bonus on completion"), /*#__PURE__*/React.createElement("div", {
    className: "switch on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flag",
    size: 13
  }), " Launch mission")));
};

// ============================== USER MANAGEMENT ==============================
const permissionGroups = [{
  g: "Operate",
  perms: [{
    k: "pulse",
    l: "Live Floor (Pulse)"
  }, {
    k: "paytable",
    l: "Pay at Table"
  }, {
    k: "devices",
    l: "Devices & Staff"
  }, {
    k: "pricing",
    l: "Price Management"
  }, {
    k: "missions",
    l: "Create waiter missions"
  }]
}, {
  g: "Grow",
  perms: [{
    k: "rewards",
    l: "Create & edit rewards"
  }, {
    k: "members",
    l: "View & edit members"
  }, {
    k: "reviews",
    l: "Reply to reviews"
  }, {
    k: "referral",
    l: "Manage referrals"
  }]
}, {
  g: "Money",
  perms: [{
    k: "viewRevenue",
    l: "View revenue & analytics"
  }, {
    k: "finance",
    l: "Finance & payouts"
  }, {
    k: "refunds",
    l: "Approve refunds"
  }]
}, {
  g: "Admin",
  perms: [{
    k: "users",
    l: "Manage users & roles"
  }, {
    k: "settings",
    l: "Restaurant settings"
  }, {
    k: "billing",
    l: "Billing"
  }]
}];
const allPermKeys = permissionGroups.flatMap(g => g.perms.map(p => p.k));
const rolePresets = {
  "Owner": allPermKeys,
  "Manager": ["pulse", "paytable", "devices", "pricing", "missions", "rewards", "members", "reviews", "referral", "viewRevenue", "refunds", "users"],
  "Front of House": ["pulse", "members", "reviews"],
  "Staff": ["pulse", "missions"]
};
const UserManagementScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("users");
  const [usersList, setUsersList] = React.useState([{
    n: "Eleanor Whitfield",
    email: "eleanor@thealbion.co.uk",
    role: "Owner",
    color: "purple",
    status: "active"
  }, {
    n: "James Holloway",
    email: "james@thealbion.co.uk",
    role: "Manager",
    color: "coral",
    status: "active"
  }, {
    n: "Charlotte Bramley",
    email: "charlotte@thealbion.co.uk",
    role: "Front of House",
    color: "amber",
    status: "active"
  }, {
    n: "Henry Pritchard",
    email: "henry@thealbion.co.uk",
    role: "Staff",
    color: "sky",
    status: "pending"
  }]);
  const [roles, setRoles] = React.useState([{
    n: "Owner",
    d: "Full access to everything, including billing & finance",
    count: 1,
    locked: true,
    perms: rolePresets["Owner"]
  }, {
    n: "Manager",
    d: "Rewards, members, reviews, staff — no billing",
    count: 2,
    perms: rolePresets["Manager"]
  }, {
    n: "Front of House",
    d: "Pulse, members view, reviews reply",
    count: 3,
    perms: rolePresets["Front of House"]
  }, {
    n: "Staff",
    d: "Pulse + their own missions only",
    count: 6,
    perms: rolePresets["Staff"]
  }]);
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [editRole, setEditRole] = React.useState(null); // role object or "new"

  const saveRole = (data, isNew) => {
    if (isNew) setRoles([...roles, {
      ...data,
      count: 0
    }]);else setRoles(roles.map(r => r.n === editRole.n ? {
      ...r,
      ...data
    } : r));
    setEditRole(null);
  };
  const inviteUser = u => {
    setUsersList([{
      ...u,
      status: "pending",
      color: "green"
    }, ...usersList]);
    setInviteOpen(false);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "User Management",
    sub: "Admins, roles & permissions",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: () => tab === "roles" ? setEditRole("new") : setInviteOpen(true)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["users", "Users"], ["roles", "Roles"], ["access", "Access log"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "users" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mb-14",
    onClick: () => setInviteOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Invite a user"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, usersList.map((u, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: u.n,
    color: u.color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, u.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4",
    style: {
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    }
  }, u.email)), /*#__PURE__*/React.createElement("div", {
    className: "member-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10
    }
  }, u.role), /*#__PURE__*/React.createElement("span", {
    className: `status ${u.status === "active" ? "live" : "scheduled"}`,
    style: {
      padding: "2px 7px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), u.status === "active" ? "Active" : "Pending"))), u.status === "pending" && /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mt-10"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 11
  }), " Resend invite"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm"
  }, "Cancel")))))), tab === "roles" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Roles"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11",
    onClick: () => setEditRole("new")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add role")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, roles.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    style: {
      cursor: r.locked ? "default" : "pointer"
    },
    onClick: () => !r.locked && setEditRole(r)
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center",
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, r.n), r.locked && /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 11,
    className: "text-mute"
  })), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.d))), r.locked ? /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10
    }
  }, r.count) : /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: e => {
      e.stopPropagation();
      setEditRole(r);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 11
  }), " Edit")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mt-10",
    style: {
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5
    }
  }, r.perms.length, "/", allPermKeys.length, " permissions"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 9.5
    }
  }, r.count, " user", r.count !== 1 ? "s" : ""))))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setEditRole("new")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add new role")), tab === "access" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Recent activity")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    u: "James Holloway",
    a: "Paused 'Wine pairing' reward",
    when: "2h ago",
    ic: "pause"
  }, {
    u: "Eleanor Whitfield",
    a: "Updated service charge to 12.5%",
    when: "Yesterday",
    ic: "percent"
  }, {
    u: "Charlotte Bramley",
    a: "Replied to a 3★ review",
    when: "Yesterday",
    ic: "review"
  }, {
    u: "James Holloway",
    a: "Created mission 'Upsell Champion'",
    when: "2 days ago",
    ic: "flag"
  }].map((l, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: l.ic,
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, l.a), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, l.u)), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, l.when))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), inviteOpen && /*#__PURE__*/React.createElement(InviteUserSheet, {
    roles: roles,
    onClose: () => setInviteOpen(false),
    onInvite: inviteUser
  }), editRole && /*#__PURE__*/React.createElement(RoleEditorSheet, {
    role: editRole === "new" ? null : editRole,
    onClose: () => setEditRole(null),
    onSave: saveRole
  }));
};

// ============================== DEVICES & STAFF ==============================
const DevicesStaffScreen = ({
  onBack
}) => {
  const [tab, setTab] = React.useState("devices");
  const [troubleshoot, setTroubleshoot] = React.useState(null);
  const [pairOpen, setPairOpen] = React.useState(false);
  const [addStaffOpen, setAddStaffOpen] = React.useState(false);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Devices & Staff",
    sub: "POS, terminals & team",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["devices", "Devices"], ["staff", "Staff"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "devices" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8
    }
  }, [["Online", "4", "green"], ["Offline", "1", "coral"], ["Total", "5", "purple"]].map(([l, v, col]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card card-pad",
    style: {
      textAlign: "center",
      padding: "12px 6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 22,
      fontWeight: 600,
      color: `var(--${col})`,
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7 mt-4",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".08em"
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Connected devices")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Counter iPad",
    m: "iPad Pro 11\"",
    loc: "Front counter",
    on: false,
    last: "3h ago",
    col: "coral"
  }, {
    n: "Server POS 1",
    m: "Sunmi T2",
    loc: "Main floor",
    on: true,
    last: "now",
    col: "green"
  }, {
    n: "Server POS 2",
    m: "Sunmi T2",
    loc: "Main floor",
    on: true,
    last: "now",
    col: "green"
  }, {
    n: "Kitchen display",
    m: "Android tablet",
    loc: "Pass",
    on: true,
    last: "now",
    col: "green"
  }, {
    n: "Card terminal",
    m: "Stripe BBPOS",
    loc: "Mobile",
    on: true,
    last: "2m ago",
    col: "green"
  }].map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${d.on ? "green" : "coral"}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "device",
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, d.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, d.m, " \xB7 ", d.loc))), /*#__PURE__*/React.createElement("div", {
    className: "member-right"
  }, /*#__PURE__*/React.createElement("span", {
    className: `status ${d.on ? "live" : "attention"}`,
    style: {
      padding: "2px 8px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), d.on ? "Online" : "Offline"), /*#__PURE__*/React.createElement("span", {
    className: "f-10 text-muted"
  }, d.last))), !d.on && /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm mt-10",
    onClick: () => setTroubleshoot(d)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 11
  }), " Troubleshoot")))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setPairOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Pair a new device")), tab === "staff" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mb-14",
    onClick: () => setAddStaffOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add staff member"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, waiterRoster.map((w, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: w.n,
    color: w.color
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, w.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, w.role, " \xB7 PIN \u2022\u2022", 1000 + i)), /*#__PURE__*/React.createElement("span", {
    className: "status live",
    style: {
      padding: "2px 8px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "On shift")))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center",
    style: {
      opacity: .65
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Sophie Atkinson",
    color: "green"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Sophie Atkinson"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Front of House \xB7 In trial")), /*#__PURE__*/React.createElement("span", {
    className: "status draft",
    style: {
      padding: "2px 8px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "Off"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), troubleshoot && /*#__PURE__*/React.createElement(TroubleshootSheet, {
    device: troubleshoot,
    onClose: () => setTroubleshoot(null)
  }), pairOpen && /*#__PURE__*/React.createElement(PairDeviceSheet, {
    onClose: () => setPairOpen(false)
  }), addStaffOpen && /*#__PURE__*/React.createElement(AddStaffSheet, {
    onClose: () => setAddStaffOpen(false)
  }));
};

// ===== Devices & Staff sheets =====
const TroubleshootSheet = ({
  device,
  onClose
}) => {
  const [step, setStep] = React.useState(0);
  const steps = [{
    ic: "device",
    t: "Check the device is powered on",
    d: "Make sure the screen is awake and plugged in."
  }, {
    ic: "globe",
    t: "Check Wi-Fi connection",
    d: "Confirm it's on the venue network, not guest Wi-Fi."
  }, {
    ic: "refund",
    t: "Restart the qlub app",
    d: "Close and reopen the app on the device."
  }, {
    ic: "check",
    t: "Re-test a QR scan",
    d: "Scan any table QR to confirm payments work."
  }];
  const done = step >= steps.length;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet",
    style: {
      maxHeight: "80%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Troubleshoot"), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 15
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic coral"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "device",
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, device.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, device.m, " \xB7 last seen ", device.last)))), !done ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-7 mb-10",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".08em"
    }
  }, "Step ", step + 1, " of ", steps.length), /*#__PURE__*/React.createElement("div", {
    className: "steps-strip",
    style: {
      background: "transparent",
      padding: "0 0 14px"
    }
  }, steps.map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: i < step ? "done" : i === step ? "active" : ""
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-12 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: steps[step].ic,
    size: 16
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, steps[step].t), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, steps[step].d))))) : /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic green",
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      margin: "0 auto 10px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 20,
    stroke: 2.4
  })), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600
    }
  }, "Device is back online"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, device.n, " reconnected. QR scans are working again."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, !done ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Close"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: () => setStep(step + 1)
  }, step === steps.length - 1 ? "Finish check" : "Done — next step")) : /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Done")));
};
const PairDeviceSheet = ({
  onClose
}) => {
  const [type, setType] = React.useState("pos");
  const [paired, setPaired] = React.useState(false);
  const code = "84 21 09";
  const types = [["pos", "Server POS"], ["ipad", "iPad / tablet"], ["kds", "Kitchen display"], ["terminal", "Card terminal"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Pair a new device",
    sub: "Connect hardware to The Albion",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, !paired ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Device type"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, types.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${type === k ? "active" : ""}`,
    onClick: () => setType(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted"
  }, "On the new device, open the qlub app and enter this pairing code:"), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 38,
      fontWeight: 600,
      letterSpacing: "0.1em",
      margin: "14px 0",
      color: "var(--primary)"
    }
  }, code), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted"
  }, "Code expires in 10 minutes")), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Or scan the QR shown on the device's pairing screen with your phone camera."))) : /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic green",
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      margin: "0 auto 10px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 20,
    stroke: 2.4
  })), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600
    }
  }, "Device paired"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, types.find(t => t[0] === type)[1], " is now connected and online."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), !paired ? /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: () => setPaired(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "device",
    size: 13
  }), " I've entered the code") : /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, "Done")));
};
const AddStaffSheet = ({
  onClose
}) => {
  const [first, setFirst] = React.useState("");
  const [last, setLast] = React.useState("");
  const [role, setRole] = React.useState("Server");
  const roles = ["Senior Server", "Server", "Junior Server", "Front of House", "Head Chef", "Commis Chef", "Reservations"];
  const valid = first.trim().length > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Add staff member",
    sub: "Create a staff profile & PIN",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-row",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "First name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: first,
    onChange: e => setFirst(e.target.value),
    placeholder: "Sophie"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Last name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: last,
    onChange: e => setLast(e.target.value),
    placeholder: "Atkinson"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Role"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, roles.map(r => /*#__PURE__*/React.createElement("button", {
    key: r,
    className: `chip ${role === r ? "active" : ""}`,
    onClick: () => setRole(r)
  }, r))), /*#__PURE__*/React.createElement("div", {
    className: "alert info"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "A 4-digit clock-in PIN is generated automatically. Staff use it to log into the POS and their missions app."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Add staff member")));
};
const AddRewardSheet = ({
  onClose
}) => {
  const [name, setName] = React.useState("");
  const [type, setType] = React.useState("cash");
  const [xp, setXp] = React.useState(600);
  const types = [["cash", "Cash bonus"], ["voucher", "Voucher"], ["timeoff", "Time off"], ["perk", "Perk / recognition"]];
  const valid = name.trim().length > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Add a reward",
    sub: "Add to the staff XP catalogue",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Reward name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "e.g. \xA350 cash bonus"
  })), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Type"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, types.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${type === k ? "active" : ""}`,
    onClick: () => setType(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "XP cost to redeem"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, [200, 400, 600, 1000, 1200].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${xp === v ? "active" : ""}`,
    onClick: () => setXp(v)
  }, v, " XP")))), /*#__PURE__*/React.createElement("div", {
    className: "row between center mt-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Requires owner approval"), /*#__PURE__*/React.createElement("div", {
    className: "switch on"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Add reward")));
};

// ============================== FINANCE ==============================
const FinanceScreen = ({
  onBack,
  onRoute
}) => {
  const [tab, setTab] = React.useState("overview");
  const [bankOpen, setBankOpen] = React.useState(false);
  const [statement, setStatement] = React.useState(null);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Finance",
    sub: "Payouts, fees & statements",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["overview", "Overview"], ["payouts", "Payouts"], ["statements", "Statements"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${tab === k ? "active" : ""}`,
    onClick: () => setTab(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, tab === "overview" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      color: "#c4a7ff"
    }
  }, "Next payout"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-6",
    style: {
      fontSize: 30,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, "\xA38,420.60"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-6",
    style: {
      opacity: .78
    }
  }, "Arrives Mon 9 Jun \xB7 to HSBC \u2022\u20224471"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      marginTop: 14
    }
  }, [["Gross", "£9,840"], ["Fees", "−£1,420"], ["Tips", "£1,200"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      background: "rgba(255,255,255,.10)",
      borderRadius: 10,
      padding: "8px 10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 15,
      fontWeight: 600
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10",
    style: {
      opacity: .78,
      marginTop: 2,
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "This month")), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid"
  }, [["Net revenue", "£62.4k", "banknote", "green"], ["qlub fees", "£1.9k", "percent", "coral"], ["Tips to staff", "£4.8k", "gift", "purple"], ["Refunds", "£340", "refund", "amber"]].map(([l, v, ic, col]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: ic,
    size: 11
  }), " ", l), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Fee breakdown")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, [["qlub platform fee", "1.2% of GMV", "£748"], ["Card processing", "1.4% + £0.20", "£890"], ["Payout fee", "£0.50 per payout", "£12"], ["Chargebacks", "2 disputes", "£270"]].map(([l, d, v], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "row between center",
    style: {
      padding: "10px 0",
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, d)), /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 15,
      color: "var(--coral)"
    }
  }, v)))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => onRoute("payments")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "receipt",
    size: 13
  }), " View all transactions")), tab === "payouts" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Payout history"), /*#__PURE__*/React.createElement("span", {
    className: "link f-11"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 11
  }), " Export")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [{
    d: "2 Jun 2026",
    v: "£7,840.20",
    status: "Paid",
    cls: "live"
  }, {
    d: "26 May 2026",
    v: "£6,210.00",
    status: "Paid",
    cls: "live"
  }, {
    d: "19 May 2026",
    v: "£8,940.50",
    status: "Paid",
    cls: "live"
  }, {
    d: "9 Jun 2026",
    v: "£8,420.60",
    status: "Scheduled",
    cls: "scheduled"
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic green"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "banknote",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, p.v), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, p.d, " \xB7 HSBC \u2022\u20224471")), /*#__PURE__*/React.createElement("span", {
    className: `status ${p.cls}`,
    style: {
      padding: "2px 8px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), p.status)))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Payout settings")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Schedule"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Weekly \xB7 Mondays")), /*#__PURE__*/React.createElement("div", {
    className: "row between center mt-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Bank account"), /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "HSBC \u2022\u20224471")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setBankOpen(true)
  }, "Manage bank details"))), tab === "statements" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Monthly statements")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, ["May 2026", "April 2026", "March 2026", "February 2026"].map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none",
      cursor: "pointer"
    },
    onClick: () => setStatement(m)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic",
    style: {
      background: "var(--bg-2)",
      color: "var(--ink-2)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "report",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, m, " statement"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "PDF \xB7 VAT-ready")), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: e => {
      e.stopPropagation();
      setStatement(m);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 11
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Statements include itemised fees, tips, VAT and refunds \u2014 hand straight to your accountant."))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), bankOpen && /*#__PURE__*/React.createElement(BankDetailsSheet, {
    onClose: () => setBankOpen(false)
  }), statement && /*#__PURE__*/React.createElement(StatementSheet, {
    month: statement,
    onClose: () => setStatement(null)
  }));
};

// ===== Finance sheets =====
const BankDetailsSheet = ({
  onClose
}) => {
  const [name, setName] = React.useState("The Albion Restaurants Ltd");
  const [sort, setSort] = React.useState("40-12-08");
  const [acct, setAcct] = React.useState("••••4471");
  const [schedule, setSchedule] = React.useState("weekly");
  const valid = name.trim() && /^\d{2}-\d{2}-\d{2}$/.test(sort);
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Bank details",
    sub: "Where payouts are sent",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Account name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "field-row",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.4fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Sort code *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: sort,
    onChange: e => setSort(e.target.value),
    placeholder: "40-12-08"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Account no."), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: acct,
    onChange: e => setAcct(e.target.value)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Payout schedule"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${schedule === k ? "active" : ""}`,
    onClick: () => setSchedule(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "alert info"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Bank changes require owner verification and take effect from the next payout cycle."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Save bank details")));
};
const StatementSheet = ({
  month,
  onClose
}) => /*#__PURE__*/React.createElement("div", {
  className: "sheet full",
  style: {
    zIndex: 70
  }
}, /*#__PURE__*/React.createElement(AppHeader, {
  title: `${month} statement`,
  sub: "VAT-ready \xB7 The Albion",
  onBack: onClose,
  right: /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 16
  }))
}), /*#__PURE__*/React.createElement("div", {
  className: "scroll",
  style: {
    paddingTop: 14
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "card card-pad",
  style: {
    background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
    color: "#fff",
    border: "none"
  }
}, /*#__PURE__*/React.createElement("div", {
  className: "eyebrow",
  style: {
    color: "#c4a7ff"
  }
}, "Net payout"), /*#__PURE__*/React.createElement("div", {
  className: "serif mt-6",
  style: {
    fontSize: 28,
    fontWeight: 600,
    letterSpacing: "-0.02em",
    lineHeight: 1
  }
}, "\xA348,210.40"), /*#__PURE__*/React.createElement("div", {
  className: "f-12 mt-6",
  style: {
    opacity: .78
  }
}, month, " \xB7 4 payouts")), /*#__PURE__*/React.createElement("div", {
  className: "sect-head"
}, /*#__PURE__*/React.createElement("h2", null, "Breakdown")), /*#__PURE__*/React.createElement("div", {
  className: "card",
  style: {
    overflow: "hidden"
  }
}, [["Gross sales", "£62,400.00"], ["qlub fees", "−£1,920.00"], ["Card processing", "−£890.00"], ["Refunds", "−£340.00"], ["Tips collected", "£4,820.00"], ["VAT (20%)", "£10,400.00"]].map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
  key: l,
  className: "card-row",
  style: {
    borderTop: i ? "1px solid var(--line)" : "none"
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    flex: 1
  },
  className: "f-13 fw-7"
}, l), /*#__PURE__*/React.createElement("span", {
  className: "f-12 fw-7",
  style: {
    color: v.startsWith("−") ? "var(--coral)" : "var(--ink)"
  }
}, v)))), /*#__PURE__*/React.createElement("div", {
  className: "row gap-8 mt-14"
}, /*#__PURE__*/React.createElement("button", {
  className: "btn ghost block"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "external",
  size: 12
}), " PDF"), /*#__PURE__*/React.createElement("button", {
  className: "btn ghost block"
}, /*#__PURE__*/React.createElement(Icon, {
  name: "external",
  size: 12
}), " CSV")), /*#__PURE__*/React.createElement("button", {
  className: "btn primary block mt-10",
  onClick: onClose
}, /*#__PURE__*/React.createElement(Icon, {
  name: "phone",
  size: 13
}), " Email to accountant"), /*#__PURE__*/React.createElement("div", {
  style: {
    height: 14
  }
})));

// ============================== PAYMENTS ==============================
const PaymentsScreen = ({
  onBack
}) => {
  const [status, setStatus] = React.useState("all");
  const txns = [{
    id: "503739",
    table: "Table 1",
    status: "Accepted",
    paid: "£42.00",
    bill: "£42.00",
    tip: "£5.00",
    when: "Today 19:22",
    cls: "live"
  }, {
    id: "503740",
    table: "Table 1",
    status: "Accepted",
    paid: "£128.53",
    bill: "£132.00",
    tip: "£0.00",
    when: "Today 19:22",
    cls: "live"
  }, {
    id: "356121",
    table: "Table 4",
    status: "Accepted",
    paid: "£47.00",
    bill: "£47.00",
    tip: "£6.00",
    when: "Today 19:21",
    cls: "live"
  }, {
    id: "723144",
    table: "Table 9",
    status: "Refunded",
    paid: "£62.21",
    bill: "£62.21",
    tip: "£0.00",
    when: "Today 19:17",
    cls: "attention"
  }, {
    id: "610228",
    table: "Counter",
    status: "Accepted",
    paid: "£18.40",
    bill: "£18.40",
    tip: "£2.00",
    when: "Today 18:55",
    cls: "live"
  }, {
    id: "598001",
    table: "Table 6",
    status: "Pending",
    paid: "£0.00",
    bill: "£84.00",
    tip: "£0.00",
    when: "Today 18:40",
    cls: "scheduled"
  }];
  const filtered = status === "all" ? txns : txns.filter(t => t.status.toLowerCase() === status);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Payments",
    sub: "Last 30 days \xB7 412 transactions",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "external",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "4px 16px 10px",
      background: "#fff",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      background: "var(--bg-2)",
      borderRadius: 12,
      padding: "9px 12px"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 15,
    className: "text-muted"
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Search by order ID",
    style: {
      flex: 1,
      outline: "none",
      background: "transparent",
      border: "none",
      fontSize: 13.5
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      paddingTop: 10
    }
  }, [["all", "All"], ["accepted", "Accepted"], ["pending", "Pending"], ["refunded", "Refunded"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${status === k ? "active" : ""}`,
    onClick: () => setStatus(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      marginBottom: 8
    }
  }, [["Today", "£3,820"], ["Tips", "£148"], ["Refunds", "£62"]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card card-pad",
    style: {
      textAlign: "center",
      padding: "12px 6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 18,
      fontWeight: 600,
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7 mt-4",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".08em"
    }
  }, l)))), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, filtered.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple",
    style: {
      width: 32,
      height: 32,
      borderRadius: 9
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "qr",
    size: 13
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "#", t.id), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, t.table, " \xB7 ", t.when))), /*#__PURE__*/React.createElement("span", {
    className: `status ${t.cls}`,
    style: {
      padding: "2px 8px",
      fontSize: 9.5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), t.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 8,
      paddingTop: 8,
      borderTop: "1px solid var(--line)"
    }
  }, [["Paid", t.paid], ["Bill", t.bill], ["Tip", t.tip]].map(([l, v]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-10 text-muted fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".08em"
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7 mt-4"
  }, v))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};

// ============================== REPORTS (used inside Analytics) ==============================
const reportList = [{
  id: "revenue",
  n: "Revenue report",
  d: "Daily revenue, covers, avg spend",
  ic: "banknote",
  col: "green"
}, {
  id: "sales",
  n: "Sales by item",
  d: "Best & worst sellers, margins",
  ic: "menu2",
  col: "amber"
}, {
  id: "staff",
  n: "Staff performance",
  d: "Upsell, tips, ratings per server",
  ic: "medal",
  col: "coral"
}, {
  id: "loyalty",
  n: "Loyalty report",
  d: "Members, repeat rate, reward ROI",
  ic: "club",
  col: "purple"
}, {
  id: "tax",
  n: "Tax & VAT report",
  d: "VAT-ready breakdown for accounting",
  ic: "receipt",
  col: "sky"
}, {
  id: "tips",
  n: "Tips report",
  d: "Tip distribution by staff & period",
  ic: "gift",
  col: "green"
}];

// Deterministic mock data per report type so the preview feels real
const reportData = {
  revenue: {
    unit: "£",
    kpis: [["Gross revenue", "£62,400"], ["Covers", "1,842"], ["Avg spend", "£33.9"], ["Best day", "Sat · £4,180"]],
    rows: [["Mon", "£6,240"], ["Tue", "£5,180"], ["Wed", "£7,020"], ["Thu", "£8,640"], ["Fri", "£11,200"], ["Sat", "£13,800"], ["Sun", "£10,320"]]
  },
  sales: {
    unit: "",
    kpis: [["Items sold", "4,920"], ["Top seller", "Roast venison"], ["Best margin", "Mushroom pie"], ["Avg margin", "61%"]],
    rows: [["Roast venison", "312 · £8,736"], ["Dry-aged ribeye", "208 · £7,904"], ["Cod fillet", "264 · £6,864"], ["Sticky toffee", "410 · £3,690"], ["Cheese board", "96 · £1,344"]]
  },
  staff: {
    unit: "",
    kpis: [["Top upsell", "James · £4,210"], ["Top rated", "James · 4.8★"], ["Avg tip", "11.4%"], ["Tables served", "844"]],
    rows: [["James Holloway", "£4,210 · 4.8★"], ["Isabella Fairfax", "£2,940 · 4.7★"], ["Charlotte Bramley", "£1,820 · 4.4★"], ["Henry Pritchard", "£640 · 4.1★"]]
  },
  loyalty: {
    unit: "",
    kpis: [["Members", "1,248"], ["Repeat rate", "38%"], ["Reward ROI", "6.8×"], ["Influenced", "£62.4k"]],
    rows: [["New members", "+184"], ["Returning", "412"], ["At-risk", "42"], ["Reward redemptions", "412"], ["Avg reward cost", "£10"]]
  },
  tax: {
    unit: "£",
    kpis: [["Net sales", "£52,000"], ["VAT (20%)", "£10,400"], ["Service charge", "£6,500"], ["Gross", "£62,400"]],
    rows: [["Food (20%)", "£8,200 VAT"], ["Drinks (20%)", "£1,800 VAT"], ["Service charge", "£6,500"], ["Refunds", "−£340"]]
  },
  tips: {
    unit: "£",
    kpis: [["Total tips", "£4,820"], ["Avg tip", "11.4%"], ["Card tips", "£4,180"], ["Cash tips", "£640"]],
    rows: [["James Holloway", "£1,240"], ["Isabella Fairfax", "£980"], ["Charlotte Bramley", "£820"], ["Henry Pritchard", "£410"], ["Pooled / kitchen", "£1,370"]]
  }
};
const ReportsScreen = ({
  onBack
}) => {
  const [build, setBuild] = React.useState(null); // report id being generated
  const [exports, setExports] = React.useState([{
    n: "Revenue report · May",
    when: "2 Jun"
  }, {
    n: "Staff performance · May",
    when: "1 Jun"
  }, {
    n: "Tax & VAT · Q1",
    when: "15 May"
  }]);
  const [view, setView] = React.useState(null); // generated report to view
  const [scheduleOpen, setScheduleOpen] = React.useState(false);
  if (view) return /*#__PURE__*/React.createElement(ReportView, {
    report: view,
    onBack: () => setView(null)
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Reports",
    sub: "Scheduled & on-demand",
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "report",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "Auto-reports")), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Weekly summary emailed every Monday 8am"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "To eleanor@thealbion.co.uk \xB7 2 recipients"), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm mt-12",
    onClick: () => setScheduleOpen(true)
  }, "Manage schedule")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Generate a report")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, reportList.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    style: {
      cursor: "pointer"
    },
    onClick: () => setBuild(r)
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${r.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: r.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, r.d))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary sm",
    onClick: e => {
      e.stopPropagation();
      setBuild(r);
    }
  }, "Generate"))))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Recent exports")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, exports.map((e, i) => {
    const baseId = reportList.find(r => e.n.startsWith(r.n))?.id || "revenue";
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "card-row",
      style: {
        borderTop: i ? "1px solid var(--line)" : "none",
        cursor: "pointer"
      },
      onClick: () => setView({
        ...reportList.find(r => r.id === baseId),
        cfg: {
          rangeLabel: e.n.split(" · ")[1] || "Last 30 days",
          branch: "soho",
          group: "day",
          format: ["pdf"]
        }
      })
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic",
      style: {
        background: "var(--bg-2)",
        color: "var(--ink-2)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "report",
      size: 13
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7"
    }, e.n), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-4"
    }, "Exported ", e.when, " \xB7 CSV + PDF")), /*#__PURE__*/React.createElement("button", {
      className: "btn ghost sm",
      onClick: ev => {
        ev.stopPropagation();
        setView({
          ...reportList.find(r => r.id === baseId),
          cfg: {
            rangeLabel: e.n.split(" · ")[1] || "Last 30 days",
            branch: "soho",
            group: "day",
            format: ["pdf"]
          }
        });
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "external",
      size: 11
    })));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })), scheduleOpen && /*#__PURE__*/React.createElement(ReportScheduleSheet, {
    onClose: () => setScheduleOpen(false)
  }), build && /*#__PURE__*/React.createElement(GenerateReportSheet, {
    report: build,
    onClose: () => setBuild(null),
    onGenerate: cfg => {
      const rep = {
        ...build,
        cfg
      };
      setExports([{
        n: `${build.n} · ${cfg.rangeLabel}`,
        when: "Just now"
      }, ...exports]);
      setBuild(null);
      setView(rep);
    }
  }));
};

// ===== Generate sheet — filters + options =====
const rangeOptions = [["7d", "Last 7 days"], ["30d", "Last 30 days"], ["mtd", "This month"], ["qtd", "This quarter"], ["custom", "Custom range"]];
const GenerateReportSheet = ({
  report,
  onClose,
  onGenerate
}) => {
  const [range, setRange] = React.useState("30d");
  const [from, setFrom] = React.useState("2026-05-09");
  const [to, setTo] = React.useState("2026-06-08");
  const [branch, setBranch] = React.useState("soho");
  const [group, setGroup] = React.useState("day");
  const [format, setFormat] = React.useState(["pdf"]);
  const [busy, setBusy] = React.useState(false);
  const toggleFormat = f => setFormat(format.includes(f) ? format.filter(x => x !== f) : [...format, f]);
  const rangeLabel = range === "custom" ? `${new Date(from).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  })}–${new Date(to).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  })}` : rangeOptions.find(([k]) => k === range)[1];
  const run = () => {
    setBusy(true);
    setTimeout(() => onGenerate({
      range,
      rangeLabel,
      branch,
      group,
      format
    }), 850);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Generate report",
    sub: report.n,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: `action-ic ${report.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: report.ic,
    size: 15
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, report.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, report.d)))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Date range"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, rangeOptions.map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${range === k ? "active" : ""}`,
    onClick: () => setRange(k)
  }, l))), range === "custom" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-row",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "From"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "date",
    value: from,
    onChange: e => setFrom(e.target.value)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "To"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "date",
    value: to,
    onChange: e => setTo(e.target.value)
  })))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Branch"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["soho", "Soho"], ["maryle", "Marylebone"], ["all", "All branches"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${branch === k ? "active" : ""}`,
    onClick: () => setBranch(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Group by"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["day", "Day"], ["week", "Week"], ["month", "Month"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${group === k ? "active" : ""}`,
    onClick: () => setGroup(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Format"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["pdf", "PDF"], ["csv", "CSV"], ["xlsx", "Excel"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${format.includes(k) ? "active" : ""}`,
    onClick: () => toggleFormat(k)
  }, format.includes(k) && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 10
  }), " ", l))), /*#__PURE__*/React.createElement("div", {
    className: "alert info"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Preview shows on screen instantly. Selected formats (", format.map(f => f.toUpperCase()).join(", ") || "none", ") are saved to Recent exports."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: busy || format.length === 0,
    onClick: run
  }, busy ? "Generating…" : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "report",
    size: 13
  }), " Generate"))));
};

// ===== Generated report view =====
const ReportView = ({
  report,
  onBack
}) => {
  const data = reportData[report.id] || reportData.revenue;
  const max = Math.max(...data.rows.map(([, v]) => parseFloat(String(v).replace(/[^0-9.]/g, "")) || 0));
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(AppHeader, {
    title: report.n,
    sub: `${report.cfg.rangeLabel} · ${report.cfg.branch === "all" ? "All branches" : report.cfg.branch === "maryle" ? "Marylebone" : "Soho"}`,
    onBack: onBack,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "external",
      size: 15
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "scroll",
    style: {
      paddingTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff",
      border: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 11,
      background: "rgba(255,255,255,.16)",
      display: "grid",
      placeItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: report.ic,
    size: 16
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, report.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 mt-4",
    style: {
      opacity: .75
    }
  }, report.cfg.rangeLabel, " \xB7 grouped by ", report.cfg.group))), /*#__PURE__*/React.createElement("span", {
    className: "status",
    style: {
      background: "rgba(255,255,255,.14)",
      color: "#fff",
      padding: "3px 9px",
      fontSize: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot",
    style: {
      background: "#7ee8a0"
    }
  }), "Ready"))), /*#__PURE__*/React.createElement("div", {
    className: "kpi-grid mt-14"
  }, data.kpis.map(([l, v], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "kpi-mini"
  }, /*#__PURE__*/React.createElement("div", {
    className: "l"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "v",
    style: {
      fontSize: 18
    }
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Breakdown"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, data.rows.length, " rows")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, data.rows.map(([l, v], i) => {
    const num = parseFloat(String(v).replace(/[^0-9.]/g, "")) || 0;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "card-row",
      style: {
        borderTop: i ? "1px solid var(--line)" : "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7"
    }, l), /*#__PURE__*/React.createElement("div", {
      className: "progress mt-6",
      style: {
        height: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: (max ? num / max * 100 : 0) + "%"
      }
    }))), /*#__PURE__*/React.createElement("span", {
      className: "f-12 fw-7",
      style: {
        marginLeft: 12,
        whiteSpace: "nowrap"
      }
    }, v));
  })), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Export")), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, (report.cfg.format.length ? report.cfg.format : ["pdf"]).map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    className: "btn ghost block"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 12
  }), " ", f.toUpperCase()))), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block mt-10"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 13
  }), " Email this report"), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 14
    }
  })));
};

// ============================== INVITE USER ==============================
const InviteUserSheet = ({
  roles,
  onClose,
  onInvite
}) => {
  const [first, setFirst] = React.useState("");
  const [last, setLast] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState("Front of House");
  const [method, setMethod] = React.useState("email"); // email | sms
  const valid = first.trim() && /.+@.+\..+/.test(email);
  const selectedRole = roles.find(r => r.n === role);
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Invite a user",
    sub: "Send an invite to join the panel",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-row",
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "First name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: first,
    onChange: e => setFirst(e.target.value),
    placeholder: "Sophie"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Last name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: last,
    onChange: e => setLast(e.target.value),
    placeholder: "Atkinson"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Email *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "sophie@thealbion.co.uk"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Send invite via"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-18"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${method === "email" ? "active" : ""}`,
    onClick: () => setMethod("email")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 11
  }), " Email"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${method === "sms" ? "active" : ""}`,
    onClick: () => setMethod("sms")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "phone",
    size: 11
  }), " SMS")), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Assign a role"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, roles.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.n,
    className: `radio-card ${role === r.n ? "sel" : ""}`,
    style: {
      marginBottom: 0
    },
    onClick: () => setRole(r.n)
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-ic action-ic purple"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, r.n), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, r.d)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, role === r.n && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  }))))), selectedRole && /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shield",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, selectedRole.n, " can access ", /*#__PURE__*/React.createElement("b", null, selectedRole.perms.length, " of ", allPermKeys.length), " areas. They'll set their own password from the invite link."))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: () => onInvite({
      n: `${first} ${last}`.trim(),
      email,
      role
    })
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "external",
    size: 13
  }), " Send invite")));
};

// ============================== ROLE EDITOR (edit + add) ==============================
const RoleEditorSheet = ({
  role,
  onClose,
  onSave
}) => {
  const isNew = !role;
  const [name, setName] = React.useState(role?.n || "");
  const [desc, setDesc] = React.useState(role?.d || "");
  const [perms, setPerms] = React.useState(new Set(role?.perms || ["pulse"]));
  const [base, setBase] = React.useState("");
  const toggle = k => {
    const s = new Set(perms);
    s.has(k) ? s.delete(k) : s.add(k);
    setPerms(s);
  };
  const toggleGroup = g => {
    const keys = g.perms.map(p => p.k);
    const allOn = keys.every(k => perms.has(k));
    const s = new Set(perms);
    keys.forEach(k => allOn ? s.delete(k) : s.add(k));
    setPerms(s);
  };
  const applyPreset = p => {
    setBase(p);
    setPerms(new Set(rolePresets[p]));
  };
  const valid = name.trim() && perms.size > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: isNew ? "Add new role" : "Edit role",
    sub: isNew ? "Define a custom permission set" : `Editing ${role.n}`,
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Role name *"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "e.g. Shift Supervisor"
  }), /*#__PURE__*/React.createElement("div", {
    className: "field-label mt-14",
    style: {
      marginBottom: 6
    }
  }, "Description"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: desc,
    onChange: e => setDesc(e.target.value),
    placeholder: "What this role can do"
  })), isNew && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Start from a preset"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-18",
    style: {
      flexWrap: "wrap"
    }
  }, Object.keys(rolePresets).filter(p => p !== "Owner").map(p => /*#__PURE__*/React.createElement("button", {
    key: p,
    className: `chip ${base === p ? "active" : ""}`,
    onClick: () => applyPreset(p)
  }, p)), /*#__PURE__*/React.createElement("button", {
    className: `chip ${base === "blank" ? "active" : ""}`,
    onClick: () => {
      setBase("blank");
      setPerms(new Set());
    }
  }, "Blank"))), /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      margin: 0
    }
  }, "Permissions"), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10
    }
  }, perms.size, "/", allPermKeys.length)), /*#__PURE__*/React.createElement("div", {
    className: "col gap-12"
  }, permissionGroups.map(g => {
    const keys = g.perms.map(p => p.k);
    const onCount = keys.filter(k => perms.has(k)).length;
    return /*#__PURE__*/React.createElement("div", {
      key: g.g,
      className: "card",
      style: {
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "card-row",
      style: {
        background: "var(--bg-2)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-12 fw-7",
      style: {
        flex: 1,
        textTransform: "uppercase",
        letterSpacing: ".08em"
      }
    }, g.g), /*#__PURE__*/React.createElement("button", {
      className: "f-11 fw-7",
      style: {
        color: "var(--primary)"
      },
      onClick: () => toggleGroup(g)
    }, onCount === keys.length ? "Clear" : "All")), g.perms.map((p, i) => /*#__PURE__*/React.createElement("div", {
      key: p.k,
      className: "card-row",
      style: {
        borderTop: "1px solid var(--line)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      },
      className: "f-13 fw-7"
    }, p.l), /*#__PURE__*/React.createElement("div", {
      className: `switch ${perms.has(p.k) ? "on" : ""}`,
      onClick: () => toggle(p.k)
    }, /*#__PURE__*/React.createElement("div", {
      className: "thumb"
    })))));
  })), !isNew && /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    style: {
      color: "var(--rose)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trash",
    size: 13
  }), " Delete role")), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: !valid,
    onClick: () => onSave({
      n: name.trim(),
      d: desc || `Custom role · ${perms.size} permissions`,
      perms: [...perms]
    }, isNew)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " ", isNew ? "Create role" : "Save changes")));
};

// ===== Report schedule sheet =====
const ReportScheduleSheet = ({
  onClose
}) => {
  const [on, setOn] = React.useState(true);
  const [freq, setFreq] = React.useState("weekly");
  const [day, setDay] = React.useState("Mon");
  const [reps, setReps] = React.useState(["eleanor@thealbion.co.uk", "james@thealbion.co.uk"]);
  const [email, setEmail] = React.useState("");
  const addRep = () => {
    if (/.+@.+\..+/.test(email)) {
      setReps([...reps, email]);
      setEmail("");
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Report schedule",
    sub: "Automatic summary emails",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Auto-reports"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Email a summary on a schedule")), /*#__PURE__*/React.createElement("div", {
    className: `switch ${on ? "on" : ""}`,
    onClick: () => setOn(!on)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  })))), on && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Frequency"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["daily", "Daily"], ["weekly", "Weekly"], ["monthly", "Monthly"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${freq === k ? "active" : ""}`,
    onClick: () => setFreq(k)
  }, l))), freq === "weekly" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Send on"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    className: `chip ${day === d ? "active" : ""}`,
    onClick: () => setDay(d)
  }, d)))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Recipients"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mb-12"
  }, reps.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row between center",
    style: {
      padding: "8px 12px",
      background: "var(--bg-2)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7",
    style: {
      minWidth: 0,
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, r), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 26,
      height: 26,
      borderRadius: 7
    },
    onClick: () => setReps(reps.filter((_, j) => j !== i))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 11
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "email",
    value: email,
    onChange: e => setEmail(e.target.value),
    placeholder: "add@email.com",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: addRep
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12
  }), " Add")))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Save schedule")));
};
Object.assign(window, {
  WaitersScreen,
  UserManagementScreen,
  DevicesStaffScreen,
  FinanceScreen,
  PaymentsScreen,
  ReportsScreen,
  InviteUserSheet,
  RoleEditorSheet,
  GenerateReportSheet,
  ReportView,
  AddRewardSheet,
  TroubleshootSheet,
  PairDeviceSheet,
  AddStaffSheet,
  BankDetailsSheet,
  StatementSheet,
  ReportScheduleSheet
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/team-finance.jsx", error: String((e && e.message) || e) }); }

// uploads/Qlub Merchant/wizard.jsx
try { (() => {
// Campaign creation wizard (mobile, 5 steps + preview)
// Globals: CreateWizard

const CreateWizard = ({
  initialGoal,
  initialAudience,
  initialCustomOpen,
  initialDraft,
  onClose
}) => {
  const [step, setStep] = React.useState(initialDraft ? 4 : initialGoal && initialGoal !== "templates" ? 1 : 0);
  const [goal, setGoal] = React.useState(initialDraft?.goal || (initialGoal && initialGoal !== "templates" ? initialGoal : "winback"));
  const [audience, setAudience] = React.useState(initialDraft?.audience || initialAudience || audiencesByGoal[initialGoal] || audiencesByGoal.winback);
  const [benefit, setBenefit] = React.useState(initialDraft?.benefit?.id || "pctoff");
  const [pctValue, setPctValue] = React.useState(initialDraft?.benefit?.value || 20);
  const [creditValue, setCreditValue] = React.useState(initialDraft?.benefit?.value || 25);
  // BOGO config
  const [bogoItem, setBogoItem] = React.useState("Mains");
  const [bogoRule, setBogoRule] = React.useState("free"); // free | half
  // Mission config (gamified ladder)
  const [missionType, setMissionType] = React.useState("visits"); // visits | spend
  const [missionRungs, setMissionRungs] = React.useState([{
    at: 3,
    reward: "Free dessert"
  }, {
    at: 6,
    reward: "£10 wallet credit"
  }, {
    at: 10,
    reward: "Silver tier unlock"
  }]);
  // Boost-review config
  const [reviewPlatforms, setReviewPlatforms] = React.useState(["google"]);
  const [reviewMinStars, setReviewMinStars] = React.useState(4);
  const [reviewReward, setReviewReward] = React.useState("credit"); // credit | pctoff | free | entry
  const [reviewCredit, setReviewCredit] = React.useState(10);
  const [reviewTiming, setReviewTiming] = React.useState("post"); // post | next | wa
  const [reviewVerify, setReviewVerify] = React.useState(true);
  const [minSpend, setMinSpend] = React.useState(initialDraft?.conditions?.minSpend ?? 80);
  const [perCap, setPerCap] = React.useState(initialDraft?.conditions?.perCustomer ?? 1);
  const [maxRed, setMaxRed] = React.useState(initialDraft?.conditions?.total ?? 100);
  const [days, setDays] = React.useState(["Mon", "Tue", "Wed", "Thu", "Sun"]);
  // Schedule
  const [startDate, setStartDate] = React.useState("2026-06-09");
  const [endDate, setEndDate] = React.useState("2026-06-23");
  const [noEnd, setNoEnd] = React.useState(false);
  const [blackoutDates, setBlackoutDates] = React.useState(["2026-06-15"]);
  const [timeWindow, setTimeWindow] = React.useState("All day");
  const [channels, setChannels] = React.useState({
    wa: true,
    post: true,
    resto: false,
    checkout: false,
    disc: false,
    email: false
  });
  const [duration, setDuration] = React.useState(initialDraft?.conditions?.window ?? 14);
  const [startsNow, setStartsNow] = React.useState(true);
  const [previewSurface, setPreviewSurface] = React.useState("post");
  const [customOpen, setCustomOpen] = React.useState(!!initialCustomOpen);
  const [aiOpen, setAiOpen] = React.useState(false);
  const [name, setName] = React.useState(() => {
    if (initialDraft?.name) return initialDraft.name;
    const map = {
      new: "Welcome — First Visit",
      firstback: "Come back this week",
      loyalty: "Tier 2 unlock",
      winback: "Welcome back — we miss you",
      reviews: "5★ thank-you",
      offpeak: "Quiet hours treat"
    };
    return map[initialGoal] || "New reward";
  });
  const totalSteps = 5;
  const isMission = goal === "mission";
  const isReviews = goal === "reviews";
  const reviewRewardText = reviewReward === "credit" ? `£${reviewCredit} wallet credit` : reviewReward === "pctoff" ? "15% off next visit" : reviewReward === "free" ? "Free dessert next visit" : "Entry to monthly £100 prize draw";
  const tooBroad = audience.count > 800;
  const tooBig = benefit === "pctoff" && pctValue >= 30;
  const goodROI = audience.count >= 20 && audience.count <= 400 && (benefit !== "pctoff" || pctValue <= 25);
  const baseRate = benefit === "pctoff" ? Math.min(0.18 + pctValue / 200, 0.45) : 0.32;
  const estRecover = Math.max(1, Math.round(audience.count * baseRate));
  const estGmv = Math.round(estRecover * 220 * 1.4);
  const estCost = benefit === "pctoff" ? Math.round(estRecover * 220 * pctValue / 100) : benefit === "cashback" ? Math.round(estRecover * 220 * pctValue / 100) : benefit === "credit" ? estRecover * creditValue : benefit === "flatoff" ? estRecover * creditValue : estRecover * 18;
  const roi = estCost ? (estGmv / estCost).toFixed(1) : "—";

  // Per-message channel send cost (WhatsApp / Email scale with audience size)
  const channelCost = channelsList.reduce((sum, c) => channels[c.id] && c.perMsg ? sum + c.perMsg * audience.count : sum, 0);
  const benefitText = isMission ? `${missionRungs.length}-step ${missionType} mission` : isReviews ? `${reviewRewardText} for a verified review` : benefit === "pctoff" ? `${pctValue}% off your bill` : benefit === "cashback" ? `${pctValue}% cashback to your wallet` : benefit === "credit" ? `£${creditValue} wallet credit` : benefit === "flatoff" ? `£${creditValue} off your bill` : benefit === "bogo" ? `Buy one ${bogoItem.toLowerCase()}, get one ${bogoRule === "free" ? "free" : "half price"}` : benefitsList.find(b => b.id === benefit).ex;
  const stepTitles = ["Goal", "Audience", "Benefit", "Rules", "Preview & publish"];
  const next = () => {
    if (step === 3 && isReviews) setPreviewSurface("post");
    step < totalSteps - 1 ? setStep(step + 1) : onClose();
  };
  const back = () => step > 0 ? setStep(step - 1) : onClose();
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full"
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: stepTitles[step],
    sub: `Step ${step + 1} of ${totalSteps}`,
    onBack: back,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "steps-strip"
  }, [0, 1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: i < step ? "done" : i === step ? "active" : ""
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, step === 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Goal"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "What outcome do you want?"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Pick a goal \u2014 we'll suggest the audience, benefit and channels for you."), /*#__PURE__*/React.createElement("div", {
    className: "ai-launcher mt-18",
    onClick: () => setAiOpen(true)
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-icon"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-l-title"
  }, "Or describe it in your own words"), /*#__PURE__*/React.createElement("div", {
    className: "ai-l-sub"
  }, "Chat with the AI assistant \u2014 it drafts the whole reward for you.")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 14,
    style: {
      opacity: .8
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10 mt-14"
  }, goals.map(g => /*#__PURE__*/React.createElement("div", {
    key: g.id,
    className: `radio-card ${goal === g.id ? "sel" : ""}`,
    onClick: () => {
      setGoal(g.id);
      setAudience(audiencesByGoal[g.id] || audience);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: `rc-ic action-ic ${g.col}`
  }, /*#__PURE__*/React.createElement(Icon, {
    name: g.ic,
    size: 15
  })), /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, g.t), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, g.d)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, goal === g.id && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  })))))), step === 1 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Audience"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "Who is this for?"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Pick a smart segment, or build your own. Audience size refreshes daily."), /*#__PURE__*/React.createElement("div", {
    className: "card mt-18",
    style: {
      background: "var(--primary-50)",
      borderColor: "#d8c4fa"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "AI suggestion for this goal")), /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-14 fw-7"
  }, audience.label), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, audience.count, " members")), /*#__PURE__*/React.createElement("span", {
    className: "status purple"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot"
  }), "Selected")))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Or pick another")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, [["All members", 1248], ["First-timers", 286], ["Returning", 412], ["Loyal regulars", 168], ["At-risk regulars", 42], ["Review advocates", 17], ["High-value (>£42/visit)", 38], ["Birthday this month", 28]].map(([l, c]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: `radio-card ${audience.label === l ? "sel" : ""}`,
    onClick: () => setAudience({
      label: l,
      count: c
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, l), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, c, " members match")), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, audience.label === l && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  }))))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setCustomOpen(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Build custom segment"), tooBroad && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Audience is broad."), " Targeting everyone often hurts ROI. Try a narrower smart segment."))), step === 2 && isMission && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Mission"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "Build the reward ladder"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Members climb as they spend or visit. Each rung unlocks a reward \u2014 a progress bar keeps them coming back."), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-18"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Track progress by"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${missionType === "visits" ? "active" : ""}`,
    onClick: () => setMissionType("visits")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "store",
    size: 12
  }), " Visits"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${missionType === "spend" ? "active" : ""}`,
    onClick: () => setMissionType("spend")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wallet",
    size: 12
  }), " Total spend")), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-10",
    style: {
      lineHeight: 1.5
    }
  }, missionType === "visits" ? "Each completed visit moves the member one step up the ladder." : "Every £ spent counts toward the next milestone.")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Reward ladder"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, missionRungs.length, " rungs")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement(MissionLadder, {
    rungs: missionRungs,
    type: missionType,
    progress: missionType === "visits" ? 2 : 120
  })), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10 mt-12"
  }, missionRungs.map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic amber",
    style: {
      width: 28,
      height: 28,
      borderRadius: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-12"
  }, i + 1)), /*#__PURE__*/React.createElement("span", {
    className: "f-13 fw-7"
  }, "Rung ", i + 1)), missionRungs.length > 1 && /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      background: "var(--bg-2)"
    },
    onClick: () => setMissionRungs(missionRungs.filter((_, j) => j !== i))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 12
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted fw-7",
    style: {
      minWidth: 74
    }
  }, missionType === "visits" ? "At visit" : "At spend"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center",
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 30,
      height: 30
    },
    onClick: () => {
      const next = [...missionRungs];
      next[i] = {
        ...r,
        at: Math.max(1, r.at - (missionType === "spend" ? 25 : 1))
      };
      setMissionRungs(next);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 10
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 18
    }
  }, missionType === "spend" ? `£${r.at}` : r.at)), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 30,
      height: 30
    },
    onClick: () => {
      const next = [...missionRungs];
      next[i] = {
        ...r,
        at: r.at + (missionType === "spend" ? 25 : 1)
      };
      setMissionRungs(next);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 10
  })))), /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Reward"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: r.reward,
    onChange: e => {
      const next = [...missionRungs];
      next[i] = {
        ...r,
        reward: e.target.value
      };
      setMissionRungs(next);
    }
  })))), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-12",
    onClick: () => {
      const lastAt = missionRungs[missionRungs.length - 1]?.at || 0;
      setMissionRungs([...missionRungs, {
        at: lastAt + (missionType === "spend" ? 50 : 2),
        reward: "New reward"
      }]);
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add a rung"), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trophy",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, "Members see a live progress bar on their club card and at checkout. Each unlock fires a celebratory notification."))), step === 2 && isReviews && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Boost reviews"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "Turn happy diners into reviews"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "After they pay, invite guests to review you \u2014 and thank them when they do. Better ratings lift your local ranking and qlub+ discovery."), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-18"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Ask for reviews on"), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, [{
    id: "google",
    n: "Google Maps",
    d: "Heaviest weight for local search",
    ic: "globe",
    col: "sky",
    you: "4.3★ · 2,840"
  }, {
    id: "tripadvisor",
    n: "Tripadvisor",
    d: "Matters for tourist discovery",
    ic: "review",
    col: "green",
    you: "4.2★ · 1,680"
  }, {
    id: "opentable",
    n: "OpenTable",
    d: "Diners who booked a table",
    ic: "calendar",
    col: "coral",
    you: "4.5★ · 720"
  }].map(p => {
    const on = reviewPlatforms.includes(p.id);
    return /*#__PURE__*/React.createElement("div", {
      key: p.id,
      className: `radio-card ${on ? "sel" : ""}`,
      style: {
        marginBottom: 0
      },
      onClick: () => setReviewPlatforms(on ? reviewPlatforms.filter(x => x !== p.id) : [...reviewPlatforms, p.id])
    }, /*#__PURE__*/React.createElement("div", {
      className: `rc-ic action-ic ${p.col}`
    }, /*#__PURE__*/React.createElement(Icon, {
      name: p.ic,
      size: 14
    })), /*#__PURE__*/React.createElement("div", {
      className: "rc-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row between"
    }, /*#__PURE__*/React.createElement("div", {
      className: "rc-title"
    }, p.n), /*#__PURE__*/React.createElement("span", {
      className: "tag",
      style: {
        fontSize: 10
      }
    }, p.you)), /*#__PURE__*/React.createElement("div", {
      className: "rc-desc"
    }, p.d)), /*#__PURE__*/React.createElement("div", {
      className: "rc-check"
    }, on && /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 12,
      stroke: 2.4
    })));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Thank-you reward")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "When they leave a review, give"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, [["credit", "Wallet credit"], ["pctoff", "% off next visit"], ["free", "Free item"], ["entry", "Prize draw entry"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${reviewReward === k ? "active" : ""}`,
    onClick: () => setReviewReward(k)
  }, l))), reviewReward === "credit" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-8"
  }, "Credit amount"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, [5, 8, 10, 15, 20].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${reviewCredit === v ? "active" : ""}`,
    onClick: () => setReviewCredit(v)
  }, "\xA3", v)))), reviewReward === "entry" && /*#__PURE__*/React.createElement("div", {
    className: "alert info",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Lower cost per review \u2014 one \xA3100 draw covers a whole month of reviewers. Best when volume matters more than each individual."))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Quality guardrail")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Only reward reviews of"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6 mb-12"
  }, [3, 4, 5].map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    className: `chip ${reviewMinStars === s ? "active" : ""}`,
    onClick: () => setReviewMinStars(s)
  }, s, "\u2605 or higher"))), /*#__PURE__*/React.createElement("div", {
    className: "row between center"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "Verify before rewarding"), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Confirm the review is live before the reward unlocks")), /*#__PURE__*/React.createElement("div", {
    className: `switch ${reviewVerify ? "on" : ""}`,
    onClick: () => setReviewVerify(!reviewVerify)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Never make the reward conditional on a ", /*#__PURE__*/React.createElement("b", null, "positive"), " review \u2014 it breaches Google & Tripadvisor policy. You're rewarding the act of reviewing, and only surfacing the ask to guests likely to be happy."))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "When to ask")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, [{
    k: "post",
    t: "Right after payment",
    d: "On the post-payment screen, while the visit is fresh"
  }, {
    k: "wa",
    t: "WhatsApp, 2h later",
    d: "A gentle nudge once they've left — highest completion"
  }, {
    k: "next",
    t: "On their next visit",
    d: "Ask returning guests who haven't reviewed yet"
  }].map(o => /*#__PURE__*/React.createElement("div", {
    key: o.k,
    className: `radio-card ${reviewTiming === o.k ? "sel" : ""}`,
    style: {
      marginBottom: 0
    },
    onClick: () => setReviewTiming(o.k)
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, o.t), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, o.d)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check"
  }, reviewTiming === o.k && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  })))))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13,
    style: {
      color: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow purple"
  }, "Projected impact")), /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, "~", Math.round(audience.count * 0.12), " new reviews / month \xB7 +0.2\u2605 in 6\u20138 weeks"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "Closes the 0.2\u2605 gap to your area average and lifts Google ranking."))), step === 2 && !isMission && !isReviews && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Benefit"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "What do they get?"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Pick the reward type, then dial the value."), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10 mt-18"
  }, benefitsList.map(b => /*#__PURE__*/React.createElement("div", {
    key: b.id,
    className: `radio-card ${benefit === b.id ? "sel" : ""}`,
    style: {
      alignItems: "flex-start"
    },
    onClick: () => setBenefit(b.id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-ic action-ic purple",
    style: {
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.ic,
    size: 14
  })), /*#__PURE__*/React.createElement("div", {
    className: "rc-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-title"
  }, b.l), /*#__PURE__*/React.createElement("span", {
    className: "tag",
    style: {
      fontSize: 10.5,
      marginLeft: 8
    }
  }, b.ex)), /*#__PURE__*/React.createElement("div", {
    className: "rc-desc"
  }, b.d)), /*#__PURE__*/React.createElement("div", {
    className: "rc-check",
    style: {
      marginTop: 2
    }
  }, benefit === b.id && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    stroke: 2.4
  }))))), benefit === "pctoff" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field-label"
  }, "Discount value"), /*#__PURE__*/React.createElement("span", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: "var(--primary)"
    }
  }, pctValue, "%")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "5",
    max: "50",
    step: "5",
    value: pctValue,
    onChange: e => setPctValue(+e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between f-11 text-muted mt-4"
  }, /*#__PURE__*/React.createElement("span", null, "5%"), /*#__PURE__*/React.createElement("span", null, "25%"), /*#__PURE__*/React.createElement("span", null, "50%")), tooBig && /*#__PURE__*/React.createElement("div", {
    className: "alert warn mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, pctValue, "% is steep."), " Discounts above 25% rarely improve ROI. Consider lowering, or adding a minimum spend."))), benefit === "credit" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Credit amount"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      flexWrap: "wrap"
    }
  }, [10, 15, 20, 25, 50, 100].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${creditValue === v ? "active" : ""}`,
    onClick: () => setCreditValue(v)
  }, "\xA3", v)))), benefit === "cashback" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field-label"
  }, "Cashback rate"), /*#__PURE__*/React.createElement("span", {
    className: "serif",
    style: {
      fontSize: 24,
      fontWeight: 600,
      color: "var(--primary)"
    }
  }, pctValue, "%")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "2",
    max: "20",
    step: "1",
    value: pctValue,
    onChange: e => setPctValue(+e.target.value),
    style: {
      width: "100%",
      accentColor: "var(--primary)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between f-11 text-muted mt-4"
  }, /*#__PURE__*/React.createElement("span", null, "2%"), /*#__PURE__*/React.createElement("span", null, "10%"), /*#__PURE__*/React.createElement("span", null, "20%")), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-12",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "Cashback is credited to the diner's wallet ", /*#__PURE__*/React.createElement("b", null, "after"), " they pay. It rewards higher spend without capping the bill at payment."))), benefit === "flatoff" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Discount amount"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      flexWrap: "wrap"
    }
  }, [10, 15, 20, 25, 50, 75].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${creditValue === v ? "active" : ""}`,
    onClick: () => setCreditValue(v)
  }, "\xA3", v)))), benefit === "free" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Free item"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8",
    style: {
      flexWrap: "wrap"
    }
  }, ["Dessert", "Side dish", "Soft drink", "Glass of wine", "Coffee", "Starter"].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: "chip"
  }, v)))), benefit === "bogo" && /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Qualifying item"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-14",
    style: {
      flexWrap: "wrap"
    }
  }, ["Mains", "Starters", "Cocktails", "Pizzas", "Desserts", "Any item"].map(v => /*#__PURE__*/React.createElement("button", {
    key: v,
    className: `chip ${bogoItem === v ? "active" : ""}`,
    onClick: () => setBogoItem(v)
  }, v))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Second item is"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${bogoRule === "free" ? "active" : ""}`,
    onClick: () => setBogoRule("free")
  }, "Free (2-for-1)"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${bogoRule === "half" ? "active" : ""}`,
    onClick: () => setBogoRule("half")
  }, "Half price")), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14",
    style: {
      margin: 0
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, "The ", /*#__PURE__*/React.createElement("b", null, "cheaper"), " of the two ", bogoItem.toLowerCase(), " is the one discounted. Applies automatically at checkout \u2014 staff don't ring it in manually.")), /*#__PURE__*/React.createElement("div", {
    className: "card mt-12",
    style: {
      background: "var(--bg-2)",
      border: "none",
      padding: "12px 14px",
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "e.g. two ", bogoItem.toLowerCase(), " at \xA318 + \xA316")), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-6"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "Diner pays"), /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 16
    }
  }, "\xA3", bogoRule === "free" ? 18 : 26)), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "They save"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 fw-7",
    style: {
      color: "var(--green)"
    }
  }, "\xA3", bogoRule === "free" ? 16 : 8))))), step === 3 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Rules & schedule"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "When does it apply?"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Set the rules that protect margin and prevent abuse."), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-18"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Minimum spend"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-10 center"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "number",
    value: minSpend,
    onChange: e => setMinSpend(+e.target.value),
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted fw-7"
  }, "\xA3"))), /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Per-customer cap"), /*#__PURE__*/React.createElement("select", {
    className: "select",
    value: perCap,
    onChange: e => setPerCap(+e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: "1"
  }, "1 redemption"), /*#__PURE__*/React.createElement("option", {
    value: "2"
  }, "Up to 2"), /*#__PURE__*/React.createElement("option", {
    value: "99"
  }, "Unlimited"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Total redemptions cap"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "number",
    value: maxRed,
    onChange: e => setMaxRed(+e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Run dates"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-14"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${startsNow ? "active" : ""}`,
    onClick: () => setStartsNow(true)
  }, "Start now"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${!startsNow ? "active" : ""}`,
    onClick: () => setStartsNow(false)
  }, "Schedule start")), !startsNow && /*#__PURE__*/React.createElement("div", {
    className: "mb-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "Start date"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "date",
    value: startDate,
    onChange: e => setStartDate(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "field-label",
    style: {
      margin: 0
    }
  }, "No end date"), /*#__PURE__*/React.createElement("div", {
    className: `switch ${noEnd ? "on" : ""}`,
    onClick: () => setNoEnd(!noEnd)
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }))), !noEnd && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      marginBottom: 6
    }
  }, "End date"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "date",
    value: endDate,
    onChange: e => setEndDate(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label mb-10"
  }, "Eligible days"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    className: `chip ${days.includes(d) ? "active" : ""}`,
    onClick: () => setDays(days.includes(d) ? days.filter(x => x !== d) : [...days, d])
  }, d))), /*#__PURE__*/React.createElement("div", {
    className: "field-label mt-14 mb-10"
  }, "Time window"), /*#__PURE__*/React.createElement("div", {
    className: "row gap-6",
    style: {
      flexWrap: "wrap"
    }
  }, ["All day", "12pm – 4pm", "2pm – 5pm", "5pm – 11pm"].map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    className: `chip ${timeWindow === t ? "active" : ""}`,
    onClick: () => setTimeWindow(t)
  }, t)))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      margin: 0
    }
  }, "Blackout dates"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, "reward won't apply")), /*#__PURE__*/React.createElement("p", {
    className: "f-11 text-muted mb-12",
    style: {
      lineHeight: 1.45
    }
  }, "Exclude busy nights you don't need to discount \u2014 bank holidays, Valentine's, NYE, fully-booked events."), blackoutDates.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mb-12"
  }, blackoutDates.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row between center",
    style: {
      padding: "8px 12px",
      background: "var(--bg-2)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "row gap-8 center f-12 fw-7"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 13,
    className: "text-muted"
  }), new Date(d).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short"
  })), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 26,
      height: 26,
      borderRadius: 7
    },
    onClick: () => setBlackoutDates(blackoutDates.filter((_, j) => j !== i))
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 11
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 center"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input",
    type: "date",
    id: "blackout-add",
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost sm",
    onClick: () => {
      const el = document.getElementById("blackout-add");
      if (el && el.value && !blackoutDates.includes(el.value)) {
        setBlackoutDates([...blackoutDates, el.value].sort());
        el.value = "";
      }
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12
  }), " Add"))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between center mb-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label",
    style: {
      margin: 0
    }
  }, "Channels"), /*#__PURE__*/React.createElement("span", {
    className: "f-11 text-muted"
  }, audience.count, " recipients")), /*#__PURE__*/React.createElement("p", {
    className: "f-11 text-muted mb-12",
    style: {
      lineHeight: 1.45
    }
  }, "Owned surfaces are free. WhatsApp and email are charged per message sent."), /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, channelsList.map(c => {
    const cost = c.perMsg ? c.perMsg * audience.count : 0;
    return /*#__PURE__*/React.createElement("div", {
      key: c.id,
      className: "row gap-10",
      style: {
        padding: "6px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic sky",
      style: {
        width: 30,
        height: 30,
        borderRadius: 9
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: c.ic,
      size: 13
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-6 center"
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-13 fw-7"
    }, c.l), c.perMsg ? /*#__PURE__*/React.createElement("span", {
      className: "tag",
      style: {
        fontSize: 9.5,
        background: "var(--amber-50)",
        color: "var(--amber)"
      }
    }, "\xA3", c.perMsg.toFixed(2), "/msg") : /*#__PURE__*/React.createElement("span", {
      className: "tag",
      style: {
        fontSize: 9.5,
        background: "var(--green-50)",
        color: "var(--green)"
      }
    }, "Free")), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-4"
    }, c.perMsg && channels[c.id] ? `${audience.count} × £${c.perMsg.toFixed(2)} = £${cost.toFixed(2)}` : c.d)), /*#__PURE__*/React.createElement("div", {
      className: `switch ${channels[c.id] ? "on" : ""}`,
      onClick: () => setChannels({
        ...channels,
        [c.id]: !channels[c.id]
      })
    }, /*#__PURE__*/React.createElement("div", {
      className: "thumb"
    })));
  })), channelCost > 0 && /*#__PURE__*/React.createElement("div", {
    className: "row between center mt-12",
    style: {
      padding: "10px 12px",
      background: "var(--bg-2)",
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "Estimated send cost"), /*#__PURE__*/React.createElement("span", {
    className: "serif fw-7",
    style: {
      fontSize: 16,
      color: "var(--coral)"
    }
  }, "\xA3", channelCost.toFixed(2)))), /*#__PURE__*/React.createElement("div", {
    className: "alert info mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "alert",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Conflict check."), " \"Quiet hours \u2014 Tue/Wed\" runs at the same slot. Both show to eligible diners; bigger discount applies."))), step === 4 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "step-eyebrow"
  }, "Preview & publish"), /*#__PURE__*/React.createElement("div", {
    className: "step-title"
  }, "Looks good. Ship it?"), /*#__PURE__*/React.createElement("div", {
    className: "step-sub"
  }, "Tap a surface to see exactly what the diner will see."), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-18"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Reward name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value)
  })), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-12",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple mb-8"
  }, "Forecast"), /*#__PURE__*/React.createElement("div", {
    className: "row between mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Est. redemptions"), /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-13"
  }, estRecover)), /*#__PURE__*/React.createElement("div", {
    className: "row between mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Est. influenced GMV"), /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-13",
    style: {
      color: "var(--green)"
    }
  }, "+\xA3", estGmv.toLocaleString())), /*#__PURE__*/React.createElement("div", {
    className: "row between mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Est. reward cost"), /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-13",
    style: {
      color: "var(--coral)"
    }
  }, "\u2212\xA3", estCost.toLocaleString())), channelCost > 0 && /*#__PURE__*/React.createElement("div", {
    className: "row between mb-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Est. send cost"), /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-13",
    style: {
      color: "var(--coral)"
    }
  }, "\u2212\xA3", channelCost.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid #d8c4fa",
      margin: "10px 0"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 fw-7"
  }, "Net"), /*#__PURE__*/React.createElement("span", {
    className: "serif",
    style: {
      fontSize: 20,
      fontWeight: 600
    }
  }, "\xA3", (estGmv - estCost - channelCost).toLocaleString(undefined, {
    maximumFractionDigits: 0
  }))), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-4"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-12 text-muted"
  }, "Est. ROI"), /*#__PURE__*/React.createElement("span", {
    className: "fw-7 f-13",
    style: {
      color: "var(--primary)"
    }
  }, roi, "\xD7"))), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Diner preview")), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mb-8",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, "In-venue & app"), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      margin: "0 -16px 10px"
    }
  }, [["resto", "Restaurant"], ["checkout", "Checkout"], ["post", "Post-pay"], ["disc", "qlub+"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${previewSurface === k ? "active" : ""}`,
    onClick: () => setPreviewSurface(k)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mb-8 mt-4",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, "Message channels"), /*#__PURE__*/React.createElement("div", {
    className: "chip-scroll",
    style: {
      margin: "0 -16px 12px"
    }
  }, [["wa", "WhatsApp"], ["email", "Email"], ["sms", "SMS"], ["push", "Push"]].map(([k, l]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `chip ${previewSurface === k ? "active" : ""}`,
    onClick: () => setPreviewSurface(k)
  }, l))), /*#__PURE__*/React.createElement(SurfacePreview, {
    surface: previewSurface,
    benefit: benefit,
    pct: pctValue,
    credit: creditValue,
    minSpend: minSpend,
    duration: duration,
    name: name,
    goal: goal,
    benefitText: benefitText,
    isMission: isMission,
    missionRungs: missionRungs,
    missionType: missionType,
    isReviews: isReviews,
    reviewRewardText: reviewRewardText,
    reviewPlatforms: reviewPlatforms,
    reviewMinStars: reviewMinStars
  }), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Summary")), /*#__PURE__*/React.createElement("div", {
    className: "card",
    style: {
      overflow: "hidden"
    }
  }, [["Goal", goals.find(g => g.id === goal)?.t || goal, 0], ["Audience", `${audience.label} · ${audience.count}`, 1], ["Benefit", benefitText, 2], ...(isReviews ? [["Platforms", (reviewPlatforms.length ? reviewPlatforms : ["google"]).map(p => ({
    google: "Google",
    tripadvisor: "Tripadvisor",
    opentable: "OpenTable"
  })[p]).join(", "), 2], ["Min rating", `${reviewMinStars}★ or higher`, 2], ["Ask via", {
    post: "Post-payment",
    wa: "WhatsApp +2h",
    next: "Next visit"
  }[reviewTiming], 2]] : []), ["Rules", `Min £${minSpend} · ${perCap === 99 ? "Unlimited" : perCap + "/customer"} · ${maxRed} total`, 3], ["Days", `${days.length}/7 · ${timeWindow}`, 3], ["Schedule", `${startsNow ? "Starts now" : "From " + new Date(startDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  })} → ${noEnd ? "open-ended" : new Date(endDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  })}`, 3], ["Blackout", blackoutDates.length ? blackoutDates.map(d => new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short"
  })).join(", ") : "None", 3], ["Channels", channelsList.filter(c => channels[c.id]).map(c => c.l).join(", ") || "—", 3], ["Send cost", channelCost > 0 ? `£${channelCost.toFixed(2)}` : "Free", 3]].map(([l, v, si], i) => /*#__PURE__*/React.createElement("div", {
    key: l,
    className: "card-row",
    style: {
      borderTop: i ? "1px solid var(--line)" : "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted fw-7",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".1em",
      minWidth: 78
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    },
    className: "f-12 fw-7"
  }, v), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    style: {
      width: 28,
      height: 28
    },
    onClick: () => setStep(si)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "edit",
    size: 12
  }))))), goodROI && /*#__PURE__*/React.createElement("div", {
    className: "alert success mt-14"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Looks healthy."), " Estimated ", estRecover, " redemptions \xB7 \xA3", estGmv.toLocaleString(), " influenced \xB7 ", roi, "\xD7 ROI.")))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost"
  }, "Save draft"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    onClick: next
  }, step < totalSteps - 1 ? /*#__PURE__*/React.createElement(React.Fragment, null, "Continue ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 13
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "rocket",
    size: 13
  }), " Publish"))), customOpen && /*#__PURE__*/React.createElement(CustomSegmentBuilder, {
    onClose: () => setCustomOpen(false),
    onUse: seg => {
      setAudience(seg);
      setCustomOpen(false);
    }
  }), aiOpen && /*#__PURE__*/React.createElement(AIAgentSheet, {
    onClose: () => setAiOpen(false),
    onUseDraft: d => {
      setGoal(d.goal);
      setAudience(d.audience);
      setBenefit(d.benefit.id);
      if (d.benefit.value !== undefined) {
        setPctValue(d.benefit.value);
        setCreditValue(d.benefit.value);
      }
      setMinSpend(d.conditions.minSpend);
      setPerCap(d.conditions.perCustomer);
      setMaxRed(d.conditions.total);
      setDuration(d.conditions.window);
      setName(d.name);
      setAiOpen(false);
      setStep(4);
    }
  }));
};

// Mission ladder — horizontal progress with milestone rungs
const MissionLadder = ({
  rungs,
  type,
  progress = 0,
  compact
}) => {
  const maxAt = rungs.length ? rungs[rungs.length - 1].at : 1;
  const pct = Math.max(0, Math.min(100, progress / maxAt * 100));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      borderRadius: 9999,
      background: "var(--bg-2)",
      margin: "0 6px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      width: pct + "%",
      borderRadius: 9999,
      background: "linear-gradient(90deg,#d79b3d,#6f3ae8)"
    }
  }), rungs.map((r, i) => {
    const left = r.at / maxAt * 100;
    const reached = progress >= r.at;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        position: "absolute",
        left: `calc(${left}% - 8px)`,
        top: -4,
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: reached ? "#6f3ae8" : "#fff",
        border: `3px solid ${reached ? "#6f3ae8" : "var(--line-2)"}`,
        boxShadow: "0 1px 2px rgba(0,0,0,.12)"
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    className: "row between mt-8",
    style: {
      padding: "0 2px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-10 text-muted fw-7"
  }, type === "spend" ? `£${progress} spent` : `${progress} visits`), /*#__PURE__*/React.createElement("span", {
    className: "f-10 text-muted fw-7"
  }, type === "spend" ? `£${maxAt} goal` : `${maxAt} visits`)), !compact && /*#__PURE__*/React.createElement("div", {
    className: "col gap-8 mt-12"
  }, rungs.map((r, i) => {
    const reached = progress >= r.at;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "row gap-10 center",
      style: {
        opacity: reached ? 1 : .7
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic",
      style: {
        width: 28,
        height: 28,
        borderRadius: 9,
        background: reached ? "var(--primary)" : "var(--bg-2)",
        color: reached ? "#fff" : "var(--ink-3)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: reached ? "check" : "lock",
      size: 12
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-12 fw-7"
    }, r.reward), /*#__PURE__*/React.createElement("div", {
      className: "f-10 text-muted mt-4"
    }, type === "spend" ? `At £${r.at} spent` : `At ${r.at} visits`)));
  })));
};

// Surface preview — small phone-shaped previews
const SurfacePreview = ({
  surface,
  benefit,
  pct,
  credit,
  minSpend,
  duration,
  name,
  goal,
  benefitText,
  isMission,
  missionRungs,
  missionType,
  isReviews,
  reviewRewardText,
  reviewPlatforms,
  reviewMinStars
}) => {
  // ===== Review-ask previews =====
  if (isReviews && surface === "post") {
    return /*#__PURE__*/React.createElement("div", {
      className: "card card-pad",
      style: {
        background: "linear-gradient(135deg,#f1eafe,#ffffff)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic green",
      style: {
        width: 50,
        height: 50,
        borderRadius: 50,
        margin: "0 auto 10px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 22,
      stroke: 2.4
    })), /*#__PURE__*/React.createElement("div", {
      className: "serif",
      style: {
        fontSize: 19,
        fontWeight: 600
      }
    }, "Thanks, Eleanor!"), /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted mt-4"
    }, "\xA362 paid \xB7 Table 12")), /*#__PURE__*/React.createElement("div", {
      className: "card mt-14",
      style: {
        background: "#fff",
        borderRadius: 14,
        padding: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7",
      style: {
        textAlign: "center"
      }
    }, "How was tonight?"), /*#__PURE__*/React.createElement("div", {
      className: "row gap-6 center mt-10",
      style: {
        justifyContent: "center"
      }
    }, [1, 2, 3, 4, 5].map(s => /*#__PURE__*/React.createElement(Icon, {
      key: s,
      name: "review",
      size: 22,
      style: {
        color: s <= 5 ? "var(--amber)" : "var(--line-2)"
      }
    }))), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-10",
      style: {
        textAlign: "center",
        lineHeight: 1.45
      }
    }, "Tap ", reviewMinStars, "\u2605+ and we'll open ", (reviewPlatforms || ["google"]).includes("google") ? "Google" : "your review page", " \u2014 leave a review and ", /*#__PURE__*/React.createElement("b", {
      style: {
        color: "var(--primary)"
      }
    }, reviewRewardText), " lands in your wallet."), /*#__PURE__*/React.createElement("button", {
      className: "btn primary block mt-12"
    }, "Leave a review")));
  }
  if (isReviews && surface === "wa") {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#0b1217",
        borderRadius: 18,
        padding: 14,
        maxWidth: 280,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#075E54",
        margin: "-14px -14px 10px",
        padding: "10px 14px",
        color: "#fff",
        borderRadius: "18px 18px 0 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-8 center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "avatar",
      style: {
        width: 30,
        height: 30,
        background: "#fff",
        color: "#075E54",
        fontSize: 11,
        fontWeight: 800
      }
    }, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "f-12 fw-7"
    }, "The Albion"), /*#__PURE__*/React.createElement("div", {
      className: "f-10",
      style: {
        opacity: .85
      }
    }, "Business \xB7 online")))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#DCF8C6",
        padding: "8px 11px",
        borderRadius: 12,
        maxWidth: "90%",
        fontSize: 12,
        lineHeight: 1.4,
        color: "#1b1a1f"
      }
    }, "Hi Eleanor \u2014 lovely to have you tonight! If you have 30 seconds, a quick review means the world. We'll drop ", reviewRewardText, " in your wallet as a thank-you \uD83D\uDE4F", /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#fff",
        borderRadius: 8,
        padding: "7px 10px",
        marginTop: 8,
        textAlign: "center",
        fontWeight: 700,
        color: "#075E54"
      }
    }, "Leave a review"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5e5e5e",
        fontSize: 9.5,
        textAlign: "right",
        marginTop: 6
      }
    }, "12:30 \u2713\u2713")), /*#__PURE__*/React.createElement("div", {
      className: "f-10 text-mute",
      style: {
        textAlign: "center",
        marginTop: 10,
        color: "#7a8a94"
      }
    }, "Sent 2h after the visit \xB7 highest completion"));
  }

  // ===== Message channels =====
  if (surface === "wa") {
    const body = isMission ? `Hi Eleanor — you're on a mission at The Albion 🎯 ${missionRungs?.[0] ? `Reach ${missionType === "spend" ? "£" + missionRungs[0].at + " spent" : missionRungs[0].at + " visits"} for ${missionRungs[0].reward}.` : ""} Show this at your table to track progress.` : `Hi Eleanor — here's ${benefitText} at The Albion. Show this message at your table to claim${minSpend ? `, min spend £${minSpend}` : ""}${duration ? `. Valid ${duration} days.` : "."}`;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#0b1217",
        borderRadius: 18,
        padding: 14,
        maxWidth: 280,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#075E54",
        margin: "-14px -14px 10px",
        padding: "10px 14px",
        color: "#fff",
        borderRadius: "18px 18px 0 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-8 center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "avatar",
      style: {
        width: 30,
        height: 30,
        background: "#fff",
        color: "#075E54",
        fontSize: 11,
        fontWeight: 800
      }
    }, "TA"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "f-12 fw-7"
    }, "The Albion"), /*#__PURE__*/React.createElement("div", {
      className: "f-10",
      style: {
        opacity: .85
      }
    }, "Business \xB7 online")))), /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#DCF8C6",
        padding: "8px 11px",
        borderRadius: 12,
        maxWidth: "90%",
        fontSize: 12,
        lineHeight: 1.4,
        color: "#1b1a1f"
      }
    }, body, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#fff",
        borderRadius: 8,
        padding: "7px 10px",
        marginTop: 8,
        textAlign: "center",
        fontWeight: 700,
        color: "#075E54"
      }
    }, "View reward"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "#5e5e5e",
        fontSize: 9.5,
        textAlign: "right",
        marginTop: 6
      }
    }, "10:24 \u2713\u2713")), /*#__PURE__*/React.createElement("div", {
      className: "f-10 text-mute",
      style: {
        textAlign: "center",
        marginTop: 10,
        color: "#7a8a94"
      }
    }, "\xA30.04 per message \xB7 highest open rate"));
  }
  if (surface === "email") {
    return /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        padding: 0,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "linear-gradient(135deg,#6f3ae8,#9461f0)",
        color: "#fff",
        padding: "20px 18px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-10",
      style: {
        opacity: .8,
        textTransform: "uppercase",
        letterSpacing: ".14em",
        fontWeight: 700
      }
    }, "The Albion Club"), /*#__PURE__*/React.createElement("div", {
      className: "serif mt-6",
      style: {
        fontSize: 19,
        fontWeight: 600,
        letterSpacing: "-0.02em",
        lineHeight: 1.15
      }
    }, isMission ? "Your mission starts now" : benefitText)), /*#__PURE__*/React.createElement("div", {
      className: "card-pad"
    }, /*#__PURE__*/React.createElement("p", {
      className: "f-12",
      style: {
        lineHeight: 1.55
      }
    }, "Hi Eleanor,"), /*#__PURE__*/React.createElement("p", {
      className: "f-12 mt-8",
      style: {
        lineHeight: 1.55
      }
    }, isMission ? `Climb the ladder at The Albion — each ${missionType === "spend" ? "£ you spend" : "visit"} brings you closer to a reward.` : `We've saved ${benefitText} for your next visit.`), /*#__PURE__*/React.createElement("div", {
      className: "card card-pad mt-12",
      style: {
        background: "var(--primary-50)",
        borderColor: "#d8c4fa"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-11 fw-7",
      style: {
        textTransform: "uppercase",
        letterSpacing: ".1em",
        color: "var(--primary)"
      }
    }, isMission ? "First reward" : "Your reward"), /*#__PURE__*/React.createElement("div", {
      className: "serif mt-6",
      style: {
        fontSize: 17,
        fontWeight: 600,
        letterSpacing: "-0.02em"
      }
    }, isMission && missionRungs?.[0] ? missionRungs[0].reward : benefitText), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted mt-4"
    }, isMission && missionRungs?.[0] ? `Unlocks at ${missionType === "spend" ? "£" + missionRungs[0].at : missionRungs[0].at + " visits"}` : minSpend ? `Min spend £${minSpend}` : "No minimum"), /*#__PURE__*/React.createElement("button", {
      className: "btn primary block mt-12"
    }, isMission ? "View my mission" : "Show at table")), /*#__PURE__*/React.createElement("p", {
      className: "f-10 text-mute mt-12",
      style: {
        textAlign: "center"
      }
    }, "\xA30.01 per email \xB7 unsubscribe anytime")));
  }
  if (surface === "sms") {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 280,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "#E9E9EB",
        color: "#1b1a1f",
        padding: "10px 13px",
        borderRadius: "16px 16px 16px 4px",
        fontSize: 12.5,
        lineHeight: 1.45
      }
    }, "The Albion: ", isMission ? `You're on a mission! ${missionRungs?.[0] ? missionRungs[0].reward + " at " + (missionType === "spend" ? "£" + missionRungs[0].at : missionRungs[0].at + " visits") + "." : ""}` : benefitText + ".", " Reply STOP to opt out. qlub.io/albion"), /*#__PURE__*/React.createElement("div", {
      className: "f-10 text-mute",
      style: {
        textAlign: "center",
        marginTop: 10
      }
    }, "\xA30.04 per SMS \xB7 universal reach, no rich media"));
  }
  if (surface === "push") {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 290,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: "rgba(40,38,46,.86)",
        backdropFilter: "blur(8px)",
        color: "#fff",
        borderRadius: 16,
        padding: "12px 14px",
        display: "flex",
        gap: 11,
        alignItems: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 9,
        background: "linear-gradient(135deg,#7c4cf0,#4e22a6)",
        display: "grid",
        placeItems: "center",
        fontWeight: 800,
        fontSize: 12,
        flexShrink: 0
      }
    }, "TA"), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-11 fw-7",
      style: {
        opacity: .9
      }
    }, "THE ALBION"), /*#__PURE__*/React.createElement("span", {
      className: "f-10",
      style: {
        opacity: .6
      }
    }, "now")), /*#__PURE__*/React.createElement("div", {
      className: "f-12 fw-7 mt-4"
    }, isMission ? "New mission unlocked 🎯" : "A little something for you 🎁"), /*#__PURE__*/React.createElement("div", {
      className: "f-11 mt-4",
      style: {
        opacity: .85,
        lineHeight: 1.4
      }
    }, isMission && missionRungs?.[0] ? `${missionRungs[0].reward} at ${missionType === "spend" ? "£" + missionRungs[0].at : missionRungs[0].at + " visits"}. Tap to start.` : `${benefitText}. Tap to view.`))), /*#__PURE__*/React.createElement("div", {
      className: "f-10 text-mute",
      style: {
        textAlign: "center",
        marginTop: 10
      }
    }, "Free \xB7 in-app members only"));
  }
  if (surface === "resto") {
    return /*#__PURE__*/React.createElement("div", {
      className: "card",
      style: {
        borderRadius: 18,
        overflow: "hidden",
        background: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 90,
        background: "linear-gradient(135deg,#3a3942,#1b1a1f)",
        display: "flex",
        alignItems: "flex-end",
        padding: 14,
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "f-11",
      style: {
        opacity: .85
      }
    }, "Restaurant page"), /*#__PURE__*/React.createElement("div", {
      className: "serif",
      style: {
        fontSize: 18,
        fontWeight: 600
      }
    }, "The Albion"))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: 14,
        background: "linear-gradient(135deg,#f1eafe,#fbe9d9)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-8 center mb-6"
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic purple"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: isMission ? "trophy" : "gift",
      size: 14
    })), /*#__PURE__*/React.createElement("span", {
      className: "eyebrow purple"
    }, isMission ? "Your mission" : "Special for you")), /*#__PURE__*/React.createElement("div", {
      className: "serif",
      style: {
        fontSize: 18,
        fontWeight: 600,
        lineHeight: 1.2
      }
    }, benefitText), isMission && missionRungs ? /*#__PURE__*/React.createElement("div", {
      className: "mt-10"
    }, /*#__PURE__*/React.createElement(MissionLadder, {
      rungs: missionRungs,
      type: missionType,
      progress: missionType === "visits" ? 2 : 120,
      compact: true
    })) : /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted mt-4"
    }, "Min spend \xA3", minSpend, duration ? ` · expires in ${duration} days` : ""), /*#__PURE__*/React.createElement("button", {
      className: "btn primary block mt-12"
    }, isMission ? "Track progress" : "Save reward")));
  }
  if (surface === "checkout") {
    return /*#__PURE__*/React.createElement("div", {
      className: "card card-pad"
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted"
    }, "Pay-at-table \xB7 Table 12"), /*#__PURE__*/React.createElement("div", {
      className: "row between mt-10"
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-13"
    }, "Subtotal"), /*#__PURE__*/React.createElement("span", {
      className: "fw-7 f-13"
    }, "\xA362.40")), /*#__PURE__*/React.createElement("div", {
      className: "row between mt-6",
      style: {
        color: "var(--primary)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-13 fw-7"
    }, name, " reward"), /*#__PURE__*/React.createElement("span", {
      className: "fw-7 f-13"
    }, "\u2212\xA3", benefit === "pctoff" ? Math.round(184 * pct / 100) : benefit === "credit" ? credit : 25, ".00")), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: "1px solid var(--line)",
        margin: "10px 0"
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "row between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "f-13 fw-7"
    }, "You pay"), /*#__PURE__*/React.createElement("span", {
      className: "serif",
      style: {
        fontSize: 20,
        fontWeight: 600
      }
    }, "\xA3", benefit === "pctoff" ? (184 * (1 - pct / 100)).toFixed(2) : (184 - (benefit === "credit" ? credit : 25)).toFixed(2))), /*#__PURE__*/React.createElement("div", {
      className: "alert info mt-12"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 13
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "Reward applied."), " ", benefitText, " on your bill.")));
  }
  if (surface === "post") {
    return /*#__PURE__*/React.createElement("div", {
      className: "card card-pad",
      style: {
        background: "linear-gradient(135deg,#f1eafe,#ffffff)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic green",
      style: {
        width: 52,
        height: 52,
        borderRadius: 50,
        margin: "0 auto 10px"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 22,
      stroke: 2.4
    })), /*#__PURE__*/React.createElement("div", {
      className: "serif",
      style: {
        fontSize: 20,
        fontWeight: 600
      }
    }, "Payment successful"), /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted mt-4"
    }, "Table 12 \xB7 \xA362 paid")), /*#__PURE__*/React.createElement("div", {
      className: "card mt-14",
      style: {
        background: "#fff",
        borderRadius: 14,
        padding: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "row gap-8 mb-6"
    }, /*#__PURE__*/React.createElement("div", {
      className: "action-ic purple"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "gift",
      size: 13
    })), /*#__PURE__*/React.createElement("span", {
      className: "eyebrow purple"
    }, "Next time")), /*#__PURE__*/React.createElement("div", {
      className: "f-14 fw-7"
    }, benefitText), /*#__PURE__*/React.createElement("div", {
      className: "f-12 text-muted mt-4"
    }, minSpend ? `Spend £${minSpend}+ · ` : "", duration ? `expires in ${duration} days` : "no expiry")));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#1b1a1f,#3f1e95)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8 mb-6"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "diamond",
    size: 14
  }), /*#__PURE__*/React.createElement("span", {
    className: "f-11",
    style: {
      textTransform: "uppercase",
      letterSpacing: ".16em",
      opacity: .85
    }
  }, "qlub+ discovery")), /*#__PURE__*/React.createElement("div", {
    className: "serif",
    style: {
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: "-0.01em",
      lineHeight: 1.15
    }
  }, "The Albion"), /*#__PURE__*/React.createElement("div", {
    className: "f-12 mt-4",
    style: {
      opacity: .85
    }
  }, "Modern British \xB7 Soho \xB7 0.4 km"), /*#__PURE__*/React.createElement("div", {
    className: "card mt-14",
    style: {
      background: "rgba(255,255,255,.12)",
      border: "none",
      padding: 12,
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "gift",
    size: 13
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, benefitText), /*#__PURE__*/React.createElement("div", {
    className: "f-11",
    style: {
      opacity: .85
    }
  }, "for new diners")))));
};
window.CreateWizard = CreateWizard;

// =================== CUSTOM SEGMENT BUILDER ===================
const ruleAttrs = [{
  id: "visits",
  l: "Visits",
  ops: ["≥", "≤", "="],
  vt: "num",
  units: "visits"
}, {
  id: "spend",
  l: "Total spend",
  ops: ["≥", "≤"],
  vt: "num",
  units: "£"
}, {
  id: "avgbill",
  l: "Avg bill",
  ops: ["≥", "≤"],
  vt: "num",
  units: "£"
}, {
  id: "last",
  l: "Last visit",
  ops: ["<", ">"],
  vt: "num",
  units: "days ago"
}, {
  id: "tier",
  l: "Tier",
  ops: ["="],
  vt: "opt",
  opts: ["Bronze", "Silver", "Gold"]
}, {
  id: "category",
  l: "Top category",
  ops: ["="],
  vt: "opt",
  opts: ["Sushi", "Wine", "Vegetarian", "Family", "Brunch"]
}, {
  id: "review",
  l: "Reviews",
  ops: ["≥"],
  vt: "num",
  units: "reviews"
}, {
  id: "birthday",
  l: "Birthday",
  ops: ["this month", "next month"],
  vt: "none"
}, {
  id: "joined",
  l: "Joined via",
  ops: ["="],
  vt: "opt",
  opts: ["qlub+ discovery", "Restaurant page", "Walk-in", "Referral"]
}];
const CustomSegmentBuilder = ({
  onClose,
  onUse
}) => {
  const [match, setMatch] = React.useState("all"); // all = AND, any = OR
  const [rules, setRules] = React.useState([{
    attr: "visits",
    op: "≥",
    val: 2
  }, {
    attr: "last",
    op: "<",
    val: 30
  }]);
  const [pickerIdx, setPickerIdx] = React.useState(null); // editing which rule
  const [name, setName] = React.useState("My segment");

  // Live count estimate — deterministic toy heuristic so UI feels responsive
  const estimate = React.useMemo(() => {
    const base = match === "all" ? 800 : 1200;
    const factor = rules.reduce((acc, r) => {
      if (r.attr === "visits") return acc * (r.op === "≥" ? Math.max(0.18, 0.9 - r.val * 0.12) : 1);
      if (r.attr === "spend") return acc * Math.max(0.1, 1 - r.val / 3000);
      if (r.attr === "avgbill") return acc * Math.max(0.2, 1 - r.val / 600);
      if (r.attr === "last") return acc * (r.op === "<" ? Math.min(1, r.val / 45) : Math.min(1, 1 - r.val / 180));
      if (r.attr === "tier") return acc * (r.val === "Bronze" ? 0.68 : r.val === "Silver" ? 0.25 : 0.08);
      if (r.attr === "review") return acc * Math.max(0.04, 0.18 - r.val * 0.04);
      if (r.attr === "category") return acc * 0.32;
      if (r.attr === "birthday") return acc * 0.09;
      if (r.attr === "joined") return acc * 0.42;
      return acc;
    }, 1);
    const c = Math.max(1, Math.round(base * factor));
    return c;
  }, [rules, match]);
  const updateRule = (i, patch) => {
    const next = [...rules];
    next[i] = {
      ...next[i],
      ...patch
    };
    setRules(next);
  };
  const addRule = attrId => {
    const a = ruleAttrs.find(x => x.id === attrId);
    const defVal = a.vt === "num" ? a.id === "visits" ? 3 : a.id === "spend" ? 500 : a.id === "avgbill" ? 200 : a.id === "last" ? 30 : 1 : a.vt === "opt" ? a.opts[0] : null;
    setRules([...rules, {
      attr: attrId,
      op: a.ops[0],
      val: defVal
    }]);
    setPickerIdx(null);
  };
  const removeRule = i => setRules(rules.filter((_, j) => j !== i));
  return /*#__PURE__*/React.createElement("div", {
    className: "sheet full",
    style: {
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(AppHeader, {
    title: "Custom segment",
    sub: "Build your own audience",
    onBack: onClose,
    right: /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      onClick: onClose
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 16
    }))
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card card-pad",
    style: {
      background: "linear-gradient(135deg,#f1eafe,#fbe9d9)",
      borderColor: "#e2cffd"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "row between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow purple"
  }, "Live estimate"), /*#__PURE__*/React.createElement("div", {
    className: "serif mt-4",
    style: {
      fontSize: 28,
      fontWeight: 600,
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, estimate.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "f-12 text-muted mt-4"
  }, "members match right now")), /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple",
    style: {
      width: 48,
      height: 48,
      borderRadius: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 18
  })))), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad mt-14"
  }, /*#__PURE__*/React.createElement("div", {
    className: "field-label"
  }, "Segment name"), /*#__PURE__*/React.createElement("input", {
    className: "input",
    value: name,
    onChange: e => setName(e.target.value),
    placeholder: "e.g. Loyal sushi lovers"
  })), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Match")), /*#__PURE__*/React.createElement("div", {
    className: "card card-pad"
  }, /*#__PURE__*/React.createElement("div", {
    className: "row gap-8"
  }, /*#__PURE__*/React.createElement("button", {
    className: `chip ${match === "all" ? "active" : ""}`,
    onClick: () => setMatch("all")
  }, "Match all rules \xB7 AND"), /*#__PURE__*/React.createElement("button", {
    className: `chip ${match === "any" ? "active" : ""}`,
    onClick: () => setMatch("any")
  }, "Match any \xB7 OR")), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-10",
    style: {
      lineHeight: 1.5
    }
  }, match === "all" ? "Members must satisfy every rule below." : "Members satisfying at least one rule will be included.")), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Rules"), /*#__PURE__*/React.createElement("span", {
    className: "link",
    onClick: () => setPickerIdx("new")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11
  }), " Add rule")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, rules.map((r, i) => {
    const a = ruleAttrs.find(x => x.id === r.attr);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "card card-pad"
    }, /*#__PURE__*/React.createElement("div", {
      className: "row between"
    }, /*#__PURE__*/React.createElement("div", {
      className: "f-13 fw-7"
    }, a.l), /*#__PURE__*/React.createElement("button", {
      onClick: () => removeRule(i),
      className: "icon-btn",
      style: {
        width: 28,
        height: 28,
        borderRadius: 8,
        background: "var(--bg-2)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 12
    }))), /*#__PURE__*/React.createElement("div", {
      className: "row gap-6 mt-10",
      style: {
        flexWrap: "wrap"
      }
    }, a.ops.map(o => /*#__PURE__*/React.createElement("button", {
      key: o,
      className: `chip ${r.op === o ? "active" : ""}`,
      onClick: () => updateRule(i, {
        op: o
      })
    }, o))), a.vt === "num" && /*#__PURE__*/React.createElement("div", {
      className: "row gap-10 center mt-12"
    }, /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      style: {
        width: 34,
        height: 34
      },
      onClick: () => updateRule(i, {
        val: Math.max(0, r.val - (a.id === "spend" || a.id === "avgbill" ? 50 : 1))
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 11
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "serif",
      style: {
        fontSize: 22,
        fontWeight: 600
      }
    }, r.val), /*#__PURE__*/React.createElement("div", {
      className: "f-11 text-muted"
    }, a.units)), /*#__PURE__*/React.createElement("button", {
      className: "icon-btn",
      style: {
        width: 34,
        height: 34
      },
      onClick: () => updateRule(i, {
        val: r.val + (a.id === "spend" || a.id === "avgbill" ? 50 : 1)
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 11
    }))), a.vt === "opt" && /*#__PURE__*/React.createElement("div", {
      className: "row gap-6 mt-12",
      style: {
        flexWrap: "wrap"
      }
    }, a.opts.map(o => /*#__PURE__*/React.createElement("button", {
      key: o,
      className: `chip ${r.val === o ? "active" : ""}`,
      onClick: () => updateRule(i, {
        val: o
      })
    }, o))));
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn ghost block mt-14",
    onClick: () => setPickerIdx("new")
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add another rule"), /*#__PURE__*/React.createElement("div", {
    className: "sect-head"
  }, /*#__PURE__*/React.createElement("h2", null, "Or start from a template")), /*#__PURE__*/React.createElement("div", {
    className: "col gap-10"
  }, [{
    n: "Loyal regulars",
    rules: [{
      attr: "visits",
      op: "≥",
      val: 6
    }, {
      attr: "last",
      op: "<",
      val: 60
    }]
  }, {
    n: "Big spenders",
    rules: [{
      attr: "avgbill",
      op: "≥",
      val: 240
    }, {
      attr: "visits",
      op: "≥",
      val: 3
    }]
  }, {
    n: "Silver tier stuck",
    rules: [{
      attr: "tier",
      op: "=",
      val: "Silver"
    }, {
      attr: "last",
      op: ">",
      val: 21
    }]
  }, {
    n: "Sushi enthusiasts",
    rules: [{
      attr: "category",
      op: "=",
      val: "Sushi"
    }, {
      attr: "visits",
      op: "≥",
      val: 2
    }]
  }].map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card card-pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    onClick: () => setRules(t.rules)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic sky"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "ai",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, t.n), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, t.rules.length, " rules")), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 13,
    className: "text-mute"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 20
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "sheet-foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn ghost",
    onClick: onClose
  }, "Cancel"), /*#__PURE__*/React.createElement("button", {
    className: "btn primary block",
    disabled: rules.length === 0,
    onClick: () => onUse({
      label: name || "Custom segment",
      count: estimate
    })
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13
  }), " Use this segment")), pickerIdx === "new" && /*#__PURE__*/React.createElement("div", {
    className: "scrim",
    onClick: () => setPickerIdx(null)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet",
    style: {
      maxHeight: "70%"
    },
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-handle"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sheet-head"
  }, /*#__PURE__*/React.createElement("h3", null, "Add a rule")), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col gap-8"
  }, ruleAttrs.map(a => /*#__PURE__*/React.createElement("div", {
    key: a.id,
    className: "card card-pad",
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    },
    onClick: () => addRule(a.id)
  }, /*#__PURE__*/React.createElement("div", {
    className: "action-ic purple",
    style: {
      width: 34,
      height: 34,
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "filter",
    size: 13
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-13 fw-7"
  }, a.l), /*#__PURE__*/React.createElement("div", {
    className: "f-11 text-muted mt-4"
  }, "Operators: ", a.ops.join(" · "))), /*#__PURE__*/React.createElement(Icon, {
    name: "chevR",
    size: 13,
    className: "text-mute"
  }))))))));
};
window.CustomSegmentBuilder = CustomSegmentBuilder;
})(); } catch (e) { __ds_ns.__errors.push({ path: "uploads/Qlub Merchant/wizard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Money = __ds_scope.Money;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ChecklistItem = __ds_scope.ChecklistItem;

__ds_ns.ListRow = __ds_scope.ListRow;

__ds_ns.BottomNav = __ds_scope.BottomNav;

__ds_ns.Fab = __ds_scope.Fab;

})();
