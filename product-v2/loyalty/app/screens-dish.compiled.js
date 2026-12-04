/* compiled from app/screens-dish.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Dish detail screen — opened when the user taps a dish card anywhere
 * in the app. Surfaces:
 *   - Media carousel (photos + a "video" tile)
 *   - Title, price, kcal/prep/rating, dietary tags
 *   - Long description + ingredient/allergen disclosure
 *   - Mandatory options (e.g. doneness for steak) and add-ons
 *   - Special instructions
 *   - qlub AI panel: ask about taste, allergens, fit, pairing
 *   - "Pairs well with" upsell rail
 *   - Sticky add-to-order bar with computed total
 */

const {
  Icon,
  MENU,
  TAG,
  RESTAURANT,
  Money: DSMoney2,
  KcalChip: KcalChip2,
  DietChip: DietChip2,
  iconBtn: iconBtnStyle
} = window;

/* ===================== option/addon catalog ===================== */

function optionsFor(item) {
  // Returns { mandatory: Group[], addons: AddonGroup[] } based on item shape.
  // A Group is { id, label, sub, required, choices: [{id, label, sub, delta}] }
  const m = [];
  const a = [];

  // ── Mandatory choices ──
  if (item.cuts && item.cuts.length) {
    m.push({
      id: 'cut',
      label: 'Choose your cut',
      sub: 'Required · price depends on the cut',
      required: true,
      choices: item.cuts.map(c => ({
        id: c.id,
        label: c.label,
        sub: c.sub + ' · ⃃' + c.price,
        delta: c.price - item.price
      }))
    });
  }
  if (/steak|striploin|wagyu|beef|lamb/i.test(item.name) && item.cat === 'Mains') {
    m.push({
      id: 'doneness',
      label: 'How would you like it cooked?',
      sub: 'Required · chef recommends medium-rare',
      required: true,
      choices: [{
        id: 'rare',
        label: 'Rare',
        sub: 'Cool red centre',
        delta: 0
      }, {
        id: 'mediumrare',
        label: 'Medium Rare',
        sub: 'Warm pink centre · chef\u2019s pick',
        delta: 0
      }, {
        id: 'medium',
        label: 'Medium',
        sub: 'Hint of pink',
        delta: 0
      }, {
        id: 'mediumwell',
        label: 'Medium Well',
        sub: 'Mostly cooked',
        delta: 0
      }, {
        id: 'welldone',
        label: 'Well Done',
        sub: 'No pink',
        delta: 0
      }]
    });
  }
  if (/chicken|duck|quail|barramundi|cod|snapper/i.test(item.name) && item.cat === 'Mains') {
    m.push({
      id: 'salt',
      label: 'Salt preference',
      sub: 'Required',
      required: true,
      choices: [{
        id: 'reg',
        label: 'Standard',
        delta: 0
      }, {
        id: 'low',
        label: 'Low Salt',
        delta: 0
      }, {
        id: 'none',
        label: 'No Added Salt',
        delta: 0
      }]
    });
  }
  if (item.cat === 'Drinks' && /coffee|cold brew|long black|martini|cappucc/i.test(item.name)) {
    m.push({
      id: 'milk',
      label: 'Milk',
      sub: 'Required',
      required: true,
      choices: [{
        id: 'none',
        label: 'Black',
        delta: 0
      }, {
        id: 'full',
        label: 'Full Cream',
        delta: 0
      }, {
        id: 'oat',
        label: 'Oat',
        delta: 1
      }, {
        id: 'soy',
        label: 'Soy',
        delta: 1
      }, {
        id: 'almond',
        label: 'Almond',
        delta: 1
      }]
    });
  }
  if (/dumpling|pork & prawn/i.test(item.name)) {
    m.push({
      id: 'portion',
      label: 'Portion',
      sub: 'Required',
      required: true,
      choices: [{
        id: '6',
        label: 'Six',
        sub: 'House portion',
        delta: 0
      }, {
        id: '12',
        label: 'Twelve',
        sub: 'Made to share',
        delta: 14
      }]
    });
  }
  if (item.cat === 'Mains' && /tofu|cauliflower|risotto/i.test(item.name)) {
    m.push({
      id: 'spice',
      label: 'Spice level',
      sub: 'Required',
      required: true,
      choices: [{
        id: 'mild',
        label: 'Mild',
        delta: 0
      }, {
        id: 'med',
        label: 'Medium',
        delta: 0
      }, {
        id: 'hot',
        label: 'Hot',
        delta: 0
      }]
    });
  }
  if (item.cat === 'Desserts' && /sundae|affogato|tart|pudding|fondant/i.test(item.name)) {
    m.push({
      id: 'icecream',
      label: 'Ice cream choice',
      sub: 'Required',
      required: true,
      choices: [{
        id: 'van',
        label: 'Vanilla Bean',
        delta: 0
      }, {
        id: 'malt',
        label: 'Malted Milk',
        delta: 0
      }, {
        id: 'salt',
        label: 'Salted Caramel',
        delta: 1
      }, {
        id: 'pist',
        label: 'Pistachio',
        delta: 1
      }]
    });
  }
  if (item.cat === 'Starters') {
    m.push({
      id: 'dip',
      label: 'Dipping sauce',
      required: true,
      choices: [{
        id: 'aioli',
        label: 'Roasted Garlic Aioli',
        delta: 0
      }, {
        id: 'romesco',
        label: 'Smoked Romesco',
        delta: 0
      }, {
        id: 'harissa',
        label: 'Whipped Harissa',
        delta: 1
      }]
    });
  }

  // ── Add-ons by category ──
  if (item.cat === 'Mains') {
    a.push({
      id: 'extras',
      label: 'Make it yours',
      sub: 'Optional',
      choices: [{
        id: 'side-chips',
        label: 'Add Triple-Cooked Chips',
        delta: 8
      }, {
        id: 'side-greens',
        label: 'Add Buttered Greens',
        delta: 7
      }, {
        id: 'sauce-pep',
        label: 'Add Peppercorn Sauce',
        delta: 3
      }, {
        id: 'sauce-bear',
        label: 'Add Béarnaise',
        delta: 3
      }, {
        id: 'add-egg',
        label: 'Add Fried Egg',
        delta: 4
      }, {
        id: 'add-cheese',
        label: 'Extra Cheese',
        delta: 3
      }]
    });
  } else if (item.cat === 'Starters') {
    a.push({
      id: 'extras',
      label: 'Add ons',
      required: true,
      choices: [{
        id: 'bread',
        label: 'Add Sourdough',
        delta: 4,
        nested: {
          id: 'breadstyle',
          label: 'Choose your sourdough',
          choices: [{
            id: 'premium',
            label: 'Premium Sourdough',
            delta: 2
          }, {
            id: 'aged',
            label: 'Aged Sourdough',
            delta: 3
          }]
        }
      }, {
        id: 'truffle',
        label: 'Add Shaved Truffle (+15g)',
        delta: 12
      }, {
        id: 'caviar',
        label: 'Top with Avruga Caviar',
        delta: 14
      }]
    });
    a.push({
      id: 'extras2',
      label: 'Extra bites',
      qty: true,
      limit: 5,
      choices: [{
        id: 'olives',
        label: 'Marinated Olives',
        delta: 5
      }, {
        id: 'focaccia',
        label: 'Warm Focaccia',
        delta: 4
      }, {
        id: 'butter',
        label: 'Whipped Cultured Butter',
        delta: 3
      }]
    });
  } else if (item.cat === 'Drinks') {
    a.push({
      id: 'extras',
      label: 'Customise',
      sub: 'Optional',
      choices: [{
        id: 'double',
        label: 'Make it Double',
        delta: 6
      }, {
        id: 'lessice',
        label: 'Less Ice',
        delta: 0
      }, {
        id: 'noice',
        label: 'No Ice',
        delta: 0
      }, {
        id: 'lime',
        label: 'Extra Lime',
        delta: 0
      }]
    });
  } else if (item.cat === 'Desserts') {
    a.push({
      id: 'extras',
      label: 'Add something',
      sub: 'Optional',
      choices: [{
        id: 'frangelico',
        label: 'Frangelico Shot',
        delta: 4
      }, {
        id: 'cream',
        label: 'Double Cream',
        delta: 3
      }, {
        id: 'scoop',
        label: 'Extra Scoop',
        delta: 5
      }, {
        id: 'berries',
        label: 'Fresh Berries',
        delta: 4
      }]
    });
  } else if (item.cat === 'Sides') {
    a.push({
      id: 'extras',
      label: 'Top it',
      sub: 'Optional',
      choices: [{
        id: 'truffle',
        label: 'Add Truffle Oil',
        delta: 4
      }, {
        id: 'cheese',
        label: 'Add Grated Pecorino',
        delta: 3
      }]
    });
  }
  return {
    mandatory: m,
    addons: a
  };
}

