/* compiled from app/screens-discovery.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Discovery screens: Menu, Find Your Fit (AI sheet), Match Results */

const {
  Card,
  Badge,
  Button,
  Tag,
  IconButton,
  Avatar,
  Switch,
  Money: DSMoney
} = window.QlubDesignSystem_2dd644;
const {
  Icon,
  RESTAURANT,
  CATEGORIES,
  MENUS,
  MENU,
  TAG,
  MOODS,
  OCCASIONS,
  CALORIE_BUDGETS,
  DIETARY
} = window;

/* ---------- shared small bits ---------- */

function Money({
  amount,
  size = 'md',
  color
}) {
  // qlub currency style — small symbol + bold figure. Currency = $ for this venue.
  const SIZES = {
    sm: 13,
    md: 16,
    lg: 22,
    xl: 32
  };
  const figureSize = SIZES[size] || SIZES.md;
  const sym = Math.round(figureSize * 1.1);
  if (typeof amount === 'string' && !/^[\d.]/.test(amount)) return /*#__PURE__*/React.createElement("span", {
    style: {
      color: color || 'var(--text-heading)',
      letterSpacing: '-0.02em',
      fontWeight: 700,
      whiteSpace: 'nowrap',
      fontSize: size === 'lg' || size === 'xl' ? 16 : 13
    }
  }, amount);
  const figure = typeof amount === 'number' ? amount.toFixed(2).replace(/\.00$/, '') : amount;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 3,
      color: color || 'var(--text-heading)',
      letterSpacing: '-0.02em',
      fontFeatureSettings: '"tnum"'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: sym,
      fontWeight: 600,
      opacity: 0.85,
      lineHeight: 1,
      position: 'relative',
      top: -Math.round(figureSize * 0.06)
    }
  }, "⃃"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: figureSize,
      fontWeight: 700,
      lineHeight: 1
    }
  }, figure));
}
function DishPrice({
  item,
  size
}) {
  if (item.priceOnSelection) return /*#__PURE__*/React.createElement(Money, {
    amount: 'Price on selection',
    size
  });
  if (!item.sale) return /*#__PURE__*/React.createElement(Money, {
    amount: item.price,
    size
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through',
      color: 'var(--text-tertiary)',
      fontWeight: 600,
      fontSize: size === 'lg' ? 15 : 12,
      letterSpacing: '-0.01em',
      fontFeatureSettings: '"tnum"'
    }
  }, "⃃", item.price), /*#__PURE__*/React.createElement(Money, {
    amount: item.sale,
    size
  }));
}
function KcalChip({
  kcal
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 22,
      color: 'var(--text-tertiary)',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flame",
    size: 12,
    color: "var(--text-tertiary)",
    strokeWidth: 2
  }), kcal, " kcal");
}
function DietChip({
  id
}) {
  const t = TAG[id];
  if (!t) return null;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      height: 20,
      padding: '0 6px',
      borderRadius: 999,
      background: t.bg,
      color: t.c,
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 4,
      height: 4,
      borderRadius: 999,
      background: 'currentColor',
      opacity: 0.85
    }
  }), t.l);
}
function DietMoreChip({
  n
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 20,
      padding: '0 6px',
      borderRadius: 999,
      background: 'var(--surface-app)',
      color: 'var(--text-secondary)',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      flex: 'none',
      border: '1px solid var(--line-200)'
    }
  }, '+' + n);
}
// Render up to `max` diet chips; if there are more tags, append a "+N" overflow chip.
function dietChipsOverflow(tags, max) {
  tags = tags || [];
  const m = max || 2;
  const out = tags.slice(0, m).map(t => /*#__PURE__*/React.createElement(DietChip, {
    key: t,
    id: t
  }));
  if (tags.length > m) out.push( /*#__PURE__*/React.createElement(DietMoreChip, {
    key: '__more',
    n: tags.length - m
  }));
  return out;
}
function DishAccent({
  color,
  size = 56,
  label,
  img
}) {
  // Photo if available, else colored swatch with serif initial as fallback.
  const [failed, setFailed] = React.useState(false);
  const showImage = img && !failed;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: 14,
      background: showImage ? '#111' : `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`,
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.18), 0 4px 12px ' + color + '33',
      color: 'white',
      fontFamily: '"Instrument Serif", "Cormorant Garamond", Georgia, serif',
      fontSize: size * 0.42,
      fontWeight: 400,
      letterSpacing: '-0.02em',
      overflow: 'hidden',
      position: 'relative'
    }
  }, showImage ? /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    onError: () => setFailed(true),
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : label);
}

/* Hero food image (used in carousel card band). Same fallback contract. */
function DishHero({
  img,
  color,
  label,
  height = 140
}) {
  const [failed, setFailed] = React.useState(false);
  const showImage = img && !failed;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height,
      overflow: 'hidden',
      background: showImage ? '#111' : `linear-gradient(135deg, ${color} 0%, ${color}b3 100%)`
    }
  }, showImage && /*#__PURE__*/React.createElement("img", {
    src: img,
    alt: "",
    onError: () => setFailed(true),
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.25) 100%)',
      pointerEvents: 'none'
    }
  }), !showImage && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    width: "120",
    height: "120",
    viewBox: "0 0 120 120",
    style: {
      position: 'absolute',
      right: -20,
      top: -20,
      opacity: 0.16
    }
  }, [0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3, 4, 5].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 16,
    y: r * 16,
    width: "8",
    height: "8",
    rx: "2",
    fill: "white"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      top: 12,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontSize: 64,
      lineHeight: 1,
      color: 'rgba(255,255,255,0.92)',
      letterSpacing: '-0.04em',
      fontWeight: 400,
      textShadow: '0 2px 8px rgba(0,0,0,0.15)'
    }
  }, label)));
}

/* ---------- Section feature carousel ---------- */

const FEATURE_TONES = {
  accent: {
    c: 'var(--accent)',
    bg: 'var(--accent-soft)'
  },
  live: {
    c: 'var(--status-live)',
    bg: 'var(--status-live-soft)'
  },
  alert: {
    c: 'var(--status-alert)',
    bg: 'var(--status-alert-soft)'
  },
  warn: {
    c: 'var(--status-warn)',
    bg: 'var(--status-warn-soft)'
  }
};
function FeatureCarousel({
  category,
  dispatch,
  state
}) {
  const features = window.FEATURED[category] || [];
  const expanded = features.map(f => ({
    feat: f,
    item: window.MENU.find(m => m.id === f.itemId)
  })).filter(x => x.item);
  const [idx, setIdx] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const trackRef = React.useRef(null);
  const userScrolled = React.useRef(false);

  // Autoplay
  React.useEffect(() => {
    if (paused || expanded.length <= 1) return;
    const t = setInterval(() => {
      setIdx(i => (i + 1) % expanded.length);
    }, 4200);
    return () => clearInterval(t);
  }, [paused, expanded.length]);

  // Animate to current index
  React.useEffect(() => {
    const el = trackRef.current;
    if (!el || userScrolled.current) {
      userScrolled.current = false;
      return;
    }
    const card = el.children[idx];
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft - 4,
      behavior: 'smooth'
    });
  }, [idx]);

  // Sync index when the user swipes
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const w = el.children[0]?.offsetWidth || 1;
    const next = Math.round(el.scrollLeft / w);
    if (next !== idx) {
      userScrolled.current = true;
      setIdx(Math.min(next, expanded.length - 1));
    }
  };
  if (!expanded.length) return null;
  const sectionLabels = {
    Starters: {
      kicker: 'To Start',
      hed: 'Open Strong'
    },
    Mains: {
      kicker: 'The Mains',
      hed: 'Where It Gets Serious'
    },
    Sides: {
      kicker: 'On The Side',
      hed: 'Don\u2019t Skip These'
    },
    Drinks: {
      kicker: 'To Drink',
      hed: 'Sommelier-Picked'
    },
    Desserts: {
      kicker: 'To Finish',
      hed: 'One More Bite'
    }
  };
  const labels = sectionLabels[category] || {
    kicker: category,
    hed: category
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 10,
      padding: '0 0 0 0'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em'
    }
  }, labels.kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: window.__titleFont === 'serif' ? 22 : 17,
      fontWeight: window.__titleFont === 'serif' ? 400 : 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
      marginTop: 4,
      fontFamily: window.__titleFont === 'serif' ? '"Instrument Serif", Georgia, serif' : 'var(--font-sans)',
      fontStyle: window.__titleFont === 'serif' ? 'italic' : 'normal'
    }
  }, labels.hed)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, idx + 1, " / ", expanded.length)), /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    onScroll: onScroll,
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onTouchStart: () => setPaused(true),
    onTouchEnd: () => setTimeout(() => setPaused(false), 3000),
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      overflowY: 'visible',
      scrollSnapType: 'x mandatory',
      marginLeft: -20,
      marginRight: -20,
      padding: '4px 20px 12px',
      scrollPaddingLeft: 20
    }
  }, expanded.map(({
    feat,
    item
  }, i) => /*#__PURE__*/React.createElement(FeatureCard, {
    key: item.id + '-' + i,
    item: item,
    feat: feat,
    inCart: state.cart.find(c => c.id === item.id),
    onAdd: () => dispatch({
      type: 'add',
      item
    }),
    onOpen: () => dispatch({
      type: 'openDish',
      id: item.id
    }),
    dispatch: dispatch,
    active: i === idx
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 5,
      marginTop: 4
    }
  }, expanded.map((_, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => {
      userScrolled.current = false;
      setIdx(i);
    },
    "aria-label": `Slide ${i + 1}`,
    style: {
      width: i === idx ? 18 : 5,
      height: 5,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: i === idx ? 'var(--ink-800)' : 'var(--line-400)',
      transition: 'width 240ms ease, background 240ms ease',
      padding: 0
    }
  }))));
}
function FeatureCard({
  item,
  feat,
  inCart,
  onAdd,
  onOpen,
  active,
  dispatch
}) {
  const tone = FEATURE_TONES[feat.badge.tone] || FEATURE_TONES.accent;
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const [aiOpen, setAiOpen] = React.useState(false);
  const tweaks = React.useContext(window.TweaksCtx);
  // Card is roughly device-width minus gutters; lets user peek the next.
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: onOpen,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') onOpen();
    },
    style: {
      scrollSnapAlign: 'start',
      flex: 'none',
      width: 296,
      borderRadius: 22,
      padding: 0,
      background: 'white',
      cursor: 'pointer',
      boxShadow: active ? '0 12px 30px rgba(0,0,0,0.12), 0 1px 0 rgba(0,0,0,0.04)' : '0 4px 18px rgba(0,0,0,0.06)',
      transform: active ? 'scale(1)' : 'scale(0.97)',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(DishHero, {
    img: item.img,
    color: item.accent,
    label: item.name.charAt(0),
    height: 140
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, {
    active: aiOpen,
    onClick: e => {
      e.stopPropagation();
      setAiOpen(o => !o);
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      right: 12,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '5px 10px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.96)',
      color: tone.c,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
      boxShadow: '0 4px 10px rgba(0,0,0,0.18)',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: feat.badge.ic,
    size: 10,
    color: tone.c,
    strokeWidth: 2.2
  }), feat.badge.l), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      flex: 1
    }
  }, aiOpen && /*#__PURE__*/React.createElement(window.qlubAI.AIDishMini, {
    item: item,
    onClose: () => setAiOpen(false),
    onAskMore: () => {
      setAiOpen(false);
      dispatch && dispatch({
        type: 'openDish',
        id: item.id
      });
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, feat.hook), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.025em',
      lineHeight: 1.2
    }
  }, item.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      lineHeight: 1.45,
      letterSpacing: '-0.01em',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, item.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(KcalChip, {
    kcal: item.kcal
  }), dietChipsOverflow(item.tags), false), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 10,
      borderTop: '1px solid var(--line-200)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 10,
      fontWeight: 600,
      color: tone.c,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: 999,
      background: tone.c
    }
  }), feat.stat), /*#__PURE__*/React.createElement(Money, {
    amount: item.priceOnSelection ? 'Price on selection' : item.price,
    size: "md"
  })), !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, onAdd),
    style: {
      height: 38,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: '0 4px 10px rgba(0,0,0,0.15)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13,
    color: "white",
    strokeWidth: 2.4
  }), item.priceOnSelection ? "Choose Your Cut" : "Add To Order \xB7 ", !item.priceOnSelection && /*#__PURE__*/React.createElement(Money, {
    amount: item.price,
    size: "sm",
    color: "white"
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      height: 38,
      borderRadius: 999,
      background: 'var(--accent)',
      color: 'white',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13,
    color: "white",
    strokeWidth: 2.4
  }), "In Your Order \xB7 ", inCart.qty, "\xD7")));
}

/* ---------- Find-Fit Composer (the AI entry card on the menu) ---------- */

const FIT_SUGGESTIONS = ["Something light and briney…", "I'm starving — big plates, please", "Date night, share-able and a bit fancy", "Quick lunch, under 500 kcal", "Comfort food, but make it veggie", "Spicy and bold tonight", "Just wine and something to nibble"];
const FIT_CHIPS = [{
  l: 'Light & Fresh',
  ic: 'leaf',
  fit: {
    mood: 'light'
  }
}, {
  l: 'Date Night',
  ic: 'heart',
  fit: {
    occasion: 'date'
  }
}, {
  l: 'Quick Bite',
  ic: 'zap',
  fit: {
    mood: 'quick'
  }
}, {
  l: 'High Protein',
  ic: 'flame',
  fit: {
    diet: ['hp']
  }
}, {
  l: 'Under 500 kcal',
  ic: 'droplet',
  fit: {
    budget: 'mid'
  }
}, {
  l: 'Big Appetite',
  ic: 'flame',
  fit: {
    mood: 'hungry',
    budget: 'big'
  }
}, {
  l: 'Plant Based',
  ic: 'leaf',
  fit: {
    diet: ['veg']
  }
}, {
  l: 'Spicy Tonight',
  ic: 'flame',
  fit: {
    mood: 'adventurous'
  }
}, {
  l: 'Solo & Cozy',
  ic: 'heart',
  fit: {
    occasion: 'solo',
    mood: 'comfort'
  }
}, {
  l: 'Crowd Pleasers',
  ic: 'sparkles',
  fit: {
    occasion: 'friends'
  }
}];

/* Map a free-text query → a partial fit so typed/spoken searches return
 * genuinely different curations. External-only; the wizard internals are untouched. */
function deriveFitFromQuery(q) {
  const t = (q || '').toLowerCase();
  const fit = {
    mood: null,
    occasion: null,
    budget: 'any',
    diet: [],
    intent: q
  };
  if (/light|fresh|salad|healthy|clean/.test(t)) fit.mood = 'light';else if (/quick|fast|speedy|lunch|rush|hurry/.test(t)) fit.mood = 'quick';else if (/comfort|cozy|cosy|hearty|warm/.test(t)) fit.mood = 'comfort';else if (/spicy|bold|adventur|excit|surprise|new/.test(t)) fit.mood = 'adventurous';else if (/hungry|big|feast|starv|indulg|treat|fancy/.test(t)) fit.mood = 'hungry';
  if (/date|romantic|anniversary/.test(t)) fit.occasion = 'date';else if (/friend|group|share|crowd|party/.test(t)) fit.occasion = 'friends';else if (/business|client|work|meeting/.test(t)) fit.occasion = 'business';else if (/solo|alone|just me|myself/.test(t)) fit.occasion = 'solo';
  if (/vegan/.test(t)) fit.diet = ['vegan'];else if (/veg|plant|vegetarian/.test(t)) fit.diet = ['veg'];else if (/gluten|\bgf\b/.test(t)) fit.diet = ['gf'];else if (/protein|gym|meat/.test(t)) fit.diet = ['hp'];
  if (/under 400|<\s*400|low cal/.test(t)) fit.budget = 'sub4';else if (/under 5|under 6|\b400\b|\b500\b|\b600\b/.test(t)) fit.budget = 'mid';
  return fit;
}
const AUTOFILL_POOL = [...FIT_SUGGESTIONS, ...FIT_CHIPS.map(c => c.l)];
const composerMicBtn = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'linear-gradient(135deg, var(--accent), #a855f7)',
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
  boxShadow: '0 6px 16px rgba(125,0,212,0.5)',
  position: 'relative',
  fontFamily: 'inherit'
};

