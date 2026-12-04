/* compiled from app/ai.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Shared AI primitives — the decentralized-AI vocabulary used across the app.
 *
 * Mirrors the design in `AI Plan.html`:
 *   THEMES        — the 5 themes (Steer · Explain · Protect · Balance · Pair)
 *   <Sparkle/>    — the universal AI mark
 *   <AIIntent/>   — Intensity 1: ambient tag with the mark + 1–3 words
 *   <AIInsight/>  — Intensity 2: an italic line of theme-colored copy
 *   <AISuggestion/> — Intensity 3: a small card with reasoning + 1-tap action
 *   <AISafeForYou/> — the Protect "safe for you" banner (used on dish detail)
 *
 * Designed to compose with the existing qlub design tokens (no new globals).
 */

const Icon0 = window.Icon;
const THEMES = {
  steer: {
    id: 'steer',
    l: 'Steer',
    icon: 'compass',
    c: '#7D00D4',
    soft: 'rgba(125,0,212,0.10)',
    softer: 'rgba(125,0,212,0.05)'
  },
  explain: {
    id: 'explain',
    l: 'Explain',
    icon: 'info',
    c: '#2A6FDB',
    soft: 'rgba(42,111,219,0.10)',
    softer: 'rgba(42,111,219,0.05)'
  },
  protect: {
    id: 'protect',
    l: 'Protect',
    icon: 'shieldCheck',
    c: '#F7561B',
    soft: 'rgba(247,86,27,0.10)',
    softer: 'rgba(247,86,27,0.05)'
  },
  balance: {
    id: 'balance',
    l: 'Balance',
    icon: 'leaf',
    c: '#087B36',
    soft: 'rgba(8,123,54,0.10)',
    softer: 'rgba(8,123,54,0.05)'
  },
  pair: {
    id: 'pair',
    l: 'Pair',
    icon: 'sparkles',
    c: '#C29024',
    soft: 'rgba(194,144,36,0.12)',
    softer: 'rgba(194,144,36,0.06)'
  }
};
function Sparkle({
  size = 12,
  color = 'var(--accent)'
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    style: {
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z",
    fill: color
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z",
    fill: color,
    opacity: "0.6"
  }));
}

/* Intensity 1 — Ambient tag */
function AIIntent({
  children,
  theme = 'steer',
  size = 'sm'
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  const t = THEMES[theme];
  const h = size === 'sm' ? 20 : 24;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: h,
      padding: '0 9px',
      borderRadius: 999,
      background: t.soft,
      color: t.c,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.04em',
      boxShadow: `inset 0 0 0 1px ${t.c}22`
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 10,
    color: t.c
  }), children);
}

/* Intensity 2 — Inline insight (italic line of color) */
function AIInsight({
  children,
  theme = 'steer',
  tight = false
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  const t = THEMES[theme];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 6,
      marginTop: tight ? 4 : 8,
      fontSize: 12,
      lineHeight: 1.45,
      letterSpacing: '-0.01em',
      color: t.c,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      fontWeight: 400
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 11,
    color: t.c
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, children));
}

/* Intensity 3 — Suggestion block (reasoning + 1-tap action) */
function AISuggestion({
  theme = 'steer',
  kicker,
  title,
  body,
  primaryLabel = 'Apply',
  secondaryLabel = 'Dismiss',
  onPrimary,
  onSecondary,
  trailing,
  hideActions = false,
  children
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  const t = THEMES[theme];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 18,
      background: `linear-gradient(180deg, ${t.softer} 0%, white 60%)`,
      boxShadow: `inset 0 0 0 1px ${t.c}33, 0 2px 14px rgba(0,0,0,0.04)`,
      padding: '14px 14px 12px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -10,
      top: -10,
      opacity: 0.06,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 80,
    color: t.c
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: 22,
      padding: '0 9px',
      borderRadius: 999,
      background: t.soft,
      color: t.c,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      boxShadow: `inset 0 0 0 1px ${t.c}33`
    }
  }, /*#__PURE__*/React.createElement(Icon0, {
    name: t.icon,
    size: 10,
    color: t.c,
    strokeWidth: 2.2
  }), t.l), kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: 'var(--text-tertiary)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, kicker), trailing && /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto'
    }
  }, trailing)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.3
    }
  }, title), body && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 4,
      fontSize: 12,
      color: 'var(--text-secondary)',
      lineHeight: 1.5,
      letterSpacing: '-0.01em'
    }
  }, body), children && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 10
    }
  }, children), !hideActions && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 12,
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onPrimary,
    style: {
      flex: 1,
      minWidth: 0,
      height: 36,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 5
    }
  }, primaryLabel), /*#__PURE__*/React.createElement("button", {
    onClick: onSecondary,
    style: {
      flex: 'none',
      height: 36,
      padding: '0 14px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'rgba(0,0,0,0.04)',
      color: 'var(--text-secondary)',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap'
    }
  }, secondaryLabel)));
}

