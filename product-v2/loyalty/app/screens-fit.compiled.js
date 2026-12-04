/* compiled from app/screens-fit.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Find Your Fit (AI) — v2
 * - Polished, conversational dark-glass form
 * - Free-form intent input
 * - Live preview of how many dishes / packages we'll match
 * - Results: curated PACKAGES (multi-course combos with combined kcal / prep / price)
 *   plus individual dish matches below.
 */

const {
  Icon,
  RESTAURANT,
  MENU,
  TAG,
  MOODS,
  OCCASIONS,
  CALORIE_BUDGETS,
  DIETARY,
  Money: WMoney,
  KcalChip,
  DietChip,
  DishAccent,
  SheetHeader,
  ChipBtn,
  iconBtn
} = window;

/* ===================== shared helpers ===================== */

function moodLabel(id) {
  const m = MOODS.find(x => x.id === id);
  return m ? m.l : '';
}
function occasionLabel(id) {
  const o = OCCASIONS.find(x => x.id === id);
  return o ? o.l : '';
}
function budgetObj(id) {
  return CALORIE_BUDGETS.find(b => b.id === id) || CALORIE_BUDGETS[0];
}

/* ===================== Package builder ===================== */

function scoreItem(item, {
  mood,
  occasion
}, weights = {}) {
  let s = Math.random() * 0.25;
  if (mood && item.mood && item.mood.includes(mood)) s += 3;
  if (occasion && item.mood && item.mood.includes(occasion)) s += 2;
  if (item.badges && item.badges.length) s += 0.6;
  Object.entries(weights).forEach(([k, v]) => {
    if (item.mood && item.mood.includes(k)) s += v;
  });
  return s;
}
function topByCategory(fit, cat, weights, exclude = new Set()) {
  const bud = budgetObj(fit.budget);
  return MENU.filter(m => m.cat === cat && !exclude.has(m.id)).filter(m => fit.diet.length === 0 || fit.diet.some(d => m.tags.includes(d))).filter(m => m.kcal >= bud.min && m.kcal <= bud.max).map(m => ({
    m,
    s: scoreItem(m, fit, weights)
  })).sort((a, b) => b.s - a.s).map(x => x.m);
}
function packageNameFor(fit) {
  const {
    mood,
    occasion
  } = fit;
  if (occasion === 'date') return 'The Date Night';
  if (occasion === 'friends') return 'The Sharing Table';
  if (occasion === 'business') return 'The Working Lunch';
  if (occasion === 'solo') return 'The Solo Sit-Down';
  if (mood === 'indulgent') return 'The Splurge';
  if (mood === 'hungry') return 'The Big Feast';
  if (mood === 'light') return 'The Light Plate';
  if (mood === 'adventurous') return 'Chef\u2019s Tasting';
  if (mood === 'comfort') return 'The Comfort Trio';
  if (mood === 'quick') return 'The Quick Three';
  return 'The Curated Three';
}
function hookFor(fit, shape) {
  const {
    mood,
    occasion
  } = fit;
  if (shape === 'pairing') return 'Sommelier-picked drink, built around the main.';
  if (shape === 'light') return 'Less weight, all the flavour. Finishes clean.';
  if (shape === 'feast') return 'Generous portions, every plate counts.';
  if (occasion === 'date') return 'Bright, intimate, easy to share. Built for two.';
  if (occasion === 'friends') return 'Bold flavours, made to pass around the table.';
  if (mood === 'indulgent') return 'When the night calls for the good stuff.';
  if (mood === 'comfort') return 'Warm, familiar, exactly what you needed.';
  if (mood === 'adventurous') return 'Things you haven\u2019t tried before, in the right order.';
  if (mood === 'light') return 'Bright and fresh, end-to-end.';
  return 'Three courses, one cohesive arc.';
}
function buildPackage({
  id,
  kicker,
  hook,
  items,
  tone,
  name
}) {
  if (items.some(x => !x)) return null;
  const kcal = items.reduce((a, i) => a + (i.kcal || 0), 0);
  const price = items.reduce((a, i) => a + (i.price || 0), 0);
  const prep = Math.max(...items.map(i => i.prep || 0));
  const tags = [...new Set(items.flatMap(i => i.tags || []))];
  return {
    id,
    kicker,
    hook,
    items,
    kcal,
    price,
    prep,
    tags,
    tone,
    name
  };
}
function buildPackages(fit) {
  const starters = topByCategory(fit, 'Starters');
  const mains = topByCategory(fit, 'Mains');
  const desserts = topByCategory(fit, 'Desserts');
  const drinks = topByCategory(fit, 'Drinks');
  const lightStarters = topByCategory(fit, 'Starters', {
    light: 2,
    quick: 1
  });
  const lightMains = topByCategory(fit, 'Mains', {
    light: 2,
    quick: 1
  });
  const feastStarters = topByCategory(fit, 'Starters', {
    hungry: 2,
    indulgent: 1
  });
  const feastMains = topByCategory(fit, 'Mains', {
    hungry: 2,
    indulgent: 1
  });
  const feastSides = topByCategory(fit, 'Sides', {
    hungry: 2,
    indulgent: 1
  });
  const feastDesserts = topByCategory(fit, 'Desserts', {
    hungry: 1,
    indulgent: 2
  });
  const list = [];

  // 1) Hero — three-course
  if (starters[0] && mains[0] && desserts[0]) {
    list.push(buildPackage({
      id: 'hero',
      name: packageNameFor(fit),
      kicker: 'Three Courses',
      hook: hookFor(fit, 'three'),
      items: [starters[0], mains[0], desserts[0]],
      tone: 'accent'
    }));
  }

  // 2) With wine pairing — four-course
  const usedIds = new Set([starters[0]?.id, mains[0]?.id, desserts[0]?.id]);
  const starter2 = starters.find(s => !usedIds.has(s.id));
  const dessert2 = desserts.find(d => !usedIds.has(d.id));
  if (starter2 && mains[0] && drinks[0] && dessert2) {
    list.push(buildPackage({
      id: 'pairing',
      name: 'The Sommelier\u2019s Four',
      kicker: 'Four Courses + Pairing',
      hook: hookFor(fit, 'pairing'),
      items: [starter2, mains[0], drinks[0], dessert2],
      tone: 'warn'
    }));
  }

  // 3) Light pack — two courses (or fewer-kcal three)
  if (lightStarters[0] && lightMains[0]) {
    const lightDessert = desserts.find(d => d.kcal < 450) || desserts[1];
    const items = lightDessert ? [lightStarters[0], lightMains[0], lightDessert] : [lightStarters[0], lightMains[0]];
    list.push(buildPackage({
      id: 'light',
      name: 'The Lighter Way',
      kicker: items.length + ' Courses',
      hook: hookFor(fit, 'light'),
      items,
      tone: 'live'
    }));
  }

  // 4) Feast (only for hungry / indulgent / friends)
  if ((fit.mood === 'hungry' || fit.mood === 'indulgent' || fit.occasion === 'friends') && feastStarters[0] && feastMains[0] && feastSides[0] && feastDesserts[0]) {
    list.push(buildPackage({
      id: 'feast',
      name: 'The Big Feast',
      kicker: 'Four Courses, Family-Style',
      hook: hookFor(fit, 'feast'),
      items: [feastStarters[0], feastMains[0], feastSides[0], feastDesserts[0]],
      tone: 'alert'
    }));
  }

  // De-duplicate by package signature
  const seen = new Set();
  return list.filter(p => {
    if (!p) return false;
    const sig = p.items.map(i => i.id).sort().join('|');
    if (seen.has(sig)) return false;
    seen.add(sig);
    return true;
  }).slice(0, 3);
}
function individualMatches(fit, packages) {
  const inPackages = new Set(packages.flatMap(p => p.items.map(i => i.id)));
  const bud = budgetObj(fit.budget);
  return MENU.filter(m => !inPackages.has(m.id)).filter(m => m.kcal >= bud.min && m.kcal <= bud.max).filter(m => fit.diet.length === 0 || fit.diet.some(d => m.tags.includes(d))).map(m => ({
    m,
    s: scoreItem(m, fit)
  })).sort((a, b) => b.s - a.s).slice(0, 5).map(x => x.m);
}