/* The external AI wizard surface — offers four ways in without leaving the menu:
 *   • type a query (advanced keyword search + autofill)
 *   • talk (voice listening flow)
 *   • Surprise me (instant random curation)
 *   • Wizard (the structured flow)
 *   • cycling keyword shortcuts (now individually clickable)
 * Each lands on existing screens — the wizard internals are not modified. */
function FindFitComposer({
  onOpen,
  dispatch
}) {
  const [text, setText] = React.useState(''); // animated placeholder
  const [sIdx, setSIdx] = React.useState(0);
  const [phase, setPhase] = React.useState('typing');
  const [query, setQuery] = React.useState(''); // real input value
  const [focused, setFocused] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const [busy, setBusy] = React.useState(null);
  const inputRef = React.useRef(null);
  const timers = React.useRef([]);

  // Typewriter placeholder — only while the field is empty and idle
  React.useEffect(() => {
    if (query || listening) return;
    const current = FIT_SUGGESTIONS[sIdx];
    let t;
    if (phase === 'typing') {
      if (text.length < current.length) t = setTimeout(() => setText(current.slice(0, text.length + 1)), 38);else t = setTimeout(() => setPhase('hold'), 1500);
    } else if (phase === 'hold') {
      t = setTimeout(() => setPhase('deleting'), 700);
    } else {
      if (text.length > 0) t = setTimeout(() => setText(text.slice(0, -1)), 18);else {
        setSIdx((sIdx + 1) % FIT_SUGGESTIONS.length);
        setPhase('typing');
      }
    }
    return () => clearTimeout(t);
  }, [text, phase, sIdx, query, listening]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const go = fit => {
    dispatch({
      type: 'setFit',
      fit: {
        mood: null,
        occasion: null,
        budget: 'any',
        diet: [],
        ...fit
      }
    });
    dispatch({
      type: 'goto',
      screen: 'matches'
    });
  };
  const submitText = () => {
    const q = query.trim();
    if (!q) {
      onOpen();
      return;
    }
    go(deriveFitFromQuery(q));
  };
  const pickSuggestion = s => {
    setQuery(s);
    go(deriveFitFromQuery(s));
  };
  const surprise = e => {
    e && e.stopPropagation();
    if (busy) return;
    setBusy('surprise');
    const r = MOODS[Math.floor(Math.random() * MOODS.length)];
    const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
    const t = setTimeout(() => go({
      mood: r.id,
      occasion: o.id
    }), 420);
    timers.current.push(t);
  };
  const openWizard = e => {
    e && e.stopPropagation();
    if (busy) return;
    setBusy('wizard');
    const t = setTimeout(() => onOpen(), 380);
    timers.current.push(t);
  };
  const startVoice = e => {
    e && e.stopPropagation();
    if (listening) {
      setListening(false);
      return;
    }
    setFocused(false);
    setListening(true);
    const heard = FIT_SUGGESTIONS[Math.floor(Math.random() * FIT_SUGGESTIONS.length)];
    const t1 = setTimeout(() => {
      setListening(false);
      setQuery(heard);
      const t2 = setTimeout(() => go(deriveFitFromQuery(heard)), 480);
      timers.current.push(t2);
    }, 2200);
    timers.current.push(t1);
  };
  const suggestions = focused ? query.trim() ? AUTOFILL_POOL.filter(s => s.toLowerCase().includes(query.trim().toLowerCase()) && s.toLowerCase() !== query.trim().toLowerCase()).slice(0, 4) : FIT_SUGGESTIONS.slice(0, 4) : [];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'left',
      fontFamily: 'inherit',
      background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 55%, #160428 100%)',
      color: 'white',
      borderRadius: 20,
      padding: '12px 14px',
      position: 'relative',
      overflow: 'visible',
      boxShadow: '0 8px 22px rgba(125,0,212,0.20), inset 0 0 0 1px rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: 20,
      overflow: 'hidden',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-glow",
    style: {
      position: 'absolute',
      inset: '-20% -20%',
      background: 'radial-gradient(circle at 30% 30%, rgba(125,0,212,0.55) 0%, transparent 55%)',
      filter: 'blur(20px)'
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: "140",
    height: "140",
    viewBox: "0 0 140 140",
    style: {
      position: 'absolute',
      right: -28,
      top: -28,
      opacity: 0.10
    }
  }, [0, 1, 2, 3, 4, 5, 6].map(r => [0, 1, 2, 3, 4, 5, 6].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 18,
    y: r * 18,
    width: "9",
    height: "9",
    rx: "2",
    fill: "white"
  }))))), /*#__PURE__*/React.createElement("div", {
    onClick: () => {
      if (!listening && inputRef.current) inputRef.current.focus();
    },
    style: {
      position: 'relative',
      zIndex: 2,
      background: listening ? 'rgba(168,85,247,0.16)' : 'rgba(255,255,255,0.06)',
      border: '1px solid ' + (focused || listening ? 'rgba(192,132,252,0.55)' : 'rgba(255,255,255,0.10)'),
      borderRadius: 14,
      padding: '9px 10px 9px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      backdropFilter: 'blur(8px)',
      cursor: 'text',
      transition: 'border-color 160ms, background 160ms'
    }
  }, listening ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 20 20",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "2",
    y: "5",
    width: "2.4",
    height: "10",
    rx: "1.2",
    fill: "#e9d5ff",
    style: {
      animationDelay: '0s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "6",
    y: "2",
    width: "2.4",
    height: "16",
    rx: "1.2",
    fill: "#e9d5ff",
    style: {
      animationDelay: '0.15s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "10",
    y: "4",
    width: "2.4",
    height: "12",
    rx: "1.2",
    fill: "#e9d5ff",
    style: {
      animationDelay: '0.3s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "14",
    y: "6",
    width: "2.4",
    height: "8",
    rx: "1.2",
    fill: "#e9d5ff",
    style: {
      animationDelay: '0.45s'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.92)',
      letterSpacing: '-0.01em'
    }
  }, "Listening\u2026")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 15,
    color: "#c084fc"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    value: query,
    onChange: e => setQuery(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setTimeout(() => setFocused(false), 160),
    onKeyDown: e => {
      if (e.key === 'Enter') submitText();
    },
    "aria-label": "Ask or search the menu",
    style: {
      width: '100%',
      border: 0,
      outline: 0,
      background: 'transparent',
      fontSize: 14,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      fontFamily: 'inherit',
      color: 'white',
      caretColor: '#c084fc'
    }
  }), query === '' && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      maxWidth: '100%',
      fontSize: 14,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      color: 'rgba(255,255,255,0.55)'
    }
  }, text, /*#__PURE__*/React.createElement("span", {
    className: "blink-cursor",
    style: {
      display: 'inline-block',
      width: 1.5,
      height: 14,
      background: 'var(--accent)',
      verticalAlign: -2,
      marginLeft: 2
    }
  })))), query.trim() && !listening ? /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      submitText();
    },
    "aria-label": "Search",
    style: composerMicBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 18,
    color: "white",
    strokeWidth: 2.4
  })) : /*#__PURE__*/React.createElement("button", {
    onClick: startVoice,
    "aria-label": listening ? 'Stop listening' : 'Voice search',
    style: {
      ...composerMicBtn,
      background: listening ? 'linear-gradient(135deg, #ef4444, #a855f7)' : composerMicBtn.background
    }
  }, listening ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 3,
      background: 'white'
    }
  }) : /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "3",
    y: "6",
    width: "2",
    height: "8",
    rx: "1",
    fill: "white",
    style: {
      animationDelay: '0s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "7",
    y: "3",
    width: "2",
    height: "14",
    rx: "1",
    fill: "white",
    style: {
      animationDelay: '0.18s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "11",
    y: "5",
    width: "2",
    height: "10",
    rx: "1",
    fill: "white",
    style: {
      animationDelay: '0.36s'
    }
  }), /*#__PURE__*/React.createElement("rect", {
    className: "wave-bar",
    x: "15",
    y: "7",
    width: "2",
    height: "6",
    rx: "1",
    fill: "white",
    style: {
      animationDelay: '0.54s'
    }
  }))), suggestions.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 6px)',
      left: 0,
      right: 0,
      zIndex: 20,
      background: 'rgba(20,8,34,0.96)',
      backdropFilter: 'blur(16px)',
      border: '1px solid rgba(192,132,252,0.30)',
      borderRadius: 14,
      padding: 6,
      boxShadow: '0 18px 40px rgba(0,0,0,0.45)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.4)',
      padding: '4px 8px 6px'
    }
  }, query.trim() ? 'Suggestions' : 'Try asking'), suggestions.map((s, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onMouseDown: e => {
      e.preventDefault();
      pickSuggestion(s);
    },
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      padding: '9px 8px',
      border: 0,
      background: 'transparent',
      borderRadius: 9,
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'white',
      textAlign: 'left',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 13,
    color: "rgba(192,132,252,0.9)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, s), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 12,
    color: "rgba(255,255,255,0.35)"
  }))))), !focused && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: surprise,
    className: "ai-breathe-a",
    style: {
      flex: 'none',
      height: 30,
      padding: '0 12px',
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      border: '1px solid rgba(255,255,255,0.16)',
      color: 'white',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      whiteSpace: 'nowrap'
    }
  }, busy === 'surprise' ? /*#__PURE__*/React.createElement("span", {
    className: "spin-ring",
    style: {
      width: 12,
      height: 12,
      borderRadius: 999,
      border: '2px solid rgba(255,255,255,0.45)',
      borderTopColor: 'white',
      display: 'inline-block'
    }
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "wand",
    size: 12,
    color: "white"
  }), " Surprise me"), /*#__PURE__*/React.createElement("button", {
    onClick: openWizard,
    "aria-label": "Open wizard",
    className: "ai-breathe-b",
    style: {
      flex: 'none',
      height: 30,
      padding: '0 12px',
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      border: '1px solid rgba(255,255,255,0.16)',
      color: 'white',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      whiteSpace: 'nowrap'
    }
  }, busy === 'wizard' ? /*#__PURE__*/React.createElement("span", {
    className: "spin-ring",
    style: {
      width: 12,
      height: 12,
      borderRadius: 999,
      border: '2px solid rgba(255,255,255,0.45)',
      borderTopColor: 'white',
      display: 'inline-block'
    }
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "filter",
    size: 12,
    color: "white"
  }), " Wizard"), /*#__PURE__*/React.createElement("div", {
    className: "marquee-mask",
    style: {
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee-track"
  }, [...FIT_CHIPS, ...FIT_CHIPS].map((c, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: e => {
      e.stopPropagation();
      go(c.fit);
    },
    style: {
      flex: 'none',
      height: 30,
      padding: '0 12px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'rgba(255,255,255,0.10)',
      border: '1px solid rgba(255,255,255,0.10)',
      color: 'white',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      backdropFilter: 'blur(8px)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.ic,
    size: 11,
    color: "rgba(255,255,255,0.85)"
  }), c.l))))));
}

/* ---------- Past orders / Reorder lane ---------- */

const PAST_ORDERS = [{
  id: 'po1',
  when: 'Mar 12',
  occasion: 'Dinner',
  ids: ['s07', 'n08', 'd09', 'b04']
}, {
  id: 'po2',
  when: 'Feb 28',
  occasion: 'Solo lunch',
  ids: ['n11', 'd01', 'b02']
}];
function PastOrdersLane({
  state,
  dispatch
}) {
  const orders = React.useMemo(() => PAST_ORDERS.map(o => {
    const items = o.ids.map(id => (window.MENU || []).find(m => m.id === id)).filter(Boolean);
    const total = items.reduce((s, it) => s + it.price, 0);
    return {
      ...o,
      items,
      total
    };
  }), []);

  /* ── signed-out: prompt to log in ── */
  const laneTweaks = React.useContext(window.TweaksCtx) || {};
  const slim = laneTweaks.menuLayout !== 'classic';
  const [laneTab, setLaneTab] = React.useState('usuals');
  const [laneOpen, setLaneOpen] = React.useState(true);
  const favs = React.useMemo(() => ['s02', 'n03', 'd02'].map(id => (window.MENU || []).find(m => m.id === id)).filter(Boolean), []);
  const favRests = React.useMemo(() => [{
    mark: RESTAURANT.mark,
    name: RESTAURANT.name,
    meta: 'Modern Australian · 4.7',
    accent: RESTAURANT.brand,
    here: true
  }, {
    mark: 'SP',
    name: 'Saint Peter',
    meta: 'Seafood · 4.8 · 1.2km',
    accent: '#3F6B7E'
  }, {
    mark: 'NØ',
    name: 'Nømad',
    meta: 'Mediterranean · 4.6 · 2.4km',
    accent: '#8A5A2B'
  }], []);
  // Header heart button jumps here and flips the card to Favourites.
  React.useEffect(() => {
    const onShow = () => window.qlubFavourites(dispatch);
    window.addEventListener('qlub-show-favs', onShow);
    return () => window.removeEventListener('qlub-show-favs', onShow);
  }, []);
  if (!state.loggedIn) {
    if (slim) return null; // simplified: sign-in prompt lives in the floating UsualsBar
    return /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'goto',
        screen: 'login'
      }),
      style: {
        marginTop: 10,
        width: '100%',
        textAlign: 'left',
        background: 'white',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        borderRadius: slim ? 16 : 18,
        padding: slim ? '9px 11px' : '14px 14px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: slim ? 0 : 12,
        boxShadow: 'var(--shadow-card, 0 2px 42px rgba(0,0,0,0.08))'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: slim ? 32 : 40,
        height: slim ? 32 : 40,
        borderRadius: slim ? 10 : 12,
        flex: 'none',
        background: 'var(--accent-soft)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "clock",
      size: slim ? 15 : 18,
      color: "var(--accent)"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: slim ? 13 : 14,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, "Welcome back?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-secondary)',
        marginTop: 1,
        letterSpacing: '-0.01em',
        whiteSpace: slim ? 'nowrap' : 'normal',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, "Sign in to bring back your usuals in one tap.")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: slim ? '7px 12px' : '9px 14px',
        background: 'var(--ink-800)',
        color: 'white',
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        boxShadow: '0 4px 12px rgba(0,0,0,0.18)'
      }
    }, "Sign in ", /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 11,
      color: "white",
      strokeWidth: 2.6
    }))), !slim && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        position: 'relative'
      }
    }, orders.map(o => /*#__PURE__*/React.createElement("div", {
      key: o.id,
      style: {
        flex: 1,
        background: 'var(--surface-app)',
        borderRadius: 12,
        padding: '8px 10px',
        border: '1px solid var(--line-200)',
        filter: 'blur(2.5px)',
        opacity: 0.55
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em'
      }
    }, o.when, " \xB7 ", o.occasion), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        color: 'var(--text-heading)',
        marginTop: 3,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, o.items[0]?.name.split(',')[0] || '—', " + ", o.items.length - 1), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: 'var(--text-secondary)',
        marginTop: 2
      }
    }, "⃃", o.total))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        padding: '6px 10px',
        background: 'white',
        borderRadius: 999,
        boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
        fontSize: 10,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.01em'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "lock",
      size: 11,
      color: "var(--text-strong)"
    }), "2 past visits at ", RESTAURANT.name.split(' ')[0]))));
  }

  /* ── signed-in: real past orders with one-tap reorder ── */
  const doReorder = (e, items) => {
    e.stopPropagation();
    dispatch({
      type: 'addMany',
      items
    });
    const n = items.reduce(a => a + 1, 0);
    if (window.qlubToast) window.qlubToast(`${n} items added to your order`, 'check');
    dispatch({
      type: 'goto',
      screen: 'cart'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      background: 'white',
      borderRadius: 18,
      padding: '14px 14px 12px',
      boxShadow: 'var(--shadow-card, 0 2px 42px rgba(0,0,0,0.08))'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: laneOpen ? 10 : 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 2,
      padding: 2,
      background: 'var(--surface-app)',
      borderRadius: 999,
      border: '1px solid var(--line-200)'
    }
  }, [{
    id: 'usuals',
    l: 'Your Usuals',
    ic: 'clock'
  }, {
    id: 'favs',
    l: 'Favourites',
    ic: 'heart'
  }].map(tb => /*#__PURE__*/React.createElement("button", {
    key: tb.id,
    onClick: () => tb.id === 'favs' ? window.qlubFavourites(dispatch) : setLaneTab(tb.id),
    style: {
      height: 28,
      padding: '0 12px',
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: laneTab === tb.id ? 'white' : 'transparent',
      boxShadow: laneTab === tb.id ? '0 1px 4px rgba(0,0,0,0.10)' : 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 11.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      color: laneTab === tb.id ? 'var(--text-heading)' : 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: tb.ic,
    size: 12,
    color: laneTab === tb.id ? 'var(--accent)' : 'var(--text-tertiary)',
    strokeWidth: 2.2
  }), tb.l))), /*#__PURE__*/React.createElement("button", {
    onClick: () => setLaneOpen(o => !o),
    "aria-label": laneOpen ? 'Collapse' : 'Expand',
    "aria-expanded": laneOpen,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: '4px 2px',
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em',
      fontWeight: 500
    }
  }, laneTab === 'usuals' ? `${orders.length} past visits` : `${favs.length} dishes · ${favRests.length} places`, /*#__PURE__*/React.createElement(Icon, {
    name: laneOpen ? 'chevronUp' : 'chevronDown',
    size: 14,
    color: "var(--text-tertiary)",
    strokeWidth: 2.2
  }))), laneOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, laneTab === 'usuals' && orders.map(o => /*#__PURE__*/React.createElement("div", {
    key: o.id,
    style: {
      background: 'var(--surface-app)',
      borderRadius: 12,
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      flex: 'none',
      background: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "receipt",
    size: 16,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-tertiary)'
    }
  }, o.when, " \xB7 ", o.occasion), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-heading)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, o.items.map(it => it.name.split(',')[0]).join(' · ')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, o.items.length, " items \xB7 ⃃", o.total)), /*#__PURE__*/React.createElement("button", {
    onClick: e => doReorder(e, o.items),
    style: {
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: '9px 14px',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      flex: 'none',
      boxShadow: '0 4px 10px rgba(0,0,0,0.18)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 11,
    color: "white",
    strokeWidth: 2.4
  }), "Reorder"))), laneTab === 'favs' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-tertiary)',
      padding: '2px 2px 0'
    }
  }, "Dishes"), favs.map(m => /*#__PURE__*/React.createElement("div", {
    key: m.id,
    role: "button",
    tabIndex: 0,
    onClick: () => dispatch({
      type: 'openDish',
      id: m.id
    }),
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') dispatch({
        type: 'openDish',
        id: m.id
      });
    },
    style: {
      background: 'var(--surface-app)',
      borderRadius: 12,
      padding: '9px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      border: '1px solid var(--line-200)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      flex: 'none',
      overflow: 'hidden',
      background: m.accent
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: m.img,
    alt: "",
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: 'flex',
      alignItems: 'center',
      gap: 5
    }
  }, m.name, /*#__PURE__*/React.createElement(Icon, {
    name: "heartFill",
    size: 11,
    color: "var(--status-alert)",
    style: {
      flex: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, "⃃", m.price, " \xB7 ", m.kcal, " kcal")), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      dispatch({
        type: 'add',
        item: m
      });
      if (window.qlubToast) window.qlubToast(`${m.name.split(',')[0]} added`, 'check');
    },
    "aria-label": `Add ${m.name}`,
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      flex: 'none',
      background: 'var(--ink-800)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 3px 8px rgba(0,0,0,0.16)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13,
    color: "white",
    strokeWidth: 2.4
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--text-tertiary)',
      padding: '8px 2px 0'
    }
  }, "Restaurants"), favRests.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.name,
    role: "button",
    tabIndex: 0,
    onClick: () => r.here ? dispatch({
      type: 'goto',
      screen: 'restaurant'
    }) : window.qlubToast && window.qlubToast(`${r.name} — opening soon`, 'mapPin'),
    onKeyDown: e => {
      if ((e.key === 'Enter' || e.key === ' ') && r.here) dispatch({
        type: 'goto',
        screen: 'restaurant'
      });
    },
    style: {
      background: 'var(--surface-app)',
      borderRadius: 12,
      padding: '9px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      border: '1px solid var(--line-200)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      flex: 'none',
      background: r.accent,
      display: 'grid',
      placeItems: 'center',
      color: 'white',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontSize: 15,
      letterSpacing: '-0.01em'
    }
  }, r.mark), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      display: 'flex',
      alignItems: 'center',
      gap: 5
    }
  }, r.name, /*#__PURE__*/React.createElement(Icon, {
    name: "heartFill",
    size: 11,
    color: "var(--status-alert)",
    style: {
      flex: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, r.meta)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 16,
    color: "var(--line-400)",
    strokeWidth: 2.2
  }))))));
}

