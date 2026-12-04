/* compiled from app/palate-data.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* ─────────────────────────────────────────────────────────────────────────
 * Palate — the diner's cross-restaurant taste profile ("food DNA").
 *
 * A progressively-built profile qlub assembles from real behaviour across
 * every restaurant a diner visits. This file holds:
 *   PALATE        — the synthesised profile (dimensions + signals)
 *   PALATE_TIMELINE — how the profile grew, visit by visit, across venues
 *   CONSTELLATION — node/edge layout for the signature graph visual
 *   scorePalate() / palateReason() / forYou() — the personalization engine
 *
 * Composes with the existing menu data (window.MENU) + AI vocabulary.
 * Sample data is illustrative; treat names/figures as placeholder content.
 * ──────────────────────────────────────────────────────────────────────── */

const PALATE = {
  diner: 'Alex',
  since: 'Mar 2024',
  visits: 23,
  restaurants: 9,
  cities: 3,
  // Saved safety profile — travels with the diner across every venue.
  allergies: [{
    l: 'Tree nuts',
    level: 'Allergy'
  }, {
    l: 'Shellfish',
    level: 'Avoid'
  }],
  dietaryFlags: ['Gluten-aware'],
  savedNote: 'No raw onion, please.',
  completeness: 78,
  // how "known" the palate is, 0–100
  // One-line synthesis qlub would lead with.
  headline: 'Adventurous and umami-driven — leans pescatarian, citrus-forward, medium heat.',
  // Flavour genome — the DNA "readout" strip. Values are relative strengths.
  flavour: [{
    id: 'umami',
    l: 'Umami',
    v: 88,
    c: '#7D00D4'
  }, {
    id: 'savoury',
    l: 'Savoury',
    v: 73,
    c: '#2A6FDB'
  }, {
    id: 'sour',
    l: 'Sour / Citrus',
    v: 69,
    c: '#087B36'
  }, {
    id: 'sweet',
    l: 'Sweet',
    v: 38,
    c: '#C29024'
  }, {
    id: 'bitter',
    l: 'Bitter',
    v: 31,
    c: '#F7561B'
  }],
  // Heat tolerance, 0 (none) – 100 (fiery). Sits at a confident medium.
  heat: 62,
  heatNote: 'Orders chilli often, rarely the hottest on the menu.',
  cuisines: [{
    l: 'Japanese',
    v: 31
  }, {
    l: 'Modern Australian',
    v: 23
  }, {
    l: 'Italian',
    v: 18
  }, {
    l: 'Levantine',
    v: 15
  }, {
    l: 'Thai',
    v: 13
  }],
  textures: [{
    l: 'Charred',
    v: 84
  }, {
    l: 'Crispy',
    v: 71
  }, {
    l: 'Silky',
    v: 58
  }, {
    l: 'Creamy',
    v: 44
  }],
  dietary: [{
    l: 'Pescatarian-leaning',
    note: 'Chooses seafood over red meat ~4:1',
    tone: 'live'
  }, {
    l: 'Gluten-aware',
    note: 'Prefers GF when offered — not strict',
    tone: 'warn'
  }],
  calories: {
    avg: 680,
    band: 'Mid',
    trend: 'Steady',
    note: 'Most orders land 550–780 kcal. Goes big roughly 1 visit in 5.'
  },
  drinks: [{
    l: 'Dry white',
    v: 'Top pour',
    note: 'Chardonnay, Riesling'
  }, {
    l: 'Citrus spritz',
    v: 'Often',
    note: 'Bright, low-sugar'
  }, {
    l: 'Negroni',
    v: 'Sometimes',
    note: 'When unwinding'
  }]
};

/* How the palate was built — the cross-restaurant timeline. Most recent first.
 * This is qlub's unfair advantage: no single venue sees this whole picture. */