/* ===================== media gallery ===================== */

function buildMedia(item) {
  // Real, dish-relevant food photos + a "video" tile.
  const extra = window.foodPhotoSet ? window.foodPhotoSet(item, 3, 800, 600) : [];
  const photos = [item.img, ...extra].filter(Boolean);
  return [...photos.map((src, i) => ({
    kind: 'photo',
    src,
    key: 'p' + i
  })), {
    kind: 'video',
    poster: photos[0],
    key: 'v0',
    dur: '0:24'
  }];
}

/* ===================== AI prompts ===================== */

const AI_QUICK = [{
  id: 'fit',
  label: 'How does this fit me?',
  icon: 'sparkles'
}, {
  id: 'taste',
  label: 'What does it actually taste like?',
  icon: 'flame'
}, {
  id: 'reviews',
  label: 'What do reviews say?',
  icon: 'star'
}, {
  id: 'allerg',
  label: 'Allergens & ingredients',
  icon: 'info'
}, {
  id: 'pair',
  label: 'Pair it with a wine',
  icon: 'award'
}, {
  id: 'lighter',
  label: 'Lighter version?',
  icon: 'leaf'
}];
function aiAnswerFor(promptId, item) {
  const name = item.name;
  const k = item.kcal;
  switch (promptId) {
    case 'fit':
      return `Based on what you've ordered before — leaner proteins, a preference for citrus and acidity — ${name} is a strong match. At ${k} kcal it sits in your usual range, and the flavour profile leans the way you tend to. **Match score: 87%.**`;
    case 'reviews':
      {
        const g = window.GOOGLE_DISH && window.GOOGLE_DISH[item.id];
        if (!g) return `No review data on this one yet — ask the floor team.`;
        const top = g.reviews.slice(0, 2);
        const lines = top.map(r => `**${r.author}** (★${r.rating}, ${r.date}): “${r.snippet}”`).join('\n\n');
        return `**★ ${g.rating.toFixed(1)}** across ${g.mentions} Google reviews that mention this dish. Two of the most-cited:\n\n${lines}\n\nThe pattern across reviews is consistent — diners single out the execution, and most order it again on return visits.`;
      }
    case 'taste':
      return `Expect a balance of richness and brightness: the base is savoury and full, lifted by acidity and a textural counterpoint. It's not subtle, but it's not heavy either — guests describe it as "the one I keep thinking about."`;
    case 'allerg':
      return `**Likely contains:** dairy, gluten, traces of nuts. **Gluten-free on request** — let the kitchen know in special instructions. The dish is prepared in a kitchen that handles shellfish.`;
    case 'pair':
      return item.cat === 'Mains' ? `Sommelier suggests the **2022 Voyager Estate Chardonnay** (⃃18/glass) — citrus and oak cut through the richness. For red, the **d'Arenberg Shiraz** holds up beautifully.` : `Try the **Cucumber & Yuzu Spritz** (⃃14) — bright, low-ABV, won't compete. If you want alcohol, a **glass of Pinot Noir** keeps things light.`;
    case 'lighter':
      return `Ask the kitchen to dress lightly and serve sauces on the side — drops the dish to ~${Math.round(k * 0.78)} kcal without losing the structure. Or look at the **Charred Cauliflower Steak** in the same flavour family.`;
    default:
      return `Happy to dig into anything specific — taste, fit, prep, pairing.`;
  }
}

/* ===================== upsell pairing ===================== */

function pairsFor(item) {
  // Logical complements by category.
  let pool;
  if (item.cat === 'Starters') pool = MENU.filter(m => m.cat === 'Mains');else if (item.cat === 'Mains') pool = MENU.filter(m => m.cat === 'Sides' || m.cat === 'Drinks');else if (item.cat === 'Sides') pool = MENU.filter(m => m.cat === 'Mains');else if (item.cat === 'Drinks') pool = MENU.filter(m => m.cat === 'Desserts' || m.cat === 'Starters');else if (item.cat === 'Desserts') pool = MENU.filter(m => m.cat === 'Drinks');else pool = MENU;

  // Stable deterministic ordering by id-derived hash.
  const seed = (item.id.charCodeAt(0) + item.id.charCodeAt(item.id.length - 1)) % pool.length;
  return [pool[seed % pool.length], pool[(seed + 7) % pool.length], pool[(seed + 13) % pool.length]].filter(Boolean).filter((v, i, arr) => arr.findIndex(x => x.id === v.id) === i).slice(0, 3);
}

/* ===================== DishScreen ===================== */