/* Dietary / nutrition filter definitions — driven by MENU tags */
const DIET_FILTERS = [{
  id: 'hp',
  l: 'High Protein'
}, {
  id: 'veg',
  l: 'Vegetarian'
}, {
  id: 'vegan',
  l: 'Vegan'
}, {
  id: 'gf',
  l: 'Gluten-Free'
}, {
  id: 'lc',
  l: 'Low Carb'
}, {
  id: 'spicy',
  l: 'Spicy'
}];

/* ---------- FiltersBar — two trending treatments + the current stacked rows ----------
 * styleVariant:
 *   'stacked'   — current: category pills row + dietary chip row
 *   'unified'   — single bar: a Filters button (with count) + category pills; tapping
 *                 Filters reveals an inline dietary panel. Collapses two rows to one.
 *   'segmented' — editorial: underlined text tabs for sections + compact attribute chips */
function FiltersBar({
  tabBarRef,
  activeCat,
  scrollToCat,
  dietSel,
  setDietSel,
  simplified,
  styleVariant
}) {
  const [open, setOpen] = React.useState(false);
  const n = dietSel.length;
  const toggle = id => setDietSel(sel => sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]);
  const catTab = (c, variant) => {
    const isActive = activeCat === c;
    if (variant === 'segmented') {
      return /*#__PURE__*/React.createElement("button", {
        key: c,
        "data-tab": c,
        onClick: () => scrollToCat(c),
        style: {
          flex: 'none',
          height: 36,
          padding: '0 12px',
          border: 0,
          cursor: 'pointer',
          background: 'transparent',
          fontFamily: 'inherit',
          fontSize: 13,
          fontWeight: isActive ? 700 : 600,
          color: isActive ? 'var(--text-heading)' : 'var(--text-tertiary)',
          letterSpacing: '-0.01em',
          borderBottom: isActive ? '2px solid var(--ink-800)' : '2px solid transparent',
          marginBottom: -1
        }
      }, c);
    }
    return /*#__PURE__*/React.createElement("button", {
      key: c,
      "data-tab": c,
      onClick: () => scrollToCat(c),
      style: {
        flex: 'none',
        height: 32,
        padding: '0 14px',
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        backgroundColor: isActive ? 'var(--ink-800)' : 'white',
        color: isActive ? 'white' : 'var(--text-strong)',
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        fontFamily: 'inherit',
        boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.18)' : '0 1px 2px rgba(0,0,0,0.04)'
      }
    }, c);
  };
  const dietChip = (f, compact) => {
    const on = dietSel.includes(f.id);
    const tg = TAG[f.id] || {};
    return /*#__PURE__*/React.createElement("button", {
      key: f.id,
      onClick: () => toggle(f.id),
      "aria-pressed": on,
      style: {
        flex: 'none',
        height: compact ? 30 : 32,
        padding: compact ? '0 11px' : '0 13px',
        borderRadius: 999,
        cursor: 'pointer',
        fontFamily: 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        background: on ? 'rgba(125,0,212,0.07)' : 'white',
        border: on ? '1.5px solid var(--accent)' : '1px solid var(--line-200, rgba(0,0,0,0.08))',
        color: on ? 'var(--accent)' : 'var(--text-strong)',
        fontSize: compact ? 11.5 : 12,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        boxShadow: on ? '0 2px 10px rgba(125,0,212,0.16)' : '0 1px 2px rgba(0,0,0,0.05)',
        transition: 'background 150ms, border-color 150ms, box-shadow 150ms'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 7,
        height: 7,
        borderRadius: 999,
        flex: 'none',
        background: on ? 'var(--accent)' : tg.c || 'var(--text-tertiary)',
        boxShadow: on ? '0 0 0 3px rgba(125,0,212,0.14)' : 'none'
      }
    }), f.l);
  };

  // Classic layout keeps just the category pills (no dietary row).
  if (!simplified) {
    return /*#__PURE__*/React.createElement("div", {
      ref: tabBarRef,
      className: "hide-scrollbar",
      style: {
        marginTop: 12,
        display: 'flex',
        gap: 6,
        overflowX: 'auto',
        marginLeft: -20,
        marginRight: -20,
        padding: '4px 20px',
        scrollBehavior: 'smooth'
      }
    }, CATEGORIES.map(c => catTab(c, 'pills')));
  }
  if (styleVariant === 'unified') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      ref: tabBarRef,
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        overflowX: 'auto',
        marginLeft: -20,
        marginRight: -20,
        padding: '4px 20px',
        scrollBehavior: 'smooth'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(o => !o),
      "aria-label": "Dietary filters",
      style: {
        flex: 'none',
        height: 32,
        padding: '0 13px 0 11px',
        borderRadius: 999,
        cursor: 'pointer',
        fontFamily: 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: 0,
        background: n || open ? 'var(--ink-800)' : 'white',
        color: n || open ? 'white' : 'var(--text-strong)',
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        boxShadow: n || open ? '0 4px 12px rgba(0,0,0,0.18)' : '0 1px 2px rgba(0,0,0,0.04)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 14,
      color: n || open ? 'white' : 'var(--text-strong)',
      strokeWidth: 2.2
    }), "Filters", n ? ` · ${n}` : ''), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 1,
        height: 18,
        background: 'var(--line-200)',
        flex: 'none',
        margin: '0 3px'
      }
    }), CATEGORIES.map(c => catTab(c, 'pills'))), open && /*#__PURE__*/React.createElement("div", {
      className: "screen-in",
      style: {
        marginTop: 10,
        background: 'white',
        borderRadius: 16,
        padding: 14,
        boxShadow: '0 10px 30px rgba(0,0,0,0.10)',
        border: '1px solid var(--line-200)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 11
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: 'var(--text-tertiary)'
      }
    }, "Dietary & nutrition"), n > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: () => setDietSel([]),
      style: {
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'inherit',
        color: 'var(--accent)',
        fontSize: 12,
        fontWeight: 700,
        padding: 0
      }
    }, "Clear all")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8
      }
    }, DIET_FILTERS.map(f => dietChip(f, false)))));
  }
  if (styleVariant === 'segmented') {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        borderBottom: '1px solid var(--line-200)',
        marginLeft: -20,
        marginRight: -20,
        padding: '0 20px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      ref: tabBarRef,
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        gap: 4,
        overflowX: 'auto',
        scrollBehavior: 'smooth'
      }
    }, CATEGORIES.map(c => catTab(c, 'segmented')))), /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        gap: 7,
        overflowX: 'auto',
        margin: '11px -20px 0',
        padding: '3px 20px'
      }
    }, DIET_FILTERS.map(f => dietChip(f, true))));
  }

  // stacked (default / current)
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    ref: tabBarRef,
    className: "hide-scrollbar",
    style: {
      marginTop: 12,
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      marginLeft: -20,
      marginRight: -20,
      padding: '4px 20px',
      scrollBehavior: 'smooth'
    }
  }, CATEGORIES.map(c => catTab(c, 'pills'))), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 8,
      overflowX: 'auto',
      margin: '4px -20px 0',
      padding: '3px 20px'
    }
  }, DIET_FILTERS.map(f => dietChip(f, false))));
}

/* ---------- Simplified (Direction B) pieces ---------- */

const CALM_RECENT = ['gluten free mains', 'burrata', 'something light'];
const CALM_POPULAR = ['Burrata', 'Tuna Crudo', 'Wagyu', 'Pavlova', 'Negroni'];

/* Calm white search bar + Surprise me pill. Replaces the dark AI composer in
 * the simplified layout. Focus (while empty) opens a stripped overlay:
 * recent + popular searches only. Typing filters the menu live via the
 * existing MenuScreen `search` state. */
function CalmSearchBar({
  search,
  setSearch,
  dispatch
}) {
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);
  const surprise = () => {
    dispatch({
      type: 'goto',
      screen: 'quickfit'
    });
  };
  const showOverlay = focused && !search.trim();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 25
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: () => inputRef.current && inputRef.current.focus(),
    style: {
      minWidth: 0,
      height: 46,
      borderRadius: 999,
      background: 'white',
      boxShadow: focused ? '0 0 0 1.5px var(--accent), 0 6px 18px rgba(0,0,0,0.08)' : '0 2px 10px rgba(0,0,0,0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      padding: '0 6px 0 16px',
      cursor: 'text',
      transition: 'box-shadow 160ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 16,
    color: "var(--text-tertiary)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("input", {
    ref: inputRef,
    value: search,
    onChange: e => setSearch(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setTimeout(() => setFocused(false), 160),
    placeholder: "Search the menu",
    "aria-label": "Search the menu",
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: 'transparent',
      fontSize: 13.5,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      fontFamily: 'inherit',
      color: 'var(--text-heading)'
    }
  }), search.trim() !== '' && /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setSearch('');
    },
    "aria-label": "Clear search",
    style: {
      width: 26,
      height: 26,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      flex: 'none',
      background: 'rgba(0,0,0,0.05)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 12,
    color: "var(--text-secondary)",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      surprise();
    },
    className: "qlub-aura",
    style: {
      flex: 'none',
      position: 'relative',
      overflow: 'hidden',
      height: 34,
      padding: '0 16px 0 10px',
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'linear-gradient(150deg, #2a0a4d 0%, #0d0820 55%, #1b0730 100%)',
      color: 'white',
      fontFamily: 'inherit',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qlub-sheen"
  }), /*#__PURE__*/React.createElement("span", {
    className: "qlub-spark",
    style: {
      display: 'inline-flex',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13,
    color: "#c4a3ff",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative'
    }
  }, "Surprise me"))), showOverlay && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 8px)',
      left: 0,
      right: 0,
      zIndex: 30,
      background: 'white',
      borderRadius: 18,
      padding: '14px 16px 16px',
      boxShadow: '0 14px 40px rgba(0,0,0,0.14)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.07em'
    }
  }, "Recent"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      marginTop: 2
    }
  }, CALM_RECENT.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onMouseDown: e => {
      e.preventDefault();
      setSearch(s);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: 38,
      border: 0,
      cursor: 'pointer',
      background: 'transparent',
      fontFamily: 'inherit',
      textAlign: 'left',
      padding: 0,
      borderBottom: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 14,
    color: "var(--text-tertiary)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, s), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 13,
    color: "var(--line-400)",
    strokeWidth: 2
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.07em',
      marginTop: 14
    }
  }, "Popular"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 7,
      marginTop: 9
    }
  }, CALM_POPULAR.map(s => /*#__PURE__*/React.createElement("button", {
    key: s,
    onMouseDown: e => {
      e.preventDefault();
      setSearch(s);
    },
    style: {
      height: 30,
      padding: '0 13px',
      borderRadius: 999,
      border: '1px solid var(--line-200)',
      background: 'var(--surface-app)',
      color: 'var(--text-strong)',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, s)))));
}

/* One merged merchandising shelf — Most Ordered + Trending picks in a single
 * compact lane. Replaces the per-category FeatureCarousels. */
