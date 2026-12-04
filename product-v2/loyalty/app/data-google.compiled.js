/* compiled from app/data-google.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Google Maps mock content — restaurant-level + per-dish reviews/photos.
 * Generated deterministically from dish IDs so it's stable across renders.
 * The mention-detection rule we follow:
 *   each per-dish review template ALWAYS names the dish via {n} substitution.
 *   That mirrors the design choice "show review excerpts only where the dish
 *   name is mentioned" — every snippet we surface contains the dish name.
 */

const REVIEWERS = [{
  name: 'Mia Chen',
  i: 'M',
  c: '#7D00D4'
}, {
  name: 'Tom Whitfield',
  i: 'T',
  c: '#2A6FDB'
}, {
  name: 'Lina Park',
  i: 'L',
  c: '#1F8A5B'
}, {
  name: 'Jordan Lee',
  i: 'J',
  c: '#D97757'
}, {
  name: 'Sofia Marchetti',
  i: 'S',
  c: '#A33522'
}, {
  name: 'Marcus Booth',
  i: 'M',
  c: '#3D4D2A'
}, {
  name: 'Priya Shah',
  i: 'P',
  c: '#7A2F45'
}, {
  name: 'Daniel Cho',
  i: 'D',
  c: '#0F4D4A'
}, {
  name: 'Eleanor Wright',
  i: 'E',
  c: '#6B2D5C'
}, {
  name: 'Hugo Martin',
  i: 'H',
  c: '#7C4528'
}, {
  name: 'Chloe Adams',
  i: 'C',
  c: '#3A2B1F'
}, {
  name: "Sam O'Brien",
  i: 'S',
  c: '#5A8FA3'
}, {
  name: 'Ada Singh',
  i: 'A',
  c: '#9B3325'
}, {
  name: 'Leo Nakamura',
  i: 'L',
  c: '#4F7A3E'
}, {
  name: 'Naomi Rivera',
  i: 'N',
  c: '#C0473A'
}, {
  name: 'Theo Banks',
  i: 'T',
  c: '#7BA05E'
}];
const DATES = ['2 days ago', '1 week ago', '2 weeks ago', '3 weeks ago', '1 month ago', '2 months ago'];

// Templated snippets — paired with dish for natural-sounding quotes.
// {n} = short dish name. We deliberately keep these short — Google review
// surfaces aggressively truncate, and that's the look we're after.
const SNIPPET_TEMPLATES = {
  Starters: ['The {n} is the standout opener — order it.', 'We added the {n} on a whim and it was the best decision of the night.', "Could eat the {n} three nights in a row. Beautifully done.", 'Sharing the {n} is a fight worth having.', 'If you only order one starter, make it the {n}.', 'The {n} arrived first and set the tone for the whole meal.'],
  Mains: ['The {n} is the reason I keep coming back. Cooked perfectly.', "Tried the {n} on a friend's recommendation — exceeded the hype.", 'Worth the trip for the {n} alone. Genuinely.', 'The {n} is restaurant-level execution. Everything balanced.', 'Skip the rest of the menu, just order the {n}.', 'My partner had the {n} and now refuses to order anything else here.'],
  Sides: ["Don't skip the {n}. We always order extras.", 'The {n} is borderline a meal on its own.', 'Order the {n} — it pairs with literally everything.', 'The {n} disappeared from our table in under a minute.'],
  Drinks: ['The {n} is one of the best in the city.', 'My partner had two of the {n} and then ordered a third.', 'Started with the {n} and never looked back.', 'The {n} alone is worth dropping in for.'],
  Desserts: ['Made room specifically for the {n}. Worth it.', 'The {n} is the kind of dessert you remember weeks later.', 'Even after a heavy meal we cleaned the {n} plate.', 'The {n} is the one to order — non-negotiable.']
};

// Short form of dish name — strip common cooking prefixes
function shortName(name) {
  return name.replace(/^(Steamed|Wood-Fired|Charcoal|Hand-Cut|Triple-Cooked|Roasted|Charred|Crispy|Slow-Cooked|Twice-Cooked|Confit|Spring|Wild|Half|Whole|Salt & Pepper|Salted)\s+/i, '');
}
function seed(id, salt = 0) {
  let h = salt | 0;
  for (let i = 0; i < id.length; i++) h = h * 31 + id.charCodeAt(i) >>> 0;
  return h;
}