function DishScreen({
  state,
  dispatch
}) {
  const item = MENU.find(m => m.id === state.dishId);
  if (!item) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '120px 20px 0',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--text-secondary)'
      }
    }, "This dish couldn't be found."), /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'goto',
        screen: 'menu'
      }),
      style: {
        marginTop: 16,
        height: 44,
        padding: '0 24px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'var(--ink-800)',
        color: 'white',
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 700
      }
    }, "Back to Menu"));
  }
  const {
    mandatory,
    addons
  } = React.useMemo(() => optionsFor(item), [item.id]);
  const cartLine = state.cart.find(c => c.id === item.id);
  const prefill = state.editId === item.id && cartLine && cartLine.sel ? cartLine.sel : null;
  const media = React.useMemo(() => buildMedia(item), [item.id]);
  const pairs = React.useMemo(() => pairsFor(item), [item.id]);
  const [mediaIdx, setMediaIdx] = React.useState(0);
  const [editMode, setEditMode] = React.useState(() => state.editId === item.id);
  const [qty, setQty] = React.useState(() => prefill ? prefill.qty || 1 : 1);
  const [picks, setPicks] = React.useState(() => {
    // Pre-select the "chef's pick" of any required group (the one with the matching sub).
    if (prefill) return {
      ...prefill.picks
    };
    const init = {};
    mandatory.forEach(g => {
      const chefPick = g.choices.find(c => c.sub && /chef/i.test(c.sub));
      if (chefPick) init[g.id] = chefPick.id;
    });
    return init;
  });
  const [extras, setExtras] = React.useState(() => prefill ? {
    ...prefill.extras
  } : {}); // { [choiceId]: { qty, sub } }
  const [note, setNote] = React.useState(() => prefill ? prefill.note || '' : state.savedNote || '');
  const [liked, setLiked] = React.useState(() => (state.favourites || []).includes(item.id));

  // AI state
  const [aiAsked, setAiAsked] = React.useState(null); // promptId
  const [aiTyping, setAiTyping] = React.useState(false);
  const [aiText, setAiText] = React.useState('');
  const askAi = id => {
    setAiAsked(id);
    setAiTyping(true);
    setAiText('');
    const full = aiAnswerFor(id, item);
    let i = 0;
    const tick = () => {
      if (i >= full.length) {
        setAiTyping(false);
        return;
      }
      i = Math.min(full.length, i + Math.max(2, Math.floor(Math.random() * 5)));
      setAiText(full.slice(0, i));
      setTimeout(tick, 12);
    };
    setTimeout(tick, 280);
  };
  const [missingGroups, setMissingGroups] = React.useState({});
  const groupRefs = React.useRef({});
  const startEdit = () => {
    const line = state.cart.find(c => c.id === item.id);
    if (line && line.sel) {
      setQty(line.sel.qty || 1);
      setPicks({
        ...line.sel.picks
      });
      setExtras({
        ...line.sel.extras
      });
      setNote(line.sel.note || '');
    }
    setEditMode(true);
  };
  const setPick = (groupId, choiceId) => {
    setPicks(p => ({
      ...p,
      [groupId]: choiceId
    }));
    setMissingGroups(mg => mg[groupId] ? {
      ...mg,
      [groupId]: false
    } : mg);
  };
  const ADDON_LIMIT = 5;
  const totalAddonQty = Object.values(extras).reduce((n, e) => n + (e.qty || 1), 0);
  const addonChoiceById = {};
  addons.forEach(g => g.choices.forEach(c => {
    addonChoiceById[c.id] = c;
  }));
  const toggleExtra = id => setExtras(s => {
    const n = {
      ...s
    };
    if (n[id]) {
      delete n[id];
    } else {
      const used = Object.values(s).reduce((a, e) => a + (e.qty || 1), 0);
      if (used >= ADDON_LIMIT) return s;
      n[id] = {
        qty: 1,
        sub: null
      };
    }
    return n;
  });
  const setExtraSub = (id, subId) => setExtras(s => s[id] ? {
    ...s,
    [id]: {
      ...s[id],
      sub: s[id].sub === subId ? null : subId
    }
  } : s);
  const bumpExtraQty = (id, d) => setExtras(s => {
    const cur = s[id] || {
      qty: 0,
      sub: null
    };
    const others = Object.entries(s).reduce((a, [k, e]) => a + (k === id ? 0 : e.qty || 1), 0);
    let q = (cur.qty || 0) + d;
    q = Math.max(0, Math.min(q, ADDON_LIMIT - others));
    const n = {
      ...s
    };
    if (q <= 0) delete n[id];else n[id] = {
      ...cur,
      qty: q
    };
    return n;
  });

  // Compute total (choice delta + chosen nested sub delta) × qty
  const extrasDelta = Object.entries(extras).reduce((acc, [id, e]) => {
    const c = addonChoiceById[id];
    if (!c) return acc;
    let d = c.delta;
    if (c.nested && e.sub) {
      const sc = c.nested.choices.find(x => x.id === e.sub);
      if (sc) d += sc.delta;
    }
    return acc + d * (e.qty || 1);
  }, 0);
  const mandatoryDelta = mandatory.reduce((acc, g) => {
    const choice = g.choices.find(c => c.id === picks[g.id]);
    return acc + (choice?.delta || 0);
  }, 0);
  const unitTotal = (item.sale || item.price) + mandatoryDelta + extrasDelta;
  const cutGroup = mandatory.find(g => g.id === 'cut');
  const cutChosen = cutGroup ? cutGroup.choices.find(c => c.id === picks.cut) : null;
  const headerAmount = item.priceOnSelection && !cutChosen ? 'Price on selection' : item.price + (cutChosen ? cutChosen.delta : 0);
  const lineTotal = unitTotal * qty;
  const ready = mandatory.every(g => !g.required || picks[g.id]);
  const inCart = state.cart.find(c => c.id === item.id);
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const addNow = () => {
    if (!ready) {
      const miss = {};
      let firstId = null;
      mandatory.forEach(g => {
        if (g.required && !picks[g.id]) {
          miss[g.id] = true;
          if (!firstId) firstId = g.id;
        }
      });
      setMissingGroups(miss);
      const node = firstId && groupRefs.current[firstId];
      if (node && node.scrollIntoView) node.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      return;
    }
    const optionLabels = mandatory.flatMap(g => {
      const c = g.choices.find(x => x.id === picks[g.id]);
      return c ? [c.label] : [];
    });
    const extraLabels = Object.entries(extras).flatMap(([id, e]) => {
      const c = addonChoiceById[id];
      if (!c) return [];
      let lbl = c.label;
      if (c.nested && e.sub) {
        const sc = c.nested.choices.find(x => x.id === e.sub);
        if (sc) lbl += ' — ' + sc.label;
      }
      if ((e.qty || 1) > 1) lbl += ' ×' + e.qty;
      return [lbl];
    });
    const prefs = [...optionLabels, ...extraLabels];
    const sel = {
      picks: {
        ...picks
      },
      extras: {
        ...extras
      },
      qty,
      note: note.trim()
    };
    const meta = {
      note: note.trim(),
      prefs,
      sel
    };
    if (editMode) {
      dispatch({
        type: 'update',
        id: item.id,
        qty,
        meta
      });
      dispatch({
        type: 'goto',
        screen: state.editReturn || 'menu'
      });
    } else {
      dispatch({
        type: 'add',
        item,
        qty,
        meta
      });
      dispatch({
        type: 'goto',
        screen: 'menu'
      });
    }
  };

  // Track scroll for the collapsed header swap
  const rootRef = React.useRef(null);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const el = rootRef.current?.parentElement;
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > 220);
    el.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: rootRef,
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      padding: '54px 16px 8px',
      background: scrolled ? 'rgba(248,248,251,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      transition: 'background 180ms ease'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: state.prev || 'menu'
    }),
    style: overlayIconBtn(scrolled),
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 20,
    color: scrolled ? 'var(--ink-700)' : 'white'
  })), scrolled && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '0 12px',
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      color: 'var(--text-heading)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, item.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      if (!state.loggedIn) {
        window.qlubToast('Sign in to save to your list', 'heart');
        dispatch({
          type: 'requireLoginFav',
          id: item.id
        });
        return;
      }
      window.qlubToast(liked ? 'Removed from saved' : 'Saved to your list', 'heart');
      setLiked(l => !l);
      dispatch({
        type: 'toggleFav',
        id: item.id
      });
    },
    style: overlayIconBtn(scrolled),
    "aria-label": "Save"
  }, /*#__PURE__*/React.createElement("span", {
    key: liked ? 'on' : 'off',
    className: liked ? 'success-tick' : '',
    style: {
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: liked ? 'heartFill' : 'heart',
    size: 18,
    color: liked ? 'var(--status-alert)' : scrolled ? 'var(--ink-700)' : 'white',
    strokeWidth: 1.8
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.qlubShare && window.qlubShare(item),
    style: overlayIconBtn(scrolled),
    "aria-label": "Share dish"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "share",
    size: 17,
    color: scrolled ? 'var(--ink-700)' : 'white',
    strokeWidth: 2,
    style: { transform: 'translateY(-0.5px)' }
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -100,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(MediaCarousel, {
    media: media,
    accent: item.accent,
    name: item.name,
    idx: mediaIdx,
    setIdx: setMediaIdx
  })), cartLine && !editMode && /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '14px 20px 0',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 14px',
      borderRadius: 14,
      background: 'var(--surface-app)',
      boxShadow: 'inset 0 0 0 1px var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shoppingBag",
    size: 16,
    color: "var(--accent)",
    strokeWidth: 2
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "\u201C", item.name, "\u201D is already in your basket"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, "Want to edit it?")), /*#__PURE__*/React.createElement("button", {
    onClick: startEdit,
    style: {
      flex: 'none',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      padding: '8px 16px',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Edit")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginBottom: 10,
      flexWrap: 'wrap'
    }
  }, window.OrderChip && /*#__PURE__*/React.createElement(window.OrderChip, {
    item: item,
    badge: (item.badges || []).find(b => b === 'Most Ordered' || /chef/i.test(b)) || (item.badges || [])[0]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 400,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      letterSpacing: '-0.025em',
      lineHeight: 1.1,
      color: 'var(--text-heading)'
    }
  }, item.name), item.subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, item.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em'
    }
  }, item.cat), state.personalized && window.Palate.palateBoosted(item) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'flex',
      alignItems: 'flex-start',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(window.Icon, {
    name: "dna",
    size: 13,
    color: "var(--accent)",
    strokeWidth: 2,
    style: {
      marginTop: 3,
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 14,
      color: 'var(--accent)',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      lineHeight: 1.35,
      letterSpacing: '-0.01em'
    }
  }, "In your DNA \u2014 ", window.Palate.palateReason(item).replace(/\.$/, ''), ".")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      paddingBottom: 14,
      borderBottom: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    icon: "flame",
    v: item.kcal,
    u: "kcal"
  }), /*#__PURE__*/React.createElement(Stat, {
    icon: "running",
    v: Math.round(item.kcal / 4),
    u: "min walk"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), item.sale ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      textDecoration: 'line-through',
      color: 'var(--text-tertiary)',
      fontWeight: 600,
      fontSize: 16,
      letterSpacing: '-0.02em',
      fontFeatureSettings: '"tnum"'
    }
  }, "⃃", item.price), /*#__PURE__*/React.createElement(window.Money, {
    amount: item.sale,
    size: "lg"
  })) : /*#__PURE__*/React.createElement(window.Money, {
    amount: headerAmount,
    size: "lg"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      fontSize: 14,
      color: 'var(--text-primary)',
      lineHeight: 1.55,
      letterSpacing: '-0.01em'
    }
  }, item.desc), item.tags.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8,
      flexWrap: 'wrap'
    }
  }, item.tags.map(t => /*#__PURE__*/React.createElement(DietChip2, {
    key: t,
    id: t
  }))), /*#__PURE__*/React.createElement(window.qlubAI.AISafeForYou, {
    item: item
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(AiPanel, {
    asked: aiAsked,
    typing: aiTyping,
    text: aiText,
    onAsk: askAi,
    item: item
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(window.GoogleSocialModule, {
    item: item,
    dispatch: dispatch
  })), mandatory.map(g => /*#__PURE__*/React.createElement(ChoiceGroup, {
    key: g.id,
    group: g,
    error: !!missingGroups[g.id],
    innerRef: el => {
      groupRefs.current[g.id] = el;
    },
    value: picks[g.id],
    onSelect: cid => setPick(g.id, cid)
  })), addons.map(g => /*#__PURE__*/React.createElement(AddonGroup, {
    key: g.id,
    group: g,
    values: extras,
    onToggle: toggleExtra,
    onSub: setExtraSub,
    onQty: bumpExtraQty,
    total: totalAddonQty,
    max: ADDON_LIMIT
  })), /*#__PURE__*/React.createElement(SpecialInstructions, {
    note: note,
    setNote: setNote,
    state: state,
    dispatch: dispatch
  }), pairs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '28px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em'
    }
  }, "Server\u2019s Suggestion"), /*#__PURE__*/React.createElement("div", {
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
  }, "Pairs Beautifully With")), /*#__PURE__*/React.createElement(window.qlubAI.AIIntent, {
    theme: "pair"
  }, "qlub picks")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, pairs.map(p => /*#__PURE__*/React.createElement(PairRow, {
    key: p.id,
    item: p,
    anchor: item,
    dispatch: dispatch,
    onAdd: () => dispatch({
      type: 'add',
      item: p
    }),
    onOpen: () => dispatch({
      type: 'openDish',
      id: p.id
    }),
    inCart: state.cart.find(c => c.id === p.id)
  })))), !window.__viewOnly && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 40,
      marginTop: 28,
      padding: '24px 16px 22px',
      background: 'linear-gradient(180deg, rgba(248,248,251,0) 0%, rgba(248,248,251,0.92) 30%, var(--surface-app) 70%)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'white',
      borderRadius: 999,
      padding: 4,
      boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
      border: '1px solid var(--line-200)',
      height: 56
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(q => Math.max(1, q - 1)),
    style: stepBtn,
    "aria-label": "Decrease"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 14,
    color: "var(--ink-700)",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 28,
      textAlign: 'center',
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-heading)',
      fontFeatureSettings: '"tnum"'
    }
  }, qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(q => Math.min(9, q + 1)),
    style: stepBtn,
    "aria-label": "Increase"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14,
    color: "var(--ink-700)",
    strokeWidth: 2.4
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: addNow,
    style: {
      flex: 1,
      height: 56,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: ready ? 'var(--ink-800)' : 'rgba(0,0,0,0.55)',
      color: 'white',
      borderRadius: 999,
      padding: '0 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: ready ? '0 12px 32px rgba(0,0,0,0.28)' : 'none',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: inCart ? 'check' : 'plus',
    size: 16,
    color: "white",
    strokeWidth: 2.4
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, editMode ? 'Save Changes' : ready ? 'Add To Order' : 'Choose Options')), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'rgba(255,255,255,0.16)',
      borderRadius: 999,
      padding: '6px 12px',
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: 3,
      fontFeatureSettings: '"tnum"'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      opacity: 0.85,
      lineHeight: 1,
      position: 'relative',
      top: -1
    }
  }, "⃃"), lineTotal.toFixed(lineTotal % 1 === 0 ? 0 : 2))))));
}