const miniQtyBtn = {
  width: 26,
  height: 26,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'rgba(255,255,255,0.18)',
  display: 'grid',
  placeItems: 'center',
  flex: 'none'
};
const miniQtyBtnLight = {
  width: 26,
  height: 26,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'rgba(0,0,0,0.06)',
  display: 'grid',
  placeItems: 'center',
  flex: 'none'
};
function PopularShelf({
  state,
  dispatch
}) {
  const most = MENU.find(m => (m.badges || []).includes('Most Ordered'));
  const feats = (window.FEATURED.Mains || []).slice(0, 5).map(f => ({
    item: MENU.find(m => m.id === f.itemId),
    note: f.badge.l
  })).filter(x => x.item && (!most || x.item.id !== most.id));
  const picks = [...(most ? [{
    item: most,
    note: 'Most Ordered'
  }] : []), ...feats].slice(0, 5);
  if (!picks.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 9,
      padding: '0 2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      opacity: 0.55
    }
  }, "Popular Right Now")), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 10,
      overflowX: 'auto',
      scrollSnapType: 'x proximity',
      marginRight: -20,
      padding: '2px 20px 6px 0'
    }
  }, picks.map(({
    item,
    note
  }) => {
    const inCart = state.cart.find(c => c.id === item.id);
    return /*#__PURE__*/React.createElement("div", {
      key: item.id,
      role: "button",
      tabIndex: 0,
      onClick: () => dispatch({
        type: 'openDish',
        id: item.id
      }),
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') dispatch({
          type: 'openDish',
          id: item.id
        });
      },
      style: {
        flex: 'none',
        width: 152,
        background: 'white',
        borderRadius: 18,
        overflow: 'hidden',
        scrollSnapAlign: 'start',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 122,
        overflow: 'hidden',
        background: item.accent
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: item.img,
      alt: "",
      loading: "lazy",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '11px 12px 12px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        color: 'var(--accent)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 5
      }
    }, note), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em',
        lineHeight: 1.25,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        minHeight: 34
      }
    }, item.name), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Money, {
      amount: item.priceOnSelection ? 'Price on selection' : item.price,
      size: "md"
    })), !inCart ? /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      "aria-label": "Add to order",
      style: {
        width: 34,
        height: 34,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        flex: 'none',
        background: 'var(--ink-800)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 3px 8px rgba(0,0,0,0.18)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16,
      color: "white",
      strokeWidth: 2.4
    })) : /*#__PURE__*/React.createElement("div", {
      className: "qlub-qty-pop",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3,
        flex: 'none',
        background: '#000000',
        color: 'white',
        borderRadius: 999,
        padding: 3,
        boxShadow: '0 3px 8px rgba(125,0,212,0.28)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'remove',
          id: item.id
        });
      },
      "aria-label": "Remove one",
      style: miniQtyBtn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: inCart.qty > 1 ? 'minus' : 'x',
      size: 12,
      color: "white",
      strokeWidth: 2.6
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 16,
        textAlign: 'center',
        fontSize: 13,
        fontWeight: 700
      }
    }, inCart.qty), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      "aria-label": "Add one",
      style: miniQtyBtn
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 12,
      color: "white",
      strokeWidth: 2.6
    }))))));
  })));
}

/* ---------- Featured items — Large imagery upsell comp ----------
 * Alternate presentation for the featured shelf: full-bleed hero cards with
 * overlaid badges + name/cal/price. Toggled against PopularShelf from an
 * external page control (window.__featuredComp). */
function featOrderedCount(item) {
  let s = 0;
  const id = String(item.id);
  for (let i = 0; i < id.length; i++) s += id.charCodeAt(i);
  return 24 + s % 46; // stable 24–69
}
function PopularShelfLarge({
  state,
  dispatch
}) {
  const most = MENU.find(m => (m.badges || []).includes('Most Ordered'));
  const feats = (window.FEATURED.Mains || []).slice(0, 5).map(f => ({
    item: MENU.find(m => m.id === f.itemId),
    note: f.badge.l,
    ic: f.badge.ic
  })).filter(x => x.item && (!most || x.item.id !== most.id));
  const picks = [...(most ? [{
    item: most,
    note: 'Most ordered',
    ic: 'trendingUp'
  }] : []), ...feats].slice(0, 5);
  if (!picks.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("style", null, `.qlub-dark .lg-scrim, .qlub-dark .lg-cap { filter: invert(1) hue-rotate(180deg); }`), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 12,
      padding: '0 2px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      opacity: 0.55
    }
  }, "Popular Right Now")), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      scrollSnapType: 'x proximity',
      marginRight: -20,
      padding: '2px 20px 8px 0'
    }
  }, picks.map(({
    item,
    note,
    ic
  }) => {
    const inCart = state.cart.find(c => c.id === item.id);
    const heroBadge = (item.badges || []).find(b => b === 'Most Ordered' || /chef/i.test(b));
    return /*#__PURE__*/React.createElement("div", {
      key: item.id,
      role: "button",
      tabIndex: 0,
      onClick: () => dispatch({
        type: 'openDish',
        id: item.id
      }),
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') dispatch({
          type: 'openDish',
          id: item.id
        });
      },
      style: {
        flex: 'none',
        width: 220,
        height: 220,
        borderRadius: 22,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        scrollSnapAlign: 'start',
        background: item.accent
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: item.img,
      alt: "",
      loading: "lazy",
      style: {
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "lg-scrim",
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 118,
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.42), rgba(0,0,0,0))'
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "lg-scrim",
      style: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 200,
        background: 'linear-gradient(to top, rgba(0,0,0,0.82), rgba(0,0,0,0.34) 45%, rgba(0,0,0,0))'
      }
    }), window.OrderChip && /*#__PURE__*/React.createElement("div", {
      style: { position: 'absolute', top: 12, left: 12, zIndex: 2 }
    }, /*#__PURE__*/React.createElement(window.OrderChip, { item: item, badge: heroBadge })), !inCart ? /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      "aria-label": "Add to order",
      style: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 36,
        height: 36,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'rgba(255,255,255,0.94)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 3px 10px rgba(0,0,0,0.28)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 18,
      color: "var(--ink-800)",
      strokeWidth: 2.6
    })) : /*#__PURE__*/React.createElement("div", {
      className: "qlub-qty-pop",
      style: {
        position: 'absolute',
        top: 12,
        right: 12,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3,
        background: 'rgba(255,255,255,0.94)',
        color: 'var(--ink-800)',
        borderRadius: 999,
        padding: 3,
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        boxShadow: '0 3px 10px rgba(0,0,0,0.28)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'remove',
          id: item.id
        });
      },
      "aria-label": "Remove one",
      style: miniQtyBtnLight
    }, /*#__PURE__*/React.createElement(Icon, {
      name: inCart.qty > 1 ? 'minus' : 'x',
      size: 13,
      color: "var(--ink-800)",
      strokeWidth: 2.6
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 16,
        textAlign: 'center',
        fontSize: 13,
        fontWeight: 700
      }
    }, inCart.qty), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      "aria-label": "Add one",
      style: miniQtyBtnLight
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 13,
      color: "var(--ink-800)",
      strokeWidth: 2.6
    }))), /*#__PURE__*/React.createElement("div", {
      className: "lg-cap",
      style: {
        position: 'absolute',
        left: 18,
        right: 18,
        bottom: 16,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 17,
        fontWeight: 700,
        color: 'white',
        letterSpacing: '-0.03em',
        lineHeight: 1.18,
        textShadow: '0 1px 12px rgba(0,0,0,0.45)'
      }
    }, item.name)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        textShadow: '0 1px 12px rgba(0,0,0,0.45)'
      }
    }, /*#__PURE__*/React.createElement(Money, {
      amount: item.priceOnSelection ? 'Price on selection' : item.price,
      size: "lg",
      color: "white"
    }))));
  })));
}

/* ---------- Popular Right Now — no-imagery variant ----------
 * For merchants with no dish photography: same horizontal shelf rhythm as the
 * photo version, but each card is typographic — an accent wash, the badge, the
 * dish name, live order count, price and add control. */
function PopularShelfNoImages({ state, dispatch }) {
  const most = MENU.find(m => (m.badges || []).includes('Most Ordered'));
  const feats = (window.FEATURED.Mains || []).slice(0, 5).map(f => ({
    item: MENU.find(m => m.id === f.itemId),
    note: f.badge.l
  })).filter(x => x.item && (!most || x.item.id !== most.id));
  const picks = [...(most ? [{ item: most, note: 'Most ordered' }] : []), ...feats].slice(0, 5);
  if (!picks.length) return null;
  return /*#__PURE__*/React.createElement("div", { style: { marginTop: 18 } },
    /*#__PURE__*/React.createElement("div", {
      style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 9, padding: '0 2px' }
    }, /*#__PURE__*/React.createElement("span", {
      style: { fontSize: 12, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '0.04em', textTransform: 'uppercase', opacity: 0.55 }
    }, "Popular Right Now")),
    /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: { display: 'flex', gap: 10, overflowX: 'auto', scrollSnapType: 'x proximity', marginRight: -20, padding: '2px 20px 6px 0' }
    }, picks.map(({ item, note }) => {
      const inCart = state.cart.find(c => c.id === item.id);
      return /*#__PURE__*/React.createElement("div", {
        key: item.id, role: "button", tabIndex: 0,
        onClick: () => dispatch({ type: 'openDish', id: item.id }),
        onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') dispatch({ type: 'openDish', id: item.id }); },
        style: {
          flex: 'none', width: 176, minHeight: 148, background: 'white', borderRadius: 16,
          position: 'relative', overflow: 'hidden', scrollSnapAlign: 'start', cursor: 'pointer',
          border: '1px solid rgba(17,17,26,0.06)', boxShadow: '0 1px 2px rgba(17,17,26,0.04)',
          display: 'flex', flexDirection: 'column', padding: '13px 14px 12px'
        }
      },
        /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute', top: 0, left: 0, right: 0, height: 2.5,
            background: item.accent || 'var(--accent)', opacity: 0.9, pointerEvents: 'none'
          }
        }),
        /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 5, alignSelf: 'flex-start',
            fontSize: 9.5, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase',
            letterSpacing: '0.06em', maxWidth: '100%'
          }
        },
          /*#__PURE__*/React.createElement("span", { style: { width: 5, height: 5, borderRadius: 999, background: 'var(--accent)', flex: 'none' } }),
          /*#__PURE__*/React.createElement("span", { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, note)
        ),
        /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'relative', marginTop: 9, fontSize: 15, fontWeight: 700, color: 'var(--text-heading)',
            letterSpacing: '-0.03em', lineHeight: 1.22, display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden'
          }
        }, item.name),
        /*#__PURE__*/React.createElement("div", {
          style: { position: 'relative', marginTop: 5, fontSize: 11, fontWeight: 500, color: 'var(--text-tertiary, #8A8A9E)', letterSpacing: '-0.01em' }
        }, featOrderedCount(item), " ordered today"),
        /*#__PURE__*/React.createElement("div", { style: { flex: 1, minHeight: 12 } }),
        /*#__PURE__*/React.createElement("div", {
          style: { position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }
        },
          /*#__PURE__*/React.createElement(Money, { amount: item.priceOnSelection ? 'Price on selection' : item.price, size: "md" }),
          !inCart ? /*#__PURE__*/React.createElement("button", {
            onClick: e => { e.stopPropagation(); dispatch({ type: 'add', item }); },
            "aria-label": "Add to order",
            style: {
              width: 32, height: 32, borderRadius: 999, border: 0, cursor: 'pointer', flex: 'none',
              background: 'var(--ink-800)', display: 'grid', placeItems: 'center',
              boxShadow: '0 3px 8px rgba(0,0,0,0.18)'
            }
          }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 15, color: "white", strokeWidth: 2.4 }))
          : /*#__PURE__*/React.createElement("div", {
            className: "qlub-qty-pop",
            style: {
              display: 'inline-flex', alignItems: 'center', gap: 3, flex: 'none', background: '#000000',
              color: 'white', borderRadius: 999, padding: 3, boxShadow: '0 3px 8px rgba(125,0,212,0.28)'
            }
          },
            /*#__PURE__*/React.createElement("button", {
              onClick: e => { e.stopPropagation(); dispatch({ type: 'remove', id: item.id }); },
              "aria-label": "Remove one", style: miniQtyBtn
            }, /*#__PURE__*/React.createElement(Icon, { name: inCart.qty > 1 ? 'minus' : 'x', size: 12, color: "white", strokeWidth: 2.6 })),
            /*#__PURE__*/React.createElement("span", { style: { minWidth: 16, textAlign: 'center', fontSize: 13, fontWeight: 700 } }, inCart.qty),
            /*#__PURE__*/React.createElement("button", {
              onClick: e => { e.stopPropagation(); dispatch({ type: 'add', item }); },
              "aria-label": "Add one", style: miniQtyBtn
            }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 12, color: "white", strokeWidth: 2.6 }))
          )
        )
      );
    }))
  );
}

/* Chooses the featured presentation from the external page toggle. */
function useFeaturedComp() {
  const [comp, setComp] = React.useState(() => typeof window !== 'undefined' && window.__featuredComp || 'large');
  React.useEffect(() => {
    const on = () => setComp(window.__featuredComp || 'classic');
    window.addEventListener('qlub-featured-comp', on);
    return () => window.removeEventListener('qlub-featured-comp', on);
  }, []);
  return comp;
}
function FeaturedShelf(props) {
  const comp = useFeaturedComp();
  const featTweaks = React.useContext(window.TweaksCtx) || {};
  if (featTweaks.popularImages === false) return /*#__PURE__*/React.createElement(PopularShelfNoImages, props);
  return comp === 'large' ? /*#__PURE__*/React.createElement(PopularShelfLarge, props) : /*#__PURE__*/React.createElement(PopularShelf, props);
}
function useSigninMode() {
  const [m, setM] = React.useState(() => typeof window !== 'undefined' && window.__signinMode || 'popup');
  React.useEffect(() => {
    const on = () => setM(window.__signinMode || 'popup');
    window.addEventListener('qlub-signin-mode', on);
    return () => window.removeEventListener('qlub-signin-mode', on);
  }, []);
  return m;
}
function UsualsCard({
  state,
  dispatch
}) {
  const [dismissed, setDismissed] = React.useState(false);
  if (dismissed) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen-in",
    style: {
      marginTop: 12,
      position: 'relative',
      background: 'white',
      borderRadius: 999,
      padding: '9px 8px 9px 20px',
      boxShadow: '0 2px 18px rgba(0,0,0,0.06)',
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Bring back your usuals"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-secondary)',
      marginTop: 1,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Sign in and reorder in one tap.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'login'
    }),
    style: usualsCta,
    "aria-label": "Sign in"
  }, "Sign in ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 12,
    color: "white",
    strokeWidth: 2.6
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setDismissed(true),
    "aria-label": "Dismiss",
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      flex: 'none',
      border: 0,
      cursor: 'pointer',
      background: 'transparent',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14,
    color: "var(--text-tertiary)",
    strokeWidth: 2.4
  })));
}

/* ---------- Menu screen ---------- */

function findScrollParent(el) {
  let p = el && el.parentElement;
  while (p) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === 'auto' || oy === 'scroll') return p;
    p = p.parentElement;
  }
  return null;
}
const LANGUAGES = [{
  code: 'EN',
  label: 'English'
}, {
  code: 'AR',
  label: 'العربية'
}, {
  code: 'FR',
  label: 'Français'
}, {
  code: 'ES',
  label: 'Español'
}, {
  code: 'ZH',
  label: '中文'
}];

/* Consolidated header menu (simplified layout) — folds favourites, account,
 * vouchers, gift cards, language and dark-mode into a single menu button so the
 * header stays uncrowded. */
