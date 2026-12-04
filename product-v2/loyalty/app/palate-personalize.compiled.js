/* compiled from app/palate-personalize.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* ─────────────────────────────────────────────────────────────────────────
 * Palate personalization — menu-side surfaces shown when the diner has
 * opted in: the "personalized" banner, the "For You" lane (top palate picks
 * with a reason on each), and the small "why" note appended to boosted rows.
 *
 * Consumes window.Palate (engine) + window.MENU. Used by MenuScreen.
 * ──────────────────────────────────────────────────────────────────────── */

const PPIcon = window.Icon;
const PPSparkle = window.qlubAI.Sparkle;
const PP_COSMIC = 'linear-gradient(155deg, #1c0639 0%, #0c0720 60%, #170430 100%)';

/* Banner shown at the top of a personalized menu — what changed + a way out. */
function PalateBanner({
  state,
  dispatch
}) {
  const {
    PALATE
  } = window.Palate;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      borderRadius: 18,
      background: PP_COSMIC,
      color: 'white',
      padding: '13px 14px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 12px 30px rgba(125,0,212,0.24), inset 0 0 0 1px rgba(255,255,255,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ai-glow",
    style: {
      position: 'absolute',
      inset: '-30% -20%',
      background: 'radial-gradient(circle at 28% 30%, rgba(168,85,247,0.5) 0%, transparent 55%)',
      filter: 'blur(22px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      flex: 'none',
      background: 'rgba(255,255,255,0.14)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(PPSparkle, {
    size: 16,
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, "Tuned to your DNA")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.7)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, "Re-ordered 64 dishes \xB7 surfaced 5 for you \xB7 from ", PALATE.visits, " visits")), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'setPersonalized',
      on: false
    }),
    style: {
      flex: 'none',
      border: '1px solid rgba(255,255,255,0.2)',
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'rgba(255,255,255,0.08)',
      color: 'white',
      borderRadius: 999,
      padding: '7px 12px',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Turn off")), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'palate'
    }),
    style: {
      position: 'relative',
      marginTop: 10,
      width: '100%',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'rgba(255,255,255,0.06)',
      color: '#e9d5ff',
      borderRadius: 12,
      padding: '9px',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(PPIcon, {
    name: "dna",
    size: 13,
    color: "#e9d5ff"
  }), " See what qlub knows about your taste", /*#__PURE__*/React.createElement(PPIcon, {
    name: "arrowRight",
    size: 12,
    color: "#e9d5ff",
    strokeWidth: 2.4
  })));
}

/* For You lane — top palate picks as a horizontal scroller, each with a why. */
function ForYouLane({
  state,
  dispatch
}) {
  const picks = React.useMemo(() => window.Palate.forYou(5), []);
  const {
    palateReason
  } = window.Palate;
  const Money = window.Money;
  if (!picks.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em'
    }
  }, "From your DNA"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 400,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
      marginTop: 4,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic'
    }
  }, "Picked for you")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      fontWeight: 600
    }
  }, picks.length, " picks")), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 12,
      overflowX: 'auto',
      overflowY: 'visible',
      scrollSnapType: 'x mandatory',
      marginLeft: -20,
      marginRight: -20,
      padding: '4px 20px 10px',
      scrollPaddingLeft: 20
    }
  }, picks.map(({
    item
  }, i) => {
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
        scrollSnapAlign: 'start',
        flex: 'none',
        width: 256,
        borderRadius: 20,
        overflow: 'hidden',
        background: 'white',
        cursor: 'pointer',
        position: 'relative',
        boxShadow: '0 6px 22px rgba(125,0,212,0.12), inset 0 0 0 1px rgba(125,0,212,0.10)',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        height: 120,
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
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(20,8,34,0.1) 0%, transparent 40%, rgba(20,8,34,0.35) 100%)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 10,
        left: 10,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: '5px 10px',
        borderRadius: 999,
        background: 'rgba(20,8,34,0.78)',
        backdropFilter: 'blur(8px)',
        color: 'white',
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.02em'
      }
    }, /*#__PURE__*/React.createElement(PPSparkle, {
      size: 10,
      color: "#c084fc"
    }), " #", i + 1, " for you")), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '11px 13px 13px',
        display: 'flex',
        flexDirection: 'column',
        gap: 7,
        flex: 1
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
        lineHeight: 1.2
      }
    }, item.name), /*#__PURE__*/React.createElement(Money, {
      amount: item.price,
      size: "sm"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 5,
        marginTop: 1
      }
    }, /*#__PURE__*/React.createElement(PPIcon, {
      name: "dna",
      size: 11,
      color: "var(--accent)",
      strokeWidth: 2,
      style: {
        marginTop: 3,
        flex: 'none'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontSize: 12.5,
        color: 'var(--accent)',
        fontFamily: '"Instrument Serif", Georgia, serif',
        fontStyle: 'italic',
        lineHeight: 1.3,
        letterSpacing: '-0.01em'
      }
    }, palateReason(item))), !inCart ? /*#__PURE__*/React.createElement("button", {
      onClick: e => {
        e.stopPropagation();
        dispatch({
          type: 'add',
          item
        });
      },
      style: {
        marginTop: 'auto',
        height: 36,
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
        letterSpacing: '-0.01em'
      }
    }, /*#__PURE__*/React.createElement(PPIcon, {
      name: "plus",
      size: 13,
      color: "white",
      strokeWidth: 2.4
    }), " Add To Order") : /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'auto',
        height: 36,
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
    }, /*#__PURE__*/React.createElement(PPIcon, {
      name: "check",
      size: 13,
      color: "white",
      strokeWidth: 2.4
    }), " In Your Order \xB7 ", inCart.qty, "\xD7")));
  })));
}

/* Small, subtle "why" cue appended inside a boosted MenuRow when personalized. */
function PalateWhyNote({
  item
}) {
  const {
    palateReasonTag
  } = window.Palate;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(PPIcon, {
    name: "dna",
    size: 10,
    color: "var(--accent)",
    strokeWidth: 2.2
  }), palateReasonTag(item));
}
window.PalateBanner = PalateBanner;
window.ForYouLane = ForYouLane;
window.PalateWhyNote = PalateWhyNote;
}).call(window);