/* ===================== sub-components ===================== */

function overlayIconBtn(scrolled) {
  return {
    width: 38,
    height: 38,
    borderRadius: 999,
    border: 0,
    cursor: 'pointer',
    background: scrolled ? 'white' : 'rgba(0,0,0,0.32)',
    display: 'grid',
    placeItems: 'center',
    fontFamily: 'inherit',
    backdropFilter: scrolled ? 'none' : 'blur(8px)',
    WebkitBackdropFilter: scrolled ? 'none' : 'blur(8px)',
    boxShadow: scrolled ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
    transition: 'background 180ms ease'
  };
}
function MediaCarousel({
  media,
  accent,
  name,
  idx,
  setIdx
}) {
  const trackRef = React.useRef(null);
  const userScrolled = React.useRef(false);
  React.useEffect(() => {
    const el = trackRef.current;
    if (!el || userScrolled.current) {
      userScrolled.current = false;
      return;
    }
    const card = el.children[idx];
    if (!card) return;
    el.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth'
    });
  }, [idx]);
  const onScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const w = el.children[0]?.offsetWidth || 1;
    const next = Math.round(el.scrollLeft / w);
    if (next !== idx) {
      userScrolled.current = true;
      setIdx(Math.min(next, media.length - 1));
    }
  };

  // Pointer drag-to-swipe (mouse + touch); native scroll-snap handles the settle.
  const drag = React.useRef(null);
  const onPointerDown = e => {
    const el = trackRef.current;
    if (!el) return;
    drag.current = {
      x: e.clientX,
      left: el.scrollLeft,
      moved: false
    };
    el.style.scrollSnapType = 'none';
  };
  const onPointerMove = e => {
    const el = trackRef.current;
    if (!el || !drag.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    el.scrollLeft = drag.current.left - dx;
  };
  const endDrag = () => {
    const el = trackRef.current;
    if (!el || !drag.current) return;
    drag.current = null;
    el.style.scrollSnapType = 'x mandatory';
    const w = el.children[0]?.offsetWidth || 1;
    const n = Math.max(0, Math.min(Math.round(el.scrollLeft / w), media.length - 1));
    userScrolled.current = false;
    setIdx(n);
    el.scrollTo({
      left: n * w,
      behavior: 'smooth'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    onScroll: onScroll,
    onPointerDown: onPointerDown,
    onPointerMove: onPointerMove,
    onPointerUp: endDrag,
    onPointerLeave: endDrag,
    onDragStart: e => e.preventDefault(),
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      overflowX: 'auto',
      overflowY: 'hidden',
      scrollSnapType: 'x mandatory',
      height: 340,
      background: accent,
      touchAction: 'pan-x',
      cursor: 'grab'
    }
  }, media.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: m.key,
    style: {
      flex: 'none',
      width: 390,
      height: 340,
      scrollSnapAlign: 'start',
      position: 'relative',
      overflow: 'hidden'
    }
  }, m.kind === 'photo' ? /*#__PURE__*/React.createElement("img", {
    src: m.src,
    alt: "",
    loading: i === 0 ? 'eager' : 'lazy',
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: m.poster,
    alt: "",
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      filter: 'brightness(0.7)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: 999,
      background: 'rgba(255,255,255,0.92)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 12px 32px rgba(0,0,0,0.35)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "28",
    height: "28",
    viewBox: "0 0 24 24"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z",
    fill: "var(--ink-800)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 12,
      left: 12,
      padding: '4px 10px',
      borderRadius: 999,
      background: 'rgba(0,0,0,0.55)',
      color: 'white',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.04em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: '#ff3b30'
    }
  }), 'CHEF’S CUT · ' + m.dur))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 16,
      bottom: 18,
      padding: '4px 10px',
      borderRadius: 999,
      background: 'rgba(0,0,0,0.55)',
      color: 'white',
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      backdropFilter: 'blur(6px)',
      fontFeatureSettings: '"tnum"'
    }
  }, idx + 1, " / ", media.length), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 18,
      display: 'flex',
      justifyContent: 'center',
      gap: 5
    }
  }, media.map((m, i) => /*#__PURE__*/React.createElement("button", {
    key: m.key,
    onClick: () => {
      userScrolled.current = false;
      setIdx(i);
    },
    "aria-label": `Show ${i + 1}`,
    style: {
      width: i === idx ? 22 : 6,
      height: 6,
      borderRadius: 999,
      background: i === idx ? 'white' : 'rgba(255,255,255,0.55)',
      border: 0,
      cursor: 'pointer',
      padding: 0,
      transition: 'width 200ms ease'
    }
  }))));
}
function Stat({
  icon,
  v,
  u,
  color
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 13,
    color: color || 'var(--text-tertiary)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      fontFeatureSettings: '"tnum"'
    }
  }, v), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, u));
}