function FoodProfileSheet({
  savedNote,
  loggedIn,
  dispatch,
  onClose
}) {
  const [shown, setShown] = React.useState(false);
  const [txt, setTxt] = React.useState(savedNote || '');
  React.useEffect(() => {
    const r = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(r);
  }, []);
  const close = () => {
    setShown(false);
    setTimeout(onClose, 240);
  };
  const save = () => {
    const v = txt.trim();
    if (!loggedIn) {
      dispatch({ type: 'foodProfilePendingLogin', note: v });
      close();
      return;
    }
    dispatch({ type: 'saveNote', note: v });
    dispatch({ type: 'setNote', note: v });
    if (window.qlubToast) window.qlubToast(v ? 'Food profile saved' : 'Food note cleared', 'shieldCheck');
    close();
  };
  return /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', inset: 0, zIndex: 90 }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: close,
    style: { position: 'absolute', inset: 0, background: 'rgba(10,6,20,0.5)', opacity: shown ? 1 : 0, transition: 'opacity 240ms ease', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', left: 0, right: 0, bottom: 0, background: 'white', borderRadius: '28px 28px 0 0', padding: '10px 20px calc(22px + env(safe-area-inset-bottom))', boxShadow: '0 -12px 44px rgba(0,0,0,0.24)', transform: shown ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 320ms cubic-bezier(.2,0,0,1)' }
  }, /*#__PURE__*/React.createElement("div", {
    style: { width: 38, height: 4, borderRadius: 999, background: 'rgba(0,0,0,0.14)', margin: '0 auto 16px' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 11, marginBottom: 4 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { width: 40, height: 40, borderRadius: 12, flex: 'none', background: 'var(--accent-soft, rgba(125,0,212,0.1))', display: 'grid', placeItems: 'center' }
  }, /*#__PURE__*/React.createElement(Icon, { name: "shieldCheck", size: 19, color: "var(--accent)", strokeWidth: 2 })), /*#__PURE__*/React.createElement("div", {
    style: { flex: 1, minWidth: 0 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 18, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.02em' }
  }, "Food profile"), /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 1, letterSpacing: '-0.01em' }
  }, "Carries to the kitchen on every order.")), /*#__PURE__*/React.createElement("button", {
    onClick: close,
    "aria-label": "Close",
    style: { width: 30, height: 30, borderRadius: 999, border: 0, cursor: 'pointer', background: 'rgba(0,0,0,0.05)', display: 'grid', placeItems: 'center' }
  }, /*#__PURE__*/React.createElement(Icon, { name: "x", size: 15, color: "var(--text-secondary)", strokeWidth: 2.4 }))), /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 16, marginBottom: 8, fontSize: 10, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em' }
  }, "Allergy note for the kitchen"), /*#__PURE__*/React.createElement("textarea", {
    value: txt,
    onChange: e => setTxt(e.target.value.slice(0, 200)),
    placeholder: "e.g. Severe tree-nut allergy — please prepare with clean utensils.",
    rows: 3,
    style: { width: '100%', resize: 'none', border: '1px solid var(--line-300, rgba(0,0,0,0.1))', borderRadius: 14, padding: '12px 13px', fontFamily: 'inherit', fontSize: 13.5, lineHeight: 1.45, letterSpacing: '-0.01em', color: 'var(--text-heading)', outline: 'none', background: 'var(--surface-app)' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 8, display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: 11, color: 'var(--text-tertiary)', lineHeight: 1.4, letterSpacing: '-0.01em' }
  }, /*#__PURE__*/React.createElement(Icon, { name: "info", size: 13, color: "var(--text-tertiary)", style: { marginTop: 1, flex: 'none' } }), /*#__PURE__*/React.createElement("span", null, "We'll pre-fill this on your order note every time you reorder.")), /*#__PURE__*/React.createElement("button", {
    onClick: save,
    style: { marginTop: 16, width: '100%', height: 50, border: 0, borderRadius: 14, cursor: 'pointer', fontFamily: 'inherit', background: 'var(--accent)', color: 'white', fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em', boxShadow: '0 6px 16px -4px rgba(125,0,212,0.5)' }
  }, "Save food profile")));
}
window.FoodProfileSheet = FoodProfileSheet;
function HeaderMenu({
  state,
  dispatch,
  lang,
  setLang
}) {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);
  const rowBtn = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    gap: 11,
    padding: '10px 10px',
    border: 0,
    background: 'transparent',
    borderRadius: 11,
    cursor: 'pointer',
    fontFamily: 'inherit',
    textAlign: 'left'
  };
  const items = [{
    ic: 'heart',
    l: 'Favourites',
    act: () => {
      if (!state.loggedIn) {
        if (window.qlubToast) window.qlubToast('Sign in to see your favourites', 'heart');
        dispatch({
          type: 'goto',
          screen: 'login'
        });
        return;
      }
      window.dispatchEvent(new CustomEvent('qlub-show-favs'));
    }
  }, {
    ic: 'shieldCheck',
    l: 'Food profile',
    act: () => { if (window.qlubFoodProfile) window.qlubFoodProfile({ savedNote: state.savedNote, loggedIn: state.loggedIn, dispatch }); }
  }, {
    ic: 'award',
    l: 'Vouchers',
    act: () => {
      if (window.qlubToast) window.qlubToast('No vouchers yet — earn with your next order', 'award');
    }
  }, {
    ic: 'gift',
    l: 'Gift cards',
    act: () => {
      if (window.qlubToast) window.qlubToast('No gift cards saved', 'gift');
    }
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    style: {
      ...iconBtn,
      background: open ? 'var(--accent-soft, rgba(125,0,212,0.08))' : 'white'
    },
    "aria-label": "Menu",
    "aria-expanded": open
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "menu",
    size: 18,
    color: open ? 'var(--accent)' : 'var(--ink-700)'
  }), state.loggedIn && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -2,
      right: -2,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: 'var(--status-live)',
      border: '2px solid var(--surface-app)'
    }
  })), open && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: close,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 44,
      right: 0,
      zIndex: 50,
      background: 'white',
      borderRadius: 18,
      padding: 7,
      width: 244,
      boxShadow: '0 18px 46px rgba(0,0,0,0.20)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      padding: '22px 12px 14px',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.05)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 22,
    color: "var(--text-tertiary)",
    strokeWidth: 1.8
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Existing profile design"), state.loggedIn ? /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      close();
      dispatch({ type: 'logout' });
      if (window.qlubToast) window.qlubToast('Logged out', 'logOut');
    },
    style: {
      marginTop: 4,
      height: 40,
      padding: '0 18px',
      border: '1px solid var(--line-200)',
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'white',
      color: 'var(--status-alert)',
      borderRadius: 999,
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Log out") : /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      close();
      dispatch({ type: 'login' });
      if (window.qlubToast) window.qlubToast('Logged in', 'user');
    },
    style: {
      marginTop: 4,
      height: 40,
      padding: '0 20px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: '0 8px 20px rgba(0,0,0,0.2)'
    }
  }, "Simulate log in")))));
}
function MenuScreen({
  state,
  dispatch
}) {
  const [activeCat, setActiveCat] = React.useState('All');
  const [search, setSearch] = React.useState('');
  const [showSearch, setShowSearch] = React.useState(false);
  const [langOpen, setLangOpen] = React.useState(false);
  const [profileOpen, setProfileOpen] = React.useState(false);
  const [dietSel, setDietSel] = React.useState([]);
  const [sortBy, setSortBy] = React.useState('recommended');
  const [expandedCats, setExpandedCats] = React.useState({});
  const [lang, setLang] = React.useState('EN');

  // Transient "personalized" hint — appears once when DNA turns on, then fades.
  const [hint, setHint] = React.useState(null); // 'enter' | 'in' | 'out' | null
  React.useEffect(() => {
    if (!state.justPersonalized) return;
    setHint('enter');
    const r = requestAnimationFrame(() => setHint('in'));
    const t1 = setTimeout(() => setHint('out'), 3800);
    const t2 = setTimeout(() => {
      setHint(null);
      dispatch({
        type: 'ackPersonalized'
      });
    }, 4300);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [state.justPersonalized]);
  const cardLayout = useCardLayout();
  const signinMode = useSigninMode();
  const menuTweaks = React.useContext(window.TweaksCtx) || {};
  const simplified = menuTweaks.menuLayout !== 'classic';
  const filtersStyle = menuTweaks.filtersStyle || 'inline';
  const tabStyle = menuTweaks.tabStyle || 'pills';
  // Two-level categorization: a top-level menu selector above the category tabs.
  const grouping = menuTweaks.menuGrouping === 'on' && Array.isArray(MENUS) && MENUS.length > 0;
  const [activeMenu, setActiveMenu] = React.useState(grouping ? MENUS[0].id : null);
  const menuObj = grouping ? MENUS.find(m => m.id === activeMenu) || MENUS[0] : null;
  const cats = grouping ? ['All', ...menuObj.cats] : CATEGORIES;
  const HEADER_OFFSET = (simplified ? 276 : 168) + (grouping ? 44 : 0); // sticky header height
  const items = MENU.filter(m => (!search || m.name.toLowerCase().includes(search.toLowerCase()) || m.desc.toLowerCase().includes(search.toLowerCase())) && dietSel.every(t => (m.tags || []).includes(t)) && (!grouping || menuObj.cats.includes(m.cat)));
  const orderCount = state.cart.reduce((a, c) => a + c.qty, 0);
  const orderTotal = state.cart.reduce((a, c) => a + c.qty * c.price, 0);
  const orderKcal = state.cart.reduce((a, c) => a + c.qty * c.kcal, 0);
  const rootRef = React.useRef(null);
  const sectionRefs = React.useRef({});
  const tabBarRef = React.useRef(null);
  const programmaticScroll = React.useRef(false);

  // Scroll-spy: watch viewport scroll, update activeCat to the topmost in-view section
  React.useEffect(() => {
    const scrollEl = findScrollParent(rootRef.current);
    if (!scrollEl) return;
    const compute = () => {
      if (programmaticScroll.current) return;
      // If we're at the very top, the "All" tab is active
      if (scrollEl.scrollTop < 60) {
        setActiveCat('All');
        return;
      }
      // Else pick the last section whose top has crossed the threshold
      const rootTop = scrollEl.getBoundingClientRect().top;
      const threshold = rootTop + HEADER_OFFSET + 8;
      const cats2 = cats.slice(1);
      let current = cats2[0];
      for (const c of cats2) {
        const el = sectionRefs.current[c];
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= threshold) current = c;else break;
      }
      setActiveCat(prev => prev === current ? prev : current);
    };
    let timer = null;
    const onScroll = () => {
      if (timer) return;
      timer = setTimeout(() => {
        timer = null;
        compute();
      }, 16);
    };
    compute();
    scrollEl.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => {
      if (timer) clearTimeout(timer);
      scrollEl.removeEventListener('scroll', onScroll);
    };
  }, [search, activeMenu, grouping]);

  // Keep active tab visible in the horizontal tab bar
  React.useEffect(() => {
    const bar = tabBarRef.current;
    if (!bar) return;
    const btn = bar.querySelector('[data-tab="' + activeCat + '"]');
    if (!btn) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const target = bar.scrollLeft + (btnRect.left - barRect.left) - (bar.clientWidth - btnRect.width) / 2;
    bar.scrollTo({
      left: Math.max(0, target),
      behavior: 'smooth'
    });
  }, [activeCat]);
  const scrollToCat = c => {
    const scrollEl = findScrollParent(rootRef.current);
    if (!scrollEl) return;
    programmaticScroll.current = true;
    setActiveCat(c);
    if (c === 'All') {
      scrollEl.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      const el = sectionRefs.current[c];
      if (el) {
        const rootTop = scrollEl.getBoundingClientRect().top;
        const elTop = el.getBoundingClientRect().top;
        const target = scrollEl.scrollTop + (elTop - rootTop) - HEADER_OFFSET + 4;
        scrollEl.scrollTo({
          top: Math.max(0, target),
          behavior: 'smooth'
        });
      }
    }
    // Re-enable spy after the smooth scroll settles
    setTimeout(() => {
      programmaticScroll.current = false;
    }, 700);
  };
  const selectMenu = id => {
    const scrollEl = findScrollParent(rootRef.current);
    programmaticScroll.current = true;
    setActiveMenu(id);
    setActiveCat('All');
    if (scrollEl) scrollEl.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setTimeout(() => {
      programmaticScroll.current = false;
    }, 700);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: rootRef,
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: orderCount ? 120 : simplified ? 104 : 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(248,248,251,0.85)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      padding: '54px 20px 0px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'restaurant'
    }),
    "aria-label": "About this restaurant",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: 0,
      flex: 1,
      minWidth: 0,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: RESTAURANT.brand,
      display: 'grid',
      placeItems: 'center',
      color: 'white',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontSize: 20,
      fontWeight: 400,
      letterSpacing: '-0.01em',
      boxShadow: '0 4px 12px ' + RESTAURANT.brand + '44',
      flex: 'none'
    }
  }, RESTAURANT.mark), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      minWidth: 0
    }
  }, RESTAURANT.name), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 12,
    color: "var(--text-tertiary)",
    strokeWidth: 2.2,
    style: {
      flex: 'none'
    }
  })), window.DiningChip && /*#__PURE__*/React.createElement(window.DiningChip, {
    dining: state.dining,
    dispatch: dispatch,
    variant: 'minimal'
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 36,
      height: 36,
      flex: 'none'
    }
  }, state.personalized && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      inset: -3,
      borderRadius: 999,
      background: 'conic-gradient(from 0deg, transparent 0deg, rgba(192,132,252,0.05) 40deg, #c084fc 130deg, #7D00D4 210deg, transparent 320deg)',
      animation: 'qlub-spin 2.4s linear infinite'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'palate'
    }),
    style: {
      ...iconBtn,
      position: 'relative',
      zIndex: 1,
      background: state.personalized ? 'linear-gradient(135deg, var(--accent), #a855f7)' : 'white',
      boxShadow: state.personalized ? '0 4px 14px rgba(125,0,212,0.45)' : iconBtn.boxShadow
    },
    "aria-label": "My DNA \u2014 your taste profile"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "dna",
    size: 17,
    color: state.personalized ? 'white' : 'var(--accent)',
    strokeWidth: 2
  }))), !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (!state.loggedIn) {
        dispatch({
          type: 'goto',
          screen: 'login'
        });
        return;
      }
      setProfileOpen(o => !o);
    },
    style: state.loggedIn ? {
      ...iconBtn,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      boxShadow: '0 4px 14px rgba(125,0,212,0.40)'
    } : iconBtn,
    "aria-label": "Profile",
    "aria-expanded": profileOpen
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 18,
    color: state.loggedIn ? 'white' : 'var(--ink-700)'
  }), state.loggedIn && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -2,
      right: -2,
      width: 11,
      height: 11,
      borderRadius: 999,
      background: 'var(--status-live)',
      border: '2px solid var(--surface-app)'
    }
  })), profileOpen && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: () => setProfileOpen(false),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 44,
      right: 0,
      zIndex: 50,
      background: 'white',
      borderRadius: 14,
      padding: 6,
      minWidth: 208,
      boxShadow: '0 14px 36px rgba(0,0,0,0.18)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      padding: '8px 10px 10px',
      borderBottom: '1px solid var(--line-200)',
      marginBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      flex: 'none',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user",
    size: 14,
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "Signed In"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-tertiary)',
      marginTop: 1
    }
  }, state.points || 0, " points"))), [{
    ic: 'user',
    l: 'Profile & Account',
    act: () => {
      if (window.qlubToast) window.qlubToast('Profile & Account — coming soon', 'user');
    }
  }, {
    ic: 'heart',
    l: 'Favourites',
    act: () => window.dispatchEvent(new CustomEvent('qlub-show-favs'))
  }, {
    ic: 'award',
    l: 'Vouchers',
    act: () => {
      if (window.qlubToast) window.qlubToast('No vouchers yet — earn with your next order', 'award');
    }
  }, {
    ic: 'gift',
    l: 'Gift Cards',
    act: () => {
      if (window.qlubToast) window.qlubToast('No gift cards saved', 'gift');
    }
  }].map(mi => /*#__PURE__*/React.createElement("button", {
    key: mi.l,
    onClick: () => {
      setProfileOpen(false);
      mi.act();
    },
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 10px',
      border: 0,
      background: 'transparent',
      borderRadius: 10,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: mi.ic,
    size: 15,
    color: "var(--text-strong)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, mi.l), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 13,
    color: "var(--line-400)",
    strokeWidth: 2.2
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'setTheme',
      theme: state.theme === 'dark' ? 'light' : 'dark'
    }),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 10px',
      border: 0,
      background: 'transparent',
      borderRadius: 10,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: state.theme === 'dark' ? 'moon' : 'sun',
    size: 15,
    color: "var(--text-strong)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "Dark Mode"), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'relative',
      width: 32,
      height: 18,
      borderRadius: 999,
      flex: 'none',
      background: state.theme === 'dark' ? 'var(--accent)' : 'rgba(0,0,0,0.15)',
      transition: 'background 150ms'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: 2,
      width: 14,
      height: 14,
      borderRadius: 999,
      background: 'white',
      boxShadow: '0 1px 2px rgba(0,0,0,0.25)',
      transform: state.theme === 'dark' ? 'translateX(14px)' : 'none',
      transition: 'transform 150ms'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-200)',
      margin: '4px 6px'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setProfileOpen(false);
      dispatch({
        type: 'logout'
      });
      if (window.qlubToast) window.qlubToast('Logged out', 'logOut');
    },
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 10px',
      border: 0,
      background: 'transparent',
      borderRadius: 10,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "logOut",
    size: 15,
    color: "var(--status-alert)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--status-alert)',
      letterSpacing: '-0.01em'
    }
  }, "Log Out"))))), !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setLangOpen(o => !o),
    style: iconBtn,
    "aria-label": "Language",
    "aria-expanded": langOpen
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "globe",
    size: 18,
    color: langOpen ? 'var(--accent)' : 'var(--ink-700)'
  })), langOpen && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: () => setLangOpen(false),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 40
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 44,
      right: 0,
      zIndex: 50,
      background: 'white',
      borderRadius: 14,
      padding: 6,
      minWidth: 178,
      boxShadow: '0 14px 36px rgba(0,0,0,0.18)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      padding: '6px 10px 4px'
    }
  }, "Language"), LANGUAGES.map(L => /*#__PURE__*/React.createElement("button", {
    key: L.code,
    onClick: () => {
      setLang(L.code);
      setLangOpen(false);
      if (window.qlubToast) window.qlubToast(`Language · ${L.label}`, 'globe');
    },
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 10px',
      border: 0,
      background: lang === L.code ? 'var(--accent-soft)' : 'transparent',
      borderRadius: 10,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: lang === L.code ? 'var(--accent)' : 'var(--text-tertiary)',
      width: 22
    }
  }, L.code), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, L.label), lang === L.code && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    color: "var(--accent)",
    strokeWidth: 2.6
  })))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'cart'
    }),
    style: {
      ...iconBtn,
      position: 'relative'
    },
    "aria-label": "Your order"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shoppingBag",
    size: 18,
    color: "var(--ink-700)"
  }), orderCount > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -4,
      right: -4,
      minWidth: 18,
      height: 18,
      padding: '0 5px',
      borderRadius: 999,
      background: 'var(--accent)',
      color: 'white',
      fontSize: 10,
      fontWeight: 700,
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 2px 6px rgba(125,0,212,0.4)',
      border: '2px solid var(--surface-app)'
    }
  }, orderCount)), simplified && /*#__PURE__*/React.createElement(HeaderMenu, {
    state: state,
    dispatch: dispatch,
    lang: lang,
    setLang: setLang
  }))), hint && !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% - 2px)',
      right: 14,
      zIndex: 60,
      pointerEvents: 'none',
      transition: 'opacity 380ms cubic-bezier(.2,0,0,1), transform 380ms cubic-bezier(.2,0,0,1)',
      opacity: hint === 'in' ? 1 : 0,
      transform: hint === 'in' ? 'none' : 'translateY(-6px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: -3,
      right: 20,
      width: 9,
      height: 9,
      background: 'rgba(23,4,48,0.94)',
      transform: 'rotate(45deg)',
      borderTopLeftRadius: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      maxWidth: 232,
      padding: '8px 13px',
      borderRadius: 13,
      background: 'linear-gradient(135deg, rgba(28,6,57,0.94), rgba(23,4,48,0.94))',
      color: 'white',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      boxShadow: '0 12px 28px rgba(125,0,212,0.32), inset 0 0 0 1px rgba(192,132,252,0.28)',
      fontSize: 11.5,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "dna",
    size: 13,
    color: "#c084fc",
    strokeWidth: 2,
    style: {
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", null, "Personalized to your DNA ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.55)',
      fontWeight: 500
    }
  }, "\xB7 tap to turn off"))))), simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(window.CalmSearchBar || CalmSearchBar, {
    search: search,
    setSearch: setSearch,
    dispatch: dispatch,
    dietSel: dietSel,
    setDietSel: setDietSel,
    sortBy: sortBy,
    setSortBy: setSortBy,
    filtersStyle: filtersStyle
  })), /*#__PURE__*/React.createElement(window.FiltersBar || FiltersBar, {
    tabBarRef: tabBarRef,
    activeCat: activeCat,
    scrollToCat: scrollToCat,
    dietSel: dietSel,
    setDietSel: setDietSel,
    sortBy: sortBy,
    setSortBy: setSortBy,
    simplified: simplified,
    styleVariant: filtersStyle,
    tabStyle: tabStyle,
    menus: grouping ? MENUS : null,
    activeMenu: activeMenu,
    setActiveMenu: selectMenu,
    cats: cats
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 20px 0'
    }
  }, !simplified && /*#__PURE__*/React.createElement(FindFitComposer, {
    onOpen: () => dispatch({
      type: 'goto',
      screen: 'findfit'
    }),
    dispatch: dispatch
  }), !simplified && state.personalized && /*#__PURE__*/React.createElement(window.ForYouLane, {
    state: state,
    dispatch: dispatch
  }), /*#__PURE__*/React.createElement(PastOrdersLane, {
    state: state,
    dispatch: dispatch
  }), simplified && !search && dietSel.length === 0 && !state.loggedIn && signinMode === 'inline' && /*#__PURE__*/React.createElement(UsualsCard, {
    state: state,
    dispatch: dispatch
  }), simplified && !search && dietSel.length === 0 && /*#__PURE__*/React.createElement(FeaturedShelf, {
    state: state,
    dispatch: dispatch
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, cats.slice(1).map(c => {
    const inCat = items.filter(m => m.cat === c);
    if ((search || dietSel.length) && !inCat.length) return null;
    return /*#__PURE__*/React.createElement("div", {
      key: c,
      ref: el => {
        sectionRefs.current[c] = el;
      },
      "data-section": c,
      style: {
        marginBottom: 28,
        scrollMarginTop: HEADER_OFFSET
      }
    }, !search && !simplified && /*#__PURE__*/React.createElement(FeatureCarousel, {
      category: c,
      state: state,
      dispatch: dispatch
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: 10,
        marginTop: search ? 8 : 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        opacity: 0.55
      }
    }, "All ", c), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-tertiary)'
      }
    }, inCat.length, " ", inCat.length === 1 ? 'dish' : 'dishes')), /*#__PURE__*/React.createElement("div", {
      style: cardLayout === 'grid' ? {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: 10,
        alignItems: 'start'
      } : {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, (() => {
      const base = !simplified && state.personalized ? [...inCat].sort((a, b) => window.Palate.scorePalate(b) - window.Palate.scorePalate(a)) : inCat;
      const sorted = window.qlubSortMenu ? window.qlubSortMenu(base, sortBy) : base;
      // Simplified: keep the page short — 3 rows per category, expandable.
      const collapsed = simplified && !search && !dietSel.length && !expandedCats[c];
      const limit = cardLayout === 'grid' ? 4 : 3;
      const visible = collapsed ? sorted.slice(0, limit) : sorted;
      return /*#__PURE__*/React.createElement(React.Fragment, null, visible.map(m => cardLayout === 'grid' ? /*#__PURE__*/React.createElement(MenuCardGrid, {
        key: m.id,
        item: m,
        state: state,
        dispatch: dispatch
      }) : cardLayout === 'v2' ? /*#__PURE__*/React.createElement(MenuRowV2, {
        key: m.id,
        item: m,
        state: state,
        dispatch: dispatch
      }) : /*#__PURE__*/React.createElement(MenuRow, {
        key: m.id,
        item: m,
        state: state,
        dispatch: dispatch
      })), collapsed && sorted.length > limit && /*#__PURE__*/React.createElement("button", {
        onClick: () => setExpandedCats(x => ({
          ...x,
          [c]: true
        })),
        style: {
          gridColumn: '1 / -1',
          height: 40,
          border: 0,
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: 'white',
          borderRadius: 12,
          boxShadow: 'inset 0 0 0 1px var(--line-200)',
          color: 'var(--text-strong)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '-0.01em',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6
        }
      }, "Show All ", sorted.length, " ", c, /*#__PURE__*/React.createElement(Icon, {
        name: "chevronDown",
        size: 13,
        color: "var(--text-tertiary)",
        strokeWidth: 2.2
      })), simplified && !search && !dietSel.length && expandedCats[c] && sorted.length > limit && /*#__PURE__*/React.createElement("button", {
        onClick: () => setExpandedCats(x => ({
          ...x,
          [c]: false
        })),
        style: {
          gridColumn: '1 / -1',
          height: 36,
          border: 0,
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: 'transparent',
          color: 'var(--text-tertiary)',
          fontSize: 11.5,
          fontWeight: 600,
          letterSpacing: '-0.01em',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 5
        }
      }, "Show Less ", /*#__PURE__*/React.createElement(Icon, {
        name: "chevronUp",
        size: 12,
        color: "var(--text-tertiary)",
        strokeWidth: 2.2
      })));
    })()));
  }), (search || dietSel.length > 0) && items.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '40px 0',
      textAlign: 'center',
      color: 'var(--text-tertiary)',
      fontSize: 13
    }
  }, "No dishes match.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      padding: '24px 0 16px',
      color: 'var(--text-tertiary)',
      fontSize: 11
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shieldCheck",
    size: 12
  }), "Order & pay securely with ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: 'var(--accent)'
    }
  }, "qlub"))), orderCount > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 22,
      zIndex: 40,
      margin: '12px 16px -68px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'cart'
    }),
    className: "qlub-orderbar-rise",
    style: {
      width: '100%',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      height: 56,
      padding: '0 14px 0 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: '0 12px 32px rgba(0,0,0,0.28)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 26,
      height: 26,
      padding: '0 8px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.16)',
      display: 'grid',
      placeItems: 'center',
      fontSize: 13,
      fontWeight: 700
    }
  }, orderCount), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, "View Order"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.6,
      marginTop: 1
    }
  }, orderKcal, " kcal \xB7 ready in ~", Math.max(...state.cart.map(c => c.prep || 8)), " min")), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'white',
      color: 'var(--ink-800)',
      borderRadius: 999,
      padding: '8px 14px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, /*#__PURE__*/React.createElement(Money, {
    amount: orderTotal,
    size: "sm",
    color: "var(--ink-800)"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    color: "var(--ink-800)",
    strokeWidth: 2.4
  })))), simplified && orderCount === 0 && !state.loggedIn && signinMode === 'popup' && /*#__PURE__*/React.createElement(UsualsBar, {
    state: state,
    dispatch: dispatch
  }));
}
const iconBtn = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'white',
  display: 'grid',
  placeItems: 'center',
  boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
};

