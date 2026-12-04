/* compiled from app/screens-palate.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* ─────────────────────────────────────────────────────────────────────────
 * DNA screen — the diner's cross-restaurant taste profile ("food DNA").
 *
 * Layout: a living constellation hero + a personalize control, then the
 * detail split across horizontal SUB-TABS (Flavour · Cuisine & Diet ·
 * Drinks · Journey) so the diner explores rather than endlessly scrolls.
 * Each tab is a refined, intelligent panel with its own ACTION. When
 * personalization is on, recommended dishes surface right in the screen.
 *
 * Plus PersonalizingScreen — the visible AI "thinking" pass.
 * ──────────────────────────────────────────────────────────────────────── */

const PalIcon = window.Icon;
const PalSparkle = window.qlubAI.Sparkle;
function PalateStyles() {
  return /*#__PURE__*/React.createElement("style", null, `
      @keyframes pal-rise { from { transform: translateY(12px); } to { transform: none; } }
      @keyframes pal-fade { from { opacity: 0.2; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      @keyframes pal-orbit { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .pal-rise { animation: pal-rise 560ms cubic-bezier(.2,0,0,1) both; }
      .pal-fade { animation: pal-fade 360ms cubic-bezier(.2,0,0,1) both; }
      .pal-node-glow { animation: twinkle 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
      @media (prefers-reduced-motion: reduce){
        .pal-rise, .pal-fade { animation: none; }
        .pal-node-glow { animation: none; }
      }
    `);
}
const COSMIC = 'linear-gradient(165deg, #1c0639 0%, #0c0720 58%, #170430 100%)';

/* ── Signature constellation ─────────────────────────────────────────────── */
function Constellation({
  animate = true
}) {
  const {
    CONSTELLATION
  } = window.Palate;
  const byId = React.useMemo(() => {
    const m = {};
    CONSTELLATION.nodes.forEach(n => {
      m[n.id] = n;
    });
    return m;
  }, []);
  const [lit, setLit] = React.useState(!animate);
  React.useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setLit(true), 120);
    return () => clearTimeout(t);
  }, [animate]);
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 92",
    style: {
      width: '100%',
      display: 'block'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("defs", null, CONSTELLATION.nodes.map(n => /*#__PURE__*/React.createElement("radialGradient", {
    key: n.id,
    id: 'pg-' + n.id,
    cx: "40%",
    cy: "35%",
    r: "70%"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#ffffff",
    stopOpacity: "0.95"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "38%",
    stopColor: n.c,
    stopOpacity: "1"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: n.c,
    stopOpacity: "0.7"
  }))), /*#__PURE__*/React.createElement("filter", {
    id: "pal-soft",
    x: "-60%",
    y: "-60%",
    width: "220%",
    height: "220%"
  }, /*#__PURE__*/React.createElement("feGaussianBlur", {
    stdDeviation: "1.6"
  }))), /*#__PURE__*/React.createElement("g", {
    style: {
      transition: 'opacity 700ms ease',
      opacity: lit ? 1 : 0
    }
  }, CONSTELLATION.edges.map(([a, b], i) => {
    const na = byId[a],
      nb = byId[b];
    if (!na || !nb) return null;
    return /*#__PURE__*/React.createElement("line", {
      key: i,
      x1: na.x,
      y1: na.y,
      x2: nb.x,
      y2: nb.y,
      stroke: "#c084fc",
      strokeOpacity: "0.22",
      strokeWidth: "0.4",
      strokeDasharray: "1.4 1.6"
    });
  })), CONSTELLATION.nodes.map((n, i) => /*#__PURE__*/React.createElement("g", {
    key: n.id,
    style: {
      transition: 'opacity 600ms ease, transform 600ms cubic-bezier(.2,.7,.3,1.4)',
      transitionDelay: i * 70 + 'ms',
      opacity: lit ? 1 : 0,
      transform: lit ? 'none' : 'scale(0.4)',
      transformBox: 'fill-box',
      transformOrigin: 'center'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    className: "pal-node-glow",
    cx: n.x,
    cy: n.y,
    r: n.r * 0.9,
    fill: n.c,
    opacity: "0.30",
    filter: "url(#pal-soft)",
    style: {
      animationDelay: i * 0.3 + 's'
    }
  }), /*#__PURE__*/React.createElement("circle", {
    cx: n.x,
    cy: n.y,
    r: n.r * 0.5,
    fill: 'url(#pg-' + n.id + ')'
  }), /*#__PURE__*/React.createElement("circle", {
    cx: n.x,
    cy: n.y,
    r: n.r * 0.5,
    fill: "none",
    stroke: "#ffffff",
    strokeOpacity: "0.25",
    strokeWidth: "0.3"
  }), /*#__PURE__*/React.createElement("text", {
    x: n.x,
    y: n.y + n.r * 0.5 + 3.4,
    textAnchor: "middle",
    fill: "#ffffff",
    fillOpacity: "0.92",
    style: {
      fontSize: 3,
      fontWeight: 700,
      letterSpacing: '0.02em'
    }
  }, n.l))));
}

