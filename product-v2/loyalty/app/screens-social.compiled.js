/* compiled from app/screens-social.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Google-Maps content surfaces:
 *   - Brand primitives: GoogleG, GoogleStars, GoogleRatingBar
 *   - Photo strip with 3 layouts (scroll / stack / grid)
 *   - Per-dish social module in TWO directions:
 *       SocialModuleQuiet  — calm, numerate, qlub's voice
 *       SocialModuleRich   — diner-magazine, photo-first
 *     Both are collapsible drop-downs so they don't dominate the dish page.
 *   - RestaurantOverviewScreen — full screen, Google-enriched
 *   - MiniRatingChip — small "⭐ 4.7" pill for menu cards (tweakable visibility)
 *   - TweaksCtx — React context that App provides; consumers read it for
 *                 photoLayout / snippetCount / direction / showOnCards.
 */

// Shared icon component from icons.jsx
const Icon$s = window.Icon;

/* TweaksCtx — App is the producer, screens are consumers. */
window.TweaksCtx = window.TweaksCtx || React.createContext({
  direction: 'rich',
  photoLayout: 'scroll',
  snippetCount: 2,
  showOnCards: true
});

/* ─────────────────────────── Google brand primitives ─────────────────────── */

function GoogleG({
  size = 14
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 18 18",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.49h4.84c-.21 1.12-.84 2.07-1.79 2.71v2.26h2.9c1.7-1.56 2.69-3.87 2.69-6.62z",
    fill: "#4285F4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 18c2.43 0 4.46-.81 5.95-2.18l-2.9-2.26c-.81.54-1.83.86-3.05.86-2.34 0-4.33-1.58-5.04-3.71H1v2.33C2.49 15.98 5.48 18 9 18z",
    fill: "#34A853"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H1A8.97 8.97 0 0 0 0 9c0 1.45.35 2.82.96 4.04l3-2.33z",
    fill: "#FBBC05"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0 5.48 0 2.49 2.02 1 4.96l3 2.33C4.71 5.16 6.7 3.58 9 3.58z",
    fill: "#EA4335"
  }));
}
function StarShape({
  size = 12,
  color = '#F9AB00'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 12 12",
    "aria-hidden": "true",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 .8l1.55 3.42 3.7.41-2.76 2.55.81 3.7L6 9.05 2.7 10.88l.81-3.7L.76 4.63l3.7-.41z",
    fill: color
  }));
}

// 5 stars with partial fill on the fractional star.
function GoogleStars({
  rating,
  size = 12,
  dim = 'rgba(0,0,0,0.14)'
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 1
    }
  }, [0, 1, 2, 3, 4].map(i => {
    const pct = Math.max(0, Math.min(1, rating - i));
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        position: 'relative',
        width: size,
        height: size,
        display: 'inline-block',
        lineHeight: 0
      }
    }, /*#__PURE__*/React.createElement(StarShape, {
      size: size,
      color: dim
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: `${pct * 100}%`,
        height: '100%',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement(StarShape, {
      size: size,
      color: "#F9AB00"
    })));
  }));
}

// Distribution bars (5 → 1 stars). Compact, GMaps-style.
function GoogleRatingBar({
  distribution
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4
    }
  }, distribution.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.stars,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      width: 8
    }
  }, d.stars), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 6,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.06)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: `${d.pct}%`,
      height: '100%',
      background: '#F9AB00',
      borderRadius: 999
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 600,
      color: 'var(--text-tertiary)',
      minWidth: 22,
      textAlign: 'right'
    }
  }, d.pct, "%"))));
}

// Compact GMaps source attribution.
function GoogleAttribution({
  size = 10,
  dim = false
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: size,
      color: dim ? 'rgba(255,255,255,0.55)' : 'var(--text-tertiary)',
      letterSpacing: '0.02em',
      fontWeight: 600
    }
  }, "from ", /*#__PURE__*/React.createElement(GoogleG, {
    size: size + 2
  }), " Google");
}

/* ─────────────────────────── Photo strip (3 layouts) ─────────────────────── */

function PhotoStrip({
  photos,
  count,
  layout = 'scroll',
  onMore
}) {
  if (!photos || !photos.length) return null;
  if (layout === 'stack') {
    // Overlapping mini-thumbs (avatar stack) + "+N photos" label
    const shown = photos.slice(0, 4);
    return /*#__PURE__*/React.createElement("button", {
      onClick: onMore,
      style: {
        background: 'transparent',
        border: 0,
        cursor: onMore ? 'pointer' : 'default',
        padding: 0,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        fontFamily: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex'
      }
    }, shown.map((p, i) => /*#__PURE__*/React.createElement("img", {
      key: i,
      src: p,
      alt: "",
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        objectFit: 'cover',
        border: '2px solid white',
        marginLeft: i ? -10 : 0,
        boxShadow: '0 1px 4px rgba(0,0,0,0.10)'
      }
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--text-strong)',
        letterSpacing: '-0.01em'
      }
    }, count, " diner photos ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--text-tertiary)'
      }
    }, "\u2192")));
  }
  if (layout === 'grid') {
    const shown = photos.slice(0, 3);
    const remain = Math.max(0, count - shown.length);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr 1fr',
        gap: 6
      }
    }, shown.map((p, i) => {
      const isLast = i === shown.length - 1 && remain > 0;
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        onClick: onMore,
        style: {
          position: 'relative',
          aspectRatio: '1 / 1',
          borderRadius: 10,
          overflow: 'hidden',
          border: 0,
          padding: 0,
          cursor: onMore ? 'pointer' : 'default',
          background: 'rgba(0,0,0,0.06)'
        }
      }, /*#__PURE__*/React.createElement("img", {
        src: p,
        alt: "",
        style: {
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block'
        }
      }), isLast && /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          display: 'grid',
          placeItems: 'center',
          background: 'rgba(0,0,0,0.50)',
          color: 'white',
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: '-0.02em'
        }
      }, "+", remain));
    }));
  }

  // scroll (default)
  const shown = photos.slice(0, 5);
  const remain = Math.max(0, count - shown.length);
  return /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      paddingBottom: 2,
      margin: '0 -2px',
      padding: '0 2px 2px'
    }
  }, shown.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: onMore,
    style: {
      flex: 'none',
      width: 64,
      height: 64,
      borderRadius: 10,
      overflow: 'hidden',
      border: 0,
      padding: 0,
      cursor: onMore ? 'pointer' : 'default',
      background: 'rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }))), remain > 0 && /*#__PURE__*/React.createElement("button", {
    onClick: onMore,
    style: {
      flex: 'none',
      width: 64,
      height: 64,
      borderRadius: 10,
      border: '1px dashed var(--line-400)',
      background: 'var(--surface-app)',
      color: 'var(--text-strong)',
      cursor: onMore ? 'pointer' : 'default',
      fontFamily: 'inherit',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "+", remain));
}