/* Floating bottom bar (simplified, empty cart) — the “reorder your usuals”
 * promise. Signed-out shows the sign-in prompt (moved out of the menu flow);
 * signed-in becomes a one-tap reorder of the latest visit. */
const usualsCta = {
  border: 0,
  cursor: 'pointer',
  fontFamily: 'inherit',
  flex: 'none',
  padding: '10px 16px',
  background: 'var(--ink-800)',
  color: 'white',
  borderRadius: 999,
  fontSize: 12.5,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
};
function UsualsBar({
  state,
  dispatch
}) {
  const last = React.useMemo(() => {
    const o = (PAST_ORDERS || [])[0];
    if (!o) return null;
    const items = o.ids.map(id => (window.MENU || []).find(m => m.id === id)).filter(Boolean);
    return {
      ...o,
      items,
      total: items.reduce((s, it) => s + it.price, 0)
    };
  }, []);
  const signedIn = state.loggedIn;
  const reorder = () => {
    if (!last) return;
    dispatch({
      type: 'addMany',
      items: last.items
    });
    if (window.qlubToast) window.qlubToast(`${last.items.length} usuals added to your order`, 'check');
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 22,
      zIndex: 39,
      margin: '12px 16px -68px'
    },
    className: "screen-in"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      background: 'rgba(255,255,255,0.82)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      borderRadius: 999,
      padding: '12px 12px 12px 15px',
      boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 16px 40px rgba(0,0,0,0.22)',
      border: '1px solid rgba(255,255,255,0.7)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: signedIn ? 'refresh' : 'clock',
    size: 16,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, signedIn ? 'Reorder your usuals' : 'Bring back your usuals'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-secondary)',
      marginTop: 1,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, signedIn && last ? last.items.map(it => it.name.split(',')[0]).join(' · ') : 'Sign in and reorder in one tap.')), signedIn ? /*#__PURE__*/React.createElement("button", {
    onClick: reorder,
    style: usualsCta,
    "aria-label": "Reorder your usuals"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 12,
    color: "white",
    strokeWidth: 2.4
  }), last ? `⃃${last.total}` : 'Reorder') : /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'login'
    }),
    style: usualsCta,
    "aria-label": "Sign in"
  }, "Sign in ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 12,
    color: "white",
    strokeWidth: 2.6
  }))));
}
function MenuRow({
  item,
  state,
  dispatch
}) {
  const inCart = state.cart.find(c => c.id === item.id);
  const tweaks = React.useContext(window.TweaksCtx);
  const [aiOpen, setAiOpen] = React.useState(false);
  const open = () => dispatch({
    type: 'openDish',
    id: item.id
  });
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const toggleAi = e => {
    e.stopPropagation();
    setAiOpen(o => !o);
  };
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: open,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') open();
    },
    style: {
      background: 'white',
      borderRadius: 16,
      padding: 14,
      boxShadow: '0 2px 18px rgba(0,0,0,0.04)',
      position: 'relative',
      cursor: 'pointer',
      outline: inCart ? '2px solid var(--accent)' : '0 solid transparent',
      outlineOffset: -2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(DishAccent, {
    color: item.accent,
    label: item.name.charAt(0),
    img: item.img
  }), /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, {
    active: aiOpen,
    onClick: toggleAi,
    style: {
      position: 'absolute',
      top: -6,
      right: -6,
      width: 26,
      height: 26
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.25
    }
  }, item.name), /*#__PURE__*/React.createElement(DishPrice, {
    item: item,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 4,
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    }
  }, item.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 9,
      alignItems: 'center',
      paddingRight: 40
    }
  }, state.personalized && window.Palate.palateBoosted(item) && /*#__PURE__*/React.createElement(window.PalateWhyNote, {
    item: item
  }), item.badges && item.badges.map(b => /*#__PURE__*/React.createElement("span", {
    key: b,
    style: {
      fontSize: 10.5,
      fontWeight: 700,
      color: 'var(--accent)',
      background: 'var(--accent-soft)',
      height: 22,
      padding: '0 9px',
      borderRadius: 999,
      letterSpacing: '-0.005em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b === 'Most Ordered' ? 'trendingUp' : 'starFill',
    size: 11
  }), b)), /*#__PURE__*/React.createElement(KcalChip, {
    kcal: item.kcal
  }), dietChipsOverflow(item.tags))), !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'add',
      item
    })),
    style: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      width: 32,
      height: 32,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'var(--ink-800)',
      color: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.18)'
    },
    "aria-label": "Add"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 16,
    color: "white",
    strokeWidth: 2.4
  })) : /*#__PURE__*/React.createElement("div", {
    className: "qlub-qty-pop",
    style: {
      position: 'absolute',
      bottom: -2,
      right: -2,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      padding: 3
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'remove',
      id: item.id
    })),
    style: qtyBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: inCart.qty > 1 ? 'minus' : 'x',
    size: 12,
    color: "white",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 18,
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 700
    }
  }, inCart.qty), /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'add',
      item
    })),
    style: qtyBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12,
    color: "white",
    strokeWidth: 2.4
  })))), aiOpen && /*#__PURE__*/React.createElement(window.qlubAI.AIDishMini, {
    item: item,
    onClose: () => setAiOpen(false),
    onAskMore: () => {
      setAiOpen(false);
      dispatch({
        type: 'openDish',
        id: item.id
      });
    }
  }));
}
const qtyBtn = {
  width: 24,
  height: 24,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'rgba(255,255,255,0.12)',
  display: 'grid',
  placeItems: 'center'
};
const qtyBtnLight = {
  width: 24,
  height: 24,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'rgba(0,0,0,0.06)',
  display: 'grid',
  placeItems: 'center'
};

/* Diet chip placement switch — external page control (window.__dietChipPos). */
function useDietChipPos() {
  const [v, setV] = React.useState(() => typeof window !== 'undefined' && window.__dietChipPos || 'top');
  React.useEffect(() => {
    const on = () => setV(window.__dietChipPos || 'top');
    window.addEventListener('qlub-diet-chip-pos', on);
    return () => window.removeEventListener('qlub-diet-chip-pos', on);
  }, []);
  return v;
}

/* Product list card layout switch — external page control (window.__cardLayout). */
function useCardLayout() {
  const [v, setV] = React.useState(() => typeof window !== 'undefined' && window.__cardLayout || 'v1');
  React.useEffect(() => {
    const on = () => setV(window.__cardLayout || 'v1');
    window.addEventListener('qlub-card-layout', on);
    return () => window.removeEventListener('qlub-card-layout', on);
  }, []);
  return v;
}

/* Version 2 product card — large image on top, "Most ordered" chip floating
 * over the image's top edge. Same add button + AI mini as v1, new layout. */