/* width-animated bar that grows from 0 on mount */
function GrowBar({
  value,
  color,
  grad,
  delay = 200,
  height
}) {
  const [w, setW] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setW(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: w + '%',
      height: height || '100%',
      background: grad || color,
      borderRadius: 999,
      transition: 'width 900ms cubic-bezier(.2,0,0,1)'
    }
  });
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
function DnaHero() {
  const {
    PALATE
  } = window.Palate;
  return /*#__PURE__*/React.createElement("div", {
    className: "pal-rise",
    style: {
      borderRadius: 24,
      background: COSMIC,
      color: 'white',
      padding: '18px 18px 16px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 18px 44px rgba(125,0,212,0.28), inset 0 0 0 1px rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-glow",
    style: {
      position: 'absolute',
      inset: '-30% -20%',
      background: 'radial-gradient(circle at 35% 30%, rgba(125,0,212,0.55) 0%, transparent 55%)',
      filter: 'blur(26px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: "120",
    height: "120",
    viewBox: "0 0 120 120",
    style: {
      position: 'absolute',
      right: -22,
      top: -22,
      opacity: 0.08,
      pointerEvents: 'none'
    }
  }, [0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3, 4, 5].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 18,
    y: r * 18,
    width: "9",
    height: "9",
    rx: "2",
    fill: "white"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "dna",
    size: 14,
    color: "#e9d5ff",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: 'rgba(233,213,255,0.85)'
    }
  }, "Your DNA"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 10,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.55)',
      letterSpacing: '-0.01em'
    }
  }, "since ", PALATE.since)), /*#__PURE__*/React.createElement(Constellation, null), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      fontSize: 19,
      lineHeight: 1.28,
      letterSpacing: '-0.01em',
      color: 'white',
      marginTop: 2
    }
  }, PALATE.headline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 14
    }
  }, [{
    k: PALATE.visits,
    l: 'Visits'
  }, {
    k: PALATE.restaurants,
    l: 'Venues'
  }, {
    k: PALATE.cities,
    l: 'Cities'
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.l,
    style: {
      flex: 1,
      background: 'rgba(255,255,255,0.06)',
      borderRadius: 14,
      padding: '9px 10px',
      border: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 700,
      letterSpacing: '-0.03em'
    }
  }, s.k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.5)',
      marginTop: 1
    }
  }, s.l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: 'rgba(255,255,255,0.6)',
      letterSpacing: '-0.01em'
    }
  }, "DNA completeness"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: '#e9d5ff'
    }
  }, PALATE.completeness, "%")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 5,
      borderRadius: 999,
      background: 'rgba(255,255,255,0.12)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(GrowBar, {
    value: PALATE.completeness,
    grad: "linear-gradient(90deg, #7D00D4, #c084fc)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'rgba(255,255,255,0.45)',
      marginTop: 6,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, "Sharpens a little every time you order. The more you dine, the more qlub gets you."))));
}