/* ===================== Free-text intent parser (heuristic) ===================== */

const INTENT_DICT = {
  light: ['light', 'salad', 'clean', 'fresh', 'healthy', 'citrus'],
  hungry: ['hungry', 'starv', 'big', 'large', 'filling', 'huge', 'famished'],
  indulgent: ['indulg', 'rich', 'decadent', 'splurge', 'treat', 'luxury', 'fancy'],
  quick: ['quick', 'fast', 'lunch', 'rush', 'hurry'],
  adventurous: ['adventur', 'bold', 'new', 'try', 'exotic', 'unusual', 'different'],
  comfort: ['comfort', 'cosy', 'cozy', 'warm', 'classic', 'homey', 'hearty']
};
const OCC_DICT = {
  date: ['date', 'romantic', 'two of us', 'girlfriend', 'boyfriend', 'anniv'],
  friends: ['friends', 'group', 'share', 'catch', 'squad'],
  business: ['business', 'work', 'client', 'meeting', 'colleague'],
  solo: ['solo', 'alone', 'myself']
};
const DIET_DICT = {
  veg: ['veg', 'vegetarian'],
  vegan: ['vegan', 'plant'],
  gf: ['gluten', 'gf'],
  hp: ['protein', 'meat-heavy', 'muscle'],
  lc: ['keto', 'low carb', 'low-carb']
};
function parseIntent(text) {
  const t = (text || '').toLowerCase();
  if (!t.trim()) return null;
  const found = {
    mood: null,
    occasion: null,
    diet: [],
    budget: null
  };
  for (const [k, words] of Object.entries(INTENT_DICT)) if (words.some(w => t.includes(w))) {
    found.mood = k;
    break;
  }
  for (const [k, words] of Object.entries(OCC_DICT)) if (words.some(w => t.includes(w))) {
    found.occasion = k;
    break;
  }
  for (const [k, words] of Object.entries(DIET_DICT)) if (words.some(w => t.includes(w))) found.diet.push(k);
  if (/under\s*4\s*0\s*0|<\s*4\s*0\s*0/.test(t)) found.budget = 'sub4';else if (/600|hearty|big/.test(t)) found.budget = 'big';
  return found;
}

/* ===================== Find Your Fit screen ===================== */