function MenuRowV2({
  item,
  state,
  dispatch
}) {
  const inCart = state.cart.find(c => c.id === item.id);
  const [aiOpen, setAiOpen] = React.useState(false);
  const open = () => dispatch({
    type: 'openDish',
    id: item.id
  });
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const toggleAi = e => {
    e.stopPropagation();
    setAiOpen(o => !o);
  };
  const heroBadge = (item.badges || []).find(b => b === 'Most Ordered' || /chef/i.test(b)) || (item.badges || [])[0];
  const dietChipPos = useDietChipPos();
  const dietChips = dietChipsOverflow(item.tags);
  const hasImg = !!item.img;
  const NOIMG_SHADOW = '0 4px 14px rgba(16,12,24,0.16), 0 0 0 1px rgba(16,12,24,0.06)';
  const addCtrlLite = (extra) => !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'add', item })),
    style: { width: 34, height: 34, borderRadius: 999, border: 0, cursor: 'pointer', background: 'white', color: 'var(--ink-800)', display: 'grid', placeItems: 'center', boxShadow: NOIMG_SHADOW, ...extra },
    "aria-label": "Add"
  }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 18, color: "var(--ink-800)", strokeWidth: 2.6 })) : /*#__PURE__*/React.createElement("div", {
    className: "qlub-qty-pop",
    style: { display: 'inline-flex', alignItems: 'center', gap: 4, background: 'white', color: 'var(--ink-800)', borderRadius: 999, padding: 3, boxShadow: NOIMG_SHADOW, ...extra }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'remove', id: item.id })), style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, { name: inCart.qty > 1 ? 'minus' : 'x', size: 12, color: "var(--ink-800)", strokeWidth: 2.4 })), /*#__PURE__*/React.createElement("span", {
    style: { minWidth: 18, textAlign: 'center', fontSize: 13, fontWeight: 700 }
  }, inCart.qty), /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'add', item })), style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 12, color: "var(--ink-800)", strokeWidth: 2.4 })));
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: open,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') open();
    },
    style: {
      background: 'white',
      borderRadius: 18,
      padding: 18,
      boxShadow: '0 2px 18px rgba(0,0,0,0.04)',
      position: 'relative',
      cursor: 'pointer',
      overflow: 'visible',
      outline: 'none'
    }
  }, !hasImg && /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', top: 18, right: 18, zIndex: 3 }
  }, window.OrderChip && /*#__PURE__*/React.createElement(window.OrderChip, { item: item, badge: heroBadge })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      alignSelf: 'stretch',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'nowrap',
      gap: 5,
      alignItems: 'center',
      marginBottom: 8,
      overflow: 'hidden'
    }
  }, state.personalized && window.Palate.palateBoosted(item) && /*#__PURE__*/React.createElement(window.PalateWhyNote, {
    item: item
  }), dietChipPos === 'top' && dietChips, !hasImg && /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, {
    active: aiOpen,
    onClick: toggleAi,
    style: { width: 24, height: 24 }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.25,
      ...(!hasImg ? { paddingRight: 96 } : {})
    }
  }, item.name), item.subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-tertiary)',
      fontWeight: 500,
      marginTop: 2,
      marginBottom: 4,
      letterSpacing: '-0.01em',
      ...(!hasImg ? { paddingRight: 96 } : {})
    }
  }, item.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 6,
      lineHeight: 1.45,
      letterSpacing: '-0.01em',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      ...(!hasImg ? { paddingRight: 96 } : {})
    }
  }, item.desc), dietChipPos === 'bottom' && dietChips.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', gap: 4, flexWrap: 'nowrap', overflow: 'hidden', marginTop: 8 }
  }, dietChips), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      paddingTop: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(DishPrice, {
    item: item,
    size: "md"
  }), item.id !== 'n02' && /*#__PURE__*/React.createElement(KcalChip, {
    kcal: item.kcal
  }), !hasImg && addCtrlLite({ marginLeft: 'auto' }))), hasImg && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 'none',
      width: 108
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 108,
      height: 108,
      borderRadius: 14,
      overflow: 'hidden',
      background: item.accent
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.img,
    alt: "",
    loading: "lazy",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      background: 'radial-gradient(130% 130% at 100% 100%, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0) 55%)'
    }
  })), /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, {
    active: aiOpen,
    onClick: toggleAi,
    style: {
      position: 'absolute',
      top: 6,
      left: 6,
      width: 24,
      height: 24
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -8,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 2
    }
  }, window.OrderChip && /*#__PURE__*/React.createElement(window.OrderChip, {
    item: item,
    badge: heroBadge
  })), !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'add',
      item
    })),
    style: {
      position: 'absolute',
      bottom: 7,
      right: 7,
      width: 34,
      height: 34,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'white',
      color: 'var(--ink-800)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 3px 10px rgba(0,0,0,0.28)'
    },
    "aria-label": "Add"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 18,
    color: "var(--ink-800)",
    strokeWidth: 2.6
  })) : /*#__PURE__*/React.createElement("div", {
    className: "qlub-qty-pop",
    style: {
      position: 'absolute',
      bottom: 7,
      right: 7,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'white',
      color: 'var(--ink-800)',
      borderRadius: 999,
      padding: 3,
      boxShadow: '0 3px 10px rgba(0,0,0,0.28)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'remove',
      id: item.id
    })),
    style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, {
    name: inCart.qty > 1 ? 'minus' : 'x',
    size: 12,
    color: "var(--ink-800)",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 18,
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 700
    }
  }, inCart.qty), /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({
      type: 'add',
      item
    })),
    style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12,
    color: "var(--ink-800)",
    strokeWidth: 2.4
  }))))), aiOpen && /*#__PURE__*/React.createElement(window.qlubAI.AIDishMini, {
    item: item,
    onClose: () => setAiOpen(false),
    onAskMore: () => {
      setAiOpen(false);
      dispatch({
        type: 'openDish',
        id: item.id
      });
    }
  }));
}

/* Grid product card — image-priority, 3-up. Carries every field the list card
 * has: OrderChip badge, AI trigger + mini, name, desc, diet chips (+overflow),
 * price, calories, and the add / quantity control. */
function MenuCardGrid({
  item,
  state,
  dispatch
}) {
  const inCart = state.cart.find(c => c.id === item.id);
  const [aiOpen, setAiOpen] = React.useState(false);
  const open = () => dispatch({ type: 'openDish', id: item.id });
  const stop = (e, fn) => { e.stopPropagation(); fn(); };
  const toggleAi = e => { e.stopPropagation(); setAiOpen(o => !o); };
  const heroBadge = (item.badges || []).find(b => b === 'Most Ordered' || /chef/i.test(b)) || (item.badges || [])[0];
  const dietChips = dietChipsOverflow(item.tags);
  const hasImg = !!item.img;
  // Add / quantity control. `shadow` gives extra separation on the plain
  // (no-image) card where the button sits on a light background.
  const addCtrl = (extra, shadow) => !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'add', item })),
    style: { width: 34, height: 34, borderRadius: 999, border: 0, cursor: 'pointer', background: 'white', color: 'var(--ink-800)', display: 'grid', placeItems: 'center', boxShadow: shadow || '0 3px 10px rgba(0,0,0,0.28)', ...extra },
    "aria-label": "Add"
  }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 18, color: "var(--ink-800)", strokeWidth: 2.6 })) : /*#__PURE__*/React.createElement("div", {
    className: "qlub-qty-pop",
    style: { display: 'inline-flex', alignItems: 'center', gap: 4, background: 'white', color: 'var(--ink-800)', borderRadius: 999, padding: 3, boxShadow: shadow || '0 3px 10px rgba(0,0,0,0.28)', ...extra }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'remove', id: item.id })), style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, { name: inCart.qty > 1 ? 'minus' : 'x', size: 12, color: "var(--ink-800)", strokeWidth: 2.4 })), /*#__PURE__*/React.createElement("span", {
    style: { minWidth: 18, textAlign: 'center', fontSize: 13, fontWeight: 700 }
  }, inCart.qty), /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, () => dispatch({ type: 'add', item })), style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, { name: "plus", size: 12, color: "var(--ink-800)", strokeWidth: 2.4 })));
  const NOIMG_SHADOW = '0 4px 14px rgba(16,12,24,0.16), 0 0 0 1px rgba(16,12,24,0.06)';
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: open,
    onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') open(); },
    style: { background: 'white', borderRadius: 16, boxShadow: '0 2px 18px rgba(0,0,0,0.04)', position: 'relative', cursor: 'pointer', overflow: 'visible', outline: 'none', display: 'flex', flexDirection: 'column', minWidth: 0 }
  }, !hasImg && /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', top: 13, right: 13, zIndex: 3 }
  }, window.OrderChip && /*#__PURE__*/React.createElement(window.OrderChip, { item: item, badge: heroBadge })), hasImg && /*#__PURE__*/React.createElement("div", {
    style: { position: 'relative', width: '100%' }
  }, /*#__PURE__*/React.createElement("div", {
    style: { position: 'relative', width: '100%', aspectRatio: '1 / 1', borderRadius: 14, overflow: 'hidden', background: item.accent }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.img, alt: "", loading: "lazy",
    style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(130% 130% at 100% 100%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 32%, rgba(0,0,0,0) 58%)' }
  })), /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, {
    active: aiOpen, onClick: toggleAi,
    style: { position: 'absolute', top: 6, right: 6, width: 24, height: 24 }
  }), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', top: 6, left: 6, zIndex: 2 }
  }, window.OrderChip && /*#__PURE__*/React.createElement(window.OrderChip, { item: item, badge: heroBadge })), addCtrl({ position: 'absolute', bottom: 7, right: 7 })), /*#__PURE__*/React.createElement("div", {
    style: { padding: '13px 13px 14px', display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }
  }, !hasImg && /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 6, marginBottom: 9 }
  }, /*#__PURE__*/React.createElement(window.qlubAI.AICardTrigger, { active: aiOpen, onClick: toggleAi, style: { width: 24, height: 24 } })), /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 12.5, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.02em', lineHeight: 1.2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }
  }, item.name), item.subtitle && /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 10.5, color: 'var(--text-tertiary)', fontWeight: 500, marginTop: 2, letterSpacing: '-0.01em' }
  }, item.subtitle), /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 10.5, color: 'var(--text-secondary)', marginTop: 6, lineHeight: 1.4, letterSpacing: '-0.01em', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }
  }, item.desc), dietChips.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', gap: 4, flexWrap: 'nowrap', overflow: 'hidden', marginTop: 8 }
  }, dietChips), /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 'auto', paddingTop: 10, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }
  }, /*#__PURE__*/React.createElement(DishPrice, { item: item, size: "md" }), item.id !== 'n02' && /*#__PURE__*/React.createElement(KcalChip, { kcal: item.kcal }), !hasImg && addCtrl({ marginLeft: 'auto' }, NOIMG_SHADOW))), aiOpen && /*#__PURE__*/React.createElement(window.qlubAI.AIDishMini, {
    item: item,
    onClose: () => setAiOpen(false),
    onAskMore: () => { setAiOpen(false); dispatch({ type: 'openDish', id: item.id }); }
  }));
}

/* ---------- Find Your Fit sheet ---------- */

function FindFitScreen({
  state,
  dispatch
}) {
  const [mood, setMood] = React.useState(state.fit.mood || null);
  const [occasion, setOccasion] = React.useState(state.fit.occasion || null);
  const [budget, setBudget] = React.useState(state.fit.budget || 'any');
  const [diet, setDiet] = React.useState(state.fit.diet || []);
  const [loading, setLoading] = React.useState(false);
  const toggleDiet = id => setDiet(d => d.includes(id) ? d.filter(x => x !== id) : [...d, id]);
  const ready = mood || occasion || diet.length > 0;
  const runMatch = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch({
        type: 'setFit',
        fit: {
          mood,
          occasion,
          budget,
          diet
        }
      });
      dispatch({
        type: 'goto',
        screen: 'matches'
      });
      setLoading(false);
    }, 1200);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 120
    }
  }, /*#__PURE__*/React.createElement(SheetHeader, {
    title: "Find Your Fit",
    subtitle: "Tell us what the moment feels like.",
    onClose: () => dispatch({
      type: 'goto',
      screen: 'menu'
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 20px 24px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const r = MOODS[Math.floor(Math.random() * MOODS.length)];
      const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
      setMood(r.id);
      setOccasion(o.id);
      dispatch({
        type: 'setFit',
        fit: {
          mood: r.id,
          occasion: o.id,
          budget: 'any',
          diet: []
        }
      });
      dispatch({
        type: 'goto',
        screen: 'matches'
      });
    },
    style: {
      width: '100%',
      textAlign: 'left',
      background: 'white',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      borderRadius: 16,
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: 'var(--shadow-card, 0 2px 42px rgba(0,0,0,0.08))',
      position: 'relative',
      overflow: 'hidden',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "120",
    height: "120",
    viewBox: "0 0 120 120",
    style: {
      position: 'absolute',
      right: -16,
      top: -18,
      opacity: 0.10,
      pointerEvents: 'none'
    },
    "aria-hidden": "true"
  }, [0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3, 4, 5].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 18,
    y: r * 18,
    width: "8",
    height: "8",
    rx: "2",
    fill: "var(--accent)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      flex: 'none',
      background: 'linear-gradient(135deg, #f3e0ff 0%, #ffe2b8 100%)',
      display: 'grid',
      placeItems: 'center',
      position: 'relative',
      boxShadow: 'inset 0 0 0 1px rgba(125,0,212,0.18)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wand",
    size: 18,
    color: "var(--accent)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    className: "sparkle-1",
    style: {
      position: 'absolute',
      top: -3,
      right: -3,
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 10,
    color: "#ff8a3d",
    strokeWidth: 2.2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Surprise me!"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      background: 'var(--accent-soft)',
      padding: '2px 6px',
      borderRadius: 999
    }
  }, "One Tap")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      lineHeight: 1.35
    }
  }, "Skip the questions \u2014 qlub picks for you.")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--ink-800)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    color: "white",
    strokeWidth: 2.6
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      margin: '18px 0 -4px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line-200)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      fontWeight: 700
    }
  }, "or tell us more"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line-200)'
    }
  })), /*#__PURE__*/React.createElement(SectionHeader, {
    label: "How are you feeling?",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 8,
      marginTop: 10
    }
  }, MOODS.map(m => /*#__PURE__*/React.createElement("button", {
    key: m.id,
    onClick: () => setMood(m.id === mood ? null : m.id),
    style: {
      padding: '14px 8px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: mood === m.id ? 'var(--ink-800)' : 'white',
      color: mood === m.id ? 'white' : 'var(--text-heading)',
      borderRadius: 14,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      boxShadow: mood === m.id ? '0 4px 16px rgba(0,0,0,0.18)' : '0 1px 4px rgba(0,0,0,0.04)',
      transition: 'all 140ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: m.icon,
    size: 20,
    color: mood === m.id ? 'white' : 'var(--accent)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, m.l)))), /*#__PURE__*/React.createElement(SectionHeader, {
    label: "What's the occasion?",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 10
    }
  }, OCCASIONS.map(o => /*#__PURE__*/React.createElement(ChipBtn, {
    key: o.id,
    active: occasion === o.id,
    onClick: () => setOccasion(o.id === occasion ? null : o.id)
  }, o.l))), /*#__PURE__*/React.createElement(SectionHeader, {
    label: "Calorie budget"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 12,
      padding: 3,
      marginTop: 10,
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 3,
      boxShadow: '0 1px 4px rgba(0,0,0,0.04)'
    }
  }, CALORIE_BUDGETS.map(b => /*#__PURE__*/React.createElement("button", {
    key: b.id,
    onClick: () => setBudget(b.id),
    style: {
      height: 34,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: budget === b.id ? 'var(--ink-800)' : 'transparent',
      color: budget === b.id ? 'white' : 'var(--text-secondary)',
      borderRadius: 9,
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      transition: 'all 140ms'
    }
  }, b.l))), /*#__PURE__*/React.createElement(SectionHeader, {
    label: "Dietary preferences",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 10
    }
  }, DIETARY.map(d => /*#__PURE__*/React.createElement(ChipBtn, {
    key: d.id,
    active: diet.includes(d.id),
    onClick: () => toggleDiet(d.id)
  }, d.l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 22,
      left: 16,
      right: 16,
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: runMatch,
    disabled: !ready || loading,
    style: {
      width: '100%',
      height: 56,
      border: 0,
      cursor: ready ? 'pointer' : 'default',
      background: loading ? 'var(--accent)' : 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 15,
      fontWeight: 700,
      fontFamily: 'inherit',
      letterSpacing: '-0.02em',
      boxShadow: '0 12px 32px rgba(0,0,0,0.24)',
      opacity: ready ? 1 : 0.45,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, loading ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "qlub-spinner"
  }), "Analysing the menu\u2026") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 16,
    color: "white"
  }), "Find My Match", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16,
    color: "white",
    strokeWidth: 2.4
  })))));
}
function SheetHeader({
  title,
  subtitle,
  onClose
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '54px 20px 12px',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(248,248,251,0.85)',
      backdropFilter: 'blur(20px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em'
    }
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, subtitle)), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: iconBtn,
    "aria-label": "Close"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 18,
    color: "var(--ink-700)"
  }))));
}
function SectionHeader({
  label,
  optional
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      display: 'flex',
      alignItems: 'baseline',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, label), optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      fontWeight: 500,
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, "Optional"));
}
function ChipBtn({
  children,
  active,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      height: 34,
      padding: '0 14px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: active ? 'var(--ink-800)' : 'white',
      color: active ? 'white' : 'var(--text-strong)',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      boxShadow: active ? 'none' : '0 1px 4px rgba(0,0,0,0.04)',
      transition: 'all 140ms'
    }
  }, children);
}