/* ── Personalize control (privacy = minimal on/off) ───────────────────────── */
function PersonalizeControl({
  state,
  dispatch
}) {
  const {
    Switch
  } = window.QlubDesignSystem_2dd644;
  const on = !!state.personalized;
  const toggle = v => {
    if (v) dispatch({
      type: 'goto',
      screen: 'personalizing'
    });else dispatch({
      type: 'setPersonalized',
      on: false
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "pal-rise",
    style: {
      borderRadius: 18,
      padding: '15px 16px',
      position: 'relative',
      overflow: 'hidden',
      background: on ? COSMIC : 'white',
      color: on ? 'white' : 'var(--text-heading)',
      boxShadow: on ? '0 14px 36px rgba(125,0,212,0.26)' : '0 2px 24px rgba(0,0,0,0.05)',
      transition: 'background 240ms'
    }
  }, on && /*#__PURE__*/React.createElement("div", {
    className: "ai-glow",
    style: {
      position: 'absolute',
      inset: '-30% -20%',
      background: 'radial-gradient(circle at 30% 30%, rgba(168,85,247,0.5) 0%, transparent 55%)',
      filter: 'blur(24px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 11,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      background: on ? 'rgba(255,255,255,0.14)' : 'var(--accent-soft)'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "dna",
    size: 18,
    color: on ? 'white' : 'var(--accent)',
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, on ? 'Personalized for you' : 'Personalize my visit'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      marginTop: 2,
      letterSpacing: '-0.01em',
      lineHeight: 1.4,
      color: on ? 'rgba(255,255,255,0.7)' : 'var(--text-secondary)'
    }
  }, on ? 'Your whole visit — menu, search and picks — is tuned to your DNA.' : 'Let qlub tune this visit to your DNA. Off by default — switch back anytime.')), /*#__PURE__*/React.createElement(Switch, {
    checked: on,
    onChange: toggle
  })));
}

/* ── Recommended tonight (shown in-screen once personalized) ───────────────── */
function RecommendedTonight({
  state,
  dispatch
}) {
  const picks = React.useMemo(() => window.Palate.forYou(6), []);
  const {
    palateReasonTag
  } = window.Palate;
  const Money = window.Money;
  return /*#__PURE__*/React.createElement("div", {
    className: "pal-rise",
    style: {
      borderRadius: 18,
      background: 'white',
      padding: '15px 16px 6px',
      boxShadow: '0 2px 24px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PalSparkle, {
    size: 15,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Recommended tonight"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, "At La Petite Maison, matched to your DNA"))), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 10,
      overflowX: 'auto',
      margin: '12px -16px 0',
      padding: '0 16px 12px'
    }
  }, picks.map(({
    item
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
        if (e.key === 'Enter') dispatch({
          type: 'openDish',
          id: item.id
        });
      },
      style: {
        flex: 'none',
        width: 150,
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        height: 96,
        borderRadius: 14,
        overflow: 'hidden',
        background: '#111'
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
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 7,
        left: 7,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 7px',
        borderRadius: 999,
        background: 'rgba(20,8,34,0.8)',
        backdropFilter: 'blur(6px)',
        color: 'white',
        fontSize: 8,
        fontWeight: 700,
        letterSpacing: '0.02em'
      }
    }, /*#__PURE__*/React.createElement(PalIcon, {
      name: "dna",
      size: 8,
      color: "#c084fc",
      strokeWidth: 2.2
    }), " ", palateReasonTag(item)), /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      "aria-label": "Add",
      style: {
        position: 'absolute',
        bottom: 7,
        right: 7,
        width: 28,
        height: 28,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: inCart ? 'var(--accent)' : 'var(--ink-800)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 3px 10px rgba(0,0,0,0.3)'
      }
    }, /*#__PURE__*/React.createElement(PalIcon, {
      name: inCart ? 'check' : 'plus',
      size: 14,
      color: "white",
      strokeWidth: 2.6
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.01em',
        marginTop: 7,
        lineHeight: 1.25,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }
    }, item.name), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 3
      }
    }, /*#__PURE__*/React.createElement(Money, {
      amount: item.price,
      size: "sm"
    })));
  })));
}

/* ── Tab action button ─────────────────────────────────────────────────────── */
function TabAction({
  icon,
  label,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      marginTop: 14,
      width: '100%',
      height: 44,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: '0 4px 14px rgba(0,0,0,0.16)'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: icon,
    size: 15,
    color: "white",
    strokeWidth: 2.2
  }), " ", label, /*#__PURE__*/React.createElement(PalIcon, {
    name: "arrowRight",
    size: 14,
    color: "white",
    strokeWidth: 2.4
  }));
}

/* ── Card primitives ──────────────────────────────────────────────────────── */
function PalCard({
  children,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 18,
      padding: '15px 16px',
      boxShadow: '0 2px 24px rgba(0,0,0,0.05)',
      ...style
    }
  }, children);
}
function PalCardHead({
  icon,
  title,
  sub,
  trailing
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: icon,
    size: 15,
    color: "var(--accent)",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.25
    }
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, sub)), trailing);
}