const PALATE_TIMELINE = [{
  date: 'This week',
  rest: 'La Petite Maison',
  city: 'Sydney',
  dishes: 'Miso Black Cod · Tuna Crudo',
  adds: ['Umami', 'Seafood'],
  accent: '#3D4D2A'
}, {
  date: 'Apr 2026',
  rest: 'Saint Peter',
  city: 'Sydney',
  dishes: 'Whole fish · dry Riesling',
  adds: ['Seafood', 'Dry white'],
  accent: '#3F6B7E'
}, {
  date: 'Mar 2026',
  rest: 'Chin Chin',
  city: 'Melbourne',
  dishes: 'Som tum · chilli barramundi',
  adds: ['Medium heat', 'Sour'],
  accent: '#C03A2C'
}, {
  date: 'Feb 2026',
  rest: 'Pellegrino 2000',
  city: 'Sydney',
  dishes: 'Cacio e pepe · Negroni',
  adds: ['Umami', 'Italian'],
  accent: '#7C3520'
}, {
  date: 'Jan 2026',
  rest: 'Firedoor',
  city: 'Sydney',
  dishes: 'Charred octopus · grilled greens',
  adds: ['Charred', 'Seafood'],
  accent: '#8B4A3A'
}, {
  date: 'Dec 2025',
  rest: 'Aaharn',
  city: 'Bangkok',
  dishes: 'Green curry · papaya salad',
  adds: ['Medium heat', 'Thai'],
  accent: '#4F7A3E'
}];

/* Signature constellation — taste signals as a connected graph.
 * Positions are in a 0–100 viewBox; r scales the glow. Edges link related
 * signals so the whole reads as a living "food graph". */
const CONSTELLATION = {
  nodes: [{
    id: 'umami',
    l: 'Umami',
    x: 50,
    y: 47,
    r: 19,
    c: '#a855f7'
  }, {
    id: 'seafood',
    l: 'Seafood',
    x: 27,
    y: 33,
    r: 15,
    c: '#5ab0d6'
  }, {
    id: 'citrus',
    l: 'Citrus',
    x: 72,
    y: 31,
    r: 13,
    c: '#5fd39a'
  }, {
    id: 'charred',
    l: 'Charred',
    x: 33,
    y: 70,
    r: 13,
    c: '#f0894e'
  }, {
    id: 'jp',
    l: 'Japanese',
    x: 74,
    y: 62,
    r: 11,
    c: '#c084fc'
  }, {
    id: 'heat',
    l: 'Medium heat',
    x: 53,
    y: 80,
    r: 10,
    c: '#ff7a59'
  }, {
    id: 'white',
    l: 'Dry white',
    x: 85,
    y: 47,
    r: 8,
    c: '#ffd27a'
  }, {
    id: 'share',
    l: 'Sharing',
    x: 17,
    y: 54,
    r: 8,
    c: '#7dd3fc'
  }, {
    id: 'advent',
    l: 'Adventurous',
    x: 60,
    y: 16,
    r: 9,
    c: '#e0aaff'
  }],
  edges: [['umami', 'seafood'], ['umami', 'citrus'], ['umami', 'jp'], ['umami', 'charred'], ['seafood', 'citrus'], ['seafood', 'charred'], ['seafood', 'share'], ['citrus', 'white'], ['jp', 'umami'], ['charred', 'heat'], ['heat', 'umami'], ['advent', 'citrus'], ['advent', 'seafood'], ['white', 'jp']]
};

/* ── Personalization engine ────────────────────────────────────────────────
 * Scores menu items against the palate so the menu can be re-ordered and a
 * "For You" set surfaced — with a human-readable reason on each pick. */

const _RE = {
  seafood: /tuna|fish|barramundi|salmon|scallop|oyster|prawn|squid|kingfish|crab|ceviche|sashimi|crudo|octopus|\bcod\b|snapper|seafood|linguine/i,
  umami: /miso|dashi|truffle|parmesan|pecorino|mushroom|anchovy|soy|kewpie|bottarga|gochujang|cheese|gruy|marrow|bone broth|onion soup/i,
  citrus: /yuzu|lemon|lime|ponzu|citrus|finger lime|vinaigrette|pickled|mignonette|ginger/i,
  charred: /charred|wood-?fired|grilled|smoked|burnt|crispy|fried|crackling|chargrill|fire/i,
  redmeat: /wagyu|beef|striploin|ribeye|steak|lamb|bone marrow|tartare|bourguignon|osso|duck|short rib|brisket/i
};
function _idNum(item) {
  return parseInt(String(item.id || '0').replace(/\D/g, ''), 10) || 0;
}