/* Special Instructions — a safety + personalization moment.
 * Signed-out: invite to bring the saved allergy profile into the order.
 * Signed-in: show the saved allergies / preferences already applied. */
function SpecialInstructions({
  note,
  setNote,
  state,
  dispatch
}) {
  const P = window.Palate && window.Palate.PALATE || {};
  const signedIn = state.loggedIn;
  const allergies = P.allergies || [];
  const flags = P.dietaryFlags || [];
  const hasProfile = allergies.length || flags.length || P.savedNote;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(SectionLabelDish, {
    label: "Special Instructions",
    optional: true
  }), !signedIn ? /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 16,
      padding: '11px 11px 11px 14px',
      marginBottom: 10,
      background: 'linear-gradient(135deg, rgba(255,255,255,0.92), rgba(255,255,255,0.74))',
      backdropFilter: 'blur(30px) saturate(180%)',
      WebkitBackdropFilter: 'blur(30px) saturate(180%)',
      border: '1px solid var(--line-200)',
      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shieldCheck",
    size: 17,
    color: "var(--accent)",
    strokeWidth: 2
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
      lineHeight: 1.2
    }
  }, "Bring your allergy profile"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--text-secondary)',
      marginTop: 1,
      lineHeight: 1.35,
      letterSpacing: '-0.01em'
    }
  }, "Saved allergies auto-flag to the kitchen.")), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'login'
    }),
    "aria-label": "Sign in to apply your saved allergy profile",
    style: {
      flex: 'none',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: '9px 15px',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
    }
  }, "Sign in ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 12,
    color: "white",
    strokeWidth: 2.6
  }))) : hasProfile ? /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 16,
      padding: '13px 14px 13px',
      marginBottom: 10,
      background: 'white',
      border: '1px solid var(--line-200)',
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
      marginBottom: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 999,
      flex: 'none',
      background: 'var(--status-live-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shieldCheck",
    size: 15,
    color: "var(--status-live)",
    strokeWidth: 2.2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "Applied from ", P.diner ? `${P.diner}\u2019s profile` : 'your profile')), /*#__PURE__*/React.createElement("button", {
    onClick: () => { if (window.qlubFoodProfile) window.qlubFoodProfile({ savedNote: state.savedNote, loggedIn: state.loggedIn, dispatch }); },
    style: {
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'var(--accent)',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 1,
      padding: 0,
      flex: 'none'
    }
  }, "Manage ", /*#__PURE__*/React.createElement(Icon, {
    name: "chevronRight",
    size: 13,
    color: "var(--accent)",
    strokeWidth: 2.4
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, allergies.map(a => /*#__PURE__*/React.createElement("span", {
    key: a.l,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: 26,
      padding: '0 10px',
      borderRadius: 999,
      background: a.level === 'Allergy' ? 'var(--status-alert-soft)' : 'var(--status-warn-soft)',
      color: a.level === 'Allergy' ? 'var(--status-alert)' : 'var(--status-warn)',
      fontSize: 11.5,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: 999,
      background: 'currentColor'
    }
  }), a.l, " \xB7 ", a.level)), flags.map(f => /*#__PURE__*/React.createElement("span", {
    key: f,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      height: 26,
      padding: '0 10px',
      borderRadius: 999,
      background: 'var(--surface-app)',
      color: 'var(--text-strong)',
      fontSize: 11.5,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      border: '1px solid var(--line-200)'
    }
  }, f))), P.savedNote && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 11,
      paddingTop: 11,
      borderTop: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    color: "var(--status-live)",
    strokeWidth: 2.6
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, "Always: ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-heading)',
      fontWeight: 600
    }
  }, `\u201c${P.savedNote}\u201d`))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      marginTop: 11,
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 12,
    color: "var(--text-tertiary)",
    strokeWidth: 2
  }), "Sent to the kitchen automatically on every order.")) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 14,
      padding: 14,
      boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    value: note,
    onChange: e => { setNote(e.target.value.slice(0, 200)); dispatch({ type: 'saveNote', note: e.target.value.slice(0, 200) }); },
    placeholder: signedIn ? 'Anything else for the kitchen for this dish?' : "Allergies, swaps, or how you'd like it. The kitchen will see this.",
    rows: 3,
    style: {
      width: '100%',
      resize: 'none',
      border: 0,
      outline: 0,
      fontFamily: 'inherit',
      fontSize: 13,
      letterSpacing: '-0.01em',
      color: 'var(--text-heading)',
      lineHeight: 1.5,
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 6,
      fontSize: 10,
      color: 'var(--text-tertiary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "The kitchen reads every note."), /*#__PURE__*/React.createElement("span", null, note.length, "/200"))));
}
function SectionLabelDish({
  label,
  optional,
  required
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, label), required && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: 'var(--status-alert)',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      background: 'var(--status-alert-soft)',
      padding: '2px 7px',
      borderRadius: 999
    }
  }, "Required"), optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: 'var(--text-tertiary)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, "Optional"));
}
function ChoiceGroup({
  group,
  value,
  onSelect,
  innerRef,
  error
}) {
  // Identify the chef's pick by the "chef" mention in its sub line
  const chefPickId = (group.choices.find(c => c.sub && /chef/i.test(c.sub)) || {}).id;
  return /*#__PURE__*/React.createElement("div", {
    ref: innerRef,
    style: {
      padding: '24px 20px 0',
      scrollMarginTop: 90
    }
  }, /*#__PURE__*/React.createElement(SectionLabelDish, {
    label: group.label,
    required: group.required
  }), error && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -6,
      marginBottom: 10,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 11.5,
      fontWeight: 700,
      color: 'var(--status-alert)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "triangle-alert",
    size: 13,
    color: "var(--status-alert)",
    strokeWidth: 2.4
  }), "Please choose an option to continue"), group.sub && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -6,
      marginBottom: 10,
      fontSize: 11,
      color: 'var(--text-secondary)'
    }
  }, group.sub), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      borderRadius: 16,
      padding: error ? 8 : 0,
      margin: error ? -8 : 0,
      background: error ? 'var(--status-alert-soft)' : 'transparent',
      boxShadow: error ? '0 0 0 1.5px var(--status-alert)' : 'none',
      transition: 'background 160ms, box-shadow 160ms'
    }
  }, group.choices.map(c => {
    const active = value === c.id;
    const isAIDefault = c.id === chefPickId;
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: () => onSelect(c.id),
      style: {
        width: '100%',
        textAlign: 'left',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'white',
        borderRadius: 14,
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow: active ? '0 0 0 2px var(--ink-800)' : '0 1px 4px rgba(0,0,0,0.04)',
        transition: 'box-shadow 140ms'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 20,
        height: 20,
        borderRadius: 999,
        flex: 'none',
        background: active ? 'var(--ink-800)' : 'white',
        border: active ? '2px solid var(--ink-800)' : '2px solid var(--line-400)',
        display: 'grid',
        placeItems: 'center',
        transition: 'all 140ms'
      }
    }, active && /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: 999,
        background: 'white'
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
        letterSpacing: '-0.01em'
      }
    }, c.label), c.sub && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-secondary)',
        marginTop: 1,
        letterSpacing: '-0.01em'
      }
    }, c.sub)), isAIDefault && /*#__PURE__*/React.createElement(window.qlubAI.AIIntent, {
      theme: "steer"
    }, "AI default"), c.delta > 0 && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.01em',
        fontFeatureSettings: '"tnum"'
      }
    }, "+ ⃃", c.delta));
  })));
}
function AddonGroup({
  group,
  values,
  onToggle,
  onSub,
  onQty,
  total,
  max
}) {
  const isQty = !!group.qty;
  const limit = group.limit || max;
  const atCap = total >= max;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(SectionLabelDish, {
    label: group.label,
    required: !!group.required,
    optional: !group.required
  }), (isQty || group.required) && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -6,
      marginBottom: 10,
      fontSize: 11,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, isQty ? `Add as many as you like \u00b7 up to ${limit} add\u2011ons \u00b7 ${max - total} left` : 'Choose at least one'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, group.choices.map(c => {
    const e = values[c.id];
    const active = !!e;
    const qty = e ? e.qty || 1 : 0;
    const nestedDelta = c.nested && e && e.sub ? (c.nested.choices.find(x => x.id === e.sub) || {}).delta || 0 : 0;
    const rowDelta = c.delta + nestedDelta;
    const nestedVaries = c.nested && new Set(c.nested.choices.map(x => x.delta)).size > 1;
    const disabled = !active && atCap;
    const priceEl = c.delta > 0 ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        color: active ? 'var(--text-heading)' : 'var(--text-heading)',
        letterSpacing: '-0.01em',
        fontFeatureSettings: '"tnum"'
      }
    }, "+ ⃃", rowDelta) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--text-tertiary)',
        fontWeight: 600
      }
    }, "Free");

    // trailing control: qty stepper (qty groups, when active) or checkbox
    let trailing;
    if (isQty && active) {
      trailing = /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flex: 'none'
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: ev => {
          ev.stopPropagation();
          onQty(c.id, -1);
        },
        style: {
          width: 26,
          height: 26,
          borderRadius: 999,
          border: '1.5px solid var(--line-400)',
          background: 'white',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'inherit'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "minus",
        size: 13,
        color: "var(--text-heading)",
        strokeWidth: 3
      })), /*#__PURE__*/React.createElement("span", {
        style: {
          minWidth: 14,
          textAlign: 'center',
          fontSize: 14,
          fontWeight: 700,
          color: 'var(--text-heading)',
          fontFeatureSettings: '"tnum"'
        }
      }, qty), /*#__PURE__*/React.createElement("button", {
        onClick: ev => {
          ev.stopPropagation();
          onQty(c.id, 1);
        },
        disabled: atCap,
        style: {
          width: 26,
          height: 26,
          borderRadius: 999,
          border: 0,
          background: atCap ? 'var(--line-400)' : 'var(--ink-800)',
          cursor: atCap ? 'default' : 'pointer',
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'inherit'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "plus",
        size: 13,
        color: "white",
        strokeWidth: 3
      })));
    } else {
      trailing = /*#__PURE__*/React.createElement("span", {
        style: {
          width: 22,
          height: 22,
          borderRadius: isQty ? 999 : 7,
          flex: 'none',
          background: active ? 'var(--ink-800)' : 'white',
          border: active ? '0' : '2px solid var(--line-400)',
          display: 'grid',
          placeItems: 'center',
          transition: 'all 140ms'
        }
      }, active && /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 13,
        color: "white",
        strokeWidth: 3
      }));
    }

    // nested modifier rows (shown once the parent add-on is active)
    const nestedBlock = active && c.nested ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 34,
        marginTop: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--text-secondary)',
        letterSpacing: '-0.01em',
        marginBottom: 2
      }
    }, c.nested.label), c.nested.choices.map(sc => {
      const subActive = e && e.sub === sc.id;
      return /*#__PURE__*/React.createElement("button", {
        key: sc.id,
        onClick: ev => {
          ev.stopPropagation();
          onSub(c.id, sc.id);
        },
        style: {
          width: '100%',
          textAlign: 'left',
          border: 0,
          cursor: 'pointer',
          fontFamily: 'inherit',
          background: 'white',
          borderRadius: 12,
          padding: '9px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: subActive ? '0 0 0 2px var(--ink-800)' : '0 1px 4px rgba(0,0,0,0.04)',
          transition: 'box-shadow 140ms'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 16,
          height: 16,
          borderRadius: 999,
          flex: 'none',
          background: subActive ? 'var(--ink-800)' : 'white',
          border: subActive ? '0' : '2px solid var(--line-400)',
          display: 'grid',
          placeItems: 'center'
        }
      }, subActive && /*#__PURE__*/React.createElement("span", {
        style: {
          width: 6,
          height: 6,
          borderRadius: 999,
          background: 'white'
        }
      })), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          fontSize: 12,
          fontWeight: 600,
          color: 'var(--text-heading)',
          letterSpacing: '-0.01em'
        }
      }, sc.label), sc.delta > 0 && /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 700,
          color: subActive ? 'var(--text-heading)' : 'var(--text-secondary)',
          fontFeatureSettings: '"tnum"'
        }
      }, "+ ⃃", sc.delta));
    })) : null;
    return /*#__PURE__*/React.createElement("div", {
      key: c.id
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        if (disabled) return;
        onToggle(c.id);
      },
      style: {
        width: '100%',
        textAlign: 'left',
        border: 0,
        cursor: disabled ? 'default' : 'pointer',
        fontFamily: 'inherit',
        background: 'white',
        borderRadius: 14,
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: disabled ? 0.5 : 1,
        boxShadow: active ? '0 0 0 2px var(--ink-800), 0 4px 12px rgba(0,0,0,0.12)' : '0 1px 4px rgba(0,0,0,0.04)',
        transition: 'box-shadow 140ms, opacity 140ms'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        fontSize: 13,
        fontWeight: 600,
        color: 'var(--text-heading)',
        letterSpacing: '-0.01em'
      }
    }, c.label), nestedVaries ? null : priceEl, trailing), nestedBlock);
  })));
}
function AiPanel({
  asked,
  typing,
  text,
  onAsk,
  item
}) {
  return null; // AI removed product-wide
  /* eslint-disable no-unreachable */
  // Collapsible drop-down. Default collapsed so it doesn't dominate the page;
  // auto-expands once a question is asked so the user lands on their answer.
  const [expanded, setExpanded] = React.useState(false);
  React.useEffect(() => {
    if (asked) setExpanded(true);
  }, [asked]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 65%, #160428 100%)',
      color: 'white',
      borderRadius: 22,
      padding: expanded ? '14px 16px 14px' : '12px 14px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 10px 32px rgba(125,0,212,0.30), inset 0 0 0 1px rgba(255,255,255,0.06)',
      transition: 'padding 200ms ease'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -40,
      right: -40,
      width: 180,
      height: 180,
      background: 'radial-gradient(circle, rgba(168,85,247,0.50) 0%, transparent 60%)',
      filter: 'blur(28px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => setExpanded(e => !e),
    "aria-expanded": expanded,
    style: {
      position: 'relative',
      width: '100%',
      textAlign: 'left',
      background: 'transparent',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 8,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      boxShadow: '0 4px 10px rgba(125,0,212,0.6)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14,
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      lineHeight: 1.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.06em'
    }
  }, "qlub AI"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9,
      color: 'rgba(255,255,255,0.55)',
      marginTop: 2,
      letterSpacing: '0.04em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, expanded ? 'Ask anything about this dish' : 'Tap to ask about taste, allergens, pairing')), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '3px 8px',
      borderRadius: 999,
      background: 'rgba(8,123,54,0.22)',
      color: '#3ddc81',
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pulse-dot",
    style: {
      width: 5,
      height: 5,
      borderRadius: 999,
      background: '#3ddc81'
    }
  }), "Live"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 26,
      height: 26,
      borderRadius: 999,
      flex: 'none',
      background: 'rgba(255,255,255,0.10)',
      display: 'grid',
      placeItems: 'center',
      transition: 'transform 200ms ease',
      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 14,
    color: "rgba(255,255,255,0.85)",
    strokeWidth: 2.2
  }))), expanded && /*#__PURE__*/React.createElement(React.Fragment, null, asked && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 12,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 14,
      padding: '12px 14px',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.55,
      color: 'rgba(255,255,255,0.92)',
      minHeight: 60
    }
  }, /*#__PURE__*/React.createElement(AiRichText, {
    text: text
  }), typing && /*#__PURE__*/React.createElement("span", {
    className: "blink-cursor",
    style: {
      display: 'inline-block',
      width: 1.5,
      height: 13,
      background: '#c084fc',
      verticalAlign: -2,
      marginLeft: 3
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: asked ? 10 : 12,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, AI_QUICK.map(p => {
    const active = asked === p.id;
    return /*#__PURE__*/React.createElement("button", {
      key: p.id,
      onClick: () => onAsk(p.id),
      style: {
        height: 30,
        padding: '0 12px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: active ? 'white' : 'rgba(255,255,255,0.10)',
        color: active ? 'var(--ink-800)' : 'white',
        borderRadius: 999,
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        border: '1px solid ' + (active ? 'white' : 'rgba(255,255,255,0.10)'),
        backdropFilter: 'blur(8px)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: p.icon,
      size: 11,
      color: active ? 'var(--accent)' : 'rgba(255,255,255,0.85)'
    }), p.label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 12,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 14,
      padding: '10px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 12,
      color: 'rgba(255,255,255,0.55)',
      letterSpacing: '-0.01em'
    }
  }, "Ask about ", item.name.split(' ').slice(0, 3).join(' '), "\u2026"), /*#__PURE__*/React.createElement("button", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 10px rgba(125,0,212,0.5)'
    },
    "aria-label": "Send"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send",
    size: 13,
    color: "white",
    strokeWidth: 2.2
  })))));
}
function ShareGlyph({
  kind
}) {
  if (kind === 'whatsapp') return /*#__PURE__*/React.createElement("svg", {
    width: 27, height: 27, viewBox: "0 0 24 24", fill: "#fff", "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12.04 2.2c-5.4 0-9.79 4.38-9.79 9.78 0 1.73.45 3.41 1.32 4.9L2.17 21.8l5.04-1.32a9.75 9.75 0 004.82 1.23h.01c5.4 0 9.79-4.39 9.79-9.79 0-2.61-1.02-5.07-2.87-6.92a9.72 9.72 0 00-6.92-2.8zm0 17.06h-.01a8.1 8.1 0 01-4.13-1.13l-.3-.18-3.07.8.82-2.99-.19-.31a8.09 8.09 0 01-1.24-4.32c0-4.48 3.65-8.13 8.14-8.13a8.1 8.1 0 015.75 2.39 8.08 8.08 0 012.38 5.75c0 4.49-3.65 8.13-8.13 8.13zm4.46-6.09c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.24-.12-1.03-.38-1.97-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.02-.37.11-.49.11-.11.24-.29.36-.43.12-.15.16-.25.24-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.41-.55-.42l-.47-.01c-.16 0-.43.06-.65.31-.22.24-.85.83-.85 2.03 0 1.19.87 2.34.99 2.5.12.16 1.71 2.62 4.15 3.67.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28z"
  }));
  if (kind === 'messages') return /*#__PURE__*/React.createElement("svg", {
    width: 25, height: 25, viewBox: "0 0 24 24", fill: "#fff", "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 3.3C6.94 3.3 2.9 6.66 2.9 10.86c0 2.37 1.28 4.5 3.3 5.92.06 1.16-.42 2.5-1.32 3.57 1.62-.2 3.18-.78 4.4-1.63.86.23 1.78.36 2.72.36 5.06 0 9.1-3.36 9.1-7.56S17.06 3.3 12 3.3z"
  }));
  if (kind === 'mail') return /*#__PURE__*/React.createElement("svg", {
    width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "#fff", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("rect", {
    x: 3, y: 5.5, width: 18, height: 13, rx: 2.6
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.7 7.5l7.4 5.1a1.6 1.6 0 001.8 0l7.4-5.1"
  }));
  if (kind === 'more') return /*#__PURE__*/React.createElement("svg", {
    width: 22, height: 22, viewBox: "0 0 24 24", fill: "#3a3a3c", "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", { cx: 5.5, cy: 12, r: 1.7 }), /*#__PURE__*/React.createElement("circle", { cx: 12, cy: 12, r: 1.7 }), /*#__PURE__*/React.createElement("circle", { cx: 18.5, cy: 12, r: 1.7 }));
  return null;
}
function ShareSheet({
  item,
  onClose
}) {
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    const r = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(r);
  }, []);
  const [copied, setCopied] = React.useState(false);
  const close = () => {
    setShown(false);
    setTimeout(onClose, 240);
  };
  const isDish = !!(item && item.cat);
  const slug = s => (s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const link = isDish ? `qlub.co/${slug(RESTAURANT.name)}/${slug(item.name)}` : `qlub.co/${slug(RESTAURANT.name)}`;
  const title = isDish ? 'Share dish' : 'Share restaurant';
  const copyLink = () => {
    setCopied(true);
    window.qlubToast('Link copied to clipboard', 'check');
    setTimeout(() => setCopied(false), 1600);
  };
  const apps = [{
    kind: 'whatsapp', l: 'WhatsApp', bg: '#25D366', act: () => window.qlubToast('Opening WhatsApp…', 'chat')
  }, {
    kind: 'messages', l: 'Messages', bg: 'linear-gradient(180deg,#5BF675,#25B14C)', act: () => window.qlubToast('Opening Messages…', 'chat')
  }, {
    kind: 'mail', l: 'Email', bg: 'linear-gradient(180deg,#41A6FF,#0A7AFF)', act: () => window.qlubToast('Opening Mail…', 'mail')
  }, {
    kind: 'more', l: 'More', bg: '#e6e6ea', act: () => window.qlubToast('More sharing options', 'more')
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 85
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: close,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(10,6,20,0.5)',
      opacity: shown ? 1 : 0,
      transition: 'opacity 240ms ease',
      backdropFilter: 'blur(2px)',
      WebkitBackdropFilter: 'blur(2px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      background: 'white',
      borderRadius: '26px 26px 0 0',
      padding: '10px 20px calc(20px + env(safe-area-inset-bottom))',
      boxShadow: '0 -12px 40px rgba(0,0,0,0.22)',
      transform: shown ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 300ms cubic-bezier(.2,0,0,1)'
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
      justifyContent: 'space-between',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, title), /*#__PURE__*/React.createElement("button", {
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
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      borderRadius: 16,
      background: 'var(--surface-app)',
      border: '1px solid var(--line-200)',
      marginBottom: 14
    }
  }, isDish ? /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      flex: 'none',
      overflow: 'hidden',
      background: item.accent
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: item.img,
    alt: "",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })) : /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 12,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      color: 'white',
      fontSize: 17,
      fontWeight: 800,
      letterSpacing: '0.01em',
      background: 'linear-gradient(135deg,var(--accent),#a855f7)'
    }
  }, RESTAURANT.mark), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, isDish ? item.name : RESTAURANT.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'var(--text-tertiary)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, isDish ? RESTAURANT.name : RESTAURANT.vibe))), /*#__PURE__*/React.createElement("button", {
    onClick: copyLink,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '11px 12px 11px 13px',
      borderRadius: 14,
      background: 'white',
      border: '1px solid var(--line-300, rgba(0,0,0,0.09))',
      cursor: 'pointer',
      fontFamily: 'inherit',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "link",
    size: 16,
    color: "var(--accent)",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "Copy link"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 11.5,
      color: 'var(--text-tertiary)',
      marginTop: 1,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, link)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '7px 13px',
      borderRadius: 999,
      background: copied ? 'var(--accent-soft)' : 'var(--accent)',
      color: copied ? 'var(--accent)' : 'white',
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      transition: 'background 180ms ease, color 180ms ease'
    }
  }, copied ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13,
    color: "var(--accent)",
    strokeWidth: 2.6
  }) : null, copied ? 'Copied' : 'Copy')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      justifyContent: 'space-between'
    }
  }, apps.map((o, i) => /*#__PURE__*/React.createElement("button", {
    key: o.l,
    onClick: () => {
      o.act();
      close();
    },
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 8,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: 0,
      opacity: shown ? 1 : 0,
      transform: shown ? 'translateY(0)' : 'translateY(10px)',
      transition: 'opacity .34s ease, transform .34s cubic-bezier(.2,.7,.3,1)',
      transitionDelay: `${120 + i * 45}ms`
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 58,
      height: 58,
      borderRadius: 17,
      background: o.bg,
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(20,10,40,0.12)'
    }
  }, /*#__PURE__*/React.createElement(ShareGlyph, {
    kind: o.kind
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 600,
      color: 'var(--text-strong)',
      letterSpacing: '-0.01em'
    }
  }, o.l))))));
}
function AiRichText({
  text
}) {
  // Render **bold** segments.
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return /*#__PURE__*/React.createElement("span", null, parts.map((p, i) => p.startsWith('**') ? /*#__PURE__*/React.createElement("strong", {
    key: i,
    style: {
      color: '#c084fc',
      fontWeight: 700
    }
  }, p.slice(2, -2)) : /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, p)));
}
const pairQtyBtn = {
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
function PairRow({
  item,
  anchor,
  onAdd,
  onOpen,
  inCart,
  dispatch
}) {
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const reason = anchor ? window.qlubAI.pairReasonFor(anchor, item) : '';
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: onOpen,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') onOpen();
    },
    style: {
      background: 'white',
      borderRadius: 14,
      padding: 10,
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start',
      boxShadow: '0 1px 8px rgba(0,0,0,0.04)',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(window.DishAccent, {
    color: item.accent,
    label: item.name.charAt(0),
    img: item.img,
    size: 48
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, item.cat), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
      marginTop: 2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, item.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em',
      display: '-webkit-box',
      WebkitLineClamp: 1,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, item.desc), reason && /*#__PURE__*/React.createElement(window.qlubAI.AIInsight, {
    theme: "pair",
    tight: true
  }, reason)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 6
    }
  }, item.sale ? /*#__PURE__*/React.createElement("div", {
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
      fontSize: 12,
      letterSpacing: '-0.01em',
      fontFeatureSettings: '"tnum"'
    }
  }, "⃃", item.price), /*#__PURE__*/React.createElement(window.Money, {
    amount: item.sale,
    size: "sm"
  })) : /*#__PURE__*/React.createElement(window.Money, {
    amount: item.priceOnSelection ? 'Price on selection' : item.price,
    size: "sm"
  }), !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, onAdd),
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
    style: pairQtyBtn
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
    style: pairQtyBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12,
    color: "white",
    strokeWidth: 2.6
  })))));
}
const stepBtn = {
  width: 36,
  height: 36,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'transparent',
  display: 'grid',
  placeItems: 'center',
  fontFamily: 'inherit'
};
window.DishScreen = DishScreen;
window.ShareSheet = ShareSheet;
window.optionsFor = optionsFor;
}).call(window);