/* ── FLAVOUR tab: genome sequence + heat + textures ───────────────────────── */
function GenomeSequence() {
  const {
    PALATE
  } = window.Palate;
  const total = PALATE.flavour.reduce((s, f) => s + f.v, 0);
  const top = PALATE.flavour[0];
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: top.c,
      letterSpacing: '-0.03em'
    }
  }, top.l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-tertiary)',
      fontWeight: 600
    }
  }, "your dominant taste")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 3,
      marginTop: 12,
      height: 44
    }
  }, PALATE.flavour.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: f.id,
    style: {
      flex: f.v,
      minWidth: 0,
      position: 'relative',
      borderRadius: 8,
      overflow: 'hidden',
      background: 'rgba(0,0,0,0.04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      transformOrigin: 'left',
      animation: `pal-bar 800ms ${120 + i * 90}ms cubic-bezier(.2,0,0,1) both`,
      background: `linear-gradient(180deg, ${f.c}, ${f.c}cc)`
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 4,
      textAlign: 'center',
      fontSize: 8,
      fontWeight: 800,
      color: 'white',
      letterSpacing: '0.02em',
      textShadow: '0 1px 2px rgba(0,0,0,0.3)'
    }
  }, f.v)))), /*#__PURE__*/React.createElement("style", null, `@keyframes pal-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }`), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 12
    }
  }, PALATE.flavour.map(f => /*#__PURE__*/React.createElement("span", {
    key: f.id,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: 3,
      background: f.c
    }
  }), f.l))));
}
function HeatRow() {
  const {
    PALATE
  } = window.Palate;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      paddingTop: 16,
      borderTop: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "flame",
    size: 14,
    color: "var(--status-alert)"
  }), " Heat tolerance"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--status-alert)'
    }
  }, "Medium-high")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 10,
      borderRadius: 999,
      background: 'linear-gradient(90deg, #fef3c7, #fb923c, #ef4444, #991b1b)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -4,
      left: `calc(${PALATE.heat}% - 9px)`,
      width: 18,
      height: 18,
      borderRadius: 999,
      background: 'white',
      boxShadow: '0 2px 8px rgba(0,0,0,0.28), inset 0 0 0 3px #ef4444'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 10,
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, PALATE.heatNote));
}
function TextureRow() {
  const {
    PALATE
  } = window.Palate;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      paddingTop: 16,
      borderTop: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "sparkles",
    size: 14,
    color: "var(--accent)"
  }), " Textures you reach for"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 8,
      marginTop: 12
    }
  }, PALATE.textures.map(tx => /*#__PURE__*/React.createElement("div", {
    key: tx.l,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      padding: '7px 12px 7px 9px',
      borderRadius: 999,
      background: 'var(--accent-soft)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'relative',
      width: 20,
      height: 20,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 36 36",
    style: {
      transform: 'rotate(-90deg)'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    stroke: "rgba(125,0,212,0.18)",
    strokeWidth: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeDasharray: `${tx.v / 100 * 94.2} 94.2`
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.01em'
    }
  }, tx.l)))));
}
function FlavourTab({
  dispatch
}) {
  const act = () => {
    dispatch({
      type: 'setFit',
      fit: {
        mood: 'adventurous',
        occasion: null,
        budget: 'any',
        diet: []
      }
    });
    dispatch({
      type: 'goto',
      screen: 'matches'
    });
  };
  return /*#__PURE__*/React.createElement(PalCard, null, /*#__PURE__*/React.createElement(PalCardHead, {
    icon: "layers",
    title: "Flavour genome",
    sub: "The five tastes, by how often you reach for them"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(GenomeSequence, null)), /*#__PURE__*/React.createElement(HeatRow, null), /*#__PURE__*/React.createElement(TextureRow, null), /*#__PURE__*/React.createElement(TabAction, {
    icon: "search",
    label: "Find dishes that match my flavour",
    onClick: act
  }));
}

/* ── CUISINE & DIET tab ────────────────────────────────────────────────────── */
function CuisineDietTab({
  state,
  dispatch
}) {
  const {
    PALATE
  } = window.Palate;
  const max = Math.max(...PALATE.cuisines.map(c => c.v));
  const top = PALATE.cuisines[0];
  const toneC = {
    live: 'var(--status-live)',
    warn: 'var(--status-warn)'
  };
  const toneBg = {
    live: 'var(--status-live-soft)',
    warn: 'var(--status-warn-soft)'
  };
  const c = PALATE.calories;
  const act = () => {
    if (!state.personalized) dispatch({
      type: 'goto',
      screen: 'personalizing'
    });else {
      window.qlubToast && window.qlubToast('Tonight tuned to your diet & calorie goal', 'dna');
      dispatch({
        type: 'goto',
        screen: 'menu'
      });
    }
  };
  return /*#__PURE__*/React.createElement(PalCard, null, /*#__PURE__*/React.createElement(PalCardHead, {
    icon: "globe",
    title: "Cuisine & diet",
    sub: "Where you gravitate, and the lines you hold"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 26,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.03em'
    }
  }, top.l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-tertiary)',
      fontWeight: 600
    }
  }, top.v, "% of your visits")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
      marginTop: 12
    }
  }, PALATE.cuisines.slice(1).map((cu, i) => /*#__PURE__*/React.createElement("div", {
    key: cu.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 116,
      flex: 'none',
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, cu.l), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 7,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.05)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(GrowBar, {
    value: cu.v / max * 100,
    color: "var(--accent)",
    delay: 240 + i * 80
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 24,
      textAlign: 'right',
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-tertiary)'
    }
  }, cu.v, "%")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      paddingTop: 16,
      borderTop: '1px solid var(--line-200)',
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, PALATE.dietary.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.l,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '4px 10px',
      borderRadius: 999,
      flex: 'none',
      background: toneBg[d.tone],
      color: toneC[d.tone],
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: 999,
      background: toneC[d.tone]
    }
  }), d.l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    }
  }, d.note))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "droplet",
    size: 15,
    color: "var(--status-warn)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, "Usually orders around"), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, c.avg, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-tertiary)',
      fontWeight: 600
    }
  }, "kcal")))), /*#__PURE__*/React.createElement(TabAction, {
    icon: "target",
    label: state.personalized ? 'Re-tune tonight to my diet' : 'Tune tonight to my diet',
    onClick: act
  }));
}