/* ───────────── Protect: "Safe for you" banner (collapsible) ─────────────
 * Reads dietary tags off the item. Two modes:
 *   - positive  : dish matches one or more of the (demo) profile
 *   - heads-up  : dish contains something the (demo) profile flags
 * Collapsed by default — tap to expand the longer body copy.
 */
function AISafeForYou({
  item
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  const [expanded, setExpanded] = React.useState(false);
  if (!item || !item.tags || !item.tags.length) return null;
  const t = THEMES.protect;
  const hasGF = item.tags.includes('gf');
  const hasVegan = item.tags.includes('vegan');
  const hasVeg = item.tags.includes('veg');
  const hasSpicy = item.tags.includes('spicy');
  const safeFor = [];
  if (hasGF) safeFor.push('gluten-free');
  if (hasVegan) safeFor.push('vegan');else if (hasVeg) safeFor.push('vegetarian');
  const isHeadsUp = !safeFor.length && hasSpicy;
  if (!safeFor.length && !isHeadsUp) return null;
  const headline = isHeadsUp ? 'Heads up — this one runs spicy.' : `Safe for ${safeFor.join(' & ')} as listed.`;
  const body = isHeadsUp ? 'We can dial back the chilli on request — tap to add a note for the kitchen.' : `Matches your profile. We've already flagged it for the kitchen — no swaps needed.`;
  const c = isHeadsUp ? 'var(--status-warn)' : t.c;
  const cBg = isHeadsUp ? 'rgba(250,166,26,0.10)' : t.softer;
  const cInset = isHeadsUp ? 'rgba(250,166,26,0.40)' : `${t.c}33`;
  return /*#__PURE__*/React.createElement("button", {
    onClick: () => setExpanded(e => !e),
    style: {
      marginTop: 14,
      width: '100%',
      textAlign: 'left',
      border: 0,
      fontFamily: 'inherit',
      cursor: 'pointer',
      borderRadius: 14,
      padding: '11px 12px',
      background: cBg,
      boxShadow: `inset 0 0 0 1px ${cInset}`,
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      position: 'relative',
      transition: 'background 140ms'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      flex: 'none',
      background: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: `0 0 0 1px ${cInset}`
    }
  }, /*#__PURE__*/React.createElement(Icon0, {
    name: "shieldCheck",
    size: 14,
    color: c,
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 10,
    color: c
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      color: c,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, isHeadsUp ? 'Heads up' : 'Safe for you'), /*#__PURE__*/React.createElement(Icon0, {
    name: expanded ? 'chevronUp' : 'chevronDown',
    size: 13,
    color: c,
    strokeWidth: 2.2,
    style: {
      marginLeft: 'auto',
      opacity: 0.7
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-heading)',
      marginTop: 3,
      letterSpacing: '-0.01em',
      lineHeight: 1.35,
      fontWeight: 700
    }
  }, headline), expanded && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 4,
      letterSpacing: '-0.01em',
      lineHeight: 1.45
    }
  }, body)));
}

/* ───────────── Food-card mini AI ─────────────
 * A small sparkle icon lives on every dish card. Tapping it expands an
 * inline conversational panel under the card content — minimal, dark,
 * scoped to that dish. Three quick chips answer the most common questions
 * in place; a typed question or "More" routes the user to the dish page
 * where the full AI panel takes over.
 */