/* ─────────────────────────── Review primitives ─────────────────────────── */

function ReviewQuoteTight({
  review
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      flex: 'none',
      background: review.color,
      color: 'white',
      display: 'grid',
      placeItems: 'center',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, review.initial), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, review.author), /*#__PURE__*/React.createElement(GoogleStars, {
    rating: review.rating,
    size: 9
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, "\xB7 ", review.date)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-primary)',
      marginTop: 4,
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, "\u201C", review.snippet, "\u201D")));
}
function ReviewQuoteFull({
  review
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 14,
      padding: '12px 14px',
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 999,
      flex: 'none',
      background: review.color,
      color: 'white',
      display: 'grid',
      placeItems: 'center',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, review.initial), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, review.author), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(GoogleStars, {
    rating: review.rating,
    size: 10
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)'
    }
  }, "\xB7 ", review.date)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-primary)',
      marginTop: 8,
      lineHeight: 1.55,
      letterSpacing: '-0.01em'
    }
  }, "\u201C", review.snippet, "\u201D"), review.photos && review.photos.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 10
    }
  }, review.photos.map((p, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: p,
    alt: "",
    style: {
      width: 56,
      height: 56,
      borderRadius: 8,
      objectFit: 'cover'
    }
  }))));
}

/* ─────────────────────────── Mini chip for menu cards ─────────────────────── */

function MiniRatingChip({
  itemId
}) {
  const g = window.GOOGLE_DISH && window.GOOGLE_DISH[itemId];
  if (!g) return null;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-strong)',
      background: 'white',
      padding: '3px 8px 3px 6px',
      borderRadius: 999,
      border: '1px solid var(--line-200)',
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 10
  }), /*#__PURE__*/React.createElement(StarShape, {
    size: 9,
    color: "#F9AB00"
  }), g.rating, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)',
      fontWeight: 600
    }
  }, "\xB7 ", g.mentions));
}

/* ─────────────────────────── Social Module: direction A (Quiet) ─────────── */
/* Calm, numerate, matches qlub's voice. Collapsed by default.
 * Header: G + rating + "{N} reviews mention this" + chevron
 * Open: 1 horizontal photo strip (layout per tweak) + N snippet(s) + link.
 */
function SocialModuleQuiet({
  item,
  dispatch
}) {
  const t = React.useContext(window.TweaksCtx);
  const g = window.GOOGLE_DISH[item.id];
  const [open, setOpen] = React.useState(false);
  if (!g) return null;
  const snippets = g.reviews.slice(0, t.snippetCount);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 18,
      boxShadow: '0 2px 14px rgba(0,0,0,0.04)',
      border: '1px solid var(--line-200)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    "aria-expanded": open,
    style: {
      width: '100%',
      textAlign: 'left',
      background: 'transparent',
      border: 0,
      padding: '12px 14px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 10,
      background: 'white',
      border: '1px solid var(--line-200)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 16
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
  }, /*#__PURE__*/React.createElement(GoogleStars, {
    rating: g.rating,
    size: 11
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, g.rating.toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, "\xB7 ", g.mentions, " reviews mention this")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, "What diners say \xB7 from Google")), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--surface-app)',
      display: 'grid',
      placeItems: 'center',
      transition: 'transform 200ms ease',
      transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: "chevronDown",
    size: 13,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 14px 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(PhotoStrip, {
    photos: g.photos,
    count: g.photoCount,
    layout: t.photoLayout,
    onMore: () => dispatch && dispatch({
      type: 'goto',
      screen: 'restaurant'
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, snippets.map((r, i) => /*#__PURE__*/React.createElement(ReviewQuoteTight, {
    key: i,
    review: r
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch && dispatch({
      type: 'goto',
      screen: 'restaurant'
    }),
    style: {
      alignSelf: 'flex-start',
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: 0
    }
  }, "View all ", g.mentions, " reviews ", /*#__PURE__*/React.createElement(Icon$s, {
    name: "arrowRight",
    size: 11,
    color: "var(--accent)",
    strokeWidth: 2.4
  }))));
}

/* ─────────────────────────── Social Module: direction B (Rich) ─────────── */
/* Photo-first, branded. Distribution bars, photo grid, full review cards. */
function SocialModuleRich({
  item,
  dispatch
}) {
  const t = React.useContext(window.TweaksCtx);
  const g = window.GOOGLE_DISH[item.id];
  const [open, setOpen] = React.useState(false);
  if (!g) return null;

  // Per-dish distribution (heuristic from the avg)
  const dist = [{
    stars: 5,
    pct: Math.round((g.rating - 4) * 90 + 5)
  }, {
    stars: 4,
    pct: Math.max(8, 80 - Math.round((g.rating - 4) * 70))
  }, {
    stars: 3,
    pct: 6
  }, {
    stars: 2,
    pct: 2
  }, {
    stars: 1,
    pct: 1
  }];
  // normalise
  const sum = dist.reduce((a, d) => a + d.pct, 0);
  dist.forEach(d => d.pct = Math.round(d.pct * 100 / sum));
  const snippets = g.reviews.slice(0, t.snippetCount);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 18,
      boxShadow: '0 4px 18px rgba(0,0,0,0.05)',
      border: '1px solid var(--line-200)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    "aria-expanded": open,
    style: {
      width: '100%',
      textAlign: 'left',
      background: 'transparent',
      border: 0,
      padding: '14px 16px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 12,
      background: 'linear-gradient(135deg, #FEF7E0 0%, #FFFFFF 100%)',
      border: '1px solid var(--line-200)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(GoogleG, {
    size: 20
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
  }, "Diner photos & reviews"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, g.rating.toFixed(1)), /*#__PURE__*/React.createElement(GoogleStars, {
    rating: g.rating,
    size: 11
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-tertiary)'
    }
  }, "\xB7 ", g.mentions, " mention this dish"))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--surface-app)',
      display: 'grid',
      placeItems: 'center',
      transition: 'transform 200ms ease',
      transform: open ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: "chevronDown",
    size: 14,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      padding: '12px 14px',
      borderRadius: 14,
      background: 'var(--surface-app)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 28,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1
    }
  }, g.rating.toFixed(1)), /*#__PURE__*/React.createElement(GoogleStars, {
    rating: g.rating,
    size: 10
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'var(--text-tertiary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, g.mentions, " reviews")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(GoogleRatingBar, {
    distribution: dist
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-strong)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, "Diner photos"), /*#__PURE__*/React.createElement(GoogleAttribution, {
    size: 9
  })), /*#__PURE__*/React.createElement(PhotoStrip, {
    photos: g.photos,
    count: g.photoCount,
    layout: t.photoLayout,
    onMore: () => dispatch && dispatch({
      type: 'goto',
      screen: 'restaurant'
    })
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-strong)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, "What diners say"), snippets.map((r, i) => /*#__PURE__*/React.createElement(ReviewQuoteFull, {
    key: i,
    review: r
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch && dispatch({
      type: 'goto',
      screen: 'restaurant'
    }),
    style: {
      alignSelf: 'flex-start',
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      padding: 0
    }
  }, "See all ", g.mentions, " reviews ", /*#__PURE__*/React.createElement(Icon$s, {
    name: "arrowRight",
    size: 12,
    color: "var(--accent)",
    strokeWidth: 2.4
  }))));
}