/* Returns { score, signals[] } — signals are the matched palate dimensions,
 * strongest first, used to pick the "why" copy. */
function palateAnalyse(item) {
  const t = (item.name + ' ' + (item.desc || '')).toLowerCase();
  const mood = item.mood || [];
  const tags = item.tags || [];
  const signals = [];
  let s = 0;
  if (_RE.seafood.test(t)) {
    s += 4.0;
    signals.push({
      k: 'seafood',
      w: 4.0
    });
  }
  if (_RE.umami.test(t)) {
    s += 3.2;
    signals.push({
      k: 'umami',
      w: 3.2
    });
  }
  if (_RE.citrus.test(t)) {
    s += 2.2;
    signals.push({
      k: 'citrus',
      w: 2.2
    });
  }
  if (_RE.charred.test(t)) {
    s += 1.8;
    signals.push({
      k: 'charred',
      w: 1.8
    });
  }
  if (tags.includes('spicy')) {
    s += 1.3;
    signals.push({
      k: 'heat',
      w: 1.3
    });
  }
  if (mood.includes('adventurous')) {
    s += 1.5;
    signals.push({
      k: 'advent',
      w: 1.5
    });
  }
  if (mood.includes('light')) {
    s += 0.7;
  }
  if (tags.includes('gf')) {
    s += 0.6;
  }
  if (_RE.redmeat.test(t)) {
    s -= 1.9;
    signals.push({
      k: 'redmeat',
      w: -1.9
    });
  }

  // Calorie fit — closeness to the diner's ~680 kcal average.
  const cd = Math.abs((item.kcal || 680) - PALATE.calories.avg);
  s += Math.max(0, 1.4 - cd / 420);

  // Deterministic jitter so ordering is stable between renders.
  s += _idNum(item) * 37 % 11 / 28;
  signals.sort((a, b) => b.w - a.w);
  return {
    score: s,
    signals
  };
}
function scorePalate(item) {
  return palateAnalyse(item).score;
}

/* The dominant matched signal id (or null) — used for the "why" chip. */
function dominantSignal(item) {
  const {
    signals
  } = palateAnalyse(item);
  const pos = signals.filter(x => x.w > 0);
  return pos.length ? pos[0].k : null;
}
const _REASONS = {
  seafood: 'You order seafood ~4× more than most — squarely your lane.',
  umami: 'Deep umami — your strongest flavour signal.',
  citrus: 'Citrus-forward — the brightness you reach for.',
  charred: 'Charred & crisp — a texture you keep ordering.',
  heat: 'A medium heat, right where your tolerance sits.',
  advent: 'A little adventurous — your kind of order.'
};
function palateReason(item) {
  const k = dominantSignal(item);
  return _REASONS[k] || 'A strong match for your DNA.';
}

/* Short label for the "why" chip (2–3 words). */
const _REASON_TAGS = {
  seafood: 'Your seafood lane',
  umami: 'Top umami match',
  citrus: 'Citrus-forward',
  charred: 'Charred & crisp',
  heat: 'Your heat level',
  advent: 'Adventurous pick'
};
function palateReasonTag(item) {
  const k = dominantSignal(item);
  return _REASON_TAGS[k] || 'DNA match';
}

/* Top-N palate picks across the whole menu, de-duped by category so the
 * "For You" lane reads as a curated spread rather than five fish dishes. */
function forYou(n = 5) {
  const menu = window.MENU || [];
  const scored = menu.map(m => ({
    item: m,
    ...palateAnalyse(m)
  })).sort((a, b) => b.score - a.score);
  const picks = [];
  const catCount = {};
  for (const row of scored) {
    const c = row.item.cat;
    if ((catCount[c] || 0) >= 2) continue; // max 2 per category
    catCount[c] = (catCount[c] || 0) + 1;
    picks.push(row);
    if (picks.length >= n) break;
  }
  return picks;
}

/* Items the palate meaningfully boosted (for "why" notes in the list). */
function palateBoosted(item) {
  return scorePalate(item) >= 4.2;
}
window.Palate = {
  PALATE,
  PALATE_TIMELINE,
  CONSTELLATION,
  palateAnalyse,
  scorePalate,
  dominantSignal,
  palateReason,
  palateReasonTag,
  palateBoosted,
  forYou
};
}).call(window);