/* ── DRINKS tab ────────────────────────────────────────────────────────────── */
function DrinksTab({
  dispatch
}) {
  const {
    PALATE
  } = window.Palate;
  const act = () => {
    window.qlubToast && window.qlubToast('Showing drinks that pair with your DNA', 'dna');
    dispatch({
      type: 'goto',
      screen: 'menu'
    });
  };
  return /*#__PURE__*/React.createElement(PalCard, null, /*#__PURE__*/React.createElement(PalCardHead, {
    icon: "award",
    title: "Drinks & pairings",
    sub: "What you pour, and what plays well with it"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginTop: 14
    }
  }, PALATE.drinks.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '11px 12px',
      borderRadius: 12,
      background: 'var(--surface-app)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      flex: 'none',
      background: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "award",
    size: 14,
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
      letterSpacing: '-0.01em'
    }
  }, d.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      marginTop: 1,
      letterSpacing: '-0.01em'
    }
  }, d.note)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      background: 'var(--accent-soft)',
      padding: '4px 10px',
      borderRadius: 999,
      flex: 'none'
    }
  }, d.v)))), /*#__PURE__*/React.createElement(TabAction, {
    icon: "search",
    label: "See tonight's pairings",
    onClick: act
  }));
}

/* ── JOURNEY tab ──────────────────────────────────────────────────────────── */
function JourneyTab() {
  const {
    PALATE_TIMELINE,
    PALATE
  } = window.Palate;
  return /*#__PURE__*/React.createElement(PalCard, null, /*#__PURE__*/React.createElement(PalCardHead, {
    icon: "dna",
    title: "How your DNA grew",
    sub: "Every visit, across every restaurant \u2014 only qlub sees the whole picture"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 16,
      paddingLeft: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 9,
      top: 6,
      bottom: 14,
      width: 2,
      background: 'linear-gradient(180deg, var(--accent), rgba(125,0,212,0.08))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, PALATE_TIMELINE.map((v, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      gap: 12,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 16,
      borderRadius: 999,
      flex: 'none',
      marginTop: 2,
      zIndex: 1,
      background: 'white',
      boxShadow: `0 0 0 3px ${v.accent}`,
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: v.accent
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, v.rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      fontWeight: 600,
      flex: 'none'
    }
  }, v.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1,
      letterSpacing: '-0.01em'
    }
  }, v.city, " \xB7 ", v.dishes), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginTop: 6
    }
  }, v.adds.map(a => /*#__PURE__*/React.createElement("span", {
    key: a,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.02em',
      color: 'var(--accent)',
      background: 'var(--accent-soft)',
      padding: '3px 8px',
      borderRadius: 999
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "plus",
    size: 8,
    color: "var(--accent)",
    strokeWidth: 3
  }), a)))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: '11px 13px',
      borderRadius: 12,
      background: 'var(--surface-app)',
      fontSize: 11,
      color: 'var(--text-secondary)',
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--text-heading)'
    }
  }, PALATE.visits, " visits"), " across ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--text-heading)'
    }
  }, PALATE.restaurants, " venues"), " in ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--text-heading)'
    }
  }, PALATE.cities, " cities"), " shaped the picks you see tonight."));
}
const DNA_TABS = [{
  id: 'flavour',
  l: 'Flavour',
  ic: 'layers'
}, {
  id: 'cuisine',
  l: 'Cuisine & Diet',
  ic: 'globe'
}, {
  id: 'drinks',
  l: 'Drinks',
  ic: 'award'
}, {
  id: 'journey',
  l: 'Journey',
  ic: 'dna'
}];