/* ---------- Match Results ---------- */

function MatchResultsScreen({
  state,
  dispatch
}) {
  const {
    mood,
    occasion,
    budget,
    diet
  } = state.fit;
  const budgetObj = CALORIE_BUDGETS.find(b => b.id === budget) || CALORIE_BUDGETS[0];

  // Compute matches
  const scored = MENU.filter(m => m.kcal >= budgetObj.min && m.kcal <= budgetObj.max).filter(m => diet.length === 0 || diet.some(d => m.tags.includes(d))).map(m => {
    let score = 0;
    if (mood && m.mood && m.mood.includes(mood)) score += 3;
    if (occasion && m.mood && m.mood.includes(occasion)) score += 2;
    if (m.badges && m.badges.length) score += 0.5;
    score += Math.random() * 0.4;
    return {
      m,
      score
    };
  }).sort((a, b) => b.score - a.score).slice(0, 5);
  const reasonFor = m => {
    const reasons = [];
    if (mood && m.mood && m.mood.includes(mood)) reasons.push('matches "' + MOODS.find(x => x.id === mood).l.toLowerCase() + '"');
    if (occasion && m.mood && m.mood.includes(occasion)) reasons.push('great for ' + OCCASIONS.find(x => x.id === occasion).l.toLowerCase());
    if (budgetObj.id !== 'any') reasons.push('fits your ' + budgetObj.l.toLowerCase() + ' goal');
    if (!reasons.length) reasons.push('crowd favourite tonight');
    return reasons.slice(0, 2).join(' · ');
  };
  const moodLabel = mood ? MOODS.find(x => x.id === mood).l : '';
  const occLabel = occasion ? OCCASIONS.find(x => x.id === occasion).l : '';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 120
    }
  }, /*#__PURE__*/React.createElement(SheetHeader, {
    title: "Curated For You",
    subtitle: `${[moodLabel, occLabel, budgetObj.id !== 'any' ? budgetObj.l : null].filter(Boolean).join(' · ') || 'A few picks for tonight'}`,
    onClose: () => dispatch({
      type: 'goto',
      screen: 'menu'
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 18,
      padding: '14px 16px',
      marginBottom: 16,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 999,
      background: 'var(--accent)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wand",
    size: 12,
    color: "white"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      opacity: 0.7
    }
  }, "Curated Picks")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.45
    }
  }, mood || occasion || diet.length ? `Based on your moment${occLabel ? ' (' + occLabel.toLowerCase() + ')' : ''}, tonight leans ${moodLabel === 'Light' ? 'fresh and citrusy' : moodLabel === 'Hungry' ? 'bigger on protein' : moodLabel === 'Indulgent' ? 'into richness' : 'balanced'}. Here are the top picks.` : `Here's what's hitting tonight — picked from what diners at La Petite Maison are loving right now.`)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, scored.map(({
    m
  }, i) => /*#__PURE__*/React.createElement("div", {
    key: m.id,
    style: {
      background: 'white',
      borderRadius: 16,
      padding: 14,
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(DishAccent, {
    color: m.accent,
    label: m.name.charAt(0),
    img: m.img
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '0.04em'
    }
  }, "#", i + 1)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, m.name), /*#__PURE__*/React.createElement(Money, {
    amount: m.price,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 4,
      lineHeight: 1.4
    }
  }, m.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      padding: '6px 10px',
      background: 'var(--accent-soft)',
      borderRadius: 10,
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--accent)',
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 10
  }), " ", reasonFor(m)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(KcalChip, {
    kcal: m.kcal
  }), dietChipsOverflow(m.tags), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'add',
      item: m
    }),
    style: {
      marginLeft: 'auto',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      height: 28,
      padding: '0 12px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 11,
    color: "white",
    strokeWidth: 2.4
  }), " Add")))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'findfit'
    }),
    style: {
      marginTop: 16,
      width: '100%',
      height: 44,
      border: '1px solid var(--line-400)',
      background: 'white',
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'var(--text-heading)',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 13
  }), " Try Again")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 22,
      left: 16,
      right: 16,
      zIndex: 40
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'menu'
    }),
    style: {
      width: '100%',
      height: 56,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      boxShadow: '0 12px 32px rgba(0,0,0,0.24)'
    }
  }, "Back to Menu")));
}

/* ---------- Curating transition — magical kitchen loading ----------
 * Shown between "Surprise me" and the curated results: a bubbling pot on a
 * flame, ingredients raining in, steam and sparkles, cycling copy. */

const CURATE_LINES = ['Warming the pans…', 'Whispering to the chef…', 'Tossing in something magical…', 'Plating your picks…'];
const CURATE_INGREDIENTS = [{
  ic: 'leaf',
  c: '#3ddc81',
  x: 22,
  d: 0
}, {
  ic: 'flame',
  c: '#ff9d5c',
  x: 46,
  d: 0.5
}, {
  ic: 'droplet',
  c: '#7cc7ff',
  x: 66,
  d: 1.0
}, {
  ic: 'star',
  c: '#ffd166',
  x: 86,
  d: 1.5
}, {
  ic: 'zap',
  c: '#e9d5ff',
  x: 110,
  d: 2.0
}];

/* ---------- QuickFit — the 2-question lead-in to Surprise me ----------
 * Two taps (timing → mood, occasion) then hands off to the curating animation. */
const QUICKFIT_STEPS = [{
  key: 'mood',
  q: 'How much time do you have?',
  sub: 'We’ll pace your picks to match.',
  options: [{
    v: 'quick',
    l: 'Quick bite',
    d: 'In and out, fuss-free',
    ic: 'zap'
  }, {
    v: 'comfort',
    l: 'No rush',
    d: 'Settle in, take my time',
    ic: 'clock'
  }, {
    v: 'hungry',
    l: 'Proper feast',
    d: 'Bring the big plates',
    ic: 'flame'
  }]
}, {
  key: 'occasion',
  q: 'What’s the occasion?',
  sub: 'So the vibe fits the table.',
  options: [{
    v: 'solo',
    l: 'Just me',
    d: 'Solo & easy',
    ic: 'user'
  }, {
    v: 'business',
    l: 'Business',
    d: 'Client or work lunch',
    ic: 'award'
  }, {
    v: 'friends',
    l: 'With friends',
    d: 'Shareable, social',
    ic: 'users'
  }, {
    v: 'date',
    l: 'Date night',
    d: 'A little special',
    ic: 'heart'
  }]
}];
function QuickFitScreen({
  state,
  dispatch
}) {
  const [step, setStep] = React.useState(0);
  const [answers, setAnswers] = React.useState({});
  const cur = QUICKFIT_STEPS[step];
  const finish = final => {
    dispatch({
      type: 'setFit',
      fit: {
        mood: final.mood || null,
        occasion: final.occasion || null,
        budget: 'any',
        diet: []
      }
    });
    dispatch({
      type: 'goto',
      screen: 'curating'
    });
  };
  const choose = v => {
    const next = {
      ...answers,
      [cur.key]: v
    };
    setAnswers(next);
    if (step < QUICKFIT_STEPS.length - 1) setStep(step + 1);else finish(next);
  };
  const skip = () => {
    const r = MOODS[Math.floor(Math.random() * MOODS.length)];
    const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
    finish({
      mood: r.id,
      occasion: o.id
    });
  };
  const back = () => {
    if (step === 0) dispatch({
      type: 'goto',
      screen: 'menu'
    });else setStep(step - 1);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen-in",
    style: {
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column',
      padding: '54px 20px 28px',
      background: 'var(--surface-app)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 26
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: back,
    "aria-label": "Back",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 18,
    color: "var(--text-heading)",
    strokeWidth: 2.2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, QUICKFIT_STEPS.map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: i === step ? 22 : 7,
      height: 7,
      borderRadius: 999,
      background: i <= step ? 'var(--accent)' : 'var(--line-300, rgba(0,0,0,0.12))',
      transition: 'width 240ms, background 240ms'
    }
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: skip,
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'var(--text-tertiary)',
      fontSize: 12.5,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      padding: 0
    }
  }, "Skip")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "qlub-spark",
    style: {
      display: 'inline-flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14,
    color: "var(--accent)",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      color: 'var(--accent)'
    }
  }, "qlub is curating")), /*#__PURE__*/React.createElement("div", {
    key: step,
    className: "screen-in",
    style: {
      marginBottom: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 27,
      fontWeight: 400,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1.12,
      fontFamily: '"Instrument Serif", Georgia, serif'
    }
  }, cur.q), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13.5,
      color: 'var(--text-secondary)',
      marginTop: 7,
      letterSpacing: '-0.01em'
    }
  }, cur.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, cur.options.map(o => {
    const on = answers[cur.key] === o.v;
    return /*#__PURE__*/React.createElement("button", {
      key: o.v,
      onClick: () => choose(o.v),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        textAlign: 'left',
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'white',
        borderRadius: 16,
        padding: '13px 14px',
        border: on ? '1.5px solid var(--accent)' : '1px solid var(--line-200)',
        boxShadow: on ? '0 6px 18px rgba(125,0,212,0.14)' : '0 2px 10px rgba(0,0,0,0.04)',
        transition: 'border-color 150ms, box-shadow 150ms'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 44,
        borderRadius: 13,
        flex: 'none',
        background: 'var(--accent-soft)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: o.ic,
      size: 20,
      color: "var(--accent)",
      strokeWidth: 2
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, o.l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-secondary)',
        marginTop: 2,
        letterSpacing: '-0.01em'
      }
    }, o.d)), /*#__PURE__*/React.createElement(Icon, {
      name: "arrowRight",
      size: 16,
      color: "var(--text-tertiary)",
      strokeWidth: 2.2
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em',
      marginTop: 20
    }
  }, "Two quick taps \u2014 then a menu made for right now."));
}
function CuratingScreen({
  state,
  dispatch
}) {
  const [li, setLi] = React.useState(0);
  const curRootRef = React.useRef(null);
  React.useEffect(() => {
    // The phone viewport keeps the previous screen's scroll position — snap to
    // top so the full-page animation isn't revealed mid-scroll (white gap).
    let p = curRootRef.current && curRootRef.current.parentElement;
    while (p) {
      if (p.scrollHeight > p.clientHeight + 1) {
        p.scrollTop = 0;
        break;
      }
      p = p.parentElement;
    }
    const t = setInterval(() => setLi(i => (i + 1) % CURATE_LINES.length), 850);
    const done = setTimeout(() => dispatch({
      type: 'goto',
      screen: 'matches'
    }), 3400);
    return () => {
      clearInterval(t);
      clearTimeout(done);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: curRootRef,
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 55%, #160428 100%)',
      color: 'white',
      overflow: 'hidden',
      padding: '0 32px'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes curate-drop { 0% { transform: translateY(-120px) rotate(-20deg); opacity: 0; } 18% { opacity: 1; } 78% { transform: translateY(38px) rotate(14deg); opacity: 1; } 100% { transform: translateY(52px) rotate(18deg); opacity: 0; } }
        @keyframes curate-bubble { 0% { transform: translateY(0) scale(0.5); opacity: 0; } 30% { opacity: 0.9; } 100% { transform: translateY(-34px) scale(1.15); opacity: 0; } }
        @keyframes curate-steam { 0% { transform: translateY(6px) scaleX(1); opacity: 0; } 35% { opacity: 0.5; } 100% { transform: translateY(-44px) scaleX(1.5); opacity: 0; } }
        @keyframes curate-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes curate-flick { 0%, 100% { transform: scaleY(1); opacity: 0.95; } 50% { transform: scaleY(0.72); opacity: 0.6; } }
        @keyframes curate-twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.8); } 50% { opacity: 0.9; transform: scale(1.15); } }
        @keyframes curate-line { 0% { opacity: 0; transform: translateY(7px); } 20%, 80% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(-7px); } }
      `), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '30%',
      left: '50%',
      width: 340,
      height: 340,
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none',
      background: 'radial-gradient(circle, rgba(125,0,212,0.45) 0%, transparent 60%)',
      filter: 'blur(30px)'
    }
  }), [[36, 120, 0], [330, 160, 0.6], [58, 420, 1.1], [318, 470, 0.3], [180, 90, 0.9]].map(([x, y, d], i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'absolute',
      left: x,
      top: y,
      animation: `curate-twinkle 1.8s ease-in-out ${d}s infinite`
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: i % 2 ? 13 : 17,
    color: "#c084fc",
    strokeWidth: 1.6
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 190,
      height: 240
    }
  }, CURATE_INGREDIENTS.map((g, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'absolute',
      left: g.x + 22,
      top: 46,
      animation: `curate-drop 2.4s cubic-bezier(.5,0,.8,.4) ${g.d}s infinite`
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: g.ic,
    size: 17,
    color: g.c,
    strokeWidth: 2.2
  }))), [54, 88, 122].map((x, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'absolute',
      left: x + 12,
      top: 92,
      width: 7,
      height: 22,
      borderRadius: 999,
      background: 'linear-gradient(180deg, rgba(255,255,255,0.55), transparent)',
      filter: 'blur(2px)',
      animation: `curate-steam 2.1s ease-out ${i * 0.55}s infinite`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 20,
      top: 108,
      animation: 'curate-bob 2.6s ease-in-out infinite'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "150",
    height: "86",
    viewBox: "0 0 150 86",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "16",
    width: "22",
    height: "9",
    rx: "4.5",
    fill: "#463366"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "128",
    y: "16",
    width: "22",
    height: "9",
    rx: "4.5",
    fill: "#463366"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 14 h120 v34 a28 28 0 01-28 28 h-64 a28 28 0 01-28-28 z",
    fill: "#2a1b45"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "8",
    width: "132",
    height: "13",
    rx: "6.5",
    fill: "#463366"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "75",
    cy: "14.5",
    rx: "58",
    ry: "7",
    fill: "#7D00D4",
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "75",
    cy: "14.5",
    rx: "38",
    ry: "4.5",
    fill: "#a855f7",
    opacity: "0.8"
  })), [46, 72, 98].map((x, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: 'absolute',
      left: x,
      top: 4,
      width: i === 1 ? 8 : 6,
      height: i === 1 ? 8 : 6,
      borderRadius: 999,
      background: '#c084fc',
      animation: `curate-bubble 1.5s ease-out ${i * 0.4}s infinite`
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 44,
      top: 74,
      display: 'flex',
      gap: 12
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      transformOrigin: 'bottom center',
      animation: `curate-flick 0.7s ease-in-out ${i * 0.18}s infinite`
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "flame",
    size: i === 1 ? 22 : 16,
    color: "#ff9d5c",
    strokeWidth: 2,
    fill: "rgba(255,157,92,0.35)"
  })))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 34,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      fontWeight: 400,
      fontSize: 26,
      letterSpacing: '-0.02em',
      lineHeight: 1.2
    }
  }, "Something delicious", /*#__PURE__*/React.createElement("br", null), "is coming\u2026"), /*#__PURE__*/React.createElement("div", {
    key: li,
    style: {
      marginTop: 14,
      fontSize: 13,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.65)',
      letterSpacing: '-0.01em',
      animation: 'curate-line 0.85s ease both'
    }
  }, CURATE_LINES[li])), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'matches'
    }),
    style: {
      position: 'absolute',
      bottom: 42,
      left: '50%',
      transform: 'translateX(-50%)',
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.45)',
      letterSpacing: '-0.01em'
    }
  }, "Skip"));
}
window.MenuScreen = MenuScreen;
window.FiltersBar = FiltersBar;
window.QuickFitScreen = QuickFitScreen;
window.CuratingScreen = CuratingScreen;
window.FindFitScreen = FindFitScreen;
window.MatchResultsScreen = MatchResultsScreen;
window.SheetHeader = SheetHeader;
window.Money = Money;
window.KcalChip = KcalChip;
window.DietChip = DietChip;
window.DishAccent = DishAccent;
window.ChipBtn = ChipBtn;
window.iconBtn = iconBtn;
}).call(window);