// Diner photos for a dish — relevant real food shots from the shared pool.
function dishPhotos(item, n = 6) {
  return window.foodPhotoSet ? window.foodPhotoSet(item, n, 240, 240) : [];
}
function googleForItem(item) {
  const s = seed(item.id);
  const rating = parseFloat((4.3 + s % 60 / 100).toFixed(1)); // 4.30–4.89
  const mentions = 18 + s % 180;
  const photos = dishPhotos(item, 6);
  const photoCount = 8 + s % 40;
  const templates = SNIPPET_TEMPLATES[item.cat] || SNIPPET_TEMPLATES.Mains;
  const sn = shortName(item.name);
  const reviews = [0, 1, 2, 3, 4].map(i => {
    const r = REVIEWERS[(s + i * 7) % REVIEWERS.length];
    const tmpl = templates[(s + i * 3) % templates.length];
    return {
      author: r.name,
      initial: r.i,
      color: r.c,
      rating: 4 + (s + i) % 2,
      // 4 or 5
      date: DATES[(s + i) % DATES.length],
      snippet: tmpl.replace('{n}', sn),
      photos: i === 0 ? photos.slice(0, 2) : [],
      helpful: 3 + (s + i * 5) % 24
    };
  });
  return {
    rating,
    mentions,
    photos,
    photoCount,
    reviews,
    shortName: sn
  };
}

// Pre-bake for every menu item
const GOOGLE_DISH = {};
(window.MENU || []).forEach(item => {
  GOOGLE_DISH[item.id] = googleForItem(item);
});
const RESTAURANT_GOOGLE = {
  rating: 4.7,
  reviewCount: 1284,
  priceLevel: '$$$',
  hours: {
    open: true,
    opens: '12:00 PM',
    closes: '11:00 PM'
  },
  address: '12 Bourke St, Surry Hills NSW',
  neighbourhood: 'Surry Hills',
  phone: '(02) 9555 1234',
  distance: '0.4 km',
  // % distribution by star count, 5 → 1
  distribution: [{
    stars: 5,
    pct: 73
  }, {
    stars: 4,
    pct: 19
  }, {
    stars: 3,
    pct: 5
  }, {
    stars: 2,
    pct: 2
  }, {
    stars: 1,
    pct: 1
  }],
  // Vibe photos for the overview screen — real restaurant + food photography
  photos: ['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop&crop=entropy&auto=format&q=80'],
  photoCount: 1842,
  highlights: [{
    l: 'Cosy',
    ic: 'heart'
  }, {
    l: 'Romantic',
    ic: 'sparkles'
  }, {
    l: 'Wood-fired',
    ic: 'flame'
  }, {
    l: 'Great cocktails',
    ic: 'award'
  }, {
    l: 'Local sourcing',
    ic: 'leaf'
  }, {
    l: 'Lively',
    ic: 'zap'
  }],
  // Restaurant-level reviews
  topReviews: [{
    author: 'Mia Chen',
    initial: 'M',
    color: '#7D00D4',
    rating: 5,
    date: '1 week ago',
    visits: 4,
    text: "Hands-down our favourite night out in Sydney this year. The Burnt Honey Burrata is unreal, the Wagyu Striploin is everything you'd hope for, and service hit every mark without being precious about it. We came back the next week.",
    photos: ['https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=240&h=240&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=240&h=240&fit=crop&crop=entropy&auto=format&q=80'],
    helpful: 47
  }, {
    author: 'Tom Whitfield',
    initial: 'T',
    color: '#2A6FDB',
    rating: 5,
    date: '3 weeks ago',
    visits: 2,
    text: "The Black Truffle Tagliatelle is worth the trip alone. Pasta cooked perfectly, generous shavings, no fuss. Wine pairings on point. Loud but intentionally so — this is a dinner-and-stay-late kind of room.",
    photos: ['https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=240&h=240&fit=crop&crop=entropy&auto=format&q=80'],
    helpful: 32
  }, {
    author: 'Lina Park',
    initial: 'L',
    color: '#1F8A5B',
    rating: 4,
    date: '1 month ago',
    visits: 1,
    text: "Beautiful room, faultless cooking. The Charred Cauliflower Steak is the best vegetarian main I've had this year. Took half a star off for a long wait between courses, but the food earned it back.",
    photos: [],
    helpful: 18
  }, {
    author: 'Jordan Lee',
    initial: 'J',
    color: '#D97757',
    rating: 5,
    date: '2 months ago',
    visits: 3,
    text: "Confit Duck Leg, Truffle Mash, Negroni. Three things, done extremely well. The sommelier's pairings turn a great meal into a memorable one. Worth every dollar.",
    photos: ['https://images.unsplash.com/photo-1559339352-11d035aa65de?w=240&h=240&fit=crop&crop=entropy&auto=format&q=80', 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=240&h=240&fit=crop&crop=entropy&auto=format&q=80'],
    helpful: 26
  }]
};
window.GOOGLE_DISH = GOOGLE_DISH;
window.RESTAURANT_GOOGLE = RESTAURANT_GOOGLE;
}).call(window);