/* ─────────────────────────── Unified entry — switches by tweak ─────────── */

function GoogleSocialModule({
  item,
  dispatch
}) {
  const t = React.useContext(window.TweaksCtx);
  if (t.menuLayout !== 'classic') return null; // simplified: Google Maps content removed from the dish page
  return t.direction === 'quiet' ? /*#__PURE__*/React.createElement(SocialModuleQuiet, {
    item: item,
    dispatch: dispatch
  }) : /*#__PURE__*/React.createElement(SocialModuleRich, {
    item: item,
    dispatch: dispatch
  });
}

/* ─────────────────────────── Restaurant Overview Screen ─────────────────── */

function RestaurantOverviewScreen({
  state,
  dispatch
}) {
  const rg = window.RESTAURANT_GOOGLE;
  const simplified = (React.useContext(window.TweaksCtx) || {}).menuLayout !== 'classic';
  const [heroIdx, setHeroIdx] = React.useState(0);
  const [saved, setSaved] = React.useState(false);
  const [lang, setLang] = React.useState('EN');
  const [langOpen, setLangOpen] = React.useState(false);
  const LANG_OPTS = [{ code: 'EN', label: 'English' }, { code: 'AR', label: 'العربية' }, { code: 'FR', label: 'Français' }, { code: 'ES', label: 'Español' }, { code: 'ZH', label: '中文' }];
  const [tab, setTab] = React.useState('overview'); // overview | photos | reviews
  const [primary, setPrimary] = React.useState('menus');

  const back = () => dispatch({
    type: 'goto',
    screen: state.prev || 'menu'
  });
  React.useEffect(() => {
    const n = (rg.photos || []).slice(0, 5).length;
    if (n <= 1) return;
    const t = setInterval(() => setHeroIdx(i => (i + 1) % n), 4200);
    return () => clearInterval(t);
  }, [rg.photos]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 100
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 360,
      background: '#000'
    }
  }, /*#__PURE__*/React.createElement("img", {
    key: heroIdx,
    className: "lp-fade",
    src: rg.photos[heroIdx],
    alt: "",
    style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.92) 100%)' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', top: 54, left: 16, right: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }
  }, state.prev ? /*#__PURE__*/React.createElement("button", {
    onClick: back,
    style: { width: 38, height: 38, borderRadius: 999, border: '1px solid rgba(255,255,255,0.16)', cursor: 'pointer', fontFamily: 'inherit', background: 'rgba(12,10,12,0.42)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', display: 'grid', placeItems: 'center' },
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon$s, { name: "chevronLeft", size: 18, color: "white", strokeWidth: 2.4 })) : /*#__PURE__*/React.createElement("div", { style: { width: 38, height: 38 } }), /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', gap: 8 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { position: 'relative' }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setLangOpen(o => !o),
    style: { ...iconBtnGlass, width: 'auto', padding: '0 12px', gap: 6, display: 'inline-flex', alignItems: 'center' },
    "aria-label": "Language",
    "aria-expanded": langOpen
  }, /*#__PURE__*/React.createElement(Icon$s, { name: "globe", size: 16, color: "white", strokeWidth: 1.9 }), /*#__PURE__*/React.createElement("span", {
    style: { fontSize: 12.5, fontWeight: 700, letterSpacing: '0.02em', color: 'white' }
  }, lang)), langOpen && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    onClick: () => setLangOpen(false),
    style: { position: 'fixed', inset: 0, zIndex: 40 }
  }), /*#__PURE__*/React.createElement("div", {
    className: "lp-fade",
    style: { position: 'absolute', top: 46, left: 0, zIndex: 41, background: 'white', borderRadius: 14, padding: 6, minWidth: 168, boxShadow: '0 12px 34px rgba(0,0,0,0.22)', border: '1px solid var(--line-200)' }
  }, LANG_OPTS.map(L => /*#__PURE__*/React.createElement("button", {
    key: L.code,
    onClick: () => { setLang(L.code); setLangOpen(false); if (window.qlubToast) window.qlubToast(`Language · ${L.label}`, 'globe'); },
    style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, width: '100%', height: 38, padding: '0 12px', borderRadius: 10, border: 0, cursor: 'pointer', fontFamily: 'inherit', background: lang === L.code ? 'var(--accent-soft, rgba(125,0,212,0.08))' : 'transparent', color: lang === L.code ? 'var(--accent)' : 'var(--text-strong)', fontSize: 13.5, fontWeight: lang === L.code ? 700 : 500, letterSpacing: '-0.01em', textAlign: 'left' }
  }, /*#__PURE__*/React.createElement("span", null, L.label), lang === L.code && /*#__PURE__*/React.createElement(Icon$s, { name: "check", size: 15, color: "var(--accent)", strokeWidth: 2.4 })))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.qlubShare ? window.qlubShare(window.RESTAURANT) : window.qlubToast('Link copied to clipboard', 'check'),
    style: iconBtnGlass,
    "aria-label": "Share restaurant"
  }, /*#__PURE__*/React.createElement(Icon$s, { name: "share", size: 17, color: "white", style: { transform: 'translateY(-0.5px)' }, strokeWidth: 2 })))), /*#__PURE__*/React.createElement("div", {
    className: "lp-rise",
    style: { position: 'absolute', left: 22, right: 22, bottom: 44 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { width: 56, height: 56, borderRadius: 16, marginBottom: 14, background: '#fff', boxShadow: '0 8px 20px rgba(0,0,0,0.35)', display: 'grid', placeItems: 'center' }
  }, /*#__PURE__*/React.createElement("span", {
    style: { fontSize: 18, fontWeight: 700, color: 'var(--accent)', letterSpacing: '-0.02em' }
  }, window.RESTAURANT.mark)), /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }
  }, /*#__PURE__*/React.createElement("h1", {
    style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 32, fontWeight: 400, color: '#fff', letterSpacing: '-0.01em', margin: 0, lineHeight: 0.95, textShadow: '0 2px 28px rgba(0,0,0,0.45)' }
  }, window.RESTAURANT.name), /*#__PURE__*/React.createElement("span", {
    style: { fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: '-0.01em', padding: '5px 10px', borderRadius: 999, background: 'rgba(12,10,12,0.42)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.22)' }
  }, "Table ", window.RESTAURANT.table || '12')), /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 14, flexWrap: 'wrap' }
  }, /*#__PURE__*/React.createElement("span", {
    style: { display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 999, background: 'rgba(12,10,12,0.42)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.16)' }
  }, /*#__PURE__*/React.createElement(GoogleG, { size: 12 }), /*#__PURE__*/React.createElement("b", {
    style: { fontSize: 12.5, fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }
  }, rg.rating), /*#__PURE__*/React.createElement(GoogleStars, { rating: rg.rating, size: 10 })), window.DiningChip && /*#__PURE__*/React.createElement(window.DiningChip, { dining: state.dining, dispatch: dispatch, variant: 'onDark' })), /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 12, color: 'rgba(255,255,255,0.82)', letterSpacing: '-0.01em', fontWeight: 500, marginTop: 8 }
  }, "Open ", rg.hours && rg.hours.opens, " – ", rg.hours && rg.hours.closes)), /*#__PURE__*/React.createElement("div", {
    style: { position: 'absolute', bottom: 30, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 4 }
  }, rg.photos.slice(0, 5).map((_, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setHeroIdx(i),
    "aria-label": `Photo ${i + 1}`,
    style: { width: i === heroIdx ? 18 : 6, height: 6, borderRadius: 999, border: 0, padding: 0, cursor: 'pointer', background: i === heroIdx ? 'white' : 'rgba(255,255,255,0.5)', transition: 'all 200ms' }
  })))), /*#__PURE__*/React.createElement("div", {
    style: { position: 'relative', marginTop: -20, borderRadius: '24px 24px 0 0', background: 'var(--surface-app)', paddingTop: 6 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { width: 38, height: 4, borderRadius: 999, background: 'var(--line-300)', margin: '10px auto 2px' }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: 4,
      background: 'white',
      borderRadius: 999,
      border: '1px solid var(--line-200)'
    }
  }, [{
    id: 'menus',
    l: 'Menus'
  }, {
    id: 'overview',
    l: 'About'
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.id,
    onClick: () => setPrimary(o.id),
    style: {
      flex: 1,
      height: 36,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      borderRadius: 999,
      background: primary === o.id ? 'var(--ink-800)' : 'transparent',
      color: primary === o.id ? 'white' : 'var(--text-strong)',
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, o.l)))), primary === 'menus' && /*#__PURE__*/React.createElement("div", {
    className: "lp-fade"
  }, /*#__PURE__*/React.createElement(MenusTab, {
    dispatch: dispatch,
    state: state
  })), primary === 'overview' && /*#__PURE__*/React.createElement("div", {
    className: "lp-fade"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      padding: 4,
      background: 'white',
      borderRadius: 999,
      border: '1px solid var(--line-200)'
    }
  }, [{
    id: 'overview',
    l: 'Overview'
  }, {
    id: 'photos',
    l: `Photos · ${rg.photoCount.toLocaleString()}`
  }, {
    id: 'reviews',
    l: `Reviews · ${rg.reviewCount.toLocaleString()}`
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.id,
    onClick: () => setTab(o.id),
    style: {
      flex: 1,
      height: 32,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      borderRadius: 999,
      background: tab === o.id ? 'var(--ink-800)' : 'transparent',
      color: tab === o.id ? 'white' : 'var(--text-strong)',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, o.l)))), tab === 'overview' && /*#__PURE__*/React.createElement(OverviewTab, {
    rg: rg,
    onJump: setTab,
    simplified: simplified
  }), tab === 'photos' && /*#__PURE__*/React.createElement(PhotosTab, {
    rg: rg
  }), tab === 'reviews' && /*#__PURE__*/React.createElement(ReviewsTab, {
    rg: rg
  })));
}
/* Rendered 3D gold coin — beveled rim, milled edge, embossed wheat sprig. */
function Coin3D({ size = 110 }) {
  const h = React.createElement;
  const S = 'http://www.w3.org/2000/svg';
  const grain = (x, y, rot) => h('ellipse', { cx: 0, cy: 0, rx: 3.1, ry: 6, fill: '#f6dc95', stroke: 'rgba(120,74,10,0.45)', strokeWidth: 0.8, transform: `translate(${x} ${y}) rotate(${rot})` });
  return h('svg', { width: size, height: Math.round(size * 1.12), viewBox: '0 0 120 134', fill: 'none', xmlns: S, style: { display: 'block', filter: 'drop-shadow(0 14px 18px rgba(45,25,0,0.5))' } },
    h('defs', null,
      h('radialGradient', { id: 'hcFace', cx: '0.36', cy: '0.28', r: '0.85' },
        h('stop', { offset: '0', stopColor: '#fff6d8' }),
        h('stop', { offset: '0.42', stopColor: '#f0c265' }),
        h('stop', { offset: '0.78', stopColor: '#c98a2c' }),
        h('stop', { offset: '1', stopColor: '#9a6717' })
      ),
      h('linearGradient', { id: 'hcEdge', x1: '0', y1: '0', x2: '0', y2: '1' },
        h('stop', { offset: '0', stopColor: '#996113' }),
        h('stop', { offset: '1', stopColor: '#4d2f06' })
      ),
      h('linearGradient', { id: 'hcRim', x1: '0', y1: '0', x2: '0', y2: '1' },
        h('stop', { offset: '0', stopColor: 'rgba(255,247,216,0.95)' }),
        h('stop', { offset: '1', stopColor: 'rgba(120,74,10,0.55)' })
      )
    ),
    /* thickness / side */
    h('circle', { cx: 60, cy: 70, r: 52, fill: 'url(#hcEdge)' }),
    /* top face */
    h('circle', { cx: 60, cy: 58, r: 52, fill: 'url(#hcFace)' }),
    h('circle', { cx: 60, cy: 58, r: 52, stroke: 'url(#hcRim)', strokeWidth: 3 }),
    /* milled edge */
    h('circle', { cx: 60, cy: 58, r: 45.5, stroke: 'rgba(120,75,10,0.5)', strokeWidth: 2.4, strokeDasharray: '1.4 3.1' }),
    /* engraved inner ring */
    h('circle', { cx: 60, cy: 57.4, r: 34, stroke: 'rgba(255,242,205,0.6)', strokeWidth: 1.6 }),
    h('circle', { cx: 60, cy: 58.6, r: 34, stroke: 'rgba(120,75,10,0.35)', strokeWidth: 1.4 }),
    /* embossed wheat sprig */
    h('path', { d: 'M60 76 L60 42', stroke: '#e7bf6e', strokeWidth: 2.6, strokeLinecap: 'round' }),
    h('path', { d: 'M60 76 L60 42', stroke: 'rgba(120,74,10,0.4)', strokeWidth: 1, strokeLinecap: 'round' }),
    grain(60, 40, 0),
    grain(54.5, 49, -34), grain(55.5, 57, -32), grain(56.5, 65, -30),
    grain(65.5, 49, 34), grain(64.5, 57, 32), grain(63.5, 65, 30),
    /* specular sheen */
    h('ellipse', { cx: 44, cy: 38, rx: 20, ry: 11, fill: 'rgba(255,255,255,0.4)', transform: 'rotate(-24 44 38)' })
  );
}
window.Coin3D = Coin3D;