const QUICK_PRESETS = [{
  l: 'Light & Fresh',
  ic: 'leaf',
  mood: 'light',
  budget: 'sub4'
}, {
  l: 'Date Night',
  ic: 'heart',
  occasion: 'date',
  mood: 'indulgent'
}, {
  l: 'Big Appetite',
  ic: 'flame',
  mood: 'hungry',
  budget: 'big'
}, {
  l: 'Plant-Based',
  ic: 'leaf',
  diet: ['vegan'],
  mood: 'light'
}, {
  l: 'Quick Lunch',
  ic: 'zap',
  mood: 'quick',
  budget: 'sub4'
}, {
  l: 'Adventurous',
  ic: 'compass',
  mood: 'adventurous'
}];
function FindFitScreen({
  state,
  dispatch
}) {
  const [mood, setMood] = React.useState(state.fit.mood || null);
  const [occasion, setOccasion] = React.useState(state.fit.occasion || null);
  const [budget, setBudget] = React.useState(state.fit.budget || 'any');
  const [diet, setDiet] = React.useState(state.fit.diet || []);
  const [intent, setIntent] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [spinDeg, setSpinDeg] = React.useState(0);
  const [spinning, setSpinning] = React.useState(false);
  const toggleDiet = id => setDiet(d => d.includes(id) ? d.filter(x => x !== id) : [...d, id]);
  const applyPreset = p => {
    if (p.mood !== undefined) setMood(p.mood);
    if (p.occasion !== undefined) setOccasion(p.occasion);
    if (p.budget !== undefined) setBudget(p.budget);
    if (p.diet !== undefined) setDiet(p.diet);
  };

  // Auto-fill from free text when typed
  React.useEffect(() => {
    if (!intent.trim()) return;
    const parsed = parseIntent(intent);
    if (parsed?.mood && !mood) setMood(parsed.mood);
    if (parsed?.occasion && !occasion) setOccasion(parsed.occasion);
    if (parsed?.diet?.length) setDiet(d => [...new Set([...d, ...parsed.diet])]);
    if (parsed?.budget && budget === 'any') setBudget(parsed.budget);
  }, [intent]);

  // Live preview count
  const fit = {
    mood,
    occasion,
    budget,
    diet
  };
  const previewCount = React.useMemo(() => {
    if (!mood && !occasion && diet.length === 0 && budget === 'any' && !intent.trim()) {
      return {
        dishes: MENU.length,
        packages: 0
      };
    }
    const bud = budgetObj(budget);
    const dishes = MENU.filter(m => m.kcal >= bud.min && m.kcal <= bud.max).filter(m => diet.length === 0 || diet.some(d => m.tags.includes(d))).length;
    return {
      dishes,
      packages: Math.min(3, Math.max(2, Math.floor(dishes / 10)))
    };
  }, [mood, occasion, budget, diet, intent]);
  const ready = mood || occasion || diet.length > 0 || intent.trim();
  const runMatch = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch({
        type: 'setFit',
        fit: {
          mood,
          occasion,
          budget,
          diet,
          intent
        }
      });
      dispatch({
        type: 'goto',
        screen: 'matches'
      });
      setLoading(false);
    }, 1100);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      paddingBottom: 120,
      background: 'linear-gradient(180deg, #160428 0%, #0d0820 28%, #1d1232 62%, #0a0518 100%)',
      color: 'white',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -120,
      right: -80,
      width: 320,
      height: 320,
      background: 'radial-gradient(circle, rgba(168,85,247,0.55) 0%, transparent 60%)',
      filter: 'blur(40px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 280,
      left: -120,
      width: 320,
      height: 320,
      background: 'radial-gradient(circle, rgba(125,0,212,0.45) 0%, transparent 60%)',
      filter: 'blur(40px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '54px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 6px 16px rgba(125,0,212,0.6)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 18,
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      lineHeight: 1.15
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.1em',
      color: 'rgba(255,255,255,0.55)',
      textTransform: 'uppercase'
    }
  }, "qlub"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Find Your Fit"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'menu'
    }),
    "aria-label": "Close",
    style: {
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'rgba(255,255,255,0.10)',
      display: 'grid',
      placeItems: 'center',
      backdropFilter: 'blur(10px)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 18,
    color: "white"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      fontSize: 28,
      fontWeight: 400,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      letterSpacing: '-0.02em',
      lineHeight: 1.1
    }
  }, "Tell me what the moment ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#c084fc'
    }
  }, "feels like.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 13,
      color: 'rgba(255,255,255,0.66)',
      letterSpacing: '-0.01em',
      lineHeight: 1.5
    }
  }, "A few taps \u2014 or describe it in words. I'll curate dishes ", /*#__PURE__*/React.createElement("em", null, "and"), " full packages built for tonight.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '24px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(GlassCard, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14,
    color: "#c084fc"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.7)'
    }
  }, "In Your Own Words")), /*#__PURE__*/React.createElement("textarea", {
    value: intent,
    onChange: e => setIntent(e.target.value.slice(0, 160)),
    placeholder: "e.g. Date night, share-able and a bit fancy. Plant-based if possible.",
    rows: 2,
    style: {
      width: '100%',
      resize: 'none',
      border: 0,
      outline: 0,
      background: 'transparent',
      color: 'white',
      fontFamily: 'inherit',
      fontSize: 14,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.45,
      padding: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'rgba(255,255,255,0.4)',
      letterSpacing: '-0.01em'
    }
  }, intent.length, "/160 \xB7 I'll auto-pick the chips below"), intent && /*#__PURE__*/React.createElement("button", {
    onClick: () => setIntent(''),
    style: {
      background: 'transparent',
      border: 0,
      color: 'rgba(255,255,255,0.6)',
      fontSize: 11,
      fontWeight: 600,
      cursor: 'pointer',
      fontFamily: 'inherit'
    }
  }, "Clear"))), /*#__PURE__*/React.createElement(SpinSurprise, {
    spinDeg: spinDeg,
    spinning: spinning,
    onSpin: () => {
      if (spinning) return;
      const r = MOODS[Math.floor(Math.random() * MOODS.length)];
      const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
      const segCount = MOODS.length;
      const segIdx = MOODS.findIndex(m => m.id === r.id);
      const segAngle = 360 / segCount;
      // Pointer is at top (0°). Segment center sits at segIdx*segAngle + segAngle/2.
      // To land that under the pointer, rotate by (360 − center) + a few full turns.
      const landing = 360 - (segIdx * segAngle + segAngle / 2);
      const target = spinDeg - spinDeg % 360 + 360 * 5 + landing;
      setSpinning(true);
      setSpinDeg(target);
      setTimeout(() => {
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
      }, 2400);
    }
  }), /*#__PURE__*/React.createElement(SectionLabel, {
    l: "Quick Presets",
    sub: "Tap one to fill it all in"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, QUICK_PRESETS.map(p => /*#__PURE__*/React.createElement("button", {
    key: p.l,
    onClick: () => applyPreset(p),
    style: {
      height: 32,
      padding: '0 12px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'rgba(255,255,255,0.10)',
      color: 'white',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255,255,255,0.10)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: p.ic,
    size: 12,
    color: "rgba(255,255,255,0.85)"
  }), " ", p.l))), /*#__PURE__*/React.createElement(SectionLabel, {
    l: "How are you feeling?",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 8
    }
  }, MOODS.map(m => {
    const active = mood === m.id;
    return /*#__PURE__*/React.createElement("button", {
      key: m.id,
      onClick: () => setMood(m.id === mood ? null : m.id),
      style: {
        padding: '16px 8px',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: active ? 'linear-gradient(135deg, var(--accent), #a855f7)' : 'rgba(255,255,255,0.06)',
        color: 'white',
        borderRadius: 16,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        boxShadow: active ? '0 8px 24px rgba(125,0,212,0.45)' : 'none',
        border: '1px solid ' + (active ? 'transparent' : 'rgba(255,255,255,0.08)'),
        backdropFilter: 'blur(10px)',
        transition: 'all 180ms',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 38,
        height: 38,
        borderRadius: 999,
        display: 'grid',
        placeItems: 'center',
        background: active ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.10)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 18,
      color: "white"
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: '-0.01em'
      }
    }, m.l), active && /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 14,
        height: 14,
        borderRadius: 999,
        background: 'white',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 9,
      color: "var(--accent)",
      strokeWidth: 3
    })));
  })), /*#__PURE__*/React.createElement(SectionLabel, {
    l: "What's the occasion?",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, OCCASIONS.map(o => /*#__PURE__*/React.createElement(DarkChip, {
    key: o.id,
    active: occasion === o.id,
    onClick: () => setOccasion(o.id === occasion ? null : o.id)
  }, o.l))), /*#__PURE__*/React.createElement(SectionLabel, {
    l: "Calorie budget"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(255,255,255,0.06)',
      borderRadius: 14,
      padding: 3,
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 3,
      border: '1px solid rgba(255,255,255,0.06)'
    }
  }, CALORIE_BUDGETS.map(b => /*#__PURE__*/React.createElement("button", {
    key: b.id,
    onClick: () => setBudget(b.id),
    style: {
      height: 36,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: budget === b.id ? 'white' : 'transparent',
      color: budget === b.id ? 'var(--ink-800)' : 'rgba(255,255,255,0.7)',
      borderRadius: 11,
      fontSize: 11,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      transition: 'all 140ms'
    }
  }, b.l))), /*#__PURE__*/React.createElement(SectionLabel, {
    l: "Dietary preferences",
    optional: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6
    }
  }, DIETARY.map(d => /*#__PURE__*/React.createElement(DarkChip, {
    key: d.id,
    active: diet.includes(d.id),
    onClick: () => toggleDiet(d.id)
  }, d.l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      padding: '14px 16px',
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      backdropFilter: 'blur(10px)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      background: 'rgba(125,0,212,0.25)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wand",
    size: 18,
    color: "#c084fc"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Ready to curate"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.6)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, previewCount.packages > 0 ? `~${previewCount.packages} packages + 5 picks from ${previewCount.dishes} eligible dishes` : `${MENU.length} dishes on the menu — narrow it down`)))), /*#__PURE__*/React.createElement("div", {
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
      fontFamily: 'inherit',
      background: loading ? 'linear-gradient(135deg, #6b00b8, #a855f7)' : ready ? 'white' : 'rgba(255,255,255,0.15)',
      color: loading ? 'white' : ready ? 'var(--ink-800)' : 'rgba(255,255,255,0.4)',
      borderRadius: 999,
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      boxShadow: ready ? '0 16px 40px rgba(125,0,212,0.4)' : 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    }
  }, loading ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "qlub-spinner"
  }), "Curating tonight's picks\u2026") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 16,
    color: ready ? 'var(--ink-800)' : 'rgba(255,255,255,0.4)'
  }), "Curate My Night", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16,
    color: ready ? 'var(--ink-800)' : 'rgba(255,255,255,0.4)',
    strokeWidth: 2.4
  })))));
}