/* ── DNA screen ────────────────────────────────────────────────────────────── */
function PalateScreen({
  state,
  dispatch
}) {
  const [tab, setTab] = React.useState('flavour');
  const back = () => dispatch({
    type: 'goto',
    screen: state.prev && state.prev !== 'personalizing' ? state.prev : 'menu'
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement(PalateStyles, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(248,248,251,0.85)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      padding: '54px 20px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: back,
    style: window.iconBtn,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "chevronLeft",
    size: 18,
    color: "var(--ink-700)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(125,0,212,0.4)'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "dna",
    size: 16,
    color: "white",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1
    }
  }, "My DNA"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, "Your taste, learned over every visit"))), state.personalized && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '6px 11px',
      borderRadius: 999,
      background: 'var(--accent-soft)',
      color: 'var(--accent)',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.02em'
    }
  }, /*#__PURE__*/React.createElement(PalSparkle, {
    size: 10,
    color: "var(--accent)"
  }), " On")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DnaHero, null), /*#__PURE__*/React.createElement(PersonalizeControl, {
    state: state,
    dispatch: dispatch
  }), state.personalized && /*#__PURE__*/React.createElement(RecommendedTonight, {
    state: state,
    dispatch: dispatch
  }), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      margin: '2px -20px 0',
      padding: '4px 20px'
    }
  }, DNA_TABS.map(t => {
    const active = tab === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: () => setTab(t.id),
      style: {
        flex: 'none',
        height: 34,
        padding: '0 14px',
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: active ? 'var(--ink-800)' : 'white',
        color: active ? 'white' : 'var(--text-strong)',
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        boxShadow: active ? '0 4px 12px rgba(0,0,0,0.18)' : '0 1px 2px rgba(0,0,0,0.04)'
      }
    }, /*#__PURE__*/React.createElement(PalIcon, {
      name: t.ic,
      size: 13,
      color: active ? 'white' : 'var(--accent)',
      strokeWidth: 2
    }), t.l);
  })), /*#__PURE__*/React.createElement("div", {
    key: tab,
    className: "pal-fade"
  }, tab === 'flavour' && /*#__PURE__*/React.createElement(FlavourTab, {
    dispatch: dispatch
  }), tab === 'cuisine' && /*#__PURE__*/React.createElement(CuisineDietTab, {
    state: state,
    dispatch: dispatch
  }), tab === 'drinks' && /*#__PURE__*/React.createElement(DrinksTab, {
    dispatch: dispatch
  }), tab === 'journey' && /*#__PURE__*/React.createElement(JourneyTab, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      padding: '12px 14px',
      background: 'white',
      borderRadius: 14,
      boxShadow: '0 2px 18px rgba(0,0,0,0.04)',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "lock",
    size: 13,
    color: "var(--status-live)",
    style: {
      marginTop: 1,
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, "Your DNA is yours. qlub never sells it or shares it with restaurants \u2014 personalization stays off until you turn it on."))));
}

