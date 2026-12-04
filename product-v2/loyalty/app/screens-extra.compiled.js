/* screens-extra.jsx — FiltersBar + QuickFit (full screen + bottom sheet).
 * Loaded via in-browser Babel (see qlub Guest App.html). Reads shared data
 * from window; exports components to window. IIFE-scoped so nothing leaks. */
(function () {
  const React = window.React;
  const Icon = window.Icon;
  const CATEGORIES = window.CATEGORIES;
  const TAG = window.TAG;
  const MOODS = window.MOODS;
  const OCCASIONS = window.OCCASIONS;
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

  /* ── Sort options + shared sort helper (window.qlubSortMenu) ── */
  const SORT_OPTIONS = [{
    v: 'recommended',
    l: 'Recommended'
  }, {
    v: 'popular',
    l: 'Most ordered'
  }, {
    v: 'price-asc',
    l: 'Price · low to high'
  }, {
    v: 'price-desc',
    l: 'Price · high to low'
  }, {
    v: 'kcal-asc',
    l: 'Calories · low to high'
  }];
  const popScore = m => {
    const badge = (m.badges || []).includes('Most Ordered') ? 500 : (m.badges || []).includes('Trending') ? 250 : 0;
    let s = 0;
    const id = String(m.id);
    for (let i = 0; i < id.length; i++) s += id.charCodeAt(i);
    return badge + s % 100;
  };
  function qlubSortMenu(list, sortBy) {
    if (!sortBy || sortBy === 'recommended') return list;
    const a = [...list];
    if (sortBy === 'price-asc') return a.sort((x, y) => x.price - y.price);
    if (sortBy === 'price-desc') return a.sort((x, y) => y.price - x.price);
    if (sortBy === 'kcal-asc') return a.sort((x, y) => (x.kcal || 0) - (y.kcal || 0));
    if (sortBy === 'popular') return a.sort((x, y) => popScore(y) - popScore(x));
    return list;
  }

  /* ── Dining options (Dine In / Takeaway / Schedule) ──────────────
   * The selected option shows as a small chip in the Landing + Menu headers.
   * Tapping the chip opens DiningSheet; confirming dispatches { type:'setDining' }. */
  const DINING_MODES = [{
    v: 'dinein',
    l: 'Dine In',
    d: 'Eat here at your table',
    ic: 'utensils'
  }, {
    v: 'takeaway',
    l: 'Takeaway',
    d: 'Pack it up to take away',
    ic: 'shoppingBag'
  }, {
    v: 'schedule',
    l: 'Schedule Order',
    d: 'Pick a time that suits you',
    ic: 'clock'
  }];
  const DINING_TIMES = ['6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'];
  /* Next three service days for the schedule picker. */
  function diningDates() {
    const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const base = new Date();
    return [0, 1, 2].map(i => {
      const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      const wd = WD[dt.getDay()];
      return {
        key: i === 0 ? 'today' : dt.toISOString().slice(0, 10),
        title: i === 0 ? 'Today' : wd,
        sub: wd.slice(0, 3) + ' ' + dt.getDate() + ' ' + MO[dt.getMonth()],
        short: i === 0 ? 'Today' : wd.slice(0, 3),
        num: dt.getDate(),
        wd: wd.slice(0, 3).toUpperCase()
      };
    });
  }
  /* Every 30 min from 12:00 PM to 10:00 PM — fed to the iOS-style wheel. */
  const ALL_TIMES = (() => {
    const out = [];
    for (let m = 12 * 60; m <= 22 * 60; m += 30) {
      const h24 = Math.floor(m / 60), mm = m % 60;
      const h = h24 > 12 ? h24 - 12 : h24;
      out.push(h + ':' + String(mm).padStart(2, '0') + ' ' + (h24 >= 12 ? 'PM' : 'AM'));
    }
    return out;
  })();
  /* iOS picker wheel: snap-scrolling column with a centered selection band. */
  function TimeWheel({ times, value, onChange }) {
    const ITEM = 36, VISIBLE = 3;
    const ref = React.useRef(null);
    const raf = React.useRef(0);
    const idx = Math.max(0, times.indexOf(value));
    const [active, setActive] = React.useState(idx);
    React.useEffect(() => {
      const el = ref.current;
      if (!el) return;
      el.scrollTop = idx * ITEM;
      setActive(idx);
    }, []);
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const i = Math.max(0, Math.min(times.length - 1, Math.round(el.scrollTop / ITEM)));
      if (i !== active) setActive(i);
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => { if (times[i] !== value) onChange(times[i]); });
    };
    const H = ITEM * VISIBLE;
    return /*#__PURE__*/React.createElement("div", {
      style: { position: 'relative', height: H, borderRadius: 16, background: 'white', border: '1px solid var(--line-200)', overflow: 'hidden', boxShadow: '0 1px 2px rgba(16,12,24,0.05)' }
    }, /*#__PURE__*/React.createElement("div", {
      style: { position: 'absolute', left: 10, right: 10, top: (H - ITEM) / 2, height: ITEM, borderRadius: 10, background: 'rgba(16,12,24,0.055)', pointerEvents: 'none' }
    }), /*#__PURE__*/React.createElement("div", {
      ref: ref, onScroll: onScroll, className: "hide-scrollbar",
      style: { position: 'relative', height: '100%', overflowY: 'auto', scrollSnapType: 'y mandatory', WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain', padding: (H - ITEM) / 2 + 'px 0' }
    }, times.map((t, i) => {
      const dd = Math.abs(i - active);
      return /*#__PURE__*/React.createElement("div", {
        key: t,
        onClick: () => { const el = ref.current; if (el) el.scrollTo({ top: i * ITEM, behavior: 'smooth' }); },
        style: {
          height: ITEM, scrollSnapAlign: 'center', display: 'grid', placeItems: 'center', cursor: 'pointer',
          fontSize: dd === 0 ? 20 : 17, fontWeight: dd === 0 ? 700 : 500,
          color: dd === 0 ? 'var(--text-heading)' : 'var(--text-secondary)',
          opacity: dd === 0 ? 1 : dd === 1 ? 0.6 : dd === 2 ? 0.32 : 0.18,
          transform: 'scale(' + (dd === 0 ? 1 : dd === 1 ? 0.94 : 0.88) + ')',
          letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums',
          transition: 'font-size 120ms ease, opacity 120ms ease, transform 120ms ease'
        }
      }, t);
    })), /*#__PURE__*/React.createElement("div", {
      style: { position: 'absolute', left: 0, right: 0, top: 0, height: ITEM * 1.4, pointerEvents: 'none', background: 'linear-gradient(to bottom, white, rgba(255,255,255,0))' }
    }), /*#__PURE__*/React.createElement("div", {
      style: { position: 'absolute', left: 0, right: 0, bottom: 0, height: ITEM * 1.4, pointerEvents: 'none', background: 'linear-gradient(to top, white, rgba(255,255,255,0))' }
    }));
  }

  function diningLabel(dining) {
    const d = dining || {};
    if (d.mode === 'takeaway') return {
      label: 'Takeaway',
      icon: 'shoppingBag'
    };
    if (d.mode === 'schedule') return {
      label: d.time ? 'Scheduled \u00b7 ' + (d.dateShort && d.dateShort !== 'Today' ? d.dateShort + ' ' : '') + d.time : 'Schedule',
      icon: 'clock'
    };
    return {
      label: 'Dine In',
      icon: 'utensils'
    };
  }
  window.qlubDiningLabel = diningLabel;

  /* Small tappable chip for the headers. showName prefixes the restaurant name,
   * so it reads "La Petite Maison \u00b7 Dine In". */
  function DiningChip({
    dining,
    dispatch,
    showName,
    variant
  }) {
    const {
      label,
      icon
    } = diningLabel(dining);
    const name = (window.RESTAURANT || {}).name || 'La Petite Maison';
    const dark = variant === 'onDark';
    const minimal = variant === 'minimal';
    const open = e => {
      if (e) e.stopPropagation();
      window.qlubDining({
        dining,
        dispatch
      });
    };
    if (minimal) {
      return /*#__PURE__*/React.createElement("span", {
        role: "button",
        tabIndex: 0,
        onClick: open,
        onKeyDown: e => {
          if (e.key === 'Enter' || e.key === ' ') open(e);
        },
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          marginTop: 3,
          cursor: 'pointer'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: icon,
        size: 11,
        color: "var(--accent)",
        strokeWidth: 2,
        style: {
          flex: 'none'
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11.5,
          color: 'var(--accent)',
          fontWeight: 700,
          letterSpacing: '-0.01em'
        }
      }, label), /*#__PURE__*/React.createElement(Icon, {
        name: "chevronDown",
        size: 11,
        color: "var(--accent)",
        strokeWidth: 2.4,
        style: {
          flex: 'none'
        }
      }));
    }
    return /*#__PURE__*/React.createElement("button", {
      onClick: open,
      style: {
        flex: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: dark ? 32 : 30,
        padding: '0 11px',
        borderRadius: 999,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: dark ? 'rgba(12,10,12,0.42)' : 'white',
        border: dark ? '1px solid rgba(255,255,255,0.22)' : '1px solid var(--line-200)',
        boxShadow: dark ? 'none' : '0 1px 2px rgba(16,12,24,0.05)',
        backdropFilter: dark ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: dark ? 'blur(14px)' : 'none',
        color: dark ? '#fff' : 'var(--text-heading)',
        fontSize: 12.5,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        maxWidth: '100%'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 13,
      color: dark ? '#fff' : 'var(--accent)',
      strokeWidth: 2
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        minWidth: 0
      }
    }, showName ? name + '  \u00b7  ' + label : label), /*#__PURE__*/React.createElement(Icon, {
      name: "chevronDown",
      size: 13,
      color: dark ? 'rgba(255,255,255,0.7)' : 'var(--text-tertiary)',
      strokeWidth: 2.4,
      style: {
        flex: 'none'
      }
    }));
  }

  /* Dining options bottom sheet. Pending mode + time; applies on confirm. */
  function DiningSheet({
    dining,
    dispatch,
    onClose
  }) {
    const [shown, setShown] = React.useState(false);
    const [pMode, setPMode] = React.useState(dining && dining.mode || 'dinein');
    const [pTime, setPTime] = React.useState(dining && dining.time || '7:00 PM');
    const [pGuests, setPGuests] = React.useState(dining && dining.guests || 2);
    const DATES = React.useMemo(diningDates, []);
    const [pDate, setPDate] = React.useState(dining && dining.date || 'today');
    const dateObj = DATES.find(x => x.key === pDate) || DATES[0];
    const scrollRef = React.useRef(null);
    const schedRef = React.useRef(null);
    React.useEffect(() => {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }, []);
    /* Reveal the date/time pickers as soon as Schedule Order is chosen. */
    React.useEffect(() => {
      if (pMode !== 'schedule') return;
      const t = setTimeout(() => {
        const sc = scrollRef.current, el = schedRef.current;
        if (!sc || !el) return;
        const top = el.offsetTop - 8;
        if (typeof sc.scrollTo === 'function') sc.scrollTo({ top, behavior: 'smooth' });else sc.scrollTop = top;
      }, 90);
      return () => clearTimeout(t);
    }, [pMode]);
    const close = () => {
      setShown(false);
      setTimeout(onClose, 240);
    };
    const canConfirm = pMode !== 'schedule' || !!pTime;
    const showGuests = pMode === 'dinein' || pMode === 'schedule';
    const apply = () => {
      if (!canConfirm) return;
      const next = {
        mode: pMode,
        time: pMode === 'schedule' ? pTime : null,
        guests: showGuests ? pGuests : null,
        date: pMode === 'schedule' ? pDate : null,
        dateShort: pMode === 'schedule' ? dateObj.short : null
      };
      dispatch({
        type: 'setDining',
        dining: next
      });
      const {
        label
      } = diningLabel(next);
      if (window.qlubToast) window.qlubToast(pMode === 'schedule' ? 'Scheduled for ' + dateObj.title + ', ' + pTime : label + ' selected', 'check');
      close();
    };
    const overline = (t, mt) => /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-tertiary)',
        margin: mt || '6px 2px 8px'
      }
    }, t);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        zIndex: 90
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: close,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'rgba(15,10,25,0.42)',
        opacity: shown ? 1 : 0,
        transition: 'opacity 240ms',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--surface-app)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: '0 -12px 40px rgba(0,0,0,0.24)',
        transform: shown ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 300ms cubic-bezier(.2,0,0,1)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '86%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 20px 6px',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 4,
        borderRadius: 999,
        background: 'var(--line-400, rgba(0,0,0,0.14))',
        margin: '0 auto 14px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 21,
        fontWeight: 400,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em',
        fontFamily: '"Instrument Serif", Georgia, serif'
      }
    }, "How would you like to order?"), /*#__PURE__*/React.createElement("button", {
      onClick: close,
      "aria-label": "Close",
      style: {
        width: 30,
        height: 30,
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
      size: 15,
      color: "var(--text-secondary)",
      strokeWidth: 2.4
    })))), /*#__PURE__*/React.createElement("div", {
      ref: scrollRef,
      className: "hide-scrollbar",
      style: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        overscrollBehavior: 'contain',
        scrollBehavior: 'smooth',
        padding: '8px 20px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 11
      }
    }, DINING_MODES.map(o => {
      const on = pMode === o.v;
      return /*#__PURE__*/React.createElement("button", {
        key: o.v,
        onClick: () => setPMode(o.v),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: on ? 'rgba(16,12,24,0.035)' : 'white',
          borderRadius: 18,
          padding: '14px 15px',
          border: on ? '1.5px solid var(--ink-800)' : '1px solid var(--line-200)',
          boxShadow: on ? '0 2px 6px rgba(16,12,24,0.10), 0 16px 34px -16px rgba(16,12,24,0.34)' : '0 1px 2px rgba(16,12,24,0.04), 0 10px 26px -16px rgba(16,12,24,0.16)'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 48,
          height: 48,
          borderRadius: 15,
          flex: 'none',
          background: on ? 'var(--ink-800)' : 'rgba(16,12,24,0.045)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: on ? '0 6px 14px -4px rgba(16,12,24,0.42)' : 'inset 0 0 0 1px rgba(16,12,24,0.06)'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: o.ic,
        size: 21,
        color: on ? 'white' : 'var(--ink-700)',
        strokeWidth: 1.7
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 15.5,
          fontWeight: 700,
          color: 'var(--text-heading)',
          letterSpacing: '-0.02em'
        }
      }, o.l), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          color: 'var(--text-secondary)',
          marginTop: 2,
          letterSpacing: '-0.01em'
        }
      }, o.d)), /*#__PURE__*/React.createElement("div", {
        style: {
          width: 24,
          height: 24,
          borderRadius: 999,
          flex: 'none',
          display: 'grid',
          placeItems: 'center',
          background: on ? 'var(--ink-800)' : 'transparent',
          border: on ? 0 : '1.5px solid var(--line-300, rgba(0,0,0,0.16))'
        }
      }, on && /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 13,
        color: "white",
        strokeWidth: 2.6
      })));
    })), pMode === 'schedule' && /*#__PURE__*/React.createElement("div", {
      className: "screen-in",
      ref: schedRef
    }, overline('Pick a date', '20px 2px 10px'), /*#__PURE__*/React.createElement("div", {
      style: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }
    }, DATES.map(dt => {
      const on = pDate === dt.key;
      return /*#__PURE__*/React.createElement("button", {
        key: dt.key,
        onClick: () => setPDate(dt.key),
        "aria-pressed": on,
        style: {
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left',
          padding: '8px 10px 9px', borderRadius: 14,
          background: on ? 'var(--ink-800)' : 'white',
          border: on ? '1.5px solid var(--ink-800)' : '1px solid var(--line-200)',
          boxShadow: on ? '0 8px 20px -10px rgba(16,12,24,0.55)' : '0 1px 2px rgba(16,12,24,0.05)'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: { fontSize: 9.5, fontWeight: 700, letterSpacing: '0.08em', color: on ? 'rgba(255,255,255,0.62)' : 'var(--text-tertiary)' }
      }, dt.wd), /*#__PURE__*/React.createElement("span", {
        style: { fontSize: 17, fontWeight: 700, lineHeight: 1.05, color: on ? 'white' : 'var(--text-heading)', letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums' }
      }, dt.num), /*#__PURE__*/React.createElement("span", {
        style: { fontSize: 10.5, fontWeight: 600, color: on ? 'rgba(255,255,255,0.82)' : 'var(--text-secondary)', letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%' }
      }, dt.title));
    })), overline('Pick a time', '18px 2px 10px'), /*#__PURE__*/React.createElement(TimeWheel, {
      times: ALL_TIMES,
      value: pTime || '7:00 PM',
      onChange: setPTime
    }), /*#__PURE__*/React.createElement("div", {
      style: { textAlign: 'center', fontSize: 12, color: 'var(--text-tertiary)', margin: '8px 0 0', letterSpacing: '-0.01em' }
    }, "Scroll to pick a 30 min slot on ", dateObj.title)), showGuests && /*#__PURE__*/React.createElement("div", {
      className: "screen-in"
    }, overline('Number of guests', '20px 2px 10px'), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'white',
        borderRadius: 16,
        border: '1px solid var(--line-200)',
        padding: '12px 14px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 12,
        flex: 'none',
        background: 'var(--accent-soft)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "users",
      size: 19,
      color: "var(--accent)",
      strokeWidth: 1.9
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.01em'
      }
    }, pGuests, " ", pGuests === 1 ? 'guest' : 'guests'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-secondary)',
        marginTop: 1,
        letterSpacing: '-0.01em'
      }
    }, "Dining at your table"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setPGuests(g => Math.max(1, g - 1)),
      disabled: pGuests <= 1,
      "aria-label": "Fewer guests",
      style: {
        width: 38,
        height: 38,
        borderRadius: 999,
        border: '1px solid var(--line-200)',
        cursor: pGuests <= 1 ? 'default' : 'pointer',
        background: 'white',
        display: 'grid',
        placeItems: 'center',
        opacity: pGuests <= 1 ? 0.4 : 1
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "minus",
      size: 16,
      color: "var(--text-heading)",
      strokeWidth: 2.4
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 22,
        textAlign: 'center',
        fontSize: 17,
        fontWeight: 700,
        color: 'var(--text-heading)',
        fontVariantNumeric: 'tabular-nums'
      }
    }, pGuests), /*#__PURE__*/React.createElement("button", {
      onClick: () => setPGuests(g => Math.min(20, g + 1)),
      disabled: pGuests >= 20,
      "aria-label": "More guests",
      style: {
        width: 38,
        height: 38,
        borderRadius: 999,
        border: 0,
        cursor: pGuests >= 20 ? 'default' : 'pointer',
        background: 'var(--ink-800)',
        display: 'grid',
        placeItems: 'center',
        opacity: pGuests >= 20 ? 0.4 : 1
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16,
      color: "white",
      strokeWidth: 2.4
    })))))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        padding: '12px 20px',
        borderTop: '1px solid var(--line-200)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: apply,
      disabled: !canConfirm,
      style: {
        width: '100%',
        height: 52,
        borderRadius: 999,
        border: 0,
        cursor: canConfirm ? 'pointer' : 'default',
        fontFamily: 'inherit',
        fontSize: 15,
        fontWeight: 700,
        color: 'white',
        background: 'var(--ink-800)',
        boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
        letterSpacing: '-0.01em',
        opacity: canConfirm ? 1 : 0.5
      }
    }, pMode === 'schedule' ? pTime ? 'Confirm \u00b7 ' + pTime : 'Select a time' : 'Confirm'))));
  }

  /* ── Filter & Sort bottom sheet (mechanism: 'sheet') ──
   * Works on pending copies; applies on confirm with a live result count. */
  function FilterSortSheet({
    dietSel,
    setDietSel,
    sortBy,
    setSortBy,
    onClose
  }) {
    const [shown, setShown] = React.useState(false);
    const [pDiet, setPDiet] = React.useState(dietSel || []);
    const [pSort, setPSort] = React.useState(sortBy || 'recommended');
    React.useEffect(() => {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }, []);
    const close = () => {
      setShown(false);
      setTimeout(onClose, 240);
    };
    const apply = () => {
      setDietSel(pDiet);
      setSortBy(pSort);
      close();
    };
    const toggle = id => setPDiet(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
    const clearAll = () => {
      setPDiet([]);
      setPSort('recommended');
    };
    const count = (window.MENU || []).filter(m => pDiet.every(t => (m.tags || []).includes(t))).length;
    const dirty = pDiet.length > 0 || pSort !== 'recommended';
    const overline = (t, mt) => /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-tertiary)',
        margin: mt || '6px 2px 8px'
      }
    }, t);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        zIndex: 90
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: close,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'rgba(15,10,25,0.42)',
        opacity: shown ? 1 : 0,
        transition: 'opacity 240ms',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--surface-app)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: '0 -12px 40px rgba(0,0,0,0.24)',
        transform: shown ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 300ms cubic-bezier(.2,0,0,1)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '86%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 20px 6px',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 4,
        borderRadius: 999,
        background: 'var(--line-400, rgba(0,0,0,0.14))',
        margin: '0 auto 14px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 21,
        fontWeight: 400,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em',
        fontFamily: '"Instrument Serif", Georgia, serif'
      }
    }, "Filter & Sort"), /*#__PURE__*/React.createElement("button", {
      onClick: close,
      "aria-label": "Close",
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'rgba(0,0,0,0.05)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 15,
      color: "var(--text-secondary)",
      strokeWidth: 2.4
    })))), /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        flex: 1,
        minHeight: 0,
        overflowY: 'auto',
        padding: '8px 20px 16px'
      }
    }, overline('Sort by'), /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'white',
        borderRadius: 16,
        border: '1px solid var(--line-200)',
        overflow: 'hidden'
      }
    }, SORT_OPTIONS.map((o, i) => {
      const on = pSort === o.v;
      return /*#__PURE__*/React.createElement("button", {
        key: o.v,
        onClick: () => setPSort(o.v),
        style: {
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          background: on ? 'var(--accent-soft)' : 'transparent',
          border: 0,
          cursor: 'pointer',
          fontFamily: 'inherit',
          textAlign: 'left',
          padding: '13px 14px',
          borderTop: i ? '1px solid var(--line-200)' : 0
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 14,
          fontWeight: on ? 700 : 500,
          color: on ? 'var(--accent)' : 'var(--text-strong)',
          letterSpacing: '-0.01em'
        }
      }, o.l), /*#__PURE__*/React.createElement("span", {
        style: {
          width: 20,
          height: 20,
          borderRadius: 999,
          flex: 'none',
          display: 'grid',
          placeItems: 'center',
          background: on ? 'var(--accent)' : 'transparent',
          border: on ? 0 : '1.5px solid var(--line-300, rgba(0,0,0,0.16))'
        }
      }, on && /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 12,
        color: "white",
        strokeWidth: 2.6
      })));
    })), overline('Dietary & nutrition', '20px 2px 10px'), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 8
      }
    }, DIET_FILTERS.map(f => {
      const on = pDiet.includes(f.id);
      const tg = TAG[f.id] || {};
      return /*#__PURE__*/React.createElement("button", {
        key: f.id,
        onClick: () => toggle(f.id),
        "aria-pressed": on,
        style: {
          height: 38,
          padding: '0 15px',
          borderRadius: 999,
          cursor: 'pointer',
          fontFamily: 'inherit',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: on ? 'rgba(125,0,212,0.07)' : 'white',
          border: on ? '1.5px solid var(--accent)' : '1px solid var(--line-200)',
          color: on ? 'var(--accent)' : 'var(--text-strong)',
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '-0.01em',
          boxShadow: on ? '0 2px 10px rgba(125,0,212,0.16)' : '0 1px 2px rgba(0,0,0,0.05)'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 7,
          height: 7,
          borderRadius: 999,
          flex: 'none',
          background: on ? 'var(--accent)' : tg.c || 'var(--text-tertiary)'
        }
      }), f.l);
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '12px 20px',
        borderTop: '1px solid var(--line-200)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: clearAll,
      disabled: !dirty,
      style: {
        height: 50,
        padding: '0 20px',
        borderRadius: 999,
        border: '1px solid var(--line-300, rgba(0,0,0,0.14))',
        background: 'white',
        cursor: dirty ? 'pointer' : 'default',
        fontFamily: 'inherit',
        fontSize: 14,
        fontWeight: 600,
        color: dirty ? 'var(--text-strong)' : 'var(--text-tertiary)',
        opacity: dirty ? 1 : 0.6
      }
    }, "Clear all"), /*#__PURE__*/React.createElement("button", {
      onClick: apply,
      style: {
        flex: 1,
        height: 50,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        fontSize: 15,
        fontWeight: 700,
        color: 'white',
        background: 'var(--ink-800)',
        boxShadow: '0 6px 18px rgba(0,0,0,0.22)',
        letterSpacing: '-0.01em'
      }
    }, "Show ", count, " ", count === 1 ? 'dish' : 'dishes'))));
  }

  /* Calm white search bar + Surprise me pill. When filtersStyle === 'search'
   * the focus overlay also hosts dietary filters + sort (enhanced search). */
  function CalmSearchBar({
    search,
    setSearch,
    dispatch,
    dietSel,
    setDietSel,
    sortBy,
    setSortBy,
    filtersStyle
  }) {
    const [focused, setFocused] = React.useState(false);
    const inputRef = React.useRef(null);
    const searchMode = filtersStyle === 'search';
    const n = (dietSel || []).length;
    const sortOn = sortBy && sortBy !== 'recommended';
    const surprise = () => {
      dispatch({
        type: 'goto',
        screen: 'quickfit'
      });
    };
    const toggle = id => setDietSel(sel => sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]);
    const showDiscovery = !search.trim();
    const showOverlay = focused && (searchMode || showDiscovery);
    const CALM_RECENT = ['gluten free mains', 'burrata', 'something light'];
    const CALM_POPULAR = ['Burrata', 'Tuna Crudo', 'Wagyu', 'Pavlova', 'Negroni'];
    const overline = (t, mt) => /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        fontWeight: 700,
        color: 'var(--text-tertiary)',
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
        marginTop: mt || 0
      }
    }, t);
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
      placeholder: searchMode ? 'Search or filter the menu' : 'Search the menu',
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
    })), searchMode && n > 0 && search.trim() === '' && /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 'none',
        height: 26,
        padding: '0 10px',
        borderRadius: 999,
        background: 'var(--accent-soft)',
        color: 'var(--accent)',
        fontSize: 11,
        fontWeight: 700,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 11,
      color: "var(--accent)",
      strokeWidth: 2.4
    }), n), /*#__PURE__*/React.createElement("button", {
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
        boxShadow: '0 14px 40px rgba(0,0,0,0.14)',
        maxHeight: 380,
        overflowY: 'auto'
      },
      className: "hide-scrollbar"
    }, searchMode && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, overline('Dietary filters'), (n > 0 || sortOn) && /*#__PURE__*/React.createElement("button", {
      onMouseDown: e => {
        e.preventDefault();
        setDietSel([]);
        setSortBy('recommended');
      },
      style: {
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        fontFamily: 'inherit',
        color: 'var(--accent)',
        fontSize: 11.5,
        fontWeight: 700,
        padding: 0
      }
    }, "Clear all")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 7,
        marginTop: 9
      }
    }, DIET_FILTERS.map(f => {
      const on = (dietSel || []).includes(f.id);
      const tg = TAG[f.id] || {};
      return /*#__PURE__*/React.createElement("button", {
        key: f.id,
        onMouseDown: e => {
          e.preventDefault();
          toggle(f.id);
        },
        "aria-pressed": on,
        style: {
          height: 32,
          padding: '0 13px',
          borderRadius: 999,
          cursor: 'pointer',
          fontFamily: 'inherit',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 7,
          background: on ? 'rgba(125,0,212,0.07)' : 'var(--surface-app)',
          border: on ? '1.5px solid var(--accent)' : '1px solid var(--line-200)',
          color: on ? 'var(--accent)' : 'var(--text-strong)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '-0.01em'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 7,
          height: 7,
          borderRadius: 999,
          flex: 'none',
          background: on ? 'var(--accent)' : tg.c || 'var(--text-tertiary)'
        }
      }), f.l);
    })), overline('Sort by', 15), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 7,
        marginTop: 9
      }
    }, SORT_OPTIONS.map(o => {
      const on = (sortBy || 'recommended') === o.v;
      return /*#__PURE__*/React.createElement("button", {
        key: o.v,
        onMouseDown: e => {
          e.preventDefault();
          setSortBy(o.v);
        },
        style: {
          height: 32,
          padding: '0 13px',
          borderRadius: 999,
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: on ? 'var(--ink-800)' : 'var(--surface-app)',
          border: on ? 0 : '1px solid var(--line-200)',
          color: on ? 'white' : 'var(--text-strong)',
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: '-0.01em'
        }
      }, o.l);
    })), showDiscovery && /*#__PURE__*/React.createElement("div", {
      style: {
        height: 1,
        background: 'var(--line-200)',
        margin: '15px -16px 0'
      }
    })), showDiscovery && /*#__PURE__*/React.createElement(React.Fragment, null, overline('Recent', searchMode ? 15 : 0), /*#__PURE__*/React.createElement("div", {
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
    })))), overline('Popular', 14), /*#__PURE__*/React.createElement("div", {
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
    }, s))))));
  }

  /* FiltersBar — section tabs (3 font treatments) + filter mechanism.
   *   tabStyle:     'pills' | 'editorial' | 'caps'
   *   styleVariant: 'inline' (dietary chip row) | 'sheet' (Filter & Sort button + modal) | 'search' (filters live in the search field) */
  function FiltersBar({
    tabBarRef,
    activeCat,
    scrollToCat,
    dietSel,
    setDietSel,
    sortBy,
    setSortBy,
    simplified,
    styleVariant,
    tabStyle,
    menus,
    activeMenu,
    setActiveMenu,
    cats
  }) {
    const [, forceTitleFontUpdate] = React.useState(0);
    React.useEffect(() => {
      const on = () => forceTitleFontUpdate(v => v + 1);
      window.addEventListener('qlub-title-font', on);
      return () => window.removeEventListener('qlub-title-font', on);
    }, []);
    const n = (dietSel || []).length;
    const sortOn = sortBy && sortBy !== 'recommended';
    const toggle = id => setDietSel(sel => sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]);
    const style = tabStyle || 'pills';
    const mech = styleVariant === 'sheet' ? 'sheet' : styleVariant === 'search' ? 'search' : 'inline';
    const sortLabel = (SORT_OPTIONS.find(o => o.v === sortBy) || {}).l || 'Sort';
    const dietLabel = id => (DIET_FILTERS.find(f => f.id === id) || {}).l || id;
    const catTab = c => {
      const isActive = activeCat === c;
      if (menus && menus.length) {
        // Grouped mode: categories render as small purple chips (per design).
        return /*#__PURE__*/React.createElement("button", {
          key: c,
          "data-tab": c,
          onClick: () => scrollToCat(c),
          style: {
            flex: 'none',
            height: 34,
            padding: '0 16px',
            borderRadius: 999,
            border: 0,
            cursor: 'pointer',
            backgroundColor: isActive ? 'var(--ink-800)' : 'white',
            color: isActive ? 'white' : 'var(--text-strong)',
            fontSize: 13,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            fontFamily: 'inherit',
            whiteSpace: 'nowrap',
            boxShadow: isActive ? '0 4px 12px rgba(0,0,0,0.18)' : '0 1px 2px rgba(0,0,0,0.04)',
            transition: 'background 160ms, color 160ms'
          }
        }, c);
      }
      if (style === 'editorial') {
        return /*#__PURE__*/React.createElement("button", {
          key: c,
          "data-tab": c,
          onClick: () => scrollToCat(c),
          style: {
            flex: 'none',
            height: 38,
            padding: '0 2px',
            border: 0,
            cursor: 'pointer',
            background: 'transparent',
            fontFamily: window.__titleFont === 'serif' ? '"Instrument Serif", Georgia, serif' : 'var(--font-sans)',
            fontSize: window.__titleFont === 'serif' ? 20 : 14,
            lineHeight: 1,
            letterSpacing: '-0.01em',
            fontStyle: window.__titleFont === 'serif' ? 'italic' : 'normal',
            fontWeight: window.__titleFont === 'serif' ? 400 : 600,
            color: isActive ? 'var(--text-heading)' : 'var(--text-tertiary)',
            borderBottom: isActive ? '2px solid var(--accent)' : '2px solid transparent',
            marginBottom: -1,
            transition: 'color 160ms'
          }
        }, c);
      }
      if (style === 'caps') {
        return /*#__PURE__*/React.createElement("button", {
          key: c,
          "data-tab": c,
          onClick: () => scrollToCat(c),
          style: {
            flex: 'none',
            height: 36,
            padding: '0 2px',
            border: 0,
            cursor: 'pointer',
            background: 'transparent',
            fontFamily: 'inherit',
            fontSize: 9.5,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.11em',
            color: isActive ? 'var(--text-heading)' : 'var(--text-tertiary)',
            borderBottom: isActive ? '2px solid var(--ink-800)' : '2px solid transparent',
            marginBottom: -1,
            transition: 'color 160ms'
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
    const ctrlBtn = active => ({
      flex: 'none',
      height: 34,
      padding: '0 14px',
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      border: 0,
      background: active ? 'var(--ink-800)' : 'white',
      color: active ? 'white' : 'var(--text-strong)',
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: active ? '0 4px 12px rgba(0,0,0,0.18)' : '0 1px 2px rgba(0,0,0,0.05)'
    });
    const appliedChip = (label, onRemove, key) => /*#__PURE__*/React.createElement("span", {
      key: key,
      style: {
        flex: 'none',
        height: 34,
        padding: '0 6px 0 13px',
        borderRadius: 999,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        background: 'rgba(125,0,212,0.07)',
        border: '1px solid var(--accent)',
        color: 'var(--accent)',
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap'
      }
    }, label, /*#__PURE__*/React.createElement("button", {
      onClick: onRemove,
      "aria-label": 'Remove ' + label,
      style: {
        width: 20,
        height: 20,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        flex: 'none',
        background: 'rgba(125,0,212,0.14)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 11,
      color: "var(--accent)",
      strokeWidth: 2.6
    })));
    const editorialish = (style === 'editorial' || style === 'caps') && !(menus && menus.length);
    const catList = cats || CATEGORIES;
    const tabsRow = /*#__PURE__*/React.createElement("div", {
      ref: tabBarRef,
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: editorialish ? 18 : 8,
        overflowX: 'auto',
        scrollBehavior: 'smooth',
        ...(editorialish ? {} : {
          marginLeft: -20,
          marginRight: -20,
          padding: '4px 20px'
        })
      }
    }, catList.map(catTab));

    // Top-level menu tabs (second categorization level) — shown when the
    // "Menu grouping" tweak passes a `menus` list. Underlined text tabs, purple active.
    const serif = window.__titleFont === 'serif';
    const menuTabsBlock = menus && menus.length ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        borderBottom: '1px solid var(--line-200)',
        marginLeft: -20,
        marginRight: -20,
        padding: '0 20px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        overflowX: 'auto',
        scrollBehavior: 'smooth'
      }
    }, menus.map(mn => {
      const on = activeMenu === mn.id;
      return /*#__PURE__*/React.createElement("button", {
        key: mn.id,
        onClick: () => setActiveMenu && setActiveMenu(mn.id),
        style: {
          flex: 'none',
          height: 38,
          padding: '0 2px',
          border: 0,
          cursor: 'pointer',
          background: 'transparent',
          fontFamily: serif ? '"Instrument Serif", Georgia, serif' : 'var(--font-sans)',
          fontSize: serif ? 20 : 14,
          lineHeight: 1,
          letterSpacing: '-0.01em',
          fontStyle: serif ? 'italic' : 'normal',
          fontWeight: serif ? 400 : 600,
          color: on ? 'var(--text-heading)' : 'var(--text-tertiary)',
          borderBottom: on ? '2px solid var(--accent)' : '2px solid transparent',
          marginBottom: -1,
          transition: 'color 160ms',
          whiteSpace: 'nowrap'
        }
      }, mn.l);
    }))) : null;
    const tabsBlock = editorialish ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        borderBottom: '1px solid var(--line-200)',
        marginLeft: -20,
        marginRight: -20,
        padding: '0 20px'
      }
    }, tabsRow) : /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: menus && menus.length ? 6 : 12
      }
    }, tabsRow);
    if (!simplified) return /*#__PURE__*/React.createElement(React.Fragment, null, menuTabsBlock, tabsBlock);
    return /*#__PURE__*/React.createElement(React.Fragment, null, menuTabsBlock, tabsBlock, mech === 'inline' && /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        gap: 8,
        overflowX: 'auto',
        margin: '8px -20px 0',
        padding: '3px 20px'
      }
    }, DIET_FILTERS.map(f => dietChip(f, editorialish))), mech === 'sheet' && /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        overflowX: 'auto',
        margin: '10px -20px 0',
        padding: '2px 20px'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => window.qlubFilterSheet({
        dietSel,
        setDietSel,
        sortBy,
        setSortBy
      }),
      style: ctrlBtn(n > 0)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "filter",
      size: 14,
      color: n > 0 ? 'white' : 'var(--text-strong)',
      strokeWidth: 2.2
    }), "Filters", n ? ` · ${n}` : ''), /*#__PURE__*/React.createElement("button", {
      onClick: () => window.qlubFilterSheet({
        dietSel,
        setDietSel,
        sortBy,
        setSortBy
      }),
      style: ctrlBtn(sortOn)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sliders",
      size: 14,
      color: sortOn ? 'white' : 'var(--text-strong)',
      strokeWidth: 2.2
    }), "Sort"), (n > 0 || sortOn) && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 1,
        height: 20,
        background: 'var(--line-200)',
        flex: 'none',
        margin: '0 2px'
      }
    }), sortOn && appliedChip(sortLabel, () => setSortBy('recommended'), 'sort'), (dietSel || []).map(id => appliedChip(dietLabel(id), () => toggle(id), id))), mech === 'search' && (n > 0 || sortOn) && /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        overflowX: 'auto',
        margin: '10px -20px 0',
        padding: '2px 20px'
      }
    }, sortOn && appliedChip(sortLabel, () => setSortBy('recommended'), 'sort'), (dietSel || []).map(id => appliedChip(dietLabel(id), () => toggle(id), id))));
  }

  /* QuickFit — the 2-question lead-in to Surprise me. */
  const QUICKFIT_STEPS = [{
    key: 'mood',
    q: 'How much time do you have?',
    sub: 'We\u2019ll pace your picks to match.',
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
      ic: 'utensils'
    }]
  }, {
    key: 'occasion',
    q: 'What\u2019s the occasion?',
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

  /* Shared question engine. onFinish({ mood, occasion }); onExit() backs out of step 0. */
  function QuickFitFlow({
    onFinish,
    onExit,
    compact
  }) {
    const [step, setStep] = React.useState(0);
    const [answers, setAnswers] = React.useState({});
    const cur = QUICKFIT_STEPS[step];
    const choose = v => {
      const next = {
        ...answers,
        [cur.key]: v
      };
      setAnswers(next);
      if (step < QUICKFIT_STEPS.length - 1) setStep(step + 1);else onFinish(next);
    };
    const skip = () => {
      const r = MOODS[Math.floor(Math.random() * MOODS.length)];
      const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
      onFinish({
        mood: r.id,
        occasion: o.id
      });
    };
    const back = () => {
      if (step === 0) onExit();else setStep(step - 1);
    };
    const total = QUICKFIT_STEPS.length;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: compact ? 18 : 26
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: back,
      "aria-label": "Back",
      style: {
        width: 36,
        height: 36,
        borderRadius: 999,
        border: '1px solid var(--line-200)',
        cursor: 'pointer',
        background: 'white',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 1px 2px rgba(16,12,24,0.05), 0 6px 16px -10px rgba(16,12,24,0.20)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "chevronLeft",
      size: 17,
      color: "var(--text-heading)",
      strokeWidth: 2.2
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 5
      }
    }, QUICKFIT_STEPS.map((_, i) => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: i === step ? 26 : 8,
        height: 4,
        borderRadius: 999,
        background: i <= step ? 'linear-gradient(90deg, var(--accent), #a855f7)' : 'var(--line-300, rgba(0,0,0,0.10))',
        transition: 'width 320ms cubic-bezier(.2,.7,.2,1), background 320ms'
      }
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontVariantNumeric: 'tabular-nums',
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: '0.04em',
        color: 'var(--text-tertiary)'
      }
    }, String(step + 1).padStart(2, '0'), /*#__PURE__*/React.createElement("span", {
      style: {
        opacity: 0.45
      }
    }, ' / ' + String(total).padStart(2, '0')))), /*#__PURE__*/React.createElement("button", {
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
        gap: 7,
        marginBottom: 13,
        padding: '5px 12px 5px 9px',
        borderRadius: 999,
        background: 'linear-gradient(135deg, rgba(125,0,212,0.09), rgba(168,85,247,0.05))',
        border: '1px solid rgba(125,0,212,0.12)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "qlub-spark",
      style: {
        display: 'inline-flex'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 13,
      color: "var(--accent)",
      strokeWidth: 2
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10.5,
        fontWeight: 700,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: 'var(--accent)'
      }
    }, "Your qlub concierge")), /*#__PURE__*/React.createElement("div", {
      key: step,
      className: "screen-in",
      style: {
        marginBottom: compact ? 20 : 24
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: compact ? 27 : 31,
        fontWeight: 400,
        color: 'var(--text-heading)',
        letterSpacing: '-0.03em',
        lineHeight: 1.08,
        fontFamily: '"Instrument Serif", Georgia, serif'
      }
    }, cur.q), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)',
        marginTop: 8,
        letterSpacing: '-0.01em',
        lineHeight: 1.4
      }
    }, cur.sub)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 11
      }
    }, cur.options.map((o, i) => {
      const on = answers[cur.key] === o.v;
      return /*#__PURE__*/React.createElement("button", {
        key: o.v,
        className: "qf-card",
        onClick: () => choose(o.v),
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          textAlign: 'left',
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: on ? 'linear-gradient(135deg, rgba(125,0,212,0.055), rgba(168,85,247,0.03))' : 'white',
          borderRadius: 18,
          padding: '14px 15px',
          border: on ? '1.5px solid var(--accent)' : '1px solid var(--line-200)',
          boxShadow: on ? '0 2px 6px rgba(125,0,212,0.10), 0 16px 34px -16px rgba(125,0,212,0.34)' : '0 1px 2px rgba(16,12,24,0.04), 0 10px 26px -16px rgba(16,12,24,0.16)',
          animationDelay: i * 70 + 'ms'
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 50,
          height: 50,
          borderRadius: 15,
          flex: 'none',
          background: on ? 'linear-gradient(150deg, var(--accent), #a855f7)' : 'linear-gradient(155deg, var(--accent-soft), #ffffff)',
          display: 'grid',
          placeItems: 'center',
          boxShadow: on ? '0 6px 14px -4px rgba(125,0,212,0.5)' : 'inset 0 0 0 1px rgba(125,0,212,0.08)',
          transition: 'background 180ms, box-shadow 180ms'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: o.ic,
        size: 22,
        color: on ? 'white' : 'var(--accent)',
        strokeWidth: 1.6
      })), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          minWidth: 0
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 15.5,
          fontWeight: 700,
          color: 'var(--text-heading)',
          letterSpacing: '-0.02em'
        }
      }, o.l), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          color: 'var(--text-secondary)',
          marginTop: 2,
          letterSpacing: '-0.01em'
        }
      }, o.d)), /*#__PURE__*/React.createElement("div", {
        style: {
          width: 28,
          height: 28,
          borderRadius: 999,
          flex: 'none',
          display: 'grid',
          placeItems: 'center',
          background: on ? 'var(--accent)' : 'transparent',
          border: on ? '0' : '1px solid var(--line-300, rgba(0,0,0,0.12))',
          transition: 'background 160ms, border-color 160ms'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: on ? 'check' : 'arrowRight',
        size: on ? 15 : 14,
        color: on ? 'white' : 'var(--text-tertiary)',
        strokeWidth: 2.4
      })));
    })));
  }

  /* Full-screen version — reached from the Surprise-me pill. */
  function QuickFitScreen({
    state,
    dispatch
  }) {
    const finish = fit => {
      dispatch({
        type: 'setFit',
        fit: {
          mood: fit.mood || null,
          occasion: fit.occasion || null,
          budget: 'any',
          diet: []
        }
      });
      dispatch({
        type: 'goto',
        screen: 'curating'
      });
    };
    return /*#__PURE__*/React.createElement("div", {
      className: "screen-in",
      style: {
        position: 'relative',
        minHeight: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: '54px 20px 28px',
        background: 'linear-gradient(180deg, #faf7fe 0%, var(--surface-app) 44%)',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: -140,
        right: -90,
        width: 320,
        height: 320,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(168,85,247,0.20), rgba(125,0,212,0) 70%)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      "aria-hidden": "true",
      style: {
        position: 'absolute',
        top: -70,
        left: -120,
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(125,0,212,0.12), rgba(125,0,212,0) 70%)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(QuickFitFlow, {
      onFinish: finish,
      onExit: () => dispatch({
        type: 'goto',
        screen: 'menu'
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        marginTop: 20,
        fontSize: 11.5,
        color: 'var(--text-tertiary)',
        letterSpacing: '-0.01em'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 12,
      color: "var(--text-tertiary)",
      strokeWidth: 2
    }), "Two quick taps \u2014 then a menu made for right now.")));
  }

  /* Bottom-sheet version — "Try again" from the curated page. props: onClose, onDone(fit). */
  function QuickFitSheet({
    onClose,
    onDone
  }) {
    const [shown, setShown] = React.useState(false);
    React.useEffect(() => {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }, []);
    const close = () => {
      setShown(false);
      setTimeout(onClose, 240);
    };
    const done = fit => {
      setShown(false);
      setTimeout(() => onDone(fit), 200);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        zIndex: 90
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: close,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'rgba(15,10,25,0.42)',
        opacity: shown ? 1 : 0,
        transition: 'opacity 240ms',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--surface-app)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: '10px 20px 28px',
        boxShadow: '0 -12px 40px rgba(0,0,0,0.24)',
        transform: shown ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 300ms cubic-bezier(.2,0,0,1)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 4,
        borderRadius: 999,
        background: 'var(--line-400, rgba(0,0,0,0.14))',
        margin: '0 auto 16px'
      }
    }), /*#__PURE__*/React.createElement(QuickFitFlow, {
      onFinish: done,
      onExit: close,
      compact: true
    })));
  }

  /* Favourites bottom sheet — dishes + restaurants, scrollable. props: dispatch, onClose. */
  const FAV_DISH_IDS = ['s02', 'n03', 'd02'];
  function FavouritesSheet({
    dispatch,
    onClose
  }) {
    const [shown, setShown] = React.useState(false);
    React.useEffect(() => {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }, []);
    const close = () => {
      setShown(false);
      setTimeout(onClose, 240);
    };
    const go = fn => {
      setShown(false);
      setTimeout(() => {
        onClose();
        fn();
      }, 200);
    };
    const dishes = FAV_DISH_IDS.map(id => (window.MENU || []).find(m => m.id === id)).filter(Boolean);
    const hd = t => /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        color: 'var(--text-tertiary)',
        padding: '2px 2px 6px'
      }
    }, t);
    const row = (children, key, onClick) => /*#__PURE__*/React.createElement("div", {
      key: key,
      role: "button",
      tabIndex: 0,
      onClick: onClick,
      onKeyDown: e => {
        if (e.key === 'Enter' || e.key === ' ') onClick();
      },
      style: {
        background: 'white',
        borderRadius: 14,
        padding: '10px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        border: '1px solid var(--line-200)',
        cursor: 'pointer'
      }
    }, children);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        zIndex: 90
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: close,
      style: {
        position: 'absolute',
        inset: 0,
        background: 'rgba(15,10,25,0.42)',
        opacity: shown ? 1 : 0,
        transition: 'opacity 240ms',
        backdropFilter: 'blur(2px)',
        WebkitBackdropFilter: 'blur(2px)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        background: 'var(--surface-app)',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        boxShadow: '0 -12px 40px rgba(0,0,0,0.24)',
        transform: shown ? 'translateY(0)' : 'translateY(100%)',
        transition: 'transform 300ms cubic-bezier(.2,0,0,1)',
        display: 'flex',
        flexDirection: 'column',
        maxHeight: '82%'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '10px 20px 8px',
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 4,
        borderRadius: 999,
        background: 'var(--line-400, rgba(0,0,0,0.14))',
        margin: '0 auto 14px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 19,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, "Your Favourites"), /*#__PURE__*/React.createElement("button", {
      onClick: close,
      "aria-label": "Close",
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'rgba(0,0,0,0.05)',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "x",
      size: 15,
      color: "var(--text-secondary)",
      strokeWidth: 2.4
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: 'var(--text-secondary)',
        marginTop: 2,
        letterSpacing: '-0.01em'
      }
    }, dishes.length, " ", dishes.length === 1 ? 'dish' : 'dishes')), /*#__PURE__*/React.createElement("div", {
      className: "hide-scrollbar",
      style: {
        overflowY: 'auto',
        padding: '6px 20px 28px',
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, dishes.map(m => row(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 40,
        height: 40,
        borderRadius: 11,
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
        fontSize: 13,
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
        width: 32,
        height: 32,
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
      size: 14,
      color: "white",
      strokeWidth: 2.4
    }))), m.id, () => go(() => dispatch({
      type: 'openDish',
      id: m.id
    })))))));
  }

  /* Animated "orders today" chip — shared by the product cards and the
   * Popular Right Now shelf. When the item has a Most Ordered / Chef badge it
   * vertically swipes between the badge and the live order count; otherwise it
   * just shows the order count. */
  function OrderChip({
    item,
    badge
  }) {
    const orders = window.ordersToday ? window.ordersToday(item) : 0;
    // Sparse: only badged items or the busiest few carry a live count.
    const show = !!badge || (function () {
      if (!window.ordersToday || !Array.isArray(window.MENU)) return false;
      const all = window.MENU.map(m => window.ordersToday(m)).sort((a, b) => b - a);
      const cut = all[Math.max(0, Math.ceil(all.length * 0.22) - 1)] || 0;
      return orders >= cut && orders > 0;
    })();
    if (!show) return null;
    const line = (kids, extra) => /*#__PURE__*/React.createElement("span", {
      style: {
        height: 22,
        padding: '0 9px',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        fontSize: 10,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.005em',
        whiteSpace: 'nowrap',
        ...(extra || {})
      }
    }, kids);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        height: 22,
        overflow: 'hidden',
        borderRadius: 999,
        background: 'rgba(255,255,255,0.86)',
        backdropFilter: 'blur(10px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(10px) saturate(1.4)',
        border: '1px solid rgba(255,255,255,0.7)',
        boxShadow: '0 4px 14px rgba(0,0,0,0.22)'
      }
    }, badge ? /*#__PURE__*/React.createElement("div", {
      className: "chip-swipe",
      style: {
        display: 'flex',
        flexDirection: 'column'
      }
    }, line(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
      name: badge === 'Most Ordered' ? 'trendingUp' : 'starFill',
      size: 10,
      color: "var(--accent)",
      strokeWidth: 2.4
    }), " ", badge), {
      width: '100%'
    }), line(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
      name: "flameHot",
      size: 11,
      color: "var(--accent)",
      strokeWidth: 2.4
    }), " ", orders, " orders"), {
      width: '100%'
    })) : line(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
      name: "flameHot",
      size: 11,
      color: "var(--accent)",
      strokeWidth: 2.4
    }), " ", orders, " orders")));
  }
  window.FiltersBar = FiltersBar;
  window.CalmSearchBar = CalmSearchBar;
  window.DiningChip = DiningChip;
  window.DiningSheet = DiningSheet;
  window.OrderChip = OrderChip;
  window.FilterSortSheet = FilterSortSheet;
  window.qlubSortMenu = qlubSortMenu;
  window.QuickFitScreen = QuickFitScreen;
  window.QuickFitSheet = QuickFitSheet;
  window.FavouritesSheet = FavouritesSheet;
})();