const CARD_AI_QUICK = [{
  id: 'taste',
  label: 'How does it taste?',
  icon: 'flame'
}, {
  id: 'reviews',
  label: 'Reviews say?',
  icon: 'star'
}, {
  id: 'pair',
  label: 'What pairs?',
  icon: 'award'
}];
function cardAiAnswerFor(promptId, item) {
  const isMain = item.cat === 'Mains';
  const isDrink = item.cat === 'Drinks';
  const hasSpicy = item.tags && item.tags.includes('spicy');
  switch (promptId) {
    case 'taste':
      if (hasSpicy) return `Bold and warming — a steady heat that builds, balanced by acidity. Not subtle, but not overwhelming.`;
      if (isDrink) return `Bright and clean — citrus on the nose, a long dry finish. Sits well before or between courses.`;
      return `Balanced — a savoury base, lifted by acidity and a clean finish. The one guests keep thinking about.`;
    case 'reviews':
      {
        const g = window.GOOGLE_DISH && window.GOOGLE_DISH[item.id];
        if (!g) return `No review data on this one yet — ask the floor.`;
        const top = g.reviews[0];
        return `★ ${g.rating.toFixed(1)} across ${g.mentions} mentions. ${top.author}: “${top.snippet}”`;
      }
    case 'pair':
      if (isMain) return `2022 Voyager Estate Chardonnay (£18/glass) cuts the richness — citrus and oak balance the dish.`;
      if (isDrink) return `Pairs well with the starters — light bites that won't compete with the drink.`;
      return `A Cucumber & Yuzu Spritz keeps it bright without competing.`;
    default:
      return `Happy to dig in — taste, reviews, or pairings.`;
  }
}
function AICardTrigger({
  active,
  onClick,
  style = {}
}) {
  return null; // Ask-qlub-AI entry points retired — sparkle triggers removed product-wide.
  /* eslint-disable no-unreachable */
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    "aria-label": "Ask AI about this dish",
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: active ? 'linear-gradient(135deg, var(--accent), #a855f7)' : 'white',
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      boxShadow: active ? '0 4px 12px rgba(125,0,212,0.50), inset 0 0 0 1px rgba(255,255,255,0.18)' : '0 2px 8px rgba(0,0,0,0.10), inset 0 0 0 1px rgba(125,0,212,0.22)',
      transition: 'all 160ms',
      ...style
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 13,
    color: active ? 'white' : 'var(--accent)'
  }));
}
function AIDishMini({
  item,
  onClose,
  onAskMore
}) {
  const [asked, setAsked] = React.useState(null);
  const [text, setText] = React.useState('');
  const [typing, setTyping] = React.useState(false);
  const [draft, setDraft] = React.useState('');
  const ask = id => {
    setAsked(id);
    setTyping(true);
    setText('');
    const full = cardAiAnswerFor(id, item);
    let i = 0;
    const tick = () => {
      if (i >= full.length) {
        setTyping(false);
        return;
      }
      i = Math.min(full.length, i + 3);
      setText(full.slice(0, i));
      setTimeout(tick, 14);
    };
    setTimeout(tick, 200);
  };
  const stop = e => e.stopPropagation();
  const sendDraft = e => {
    stop(e);
    if (draft.trim()) onAskMore && onAskMore();
  };
  return /*#__PURE__*/React.createElement("div", {
    onClick: stop,
    style: {
      marginTop: 12,
      borderRadius: 14,
      background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 65%, #160428 100%)',
      color: 'white',
      padding: '11px 12px 10px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 6px 22px rgba(125,0,212,0.22), inset 0 0 0 1px rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -30,
      right: -30,
      width: 96,
      height: 96,
      background: 'radial-gradient(circle, rgba(168,85,247,0.50) 0%, transparent 60%)',
      filter: 'blur(20px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 20,
      height: 20,
      borderRadius: 6,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      boxShadow: '0 2px 6px rgba(125,0,212,0.5)'
    }
  }, /*#__PURE__*/React.createElement(Sparkle, {
    size: 11,
    color: "white"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      color: 'white',
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Ask qlub AI"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: 'rgba(255,255,255,0.45)',
      letterSpacing: '-0.01em',
      fontWeight: 500
    }
  }, "\xB7 about this dish"), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      stop(e);
      onClose && onClose();
    },
    "aria-label": "Close",
    style: {
      marginLeft: 'auto',
      width: 22,
      height: 22,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'rgba(255,255,255,0.10)',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(Icon0, {
    name: "x",
    size: 10,
    color: "white",
    strokeWidth: 2.4
  }))), asked && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginBottom: 8,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      padding: '8px 10px',
      fontSize: 12,
      lineHeight: 1.5,
      color: 'rgba(255,255,255,0.92)',
      letterSpacing: '-0.01em',
      minHeight: 32
    }
  }, text, typing && /*#__PURE__*/React.createElement("span", {
    className: "blink-cursor",
    style: {
      display: 'inline-block',
      width: 1.5,
      height: 11,
      background: '#c084fc',
      verticalAlign: -1,
      marginLeft: 2
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      alignItems: 'center'
    }
  }, CARD_AI_QUICK.map(p => {
    const active = asked === p.id;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: e => {
        stop(e);
        ask(p.id);
      },
      style: {
        height: 24,
        padding: '0 9px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: active ? 'white' : 'rgba(255,255,255,0.10)',
        color: active ? 'var(--ink-800)' : 'white',
        borderRadius: 999,
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon0, {
      name: p.icon,
      size: 9,
      color: active ? 'var(--accent)' : 'rgba(255,255,255,0.85)'
    }), p.label);
  }), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      stop(e);
      onAskMore && onAskMore();
    },
    style: {
      marginLeft: 'auto',
      height: 24,
      padding: '0 6px 0 9px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: '#c084fc',
      borderRadius: 999,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3
    }
  }, "Open dish ", /*#__PURE__*/React.createElement(Icon0, {
    name: "arrowRight",
    size: 10,
    color: "#c084fc",
    strokeWidth: 2.4
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 8,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 999,
      padding: '3px 3px 3px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: draft,
    onChange: e => setDraft(e.target.value),
    onClick: stop,
    onKeyDown: e => {
      if (e.key === 'Enter') sendDraft(e);
    },
    placeholder: `Ask about ${item.name.split(' ').slice(0, 2).join(' ')}…`,
    style: {
      flex: 1,
      border: 0,
      outline: 0,
      background: 'transparent',
      color: 'white',
      fontFamily: 'inherit',
      fontSize: 11,
      letterSpacing: '-0.01em',
      minWidth: 0
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: sendDraft,
    "aria-label": "Send",
    style: {
      width: 24,
      height: 24,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(Icon0, {
    name: "send",
    size: 10,
    color: "white",
    strokeWidth: 2.2
  }))));
}