/* ===================== Small dark UI bits ===================== */

function GlassCard({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 18,
      padding: '14px 16px',
      backdropFilter: 'blur(12px)'
    }
  }, children);
}
function SectionLabel({
  l,
  optional,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 22,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      color: 'white'
    }
  }, l), optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: 'rgba(255,255,255,0.4)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.08em'
    }
  }, "Optional")), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 3,
      fontSize: 11,
      color: 'rgba(255,255,255,0.5)',
      letterSpacing: '-0.01em'
    }
  }, sub));
}
function DarkChip({
  active,
  onClick,
  children
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      height: 36,
      padding: '0 14px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: active ? 'white' : 'rgba(255,255,255,0.06)',
      color: active ? 'var(--ink-800)' : 'white',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      border: '1px solid ' + (active ? 'white' : 'rgba(255,255,255,0.10)'),
      transition: 'all 140ms',
      backdropFilter: 'blur(8px)'
    }
  }, children);
}

/* ===================== Match Results screen ===================== */

const TONE_MAP = {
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

/* ===================== Spin-the-wheel "Surprise me" ===================== */

const WHEEL_COLORS = ['#a855f7', '#ff8a3d', '#3ddc81', '#ffd166', '#ec4899', '#06b6d4'];
function SpinSurprise({
  spinDeg,
  spinning,
  onSpin
}) {
  const size = 124;
  const r = size / 2;
  const segCount = MOODS.length;
  const segAngle = 360 / segCount;

  // Build conic-gradient stops
  const stops = WHEEL_COLORS.map((c, i) => `${c} ${i * segAngle}deg ${(i + 1) * segAngle}deg`).join(', ');
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      padding: '16px',
      background: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(125,0,212,0.08))',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      position: 'relative',
      overflow: 'hidden',
      backdropFilter: 'blur(10px)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "110",
    height: "110",
    viewBox: "0 0 110 110",
    style: {
      position: 'absolute',
      right: -10,
      bottom: -12,
      opacity: 0.10,
      pointerEvents: 'none'
    },
    "aria-hidden": "true"
  }, [0, 1, 2, 3, 4].map(rr => [0, 1, 2, 3, 4].map(cc => /*#__PURE__*/React.createElement("rect", {
    key: rr + '-' + cc,
    x: cc * 20,
    y: rr * 20,
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "white"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: size,
      height: size + 6,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -2,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 3,
      width: 0,
      height: 0,
      borderLeft: '8px solid transparent',
      borderRight: '8px solid transparent',
      borderTop: '14px solid white',
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 6,
      left: 0,
      width: size,
      height: size,
      borderRadius: '50%',
      background: `conic-gradient(${stops})`,
      transform: `rotate(${spinDeg}deg)`,
      transition: 'transform 2400ms cubic-bezier(0.16, 0.84, 0.24, 1)',
      boxShadow: '0 10px 30px rgba(125,0,212,0.45), inset 0 0 0 3px rgba(0,0,0,0.45), inset 0 0 0 4px rgba(255,255,255,0.18)'
    }
  }, MOODS.map((m, i) => {
    const angle = i * segAngle + segAngle / 2; // 0° at top, going clockwise
    const rad = (angle - 90) * Math.PI / 180;
    const dist = r - 22;
    const x = r + Math.cos(rad) * dist;
    const y = r + Math.sin(rad) * dist;
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      style: {
        position: 'absolute',
        left: x - 11,
        top: y - 11,
        width: 22,
        height: 22,
        display: 'grid',
        placeItems: 'center',
        transform: `rotate(${angle}deg)`,
        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.4))'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 14,
      color: "white",
      strokeWidth: 2.4
    }));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 6 + r - 17,
      left: r - 17,
      width: 34,
      height: 34,
      borderRadius: '50%',
      background: 'white',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(0,0,0,0.45), inset 0 0 0 3px var(--accent)',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 14,
    color: "var(--accent)",
    strokeWidth: 2.4
  })), Array.from({
    length: 12
  }).map((_, i) => {
    const a = (i * 30 - 90) * Math.PI / 180;
    const dist = r + 2;
    const x = r + Math.cos(a) * dist;
    const y = r + 6 + Math.sin(a) * dist;
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      className: spinning ? 'wheel-bulb on' : 'wheel-bulb',
      style: {
        position: 'absolute',
        left: x - 2,
        top: y - 2,
        width: 4,
        height: 4,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.35)',
        animationDelay: i * 0.08 + 's'
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '2px 8px',
      borderRadius: 999,
      background: 'rgba(255,138,61,0.18)',
      border: '1px solid rgba(255,138,61,0.35)',
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: 999,
      background: '#ff8a3d',
      boxShadow: '0 0 6px #ff8a3d'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.1em',
      color: '#ffb585',
      textTransform: 'uppercase'
    }
  }, "Lucky Pick")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'white',
      letterSpacing: '-0.02em',
      lineHeight: 1.15
    }
  }, "Surprise me!"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'rgba(255,255,255,0.62)',
      marginTop: 3,
      letterSpacing: '-0.01em',
      lineHeight: 1.4
    }
  }, "Spin the wheel \u2014 qlub will pick a vibe for you."), /*#__PURE__*/React.createElement("button", {
    onClick: onSpin,
    disabled: spinning,
    style: {
      marginTop: 10,
      padding: '9px 16px 9px 14px',
      border: 0,
      cursor: spinning ? 'wait' : 'pointer',
      fontFamily: 'inherit',
      background: spinning ? 'rgba(255,255,255,0.15)' : 'white',
      color: spinning ? 'rgba(255,255,255,0.75)' : 'var(--ink-800)',
      borderRadius: 999,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      boxShadow: spinning ? 'none' : '0 6px 16px rgba(0,0,0,0.35)',
      transition: 'all 160ms'
    }
  }, spinning ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "spin-ring",
    style: {
      width: 11,
      height: 11,
      borderRadius: '50%',
      border: '2px solid rgba(255,255,255,0.35)',
      borderTopColor: 'white',
      display: 'inline-block'
    }
  }), "Spinning\u2026") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 11,
    color: "var(--ink-800)",
    strokeWidth: 2.6
  }), "Spin the wheel"))));
}
function MatchResultsScreen({
  state,
  dispatch
}) {
  const fit = state.fit || {};
  const openQuickFit = () => window.qlubQuickFit(f => {
    dispatch({ type: 'setFit', fit: { mood: f.mood || null, occasion: f.occasion || null, budget: 'any', diet: [] } });
    dispatch({ type: 'goto', screen: 'curating' });
  });
  const packages = React.useMemo(() => buildPackages(fit), [JSON.stringify(fit)]);
  const picks = React.useMemo(() => individualMatches(fit, packages), [JSON.stringify(fit), packages]);
  const bud = budgetObj(fit.budget);
  const summary = [fit.mood && moodLabel(fit.mood), fit.occasion && occasionLabel(fit.occasion), bud.id !== 'any' && bud.l].filter(Boolean).join(' · ');
  const aiSummary = (() => {
    const m = fit.mood,
      o = fit.occasion;
    if (fit.intent) return `Got it — ${packages.length} ${packages.length === 1 ? 'match' : 'matches'} for you.`;
    if (o === 'date' && m === 'indulgent') return `Shareable starter, one decisive main, dessert to linger on.`;
    if (m === 'light') return `Citrus, raw seafood, nothing that sits heavy.`;
    if (m === 'hungry') return `Bigger plates, more protein.`;
    if (m === 'adventurous') return `New textures, bold acidity.`;
    if (m === 'comfort') return `Warm, generous, familiar.`;
    return `${packages.length} curated ${packages.length === 1 ? 'package' : 'packages'} + solo picks.`;
  })();
  const tryAgain = () => {
    const r = MOODS[Math.floor(Math.random() * MOODS.length)];
    const o = OCCASIONS[Math.floor(Math.random() * OCCASIONS.length)];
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
      screen: 'curating'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 120,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(SheetHeader, {
    title: "Curated For You",
    subtitle: summary || 'A few picks for tonight',
    onClose: () => dispatch({
      type: 'goto',
      screen: 'menu'
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(AiBubble, {
    text: aiSummary,
    chips: [fit.mood && {
      l: moodLabel(fit.mood),
      ic: MOODS.find(x => x.id === fit.mood)?.icon || 'sparkles'
    }, fit.occasion && {
      l: occasionLabel(fit.occasion),
      ic: 'users'
    }, bud.id !== 'any' && {
      l: bud.l,
      ic: 'droplet'
    }, ...(fit.diet || []).map(d => ({
      l: DIETARY.find(x => x.id === d)?.l || d,
      ic: 'leaf'
    }))].filter(Boolean)
  }), /*#__PURE__*/React.createElement("button", {
    onClick: openQuickFit,
    style: {
      marginTop: 10,
      width: '100%',
      height: 40,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'white',
      borderRadius: 999,
      boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
      color: 'var(--accent)',
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "refresh",
    size: 13,
    color: "var(--accent)",
    strokeWidth: 2.2
  }), " Try Again"), packages.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(SectionHed, {
    kicker: `${packages.length} ${packages.length === 1 ? 'Package' : 'Packages'} For You`,
    hed: "Full Course, Curated",
    sub: "Each is a complete meal \u2014 combined calories, prep time, and price."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
      marginTop: 14
    }
  }, packages.map(p => /*#__PURE__*/React.createElement(PackageCard, {
    key: p.id,
    pkg: p,
    inCart: state.cart,
    onAddAll: () => dispatch({
      type: 'addMany',
      items: p.items
    }),
    onOpenDish: id => dispatch({
      type: 'openDish',
      id
    })
  })))), picks.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(SectionHed, {
    kicker: "Or Pick Just One",
    hed: "Standout Plates",
    sub: "Build your own combination."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginTop: 14
    }
  }, picks.map((m, i) => /*#__PURE__*/React.createElement(IndividualPickRow, {
    key: m.id,
    idx: i + 1,
    item: m,
    fit: fit,
    inCart: state.cart.find(c => c.id === m.id),
    onAdd: () => dispatch({
      type: 'add',
      item: m
    }),
    onOpen: () => dispatch({
      type: 'openDish',
      id: m.id
    })
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: openQuickFit,
    style: {
      marginTop: 20,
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
  }), " Try Again")), state.cart.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 22,
      zIndex: 40,
      margin: '20px 16px -76px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'cart'
    }),
    style: {
      width: '100%',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      height: 56,
      padding: '0 8px 0 20px',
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
  }, state.cart.reduce((a, c) => a + c.qty, 0)), /*#__PURE__*/React.createElement("span", {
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
  }, state.cart.reduce((a, c) => a + c.qty * c.kcal, 0), " kcal \xB7 ready in ~", Math.max(...state.cart.map(c => c.prep || 8)), " min")), /*#__PURE__*/React.createElement("span", {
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
  }, /*#__PURE__*/React.createElement(WMoney, {
    amount: state.cart.reduce((a, c) => a + c.qty * c.price, 0),
    size: "sm",
    color: "var(--ink-800)"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    color: "var(--ink-800)",
    strokeWidth: 2.4
  })))));
}