function PromoBanners({ state, dispatch }) {
  const h = React.createElement;
  const toast = (m, i) => window.qlubToast && window.qlubToast(m, i);
  const openPlus = () => window.qlubJoinPlus ? window.qlubJoinPlus({ state: state || { loggedIn: false }, dispatch: dispatch || (() => {}), subtotal: (state && state.cart ? state.cart.reduce((a, c) => a + c.qty * c.price, 0) : 0) }) : toast('qlub+ membership', 'award');
  const openCoins = () => window.qlubHarvestConsent ? window.qlubHarvestConsent({ dispatch: dispatch || (() => {}), coins: 10 }) : toast('Harvest Coins', 'sparkles');
  const scrollerRef = React.useRef(null);
  const [active, setActive] = React.useState(0);
  const onScroll = React.useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    const kids = el.children;
    let best = 0, bestD = Infinity;
    for (let i = 0; i < kids.length; i++) {
      const c = kids[i].offsetLeft + kids[i].offsetWidth / 2;
      const d = Math.abs(c - mid);
      if (d < bestD) { bestD = d; best = i; }
    }
    setActive(best);
  }, []);
  const drag = React.useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  const onPointerDown = React.useCallback((e) => {
    const el = scrollerRef.current;
    if (!el || (e.pointerType === 'touch')) return;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
    el.style.scrollSnapType = 'none';
    try { el.setPointerCapture(e.pointerId); } catch (_) {}
  }, []);
  const onPointerMove = React.useCallback((e) => {
    const el = scrollerRef.current, d = drag.current;
    if (!el || !d.down) return;
    const dx = e.clientX - d.startX;
    if (Math.abs(dx) > 4) d.moved = true;
    el.scrollLeft = d.startLeft - dx;
  }, []);
  const endDrag = React.useCallback((e) => {
    const el = scrollerRef.current, d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (el) {
      el.style.scrollSnapType = 'x mandatory';
      try { el.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    // keep the "moved" flag briefly so the trailing click is suppressed
    setTimeout(() => { drag.current.moved = false; }, 0);
  }, []);
  const onClickCapture = React.useCallback((e) => {
    if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); }
  }, []);
  const scroller = {
    display: 'flex', gap: 0, overflowX: 'auto', scrollSnapType: 'x mandatory',
    margin: '0 -20px 4px', padding: '0 20px 12px', scrollPaddingLeft: 20,
    WebkitOverflowScrolling: 'touch', cursor: 'grab', userSelect: 'none', touchAction: 'pan-x'
  };
  const card = (i) => ({
    flex: '0 0 86%', scrollSnapAlign: 'center', position: 'relative', height: 128,
    borderRadius: 18, overflow: 'hidden', cursor: 'pointer',
    transform: active === i ? 'scale(1)' : 'scale(0.9)',
    opacity: active === i ? 1 : 0.72,
    transformOrigin: 'center center',
    transition: 'transform 380ms cubic-bezier(.2,.7,.2,1), opacity 380ms cubic-bezier(.2,.7,.2,1), box-shadow 380ms ease',
    boxShadow: active === i ? '0 10px 26px -10px rgba(30,20,50,0.4)' : '0 4px 12px -8px rgba(30,20,50,0.24)'
  });
  const pad = { position: 'relative', padding: '14px 16px', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' };
  const pillBtn = (bg, color) => ({
    display: 'inline-flex', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    padding: '8px 14px', borderRadius: 999, border: 0, cursor: 'pointer',
    fontFamily: 'inherit', fontSize: 12, fontWeight: 700, letterSpacing: '-0.01em',
    background: bg, color
  });
  return h('div', { className: 'hide-scrollbar', ref: scrollerRef, onScroll: onScroll, onPointerDown: onPointerDown, onPointerMove: onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag, onClickCapture: onClickCapture, style: scroller },
    /* Featured — qlub+ membership */
    h('div', { style: { ...card(0), background: 'linear-gradient(150deg,#1a0533 0%,#0d0820 55%,#160428 100%)' }, onClick: openPlus },
      h('div', { style: { position: 'absolute', top: 0, right: 0, width: 190, height: 190, pointerEvents: 'none', background: 'radial-gradient(circle at 72% 26%, rgba(125,0,212,0.55) 0%, transparent 60%)', filter: 'blur(18px)' } }),
      window.PlusMarkMarkup && h('div', { 'aria-hidden': 'true', style: { position: 'absolute', right: -28, top: '50%', transform: 'translateY(-50%)', width: 150, height: 150, color: '#fff', opacity: 0.12, pointerEvents: 'none', lineHeight: 0 }, dangerouslySetInnerHTML: { __html: window.PlusMarkMarkup } }),
      h('div', { style: pad },
        window.PlusWordmark ? h(window.PlusWordmark, { size: 17, color: '#fff' }) : h('div', { style: { alignSelf: 'flex-start', color: '#C6A0FF', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' } }, 'qlub+ Membership'),
        h('div', { style: { color: '#fff', fontSize: 15, fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.02em', maxWidth: '62%' } }, 'Up to 40% off your bill'),
        h('button', { style: pillBtn('#fff', '#2a0a45'), onClick: (e) => { e.stopPropagation(); openPlus(); } }, 'Join qlub+')
      )
    ),
    /* Featured — Harvest Coins (La Petite Maison's local loyalty) — bento style */
    h('div', { style: { ...card(1), background: 'radial-gradient(125% 130% at 14% 2%, #6d5120 0%, #402f0f 52%, #221703 100%)' }, onClick: openCoins },
      /* inner highlight border for the material/bento look */
      h('div', { 'aria-hidden': 'true', style: { position: 'absolute', inset: 0, borderRadius: 18, border: '1px solid rgba(255,238,196,0.12)', boxShadow: 'inset 0 1px 0 rgba(255,246,220,0.16)', pointerEvents: 'none' } }),
      /* warm ambient glow behind the coin */
      h('div', { style: { position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', width: 200, height: 200, pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, rgba(240,190,90,0.5) 0%, transparent 62%)', filter: 'blur(16px)' } }),
      /* the 3D coin */
      h('div', { style: { position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' } }, h(Coin3D, { size: 112 })),
      h('div', { style: pad },
        h('div', { style: { maxWidth: '58%' } },
          h('div', { style: { color: '#fff', fontSize: 20, fontWeight: 800, lineHeight: 1.06, letterSpacing: '-0.02em' } }, 'Earn Harvest Coins'),
          h('div', { style: { marginTop: 5, color: 'rgba(245,213,146,0.9)', fontSize: 11.5, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.25 } }, 'Rewards on every bill')
        ),
        h('button', { style: pillBtn('#fff', '#5a431c'), onClick: (e) => { e.stopPropagation(); openCoins(); } }, 'Join now')
      )
    ),
    /* Dish of the Week — Wagyu Steak */
    h('div', { style: { ...card(2), background: 'linear-gradient(135deg,#2b1512 0%,#4a201a 55%,#6e2f22 100%)' }, onClick: () => toast('Wagyu Steak — Dish of the Week', 'sparkles') },
      h('img', { src: 'https://images.unsplash.com/photo-1558030006-450675393462?w=320&h=320&fit=crop&auto=format&q=80', alt: '', loading: 'lazy', style: { position: 'absolute', right: 0, top: 0, height: '100%', width: '46%', objectFit: 'cover', opacity: 0.98, WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 52%)', maskImage: 'linear-gradient(90deg,transparent,#000 52%)' } }),
      h('div', { style: pad },
        h('div', { style: { alignSelf: 'flex-start', color: '#F5C97B', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' } }, 'Dish of the Week'),
        h('div', { style: { color: '#fff', fontSize: 20, fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.02em', maxWidth: '58%' } }, 'Wagyu Steak'),
        h('button', { style: pillBtn('#fff', '#4a201a'), onClick: (e) => { e.stopPropagation(); toast('Wagyu Steak — Dish of the Week', 'sparkles'); } }, 'View Dish')
      )
    )
  );
}
function MenusTab({
  dispatch,
  state
}) {
  const tweaks = React.useContext(window.TweaksCtx) || {};
  const IMG = 'https://images.unsplash.com/';
  const [expandedMenu, setExpandedMenu] = React.useState(null);
  const menus = [{
    name: 'All-Day Menu',
    sub: 'Brunch through late — the full à la carte.',
    full: 'Brunch through late — the full à la carte. Start with wood-fired sourdough and burrata, move into charcoal-grilled mains and slow-braised classics, and round it off with seasonal sides built for sharing. Kitchen runs continuously from open to close, so it\u2019s the same menu whether you\u2019re in for a working lunch or settling in for the evening.',
    count: '86 dishes · Now',
    img: IMG + 'photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80'
  }, {
    name: 'Dinner Menu',
    sub: 'Seasonal mains & wood-fired plates.',
    count: 'From 5:00 PM',
    img: IMG + 'photo-1544025162-d76694265947?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80'
  }, {
    name: 'Weekend Brunch Menu',
    sub: 'Eggs, pastries & spritz till 3pm.',
    count: 'Sat–Sun',
    img: IMG + 'photo-1414235077428-338989a2e8c0?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80'
  }, {
    name: 'Drinks & Cocktails Menu',
    sub: 'Natural wine, cocktails & zero-proof.',
    count: 'Full bar',
    img: IMG + 'photo-1510812431401-41d2bd2722f3?w=200&h=200&fit=crop&crop=entropy&auto=format&q=80'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 20px 90px'
    }
  }, tweaks.showPromoBanners && window.__qp().offerCentre && window.__qp().promo && /*#__PURE__*/React.createElement(PromoBanners, { state: state, dispatch: dispatch }), tweaks.showLandingUpsell !== false && window.CartRecsLane && state && /*#__PURE__*/React.createElement("div", { style: { marginBottom: 4 } },
    /*#__PURE__*/React.createElement(window.CartRecsLane, { state: state, dispatch: dispatch, hideTitle: true })
  ), menus.map((m, mi) => /*#__PURE__*/React.createElement("div", {
    key: m.name,
    onClick: () => dispatch({ type: 'selectMenu', name: m.name }),
    role: "button",
    tabIndex: 0,
    onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') dispatch({ type: 'selectMenu', name: m.name }); },
    className: "lp-rise",
    style: {
      animationDelay: `${80 + mi * 70}ms`,
      display: 'flex',
      alignItems: 'flex-start',
      gap: 15,
      padding: 12,
      marginBottom: 12,
      borderRadius: 20,
      background: 'white',
      border: '1px solid var(--line-200)',
      boxShadow: '0 2px 14px rgba(30,20,50,0.05)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: m.img,
    alt: "",
    loading: "lazy",
    style: { width: 72, height: 72, borderRadius: 16, objectFit: 'cover', flex: 'none' }
  }), /*#__PURE__*/React.createElement("div", {
    style: { flex: 1, minWidth: 0 }
  }, /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.01em' }
  }, m.name), /*#__PURE__*/React.createElement("div", {
    style: { maxHeight: (m.full && expandedMenu === m.name) ? 200 : 36, overflow: 'hidden', transition: 'max-height 340ms cubic-bezier(.2,0,0,1)' }
  }, /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.45 }
  }, m.full || m.sub)), m.full && /*#__PURE__*/React.createElement("button", {
    onClick: e => { e.stopPropagation(); setExpandedMenu(expandedMenu === m.name ? null : m.name); },
    style: { marginTop: 2, padding: 0, border: 0, background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 700, color: 'var(--accent)' }
  }, expandedMenu === m.name ? 'See less' : 'See more'), /*#__PURE__*/React.createElement("div", {
    style: { fontSize: 11.5, color: 'var(--accent)', fontWeight: 700, marginTop: 7 }
  }, m.count)), /*#__PURE__*/React.createElement(Icon$s, {
    name: "chevronRight",
    size: 20,
    color: "var(--text-tertiary)",
    strokeWidth: 2.2,
    style: { marginTop: 2 }
  }))));
}
function OverviewTab({
  rg,
  onJump,
  simplified
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px 0',
      display: 'flex',
      flexDirection: 'column',
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 6 }
  }, [{
    ic: 'phone',
    l: 'Call',
    msg: `Calling ${rg.phone}`
  }, {
    ic: 'mapPin',
    l: 'Directions',
    msg: 'Opening directions in Maps'
  }, {
    ic: 'globe',
    l: 'Website',
    msg: 'Opening website'
  }, {
    ic: 'share',
    l: 'Share',
    msg: 'Link copied to clipboard'
  }].map(a => /*#__PURE__*/React.createElement("button", {
    key: a.l,
    onClick: () => window.qlubToast(a.msg, a.ic),
    style: quickActionBtn
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: a.ic,
    size: 14,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: { fontSize: 10, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' }
  }, a.l)))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(SectionLabel, {
    label: "Highlights"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap',
      marginTop: 8
    }
  }, rg.highlights.map(h => /*#__PURE__*/React.createElement("span", {
    key: h.l,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '6px 10px',
      borderRadius: 999,
      background: 'white',
      border: '1px solid var(--line-200)',
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: h.ic,
    size: 12,
    color: "var(--accent)"
  }), h.l)))), !simplified && /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(SectionLabel, {
    label: "Rating"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      padding: '14px 16px',
      borderRadius: 16,
      background: 'white',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 36,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1
    }
  }, rg.rating), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(GoogleStars, {
    rating: rg.rating,
    size: 12
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      marginTop: 4,
      letterSpacing: '-0.01em'
    }
  }, rg.reviewCount.toLocaleString(), " reviews")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(GoogleRatingBar, {
    distribution: rg.distribution
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      display: 'flex',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement(GoogleAttribution, null))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    label: "Photos"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onJump('photos'),
    style: linkBtn
  }, "See all ", rg.photoCount.toLocaleString(), " \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr 1fr',
      gap: 6,
      marginTop: 8
    }
  }, rg.photos.slice(0, 6).map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => onJump('photos'),
    style: {
      aspectRatio: '1 / 1',
      borderRadius: 12,
      overflow: 'hidden',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      background: 'rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }))))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement(SectionLabel, {
    label: "Details"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      background: 'white',
      borderRadius: 16,
      border: '1px solid var(--line-200)',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(DetailRow, {
    ic: "mapPin",
    l: "Address",
    v: rg.address
  }), /*#__PURE__*/React.createElement(DetailRow, {
    ic: "phone",
    l: "Phone",
    v: rg.phone
  }), /*#__PURE__*/React.createElement(DetailRow, {
    ic: "clock",
    l: "Hours",
    v: `Open · closes ${rg.hours.closes}`,
    live: true
  }))), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, {
    label: "Featured reviews"
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => onJump('reviews'),
    style: linkBtn
  }, "See all ", rg.reviewCount.toLocaleString(), " \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginTop: 8
    }
  }, rg.topReviews.slice(0, 2).map((r, i) => /*#__PURE__*/React.createElement(RestaurantReviewCard, {
    key: i,
    review: r
  })))));
}
function PhotosTab({
  rg
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 6
    }
  }, rg.photos.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      aspectRatio: '1 / 1',
      borderRadius: 12,
      overflow: 'hidden',
      background: 'rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: p,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.qlubToast('Camera — add your photo', 'camera'),
    style: {
      marginTop: 14,
      width: '100%',
      textAlign: 'left',
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: '12px 14px',
      background: 'white',
      borderRadius: 14,
      border: '1px solid var(--line-200)',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: "camera",
    size: 14,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em',
      flex: 1
    }
  }, "Add a photo from your visit"), /*#__PURE__*/React.createElement(Icon$s, {
    name: "arrowRight",
    size: 14,
    color: "var(--text-tertiary)"
  })));
}
function ReviewsTab({
  rg
}) {
  const [filter, setFilter] = React.useState('all');
  const reviews = React.useMemo(() => {
    const list = rg.topReviews.slice();
    if (filter === 'high') return list.sort((a, b) => b.rating - a.rating);
    if (filter === 'low') return list.sort((a, b) => a.rating - b.rating);
    if (filter === 'new') return list.reverse();
    if (filter === 'pic') return list.filter(r => r.photos && r.photos.length > 0);
    return list;
  }, [filter, rg]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 6,
      overflowX: 'auto',
      marginBottom: 12
    }
  }, [{
    id: 'all',
    l: 'Most relevant'
  }, {
    id: 'new',
    l: 'Newest'
  }, {
    id: 'high',
    l: 'Highest'
  }, {
    id: 'low',
    l: 'Lowest'
  }, {
    id: 'pic',
    l: 'With photos'
  }].map(o => /*#__PURE__*/React.createElement("button", {
    key: o.id,
    onClick: () => setFilter(o.id),
    style: {
      flex: 'none',
      height: 28,
      padding: '0 12px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: filter === o.id ? 'var(--ink-800)' : 'white',
      color: filter === o.id ? 'white' : 'var(--text-strong)',
      border: '1px solid ' + (filter === o.id ? 'var(--ink-800)' : 'var(--line-200)'),
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap'
    }
  }, o.l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, reviews.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '32px 0',
      textAlign: 'center',
      color: 'var(--text-tertiary)',
      fontSize: 13
    }
  }, "No reviews with photos yet.") : reviews.map((r, i) => /*#__PURE__*/React.createElement(RestaurantReviewCard, {
    key: r.author + '-' + i,
    review: r,
    full: true
  }))));
}
function RestaurantReviewCard({
  review,
  full = false
}) {
  const [expanded, setExpanded] = React.useState(false);
  const [helped, setHelped] = React.useState(false);
  const isLong = review.text && review.text.length > 160;
  const text = !full && !expanded && isLong ? review.text.slice(0, 160) + '…' : review.text;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 16,
      padding: '14px 16px',
      border: '1px solid var(--line-200)',
      boxShadow: '0 2px 12px rgba(0,0,0,0.03)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 999,
      flex: 'none',
      background: review.color,
      color: 'white',
      display: 'grid',
      placeItems: 'center',
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, review.initial), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, review.author), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, review.visits ? `${review.visits} visits` : '1 visit', " \xB7 ", review.date)), /*#__PURE__*/React.createElement(GoogleStars, {
    rating: review.rating,
    size: 12
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-primary)',
      marginTop: 10,
      lineHeight: 1.55,
      letterSpacing: '-0.01em'
    }
  }, text, !full && isLong && !expanded && /*#__PURE__*/React.createElement("button", {
    onClick: () => setExpanded(true),
    style: {
      background: 'transparent',
      border: 0,
      padding: 0,
      marginLeft: 4,
      cursor: 'pointer',
      color: 'var(--accent)',
      fontWeight: 700,
      fontSize: 13,
      fontFamily: 'inherit',
      letterSpacing: '-0.01em'
    }
  }, "More")), review.photos && review.photos.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 10
    }
  }, review.photos.map((p, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: p,
    alt: "",
    style: {
      width: 64,
      height: 64,
      borderRadius: 10,
      objectFit: 'cover'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setHelped(h => !h),
    style: {
      ...reviewActionBtn,
      color: helped ? 'var(--accent)' : 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: "thumbsUp",
    size: 12,
    color: helped ? 'var(--accent)' : 'var(--text-secondary)'
  }), " Helpful \xB7 ", review.helpful + (helped ? 1 : 0)), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.qlubToast('Review link copied', 'check'),
    style: reviewActionBtn
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: "share",
    size: 12,
    color: "var(--text-secondary)"
  }), " Share")));
}
function SectionLabel({
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-strong)',
      textTransform: 'uppercase',
      letterSpacing: '0.10em'
    }
  }, label);
}
function DetailRow({
  ic,
  l,
  v,
  live
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      borderBottom: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon$s, {
    name: ic,
    size: 14,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      fontWeight: 700
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: 'var(--text-heading)',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      marginTop: 2
    }
  }, live && /*#__PURE__*/React.createElement("span", {
    className: "pulse-dot",
    style: {
      display: 'inline-block',
      width: 6,
      height: 6,
      borderRadius: 999,
      background: 'var(--status-live)',
      marginRight: 6,
      verticalAlign: 1
    }
  }), v)));
}
const iconBtnDark = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  fontFamily: 'inherit',
  background: 'rgba(0,0,0,0.5)',
  backdropFilter: 'blur(10px)',
  display: 'grid',
  placeItems: 'center'
};
const iconBtnGlass = {
  width: 38,
  height: 38,
  borderRadius: 999,
  border: '1px solid rgba(255,255,255,0.16)',
  cursor: 'pointer',
  fontFamily: 'inherit',
  background: 'rgba(12,10,12,0.42)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  display: 'grid',
  placeItems: 'center'
};
const quickActionBtn = {
  background: 'white',
  border: '1px solid var(--line-200)',
  borderRadius: 14,
  padding: '12px 8px',
  cursor: 'pointer',
  fontFamily: 'inherit',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 5
};
const linkBtn = {
  background: 'transparent',
  border: 0,
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 11,
  fontWeight: 700,
  color: 'var(--accent)',
  letterSpacing: '-0.01em'
};
const reviewActionBtn = {
  background: 'transparent',
  border: 0,
  padding: 0,
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 11,
  fontWeight: 600,
  color: 'var(--text-secondary)',
  letterSpacing: '-0.01em',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5
};

/* Globals */
Object.assign(window, {
  GoogleG,
  GoogleStars,
  GoogleRatingBar,
  GoogleAttribution,
  PhotoStrip,
  ReviewQuoteTight,
  ReviewQuoteFull,
  MiniRatingChip,
  SocialModuleQuiet,
  SocialModuleRich,
  GoogleSocialModule,
  RestaurantOverviewScreen
});
}).call(window);