/* ───────────── Pair: reasoning line for a pairing row ─────────────
 * Deterministically picks one short reason based on the categories
 * of the two dishes involved. Keep tone qlub: short, numerate, why-led.
 */
function pairReasonFor(anchor, suggested) {
  if (!anchor || !suggested) return '';
  const a = anchor;
  const s = suggested;

  // Mains ↔ Sides
  if (a.cat === 'Mains' && s.cat === 'Sides') {
    if (/cauliflower|peppers|greens|spinach/i.test(s.name)) return 'A bright veg counterpoint to the rich main.';
    if (/chips|polenta|potato|pomme|gnocchi/i.test(s.name)) return 'Adds the starch your order is missing.';
    return 'Balances the plate — texture and acid where the main is rich.';
  }
  // Mains ↔ Drinks
  if (a.cat === 'Mains' && s.cat === 'Drinks') {
    if (/wine|negroni|martini|spritz|grenache|shiraz|pinot|chardonnay/i.test(s.name)) return 'Cuts the fat, brings out the herbs in the sauce.';
    if (/sparkling|tonic|spritz/i.test(s.name)) return 'Bright bubbles to reset between bites.';
    return 'A neat counterpoint — clean palate, no clash.';
  }
  // Starters ↔ Mains
  if (a.cat === 'Starters' && s.cat === 'Mains') {
    return 'Follows on without stepping on the starter — different protein, same energy.';
  }
  // Sides ↔ Mains
  if (a.cat === 'Sides' && s.cat === 'Mains') {
    return 'A main this side was built for.';
  }
  // Drinks ↔ Desserts/Starters
  if (a.cat === 'Drinks' && s.cat === 'Desserts') return 'A finishing note that lingers in the same key.';
  if (a.cat === 'Drinks' && s.cat === 'Starters') return 'Light to start — gives the drink room to lead.';
  // Desserts ↔ Drinks
  if (a.cat === 'Desserts' && s.cat === 'Drinks') return 'Slows the meal down — pair it with the sweet.';
  return 'A pairing other diners loved tonight.';
}
window.qlubAI = {
  THEMES,
  Sparkle,
  AIIntent,
  AIInsight,
  AISuggestion,
  AISafeForYou,
  AIDishMini,
  AICardTrigger,
  cardAiAnswerFor,
  pairReasonFor
};
}).call(window);