/* ===================== Result sub-components ===================== */

function AiBubble({
  text,
  chips
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 65%, #160428 100%)',
      color: 'white',
      borderRadius: 20,
      padding: '16px 18px',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 10px 32px rgba(125,0,212,0.30), inset 0 0 0 1px rgba(255,255,255,0.06)',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -40,
      right: -40,
      width: 160,
      height: 160,
      background: 'radial-gradient(circle, rgba(168,85,247,0.55) 0%, transparent 60%)',
      filter: 'blur(28px)',
      pointerEvents: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 24,
      height: 24,
      borderRadius: 999,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 10px rgba(125,0,212,0.5)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 13,
    color: "white"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.65)'
    }
  }, "Your Picks"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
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
  }), "Matched")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 13,
      fontWeight: 500,
      letterSpacing: '-0.01em',
      lineHeight: 1.55
    }
  }, text), chips.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginTop: 12
    }
  }, chips.map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '4px 10px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.10)',
      border: '1px solid rgba(255,255,255,0.10)',
      fontSize: 10,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.ic,
    size: 10,
    color: "rgba(255,255,255,0.85)"
  }), c.l))));
}
function SectionHed({
  kicker,
  hed,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em'
    }
  }, kicker), /*#__PURE__*/React.createElement("div", {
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
  }, hed), sub && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 4,
      letterSpacing: '-0.01em'
    }
  }, sub));
}
function PackageCard({
  pkg,
  inCart,
  onAddAll,
  onOpenDish
}) {
  const tone = TONE_MAP[pkg.tone] || TONE_MAP.accent;
  const allInCart = pkg.items.every(i => inCart.find(c => c.id === i.id));
  const diet = pkg.tags.filter(t => ['veg', 'vegan', 'gf', 'hp', 'lc'].includes(t));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 22,
      overflow: 'hidden',
      boxShadow: '0 8px 28px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 168,
      background: 'linear-gradient(135deg, ' + pkg.items[0].accent + ' 0%, ' + (pkg.items[1]?.accent || pkg.items[0].accent) + ' 100%)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "160",
    height: "160",
    viewBox: "0 0 160 160",
    style: {
      position: 'absolute',
      left: -20,
      bottom: -20,
      opacity: 0.10
    }
  }, [0, 1, 2, 3, 4, 5, 6, 7].map(r => [0, 1, 2, 3, 4, 5, 6, 7].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 20,
    y: r * 20,
    width: "10",
    height: "10",
    rx: "2",
    fill: "white"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 0
    }
  }, pkg.items.slice(0, 4).map((it, i, arr) => {
    const total = arr.length;
    const isCenter = i === Math.floor(total / 2);
    return /*#__PURE__*/React.createElement("div", {
      key: it.id,
      style: {
        width: isCenter ? 110 : 92,
        height: isCenter ? 110 : 92,
        borderRadius: 16,
        marginLeft: i === 0 ? 0 : -22,
        overflow: 'hidden',
        background: it.accent,
        boxShadow: '0 10px 24px rgba(0,0,0,0.30), 0 0 0 3px white',
        transform: `rotate(${(i - (total - 1) / 2) * 5}deg) translateY(${isCenter ? 0 : 4}px)`,
        zIndex: isCenter ? 5 : total - Math.abs(i - Math.floor(total / 2))
      }
    }, it.img ? /*#__PURE__*/React.createElement("img", {
      src: it.img,
      alt: "",
      loading: "lazy",
      style: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
      }
    }) : /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: '100%',
        display: 'grid',
        placeItems: 'center',
        color: 'white',
        fontFamily: '"Instrument Serif", Georgia, serif',
        fontSize: 40
      }
    }, it.name.charAt(0)));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12,
      padding: '5px 11px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.96)',
      color: tone.c,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      boxShadow: '0 4px 10px rgba(0,0,0,0.18)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "layers",
    size: 10,
    color: tone.c,
    strokeWidth: 2.4
  }), pkg.kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 65%, rgba(0,0,0,0.30) 100%)',
      pointerEvents: 'none'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 16px 14px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      fontWeight: 400,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      letterSpacing: '-0.025em',
      lineHeight: 1.05,
      color: 'var(--text-heading)'
    }
  }, pkg.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontSize: 12,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em',
      lineHeight: 1.45
    }
  }, pkg.hook), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      paddingTop: 12,
      borderTop: '1px dashed var(--line-200)',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, pkg.items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.id,
    role: "button",
    tabIndex: 0,
    onClick: () => onOpenDish && onOpenDish(it.id),
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') onOpenDish && onOpenDish(it.id);
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      cursor: onOpenDish ? 'pointer' : 'default',
      margin: '0 -6px',
      padding: '4px 6px',
      borderRadius: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      textAlign: 'center',
      flex: 'none',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontSize: 14,
      fontStyle: 'italic',
      color: tone.c,
      fontWeight: 600
    }
  }, i + 1), /*#__PURE__*/React.createElement(DishAccent, {
    color: it.accent,
    label: it.name.charAt(0),
    img: it.img,
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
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
  }, it.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      marginTop: 1
    }
  }, it.cat, " \xB7 ", it.kcal, " kcal")), /*#__PURE__*/React.createElement(WMoney, {
    amount: it.price,
    size: "sm"
  }), onOpenDish && /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    color: "var(--text-tertiary)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      padding: '12px 8px',
      background: 'var(--surface-app)',
      borderRadius: 14,
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 2
    }
  }, /*#__PURE__*/React.createElement(PkgStat, {
    icon: "flame",
    v: pkg.kcal.toLocaleString(),
    u: "kcal total"
  }), /*#__PURE__*/React.createElement(PkgStat, {
    icon: "clock",
    v: '~' + pkg.prep,
    u: "min ready"
  }), /*#__PURE__*/React.createElement(PkgStat, {
    icon: "utensils",
    v: pkg.items.length,
    u: "courses"
  })), diet.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 5,
      marginTop: 10
    }
  }, diet.map(t => /*#__PURE__*/React.createElement(DietChip, {
    key: t,
    id: t
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: onAddAll,
    disabled: allInCart,
    style: {
      marginTop: 14,
      height: 48,
      border: 0,
      cursor: allInCart ? 'default' : 'pointer',
      fontFamily: 'inherit',
      background: allInCart ? 'var(--status-live-soft)' : 'var(--ink-800)',
      color: allInCart ? 'var(--status-live)' : 'white',
      borderRadius: 999,
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: allInCart ? 'none' : '0 8px 18px rgba(0,0,0,0.18)'
    }
  }, allInCart ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 14,
    color: "var(--status-live)",
    strokeWidth: 2.6
  }), "Whole Package In Your Order") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 14,
    color: "white",
    strokeWidth: 2.6
  }), "Add Whole Package", /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.4,
      margin: '0 2px'
    }
  }, "\xB7"), /*#__PURE__*/React.createElement(WMoney, {
    amount: pkg.price,
    size: "sm",
    color: "white"
  })))));
}
function PkgStat({
  icon,
  v,
  u
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 2,
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 12,
    color: "var(--text-tertiary)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      fontFeatureSettings: '"tnum"'
    }
  }, v)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 600,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, u));
}
function IndividualPickRow({
  idx,
  item,
  fit,
  inCart,
  onAdd,
  onOpen
}) {
  const stop = (e, fn) => {
    e.stopPropagation();
    fn();
  };
  const reason = (() => {
    const reasons = [];
    if (fit.mood && item.mood && item.mood.includes(fit.mood)) reasons.push('matches "' + moodLabel(fit.mood).toLowerCase() + '"');
    if (fit.occasion && item.mood && item.mood.includes(fit.occasion)) reasons.push('great for ' + occasionLabel(fit.occasion).toLowerCase());
    const bud = budgetObj(fit.budget);
    if (bud.id !== 'any') reasons.push('fits ' + bud.l.toLowerCase());
    if (!reasons.length) reasons.push('crowd favourite tonight');
    return reasons.slice(0, 2).join(' · ');
  })();
  return /*#__PURE__*/React.createElement("div", {
    role: "button",
    tabIndex: 0,
    onClick: onOpen,
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') onOpen && onOpen();
    },
    style: {
      background: 'white',
      borderRadius: 16,
      padding: 14,
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      boxShadow: '0 2px 18px rgba(0,0,0,0.04)',
      position: 'relative',
      cursor: onOpen ? 'pointer' : 'default'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 6,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(DishAccent, {
    color: item.accent,
    label: item.name.charAt(0),
    img: item.img,
    size: 56
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '0.06em',
      background: 'var(--accent-soft)',
      padding: '2px 7px',
      borderRadius: 999
    }
  }, "#", idx)), /*#__PURE__*/React.createElement("div", {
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
      lineHeight: 1.2
    }
  }, item.name), /*#__PURE__*/React.createElement(WMoney, {
    amount: item.price,
    size: "sm"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 4,
      lineHeight: 1.4
    }
  }, item.desc), /*#__PURE__*/React.createElement("div", {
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
  }), " ", reason), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      marginTop: 8,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(KcalChip, {
    kcal: item.kcal
  }), item.tags.slice(0, 2).map(t => /*#__PURE__*/React.createElement(DietChip, {
    key: t,
    id: t
  })), !inCart ? /*#__PURE__*/React.createElement("button", {
    onClick: e => stop(e, onAdd),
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
  }), " Add") : /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: 'auto',
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--status-live)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 11,
    color: "var(--status-live)",
    strokeWidth: 2.6
  }), "In Order (", inCart.qty, "\xD7)"))));
}
window.FindFitScreen = FindFitScreen;
window.MatchResultsScreen = MatchResultsScreen;
}).call(window);