/* ── Personalizing screen — the visible AI "thinking" pass ─────────────────── */
const PERSONALIZE_STEPS = [{
  l: 'Reading your DNA',
  d: '23 visits · 9 venues'
}, {
  l: 'Scanning La Petite Maison',
  d: '64 dishes tonight'
}, {
  l: 'Matching umami & citrus signals',
  d: 'your top flavours'
}, {
  l: 'Weighing seafood over red meat',
  d: 'pescatarian-leaning'
}, {
  l: 'Re-ordering your menu',
  d: 'surfacing 5 for you'
}];
function PersonalizingScreen({
  state,
  dispatch
}) {
  const [step, setStep] = React.useState(0);
  React.useEffect(() => {
    const timers = [];
    PERSONALIZE_STEPS.forEach((_, i) => {
      timers.push(setTimeout(() => setStep(i + 1), 620 * (i + 1)));
    });
    timers.push(setTimeout(() => dispatch({
      type: 'setPersonalized',
      on: true
    }), 620 * PERSONALIZE_STEPS.length + 650));
    return () => timers.forEach(clearTimeout);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      background: COSMIC,
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(PalateStyles, null), /*#__PURE__*/React.createElement("div", {
    className: "ai-glow",
    style: {
      position: 'absolute',
      inset: '-20% -10%',
      background: 'radial-gradient(circle at 50% 28%, rgba(125,0,212,0.55) 0%, transparent 55%)',
      filter: 'blur(30px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("svg", {
    width: "220",
    height: "220",
    viewBox: "0 0 220 220",
    style: {
      position: 'absolute',
      left: '50%',
      top: 96,
      transform: 'translateX(-50%)',
      opacity: 0.10,
      pointerEvents: 'none'
    }
  }, [0, 1, 2, 3, 4, 5, 6, 7].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 28,
    y: r * 28,
    width: "14",
    height: "14",
    rx: "3",
    fill: "white"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      paddingTop: 130,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 92,
      height: 92
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "92",
    height: "92",
    viewBox: "0 0 92 92",
    style: {
      position: 'absolute',
      inset: 0,
      animation: 'pal-orbit 2.4s linear infinite'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "46",
    cy: "46",
    r: "40",
    fill: "none",
    stroke: "rgba(255,255,255,0.12)",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "46",
    cy: "46",
    r: "40",
    fill: "none",
    stroke: "#c084fc",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeDasharray: "60 251"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "sparkle-1",
    style: {
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PalIcon, {
    name: "dna",
    size: 34,
    color: "#e9d5ff",
    strokeWidth: 1.8
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      letterSpacing: '-0.03em',
      marginTop: 22
    }
  }, "Personalizing your visit"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.6)',
      marginTop: 5,
      letterSpacing: '-0.01em'
    }
  }, "Tuning La Petite Maison to your DNA\u2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '34px 28px 40px',
      marginTop: 'auto',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, PERSONALIZE_STEPS.map((s, i) => {
    const done = step > i;
    const active = step === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: done || active ? 1 : 0.4,
        transition: 'opacity 300ms'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 22,
        height: 22,
        borderRadius: 999,
        flex: 'none',
        display: 'grid',
        placeItems: 'center',
        background: done ? '#a855f7' : 'rgba(255,255,255,0.1)',
        boxShadow: active ? '0 0 0 4px rgba(168,85,247,0.25)' : 'none',
        transition: 'background 300ms, box-shadow 300ms'
      }
    }, done ? /*#__PURE__*/React.createElement(PalIcon, {
      name: "check",
      size: 12,
      color: "white",
      strokeWidth: 3
    }) : active ? /*#__PURE__*/React.createElement("span", {
      className: "spin-ring",
      style: {
        width: 11,
        height: 11,
        borderRadius: 999,
        border: '2px solid rgba(255,255,255,0.4)',
        borderTopColor: 'white',
        display: 'inline-block'
      }
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        width: 5,
        height: 5,
        borderRadius: 999,
        background: 'rgba(255,255,255,0.4)'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        color: 'white'
      }
    }, s.l)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.5)',
        letterSpacing: '-0.01em',
        flex: 'none'
      }
    }, s.d));
  })));
}
window.PalateScreen = PalateScreen;
window.PersonalizingScreen = PersonalizingScreen;
window.PalateConstellation = Constellation;
}).call(window);
