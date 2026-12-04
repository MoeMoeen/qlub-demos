/* compiled from app/data.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Menu data + helpers for La Petite Maison × qlub */

const RESTAURANT = {
  name: 'La Petite Maison',
  mark: 'LPM',
  table: '12',
  seat: '1',
  vibe: 'French Mediterranean · DIFC',
  brand: '#3D4D2A',
  brandSoft: 'rgba(61, 77, 42, 0.08)',
  brandTint: 'rgba(61, 77, 42, 0.14)'
};
const CATEGORIES = ['All', 'Starters', 'Mains', 'Sides', 'Drinks', 'Desserts'];
// Top-level menu grouping (second categorization level). Each menu scopes which
// categories + dishes are shown. Toggle off via the "Menu grouping" tweak.
const MENUS = [{
  id: 'all-day',
  l: 'All-Day',
  cats: ['Starters', 'Mains', 'Sides', 'Drinks', 'Desserts']
}, {
  id: 'lunch',
  l: 'Lunch',
  cats: ['Starters', 'Mains', 'Sides']
}, {
  id: 'drinks',
  l: 'Bar & Drinks',
  cats: ['Drinks']
}, {
  id: 'sweets',
  l: 'Sweets',
  cats: ['Desserts']
}];
const TAG = {
  veg: {
    l: 'Vegetarian',
    c: 'var(--status-live)',
    bg: 'var(--status-live-soft)'
  },
  vegan: {
    l: 'Vegan',
    c: 'var(--status-live)',
    bg: 'var(--status-live-soft)'
  },
  gf: {
    l: 'Gluten-free',
    c: 'var(--status-warn)',
    bg: 'var(--status-warn-soft)'
  },
  hp: {
    l: 'High Protein',
    c: 'var(--ink-700)',
    bg: 'rgba(0,0,0,0.05)'
  },
  lc: {
    l: 'Low Carb',
    c: 'var(--ink-700)',
    bg: 'rgba(0,0,0,0.05)'
  },
  spicy: {
    l: 'Spicy',
    c: 'var(--status-alert)',
    bg: 'var(--status-alert-soft)'
  }
};
function ordersToday(item) {
  let s = 0;
  const id = String(item.id);
  for (let i = 0; i < id.length; i++) s += id.charCodeAt(i);
  return 18 + (s % 60); // stable 18–77
}
const img = (q, lock) => 'https://loremflickr.com/600/400/' + q.replace(/-/g, ',') + '?lock=' + lock;
const MENU = [
// ───────── STARTERS (12) ─────────
{
  id: 's01',
  cat: 'Starters',
  name: 'Burnt Honey Burrata',
  subtitle: 'Dish of the day',
  desc: 'Murray River curd, charred peach, pickled fennel, crisp focaccia.',
  price: 24,
  kcal: 420,
  prep: 8,
  tags: ['veg', 'hp'],
  accent: '#C97A4A',
  img: img('burrata', 1011),
  badges: ['Most Ordered'],
  mood: ['light', 'social', 'indulgent']
}, {
  id: 's02',
  cat: 'Starters',
  name: 'Yellowfin Tuna Crudo',
  desc: 'Yuzu kosho, finger lime, smoked olive oil, taro chip.',
  price: 28,
  sale: 24,
  kcal: 280,
  prep: 6,
  tags: ['gf', 'hp', 'lc', 'spicy'],
  accent: '#D7536E',
  img: img('sashimi', 1022),
  badges: ['Chef\u2019s Pick'],
  mood: ['light', 'date', 'quick']
}, {
  id: 's03',
  cat: 'Starters',
  name: 'Heirloom Tomato & Stracciatella',
  desc: 'Confit shallot, basil oil, sourdough crumb, aged balsamic.',
  price: 22,
  kcal: 360,
  prep: 7,
  tags: ['veg', 'lc'],
  accent: '#C0473A',
  img: '',
  mood: ['light', 'solo']
}, {
  id: 's04',
  cat: 'Starters',
  name: 'Sourdough & Cultured Butter',
  desc: 'House-baked, 36-hour rise, smoked sea salt, seaweed butter.',
  price: 9,
  kcal: 320,
  prep: 3,
  tags: ['veg'],
  accent: '#D4A964',
  img: img('sourdough', 1044),
  mood: ['solo', 'social']
}, {
  id: 's05',
  cat: 'Starters',
  name: 'Roasted Bone Marrow',
  desc: 'Sourdough toast, parsley salsa verde, capers, sea salt.',
  price: 26,
  kcal: 540,
  prep: 12,
  tags: ['hp'],
  accent: '#8B4A3A',
  img: img('marrow', 1055),
  badges: ['Limited Tonight'],
  mood: ['indulgent', 'date', 'hungry']
}, {
  id: 's06',
  cat: 'Starters',
  name: 'Pacific Oysters, Half Dozen',
  desc: 'Coffin Bay, freshly shucked. Mignonette, lemon, finger lime.',
  price: 32,
  kcal: 90,
  prep: 5,
  tags: ['gf', 'hp', 'lc'],
  accent: '#5A8FA3',
  img: img('oysters', 1066),
  badges: ['In Season'],
  mood: ['light', 'date', 'quick']
}, {
  id: 's07',
  cat: 'Starters',
  name: 'Wagyu Beef Tartare',
  desc: 'Capers, cornichons, smoked egg yolk, charred sourdough.',
  price: 30,
  kcal: 410,
  prep: 9,
  tags: ['hp', 'lc'],
  accent: '#9B3325',
  img: img('tartare', 1077),
  mood: ['indulgent', 'date']
}, {
  id: 's08',
  cat: 'Starters',
  name: 'Steamed Pork & Prawn Dumplings',
  desc: 'Six pieces, black vinegar, chilli crisp, scallion oil.',
  price: 18,
  kcal: 380,
  prep: 9,
  tags: ['hp'],
  accent: '#C44A2E',
  img: img('dumplings', 1088),
  badges: ['Crowd Favourite'],
  mood: ['social', 'quick', 'comfort']
}, {
  id: 's09',
  cat: 'Starters',
  name: 'Salt & Pepper Squid',
  desc: 'Crispy fried, lime aioli, pickled chilli, coriander.',
  price: 21,
  kcal: 460,
  prep: 8,
  tags: ['hp'],
  accent: '#E0A23C',
  img: img('calamari', 1099),
  mood: ['social', 'quick', 'hungry']
}, {
  id: 's10',
  cat: 'Starters',
  name: 'Charred Padron Peppers',
  desc: 'Wood-fired, Maldon salt, lemon, smoked almond crumb.',
  price: 14,
  kcal: 180,
  prep: 7,
  tags: ['veg', 'vegan', 'gf', 'lc'],
  accent: '#4F7A3E',
  img: img('peppers', 1101),
  mood: ['light', 'social', 'veg']
}, {
  id: 's11',
  cat: 'Starters',
  name: 'Scallop Ceviche',
  desc: 'Tasmanian scallops, coconut tigers milk, sweet potato, crispy corn.',
  price: 29,
  kcal: 220,
  prep: 8,
  tags: ['gf', 'hp', 'lc'],
  accent: '#E7B98A',
  img: img('ceviche', 1112),
  badges: ['Chef\u2019s Pick'],
  mood: ['light', 'date', 'adventurous']
}, {
  id: 's12',
  cat: 'Starters',
  name: 'French Onion Soup',
  desc: 'Slow-braised onions, beef broth, Gruyère crouton.',
  price: 17,
  kcal: 480,
  prep: 11,
  tags: [],
  accent: '#7A4528',
  img: img('soup', 1123),
  mood: ['comfort', 'solo', 'hungry']
}, {
  id: 's13',
  cat: 'Starters',
  name: 'Crispy Pork Belly Bites',
  desc: 'Chipotle BBQ glaze, apple slaw, crackling shards.',
  price: 19,
  kcal: 520,
  prep: 10,
  tags: ['hp', 'spicy'],
  accent: '#A8482B',
  img: img('porkbelly', 1134),
  mood: ['hungry', 'indulgent', 'social']
}, {
  id: 's14',
  cat: 'Starters',
  name: 'Charred Octopus',
  desc: 'Spanish chorizo, smashed kipfler potato, smoked paprika oil.',
  price: 27,
  kcal: 380,
  prep: 11,
  tags: ['gf', 'hp', 'lc'],
  accent: '#B25238',
  img: img('octopus', 1145),
  badges: ['Chef’s Pick'],
  mood: ['date', 'adventurous', 'indulgent']
}, {
  id: 's15',
  cat: 'Starters',
  name: 'Whipped Ricotta & Truffle Honey',
  desc: 'House ricotta, hazelnut crunch, charred sourdough, thyme.',
  price: 18,
  kcal: 410,
  prep: 5,
  tags: ['veg'],
  accent: '#D9B776',
  img: img('ricotta', 1156),
  mood: ['light', 'social', 'veg', 'date']
}, {
  id: 's16',
  cat: 'Starters',
  name: 'Kingfish Sashimi',
  desc: 'Hiramasa, ponzu, jalapeño, micro shiso, sesame.',
  price: 26,
  kcal: 240,
  prep: 6,
  tags: ['gf', 'hp', 'lc', 'spicy'],
  accent: '#C7536B',
  img: img('kingfish', 1167),
  mood: ['light', 'date', 'adventurous']
}, {
  id: 's17',
  cat: 'Starters',
  name: 'Chicken Liver Parfait',
  desc: 'Madeira jelly, fig jam, brioche toast, pink peppercorn.',
  price: 19,
  kcal: 480,
  prep: 6,
  tags: [],
  accent: '#86433A',
  img: img('parfait', 1178),
  mood: ['indulgent', 'date', 'solo']
}, {
  id: 's18',
  cat: 'Starters',
  name: 'Roasted Beetroot Salad',
  desc: 'Goat curd, candied walnut, sherry vinaigrette, micro herbs.',
  price: 17,
  kcal: 290,
  prep: 8,
  tags: ['veg', 'gf'],
  accent: '#7A2F45',
  img: img('beetroot', 1189),
  mood: ['light', 'veg', 'solo']
}, {
  id: 's19',
  cat: 'Starters',
  name: 'Crispy Polenta Chips',
  desc: 'Gorgonzola fondue, rosemary salt, lemon zest.',
  price: 13,
  kcal: 440,
  prep: 9,
  tags: ['veg', 'gf'],
  accent: '#E1B85A',
  img: img('polenta', 1190),
  badges: ['Crowd Favourite'],
  mood: ['social', 'comfort', 'veg']
}, {
  id: 's20',
  cat: 'Starters',
  name: 'Prawn Toast',
  desc: 'Sesame-crusted brioche, kewpie, chilli oil, spring onion.',
  price: 16,
  kcal: 410,
  prep: 7,
  tags: ['hp'],
  accent: '#D9853B',
  img: img('prawntoast', 1201),
  mood: ['social', 'quick', 'indulgent']
},
// ───────── MAINS (12) ─────────
{
  id: 'n01',
  cat: 'Mains',
  name: 'Wagyu Steak',
  desc: 'MB7+, smoked bone marrow butter, watercress, café de Paris.',
  price: 68,
  priceOnSelection: true,
  cuts: [{ id: 'striploin', label: 'Striploin', sub: '250g · MB7+', price: 68 },
    { id: 'ribeye', label: 'Ribeye', sub: '300g · MB7+, marbled', price: 82 },
    { id: 'tenderloin', label: 'Tenderloin', sub: '200g · MB9+, lean', price: 88 },
    { id: 'tomahawk', label: 'Tomahawk', sub: '600g · to share', price: 145 }],
  kcal: 920,
  prep: 18,
  tags: [],
  accent: '#7A3B2E',
  img: img('steak', 1201),
  badges: ['Most Ordered'],
  mood: ['indulgent', 'date', 'hungry']
}, {
  id: 'n02',
  cat: 'Mains',
  name: 'Spring Pea Risotto',
  desc: 'Pecorino, mint, lemon zest, crispy guanciale (optional).',
  price: 32,
  kcal: 640,
  prep: 16,
  tags: ['veg'],
  accent: '#7AA15C',
  img: img('risotto', 1212),
  mood: ['light', 'social', 'solo', 'veg']
}, {
  id: 'n03',
  cat: 'Mains',
  name: 'Charcoal Barramundi',
  desc: 'Brown butter dashi, kohlrabi slaw, ginger oil, samphire.',
  price: 42,
  kcal: 520,
  prep: 14,
  tags: ['gf', 'hp', 'lc'],
  accent: '#3F6B7E',
  img: img('salmon', 1223),
  mood: ['light', 'date', 'hungry']
}, {
  id: 'n04',
  cat: 'Mains',
  name: 'Confit Duck Leg',
  desc: 'Orange and star anise jus, braised kale, duck-fat potato.',
  price: 38,
  kcal: 760,
  prep: 17,
  tags: ['gf', 'hp'],
  accent: '#7C4528',
  img: img('duck', 1234),
  mood: ['indulgent', 'comfort', 'hungry']
}, {
  id: 'n05',
  cat: 'Mains',
  name: 'Black Truffle Tagliatelle',
  desc: 'Hand-rolled pasta, parmesan, brown butter, shaved Manjimup truffle.',
  price: 46,
  kcal: 690,
  prep: 14,
  tags: ['veg'],
  accent: '#3A2B1F',
  img: img('pasta', 1245),
  badges: ['Limited Tonight'],
  mood: ['indulgent', 'date', 'comfort']
}, {
  id: 'n06',
  cat: 'Mains',
  name: 'Half Roast Chicken',
  desc: 'Lemon and thyme brine, dripping potatoes, charred lemon.',
  price: 34,
  kcal: 820,
  prep: 22,
  tags: ['gf', 'hp'],
  accent: '#B07A3D',
  img: img('chicken', 1256),
  mood: ['comfort', 'social', 'hungry']
}, {
  id: 'n07',
  cat: 'Mains',
  name: 'Eggplant Parmigiana',
  desc: 'Layered eggplant, buffalo mozzarella, San Marzano, basil oil.',
  price: 28,
  kcal: 580,
  prep: 14,
  tags: ['veg'],
  accent: '#6E2A52',
  img: img('lasagna', 1267),
  mood: ['comfort', 'veg', 'social']
}, {
  id: 'n08',
  cat: 'Mains',
  name: 'Lamb Shoulder, 6-Hour',
  desc: 'Slow-braised in red wine, polenta, gremolata, soft herbs.',
  price: 44,
  kcal: 880,
  prep: 20,
  tags: ['gf', 'hp'],
  accent: '#5C2A28',
  img: img('lamb', 1278),
  badges: ['Chef\u2019s Pick'],
  mood: ['indulgent', 'comfort', 'hungry', 'date']
}, {
  id: 'n09',
  cat: 'Mains',
  name: 'Wood-Fired Margherita',
  desc: '72-hour dough, San Marzano, fior di latte, basil, EVOO.',
  price: 24,
  kcal: 720,
  prep: 11,
  tags: ['veg'],
  accent: '#C53C2C',
  img: img('pizza', 1289),
  mood: ['comfort', 'social', 'solo', 'veg']
}, {
  id: 'n10',
  cat: 'Mains',
  name: 'Miso Glazed Black Cod',
  desc: 'Saikyo miso, pickled ginger, baby bok choy, sesame.',
  price: 48,
  kcal: 480,
  prep: 16,
  tags: ['gf', 'hp'],
  accent: '#A0732C',
  img: img('cod', 1290),
  badges: ['In Season'],
  mood: ['indulgent', 'date', 'adventurous']
}, {
  id: 'n11',
  cat: 'Mains',
  name: 'Wagyu Burger',
  desc: 'Double patty, smoked cheddar, bone-marrow butter brioche, bread & butter pickles.',
  price: 29,
  kcal: 980,
  prep: 12,
  tags: ['hp'],
  accent: '#8B3424',
  img: img('burger', 1301),
  mood: ['hungry', 'comfort', 'indulgent']
}, {
  id: 'n12',
  cat: 'Mains',
  name: 'Charred Cauliflower Steak',
  desc: 'Tahini, pomegranate, harissa oil, herb yoghurt, dukkah.',
  price: 26,
  kcal: 420,
  prep: 13,
  tags: ['veg', 'vegan', 'gf', 'hp', 'lc'],
  accent: '#A86F2A',
  img: img('cauliflower', 1312),
  badges: ['Veggie Hero'],
  mood: ['light', 'veg', 'adventurous']
}, {
  id: 'n13',
  cat: 'Mains',
  name: 'Veal Osso Buco',
  desc: 'Slow-braised shank, saffron risotto Milanese, gremolata.',
  price: 46,
  kcal: 820,
  prep: 22,
  tags: ['gf', 'hp'],
  accent: '#7C3520',
  img: img('ossobuco', 1323),
  badges: ['Chef’s Pick'],
  mood: ['indulgent', 'comfort', 'date', 'hungry']
}, {
  id: 'n14',
  cat: 'Mains',
  name: 'Twice-Cooked Pork Belly',
  desc: 'Apple cider compote, crispy crackling, mustard mash, jus.',
  price: 38,
  kcal: 880,
  prep: 18,
  tags: ['gf', 'hp'],
  accent: '#9A4E2C',
  img: img('porkbelly', 1334),
  mood: ['indulgent', 'comfort', 'hungry']
}, {
  id: 'n15',
  cat: 'Mains',
  name: 'King Prawn Linguine',
  desc: 'Tiger prawns, chilli, garlic, white wine, parsley, bottarga.',
  price: 36,
  kcal: 720,
  prep: 13,
  tags: ['hp', 'spicy'],
  accent: '#D45A3C',
  img: img('linguine', 1345),
  mood: ['social', 'date', 'hungry']
}, {
  id: 'n16',
  cat: 'Mains',
  name: 'Spatchcock Quail',
  desc: 'Pomegranate molasses glaze, freekeh, smoked yoghurt, mint.',
  price: 39,
  kcal: 580,
  prep: 15,
  tags: ['hp'],
  accent: '#8C3A2C',
  img: img('quail', 1356),
  mood: ['date', 'adventurous', 'indulgent']
}, {
  id: 'n17',
  cat: 'Mains',
  name: 'Wild Mushroom Wellington',
  desc: 'Puff pastry, porcini duxelles, spinach, truffle jus.',
  price: 34,
  kcal: 760,
  prep: 19,
  tags: ['veg'],
  accent: '#5C3A24',
  img: img('wellington', 1367),
  badges: ['Veggie Hero'],
  mood: ['comfort', 'veg', 'indulgent', 'date']
}, {
  id: 'n18',
  cat: 'Mains',
  name: 'Whole Roasted Snapper',
  desc: 'For two. Kaffir lime, lemongrass, ginger, nuoc cham.',
  price: 78,
  kcal: 940,
  prep: 24,
  tags: ['gf', 'hp'],
  accent: '#4F7E8E',
  img: img('snapper', 1378),
  badges: ['For The Table'],
  mood: ['social', 'date', 'adventurous', 'hungry']
}, {
  id: 'n19',
  cat: 'Mains',
  name: 'Beef Cheek Bourguignon',
  desc: 'Red wine braise, bacon lardons, pearl onions, truffle mash.',
  price: 42,
  kcal: 860,
  prep: 21,
  tags: ['gf', 'hp'],
  accent: '#4A1E1C',
  img: img('bourguignon', 1389),
  mood: ['indulgent', 'comfort', 'date', 'hungry']
}, {
  id: 'n20',
  cat: 'Mains',
  name: 'Spicy Gochujang Tofu Bowl',
  desc: 'Crispy tofu, kimchi, sesame brown rice, soft egg (optional).',
  price: 26,
  kcal: 540,
  prep: 12,
  tags: ['vegan', 'hp', 'spicy'],
  accent: '#C03A2C',
  img: img('tofubowl', 1390),
  mood: ['veg', 'adventurous', 'quick', 'hungry']
},
// ───────── SIDES (10) ─────────
{
  id: 'd01',
  cat: 'Sides',
  name: 'Hand-Cut Triple-Cooked Chips',
  desc: 'Smoked paprika salt, malt aioli, fresh rosemary.',
  price: 12,
  kcal: 480,
  prep: 8,
  tags: ['veg'],
  accent: '#D9A24B',
  img: img('fries', 1401),
  badges: ['Most Ordered'],
  mood: ['social', 'indulgent']
}, {
  id: 'd02',
  cat: 'Sides',
  name: 'Charred Hispi Cabbage',
  desc: 'Anchovy butter, lemon, toasted hazelnuts.',
  price: 14,
  kcal: 220,
  prep: 9,
  tags: ['gf', 'lc'],
  accent: '#5C7A3A',
  img: img('asparagus', 1412),
  mood: ['light', 'social']
}, {
  id: 'd03',
  cat: 'Sides',
  name: 'Rocket & Pear Salad',
  desc: 'Aged pecorino, candied hazelnut, lemon vinaigrette.',
  price: 13,
  kcal: 280,
  prep: 5,
  tags: ['veg', 'gf', 'lc'],
  accent: '#7BA05E',
  img: img('salad', 1423),
  mood: ['light', 'solo', 'veg']
}, {
  id: 'd04',
  cat: 'Sides',
  name: 'Heirloom Carrots',
  desc: 'Wildflower honey glaze, dukkah, herbed labneh.',
  price: 12,
  kcal: 240,
  prep: 8,
  tags: ['veg', 'gf'],
  accent: '#D2823A',
  img: img('carrots', 1434),
  badges: ['New This Week'],
  mood: ['light', 'veg', 'social']
}, {
  id: 'd05',
  cat: 'Sides',
  name: 'Buttered Greens',
  desc: 'Broccolini, toasted almonds, brown butter, garlic.',
  price: 11,
  kcal: 190,
  prep: 6,
  tags: ['veg', 'gf', 'lc'],
  accent: '#4F7A3E',
  img: img('broccoli', 1445),
  mood: ['light', 'veg', 'quick']
}, {
  id: 'd06',
  cat: 'Sides',
  name: 'Three-Cheese Mac',
  desc: 'Cheddar, Gruyère, Pecorino, crispy sourdough crumb.',
  price: 15,
  kcal: 620,
  prep: 10,
  tags: ['veg'],
  accent: '#D29D3A',
  img: img('macaroni', 1456),
  mood: ['comfort', 'indulgent', 'social']
}, {
  id: 'd07',
  cat: 'Sides',
  name: 'Roasted Pumpkin',
  desc: 'Maple, sage brown butter, pumpkin seed crunch, feta.',
  price: 13,
  kcal: 320,
  prep: 12,
  tags: ['veg', 'gf'],
  accent: '#D0732A',
  img: img('pumpkin', 1467),
  mood: ['comfort', 'veg', 'social']
}, {
  id: 'd08',
  cat: 'Sides',
  name: 'Caesar, Properly',
  desc: 'Cos hearts, anchovy dressing, soft egg, focaccia croutons, parmesan.',
  price: 16,
  kcal: 410,
  prep: 6,
  tags: [],
  accent: '#B8A04E',
  img: img('caesar', 1478),
  badges: ['Classic'],
  mood: ['solo', 'social', 'comfort']
}, {
  id: 'd09',
  cat: 'Sides',
  name: 'Truffle Mash',
  desc: 'Yukon Gold, cultured butter, black truffle oil, chives.',
  price: 14,
  kcal: 380,
  prep: 9,
  tags: ['veg', 'gf'],
  accent: '#C9A772',
  img: img('mashed', 1489),
  badges: ['Indulgent Pick'],
  mood: ['comfort', 'indulgent']
}, {
  id: 'd10',
  cat: 'Sides',
  name: 'Grilled Corn',
  desc: 'Chipotle butter, queso fresco, lime, coriander.',
  price: 10,
  kcal: 260,
  prep: 7,
  tags: ['veg', 'gf'],
  accent: '#E4B73E',
  img: img('corn', 1490),
  mood: ['social', 'quick', 'comfort']
}, {
  id: 'd11',
  cat: 'Sides',
  name: 'Roasted Garlic Sourdough',
  desc: 'Confit garlic butter, sea salt, parmesan crisp.',
  price: 10,
  kcal: 380,
  prep: 6,
  tags: ['veg'],
  accent: '#D9A24B',
  img: img('garlicbread', 1501),
  mood: ['comfort', 'social', 'solo']
}, {
  id: 'd12',
  cat: 'Sides',
  name: 'Crispy Brussels Sprouts',
  desc: 'Smoked bacon, maple, almond crunch, lemon.',
  price: 13,
  kcal: 320,
  prep: 9,
  tags: ['gf'],
  accent: '#5C7A3A',
  img: img('brusselsprouts', 1512),
  mood: ['social', 'indulgent', 'comfort']
}, {
  id: 'd13',
  cat: 'Sides',
  name: 'Heirloom Quinoa Salad',
  desc: 'Roasted beetroot, pomegranate, feta, mint, lemon dressing.',
  price: 14,
  kcal: 290,
  prep: 6,
  tags: ['veg', 'gf', 'hp'],
  accent: '#8B3A52',
  img: img('quinoa', 1523),
  mood: ['light', 'veg', 'solo']
}, {
  id: 'd14',
  cat: 'Sides',
  name: 'Baked Cauliflower Cheese',
  desc: 'Three-cheese sauce, breadcrumb gratin, fresh thyme.',
  price: 13,
  kcal: 480,
  prep: 11,
  tags: ['veg', 'gf'],
  accent: '#D8B040',
  img: img('cauliflowercheese', 1534),
  mood: ['comfort', 'veg', 'indulgent']
}, {
  id: 'd15',
  cat: 'Sides',
  name: 'Sweet Potato Fries',
  desc: 'Chipotle aioli, smoked salt, lime zest.',
  price: 11,
  kcal: 420,
  prep: 8,
  tags: ['veg', 'gf'],
  accent: '#D27A2A',
  img: img('sweetpotato', 1545),
  mood: ['social', 'comfort', 'quick']
}, {
  id: 'd16',
  cat: 'Sides',
  name: 'Shaved Fennel Slaw',
  desc: 'Apple, celery, dill, crème fraîche, mustard seed.',
  price: 11,
  kcal: 180,
  prep: 5,
  tags: ['veg', 'gf', 'lc'],
  accent: '#9BBE7E',
  img: img('slaw', 1556),
  mood: ['light', 'veg', 'quick']
}, {
  id: 'd17',
  cat: 'Sides',
  name: 'Truffle Polenta Fries',
  desc: 'Crisp polenta batons, black truffle, parmesan, aioli.',
  price: 14,
  kcal: 460,
  prep: 10,
  tags: ['veg', 'gf'],
  accent: '#E1B85A',
  img: img('polentafries', 1567),
  badges: ['Indulgent Pick'],
  mood: ['indulgent', 'comfort', 'social']
}, {
  id: 'd18',
  cat: 'Sides',
  name: 'Charred Broccolini',
  desc: 'Anchovy crumb, chilli, lemon, toasted pine nuts.',
  price: 12,
  kcal: 220,
  prep: 7,
  tags: ['gf', 'lc'],
  accent: '#4F7A3E',
  img: img('broccolini', 1578),
  mood: ['light', 'quick', 'social']
},
// ───────── DRINKS (12) ─────────
{
  id: 'b01',
  cat: 'Drinks',
  name: 'Cucumber & Yuzu Spritz',
  desc: 'Non-alc. Sea salt, basil, soda.',
  price: 14,
  kcal: 80,
  prep: 3,
  tags: ['vegan', 'lc'],
  accent: '#7CA09C',
  img: img('mojito', 1501),
  mood: ['light', 'quick']
}, {
  id: 'b02',
  cat: 'Drinks',
  name: 'Glass · Margaret River Chardonnay',
  desc: 'Voyager Estate, 2022. Citrus, oak, long finish.',
  price: 18,
  kcal: 130,
  prep: 2,
  tags: [],
  accent: '#E5C77A',
  img: img('wine', 1512),
  mood: ['date', 'indulgent']
}, {
  id: 'b03',
  cat: 'Drinks',
  name: 'Still Water',
  desc: '750ml, San Pellegrino.',
  price: 6,
  kcal: 0,
  prep: 1,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#A8C0C9',
  img: img('water', 1523),
  mood: ['light', 'solo']
}, {
  id: 'b04',
  cat: 'Drinks',
  name: 'Negroni',
  desc: 'Campari, sweet vermouth, Four Pillars gin, burnt orange peel.',
  price: 22,
  kcal: 220,
  prep: 4,
  tags: ['gf'],
  accent: '#A33522',
  img: img('negroni', 1534),
  badges: ['Bar Favourite'],
  mood: ['indulgent', 'date']
}, {
  id: 'b05',
  cat: 'Drinks',
  name: 'Espresso Martini',
  desc: 'Mr Black coffee liqueur, vodka, double espresso, vanilla foam.',
  price: 24,
  kcal: 240,
  prep: 4,
  tags: ['gf'],
  accent: '#3F2618',
  img: img('martini', 1545),
  badges: ['House Signature'],
  mood: ['indulgent', 'date', 'social']
}, {
  id: 'b06',
  cat: 'Drinks',
  name: 'Stone & Wood Pacific Ale',
  desc: 'Byron Bay, 4.4%. Tropical, soft bitterness.',
  price: 12,
  kcal: 175,
  prep: 1,
  tags: ['veg'],
  accent: '#D89A28',
  img: img('beer', 1556),
  mood: ['social', 'quick', 'comfort']
}, {
  id: 'b07',
  cat: 'Drinks',
  name: 'Glass · McLaren Vale Shiraz',
  desc: 'd\u2019Arenberg "The Dead Arm", 2021. Dark fruit, spice.',
  price: 22,
  kcal: 145,
  prep: 2,
  tags: [],
  accent: '#5C1F2B',
  img: img('shiraz', 1567),
  mood: ['indulgent', 'date']
}, {
  id: 'b08',
  cat: 'Drinks',
  name: 'Old Fashioned',
  desc: 'Starward whisky, demerara, orange bitters, smoked.',
  price: 24,
  kcal: 200,
  prep: 5,
  tags: ['gf'],
  accent: '#7A3B1C',
  img: img('whisky', 1578),
  mood: ['indulgent', 'date', 'solo']
}, {
  id: 'b09',
  cat: 'Drinks',
  name: 'Aperol Spritz',
  desc: 'Aperol, prosecco, soda, orange. Bright and bitter.',
  price: 18,
  kcal: 180,
  prep: 3,
  tags: ['gf'],
  accent: '#E8612A',
  img: img('spritz', 1589),
  mood: ['light', 'social', 'quick']
}, {
  id: 'b10',
  cat: 'Drinks',
  name: 'Tasmanian Cold Brew',
  desc: 'Single-origin, slow-steeped 14 hours. Black or with oat milk.',
  price: 8,
  kcal: 25,
  prep: 2,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#3A2418',
  img: img('coffee', 1591),
  mood: ['quick', 'solo', 'light']
}, {
  id: 'b11',
  cat: 'Drinks',
  name: 'Kombucha · Ginger Pear',
  desc: 'House-brewed, lightly fizzy, low sugar.',
  price: 9,
  kcal: 45,
  prep: 1,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#C49C2A',
  img: img('kombucha', 1602),
  mood: ['light', 'quick', 'solo']
}, {
  id: 'b12',
  cat: 'Drinks',
  name: 'Glass · Adelaide Hills Pinot',
  desc: 'Shaw + Smith, 2023. Bright cherry, silky tannin.',
  price: 20,
  kcal: 130,
  prep: 2,
  tags: [],
  accent: '#822E3F',
  img: img('pinot', 1613),
  badges: ['Sommelier Pick'],
  mood: ['date', 'indulgent']
}, {
  id: 'b13',
  cat: 'Drinks',
  name: 'Sparkling Water',
  desc: '750ml, San Pellegrino. Crisp, fine bubbles.',
  price: 7,
  kcal: 0,
  prep: 1,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#7CA09C',
  img: img('sparklingwater', 1624),
  mood: ['light', 'solo', 'social']
}, {
  id: 'b14',
  cat: 'Drinks',
  name: 'Glass · Marlborough Sauv Blanc',
  desc: 'Cloudy Bay, 2023. Passionfruit, gooseberry, zesty finish.',
  price: 19,
  kcal: 130,
  prep: 2,
  tags: [],
  accent: '#C7D484',
  img: img('sauvblanc', 1635),
  mood: ['light', 'date', 'social']
}, {
  id: 'b15',
  cat: 'Drinks',
  name: 'Classic Mojito',
  desc: 'Bacardi white rum, lime, fresh mint, soda, demerara.',
  price: 20,
  kcal: 200,
  prep: 4,
  tags: ['gf'],
  accent: '#7AB87E',
  img: img('mojito', 1646),
  mood: ['social', 'quick', 'light']
}, {
  id: 'b16',
  cat: 'Drinks',
  name: 'Penicillin',
  desc: 'Blended scotch, smoky Islay float, honey-ginger, lemon.',
  price: 24,
  kcal: 220,
  prep: 5,
  tags: ['gf'],
  accent: '#A8732A',
  img: img('penicillin', 1657),
  badges: ['Bartender’s Build'],
  mood: ['indulgent', 'date', 'adventurous']
}, {
  id: 'b17',
  cat: 'Drinks',
  name: 'Hawthorn Pale Ale',
  desc: 'Melbourne craft, 4.8%. Citrus hops, dry finish.',
  price: 13,
  kcal: 180,
  prep: 1,
  tags: ['veg'],
  accent: '#D89A28',
  img: img('paleale', 1668),
  mood: ['social', 'quick', 'comfort']
}, {
  id: 'b18',
  cat: 'Drinks',
  name: 'Glass · Champagne NV',
  desc: 'Veuve Clicquot Yellow Label. Toasty, citrus, biscuit.',
  price: 28,
  kcal: 130,
  prep: 2,
  tags: [],
  accent: '#E5C77A',
  img: img('champagne', 1679),
  badges: ['Celebrate'],
  mood: ['indulgent', 'date', 'social']
}, {
  id: 'b19',
  cat: 'Drinks',
  name: 'Virgin Mary',
  desc: 'Non-alc. Spiced tomato, horseradish, celery, smoked salt.',
  price: 11,
  kcal: 60,
  prep: 3,
  tags: ['vegan', 'gf', 'lc', 'spicy'],
  accent: '#C0473A',
  img: img('virginmary', 1680),
  mood: ['light', 'quick', 'solo']
}, {
  id: 'b20',
  cat: 'Drinks',
  name: 'Iced Long Black',
  desc: 'Single-origin double shot, filtered ice, optional milk.',
  price: 6,
  kcal: 5,
  prep: 2,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#3A2418',
  img: img('icedcoffee', 1691),
  mood: ['quick', 'solo', 'light']
},
// ───────── DESSERTS (10) ─────────
{
  id: 'p01',
  cat: 'Desserts',
  name: 'Brown Butter Olive Oil Cake',
  desc: 'Stone fruit compote, crème fraîche, candied lemon.',
  price: 16,
  kcal: 510,
  prep: 6,
  tags: ['veg'],
  accent: '#C28F5C',
  img: img('cake', 1701),
  badges: ['Chef\u2019s Pick'],
  mood: ['indulgent', 'date', 'social']
}, {
  id: 'p02',
  cat: 'Desserts',
  name: 'Sticky Date Pudding',
  desc: 'Salted butterscotch, Bulla vanilla bean ice cream.',
  price: 16,
  kcal: 620,
  prep: 8,
  tags: ['veg'],
  accent: '#7A4A28',
  img: img('pudding', 1712),
  badges: ['Most Ordered'],
  mood: ['indulgent', 'comfort']
}, {
  id: 'p03',
  cat: 'Desserts',
  name: 'Dark Chocolate Fondant',
  desc: 'Salted caramel, malted milk ice cream. 12-minute wait.',
  price: 18,
  kcal: 580,
  prep: 12,
  tags: ['veg'],
  accent: '#2E1A14',
  img: img('brownie', 1723),
  mood: ['indulgent', 'date']
}, {
  id: 'p04',
  cat: 'Desserts',
  name: 'Lemon Tart',
  desc: 'Torched Italian meringue, raspberry, shortbread crumb.',
  price: 15,
  kcal: 460,
  prep: 5,
  tags: ['veg'],
  accent: '#E2BF3A',
  img: img('tart', 1734),
  mood: ['light', 'date']
}, {
  id: 'p05',
  cat: 'Desserts',
  name: 'Cheese Board',
  desc: 'Pyengana cheddar, Berry\u2019s Creek blue, quince paste, lavosh.',
  price: 24,
  kcal: 540,
  prep: 6,
  tags: ['veg', 'hp'],
  accent: '#B58A4C',
  img: img('cheese', 1745),
  mood: ['indulgent', 'date', 'social']
}, {
  id: 'p06',
  cat: 'Desserts',
  name: 'Affogato',
  desc: 'Vanilla gelato drowned in double espresso. Add Frangelico +⃃4.',
  price: 12,
  kcal: 230,
  prep: 3,
  tags: ['veg', 'gf'],
  accent: '#4A2B1F',
  img: img('espresso', 1756),
  mood: ['light', 'quick', 'date']
}, {
  id: 'p07',
  cat: 'Desserts',
  name: 'Pavlova',
  desc: 'Crisp meringue, double cream, passionfruit, mango, mint.',
  price: 16,
  kcal: 440,
  prep: 5,
  tags: ['veg', 'gf'],
  accent: '#E8C28A',
  img: img('pavlova', 1767),
  badges: ['In Season'],
  mood: ['light', 'date', 'social']
}, {
  id: 'p08',
  cat: 'Desserts',
  name: 'Tiramisu',
  desc: 'Mascarpone cream, Marsala-soaked savoiardi, dark cocoa.',
  price: 15,
  kcal: 480,
  prep: 4,
  tags: ['veg'],
  accent: '#5C3A28',
  img: img('tiramisu', 1778),
  mood: ['indulgent', 'comfort', 'date']
}, {
  id: 'p09',
  cat: 'Desserts',
  name: 'Coconut Sago Pudding',
  desc: 'Palm sugar, mango, toasted coconut. Dairy-free.',
  price: 14,
  kcal: 320,
  prep: 5,
  tags: ['vegan', 'gf'],
  accent: '#E0B860',
  img: img('pudding-coconut', 1789),
  mood: ['light', 'adventurous']
}, {
  id: 'p10',
  cat: 'Desserts',
  name: 'Salted Caramel Sundae',
  desc: 'Three scoops, honeycomb, caramel sauce, whipped cream.',
  price: 13,
  kcal: 540,
  prep: 4,
  tags: ['veg'],
  accent: '#C58A3A',
  img: img('sundae', 1790),
  mood: ['comfort', 'social', 'indulgent']
}, {
  id: 'p11',
  cat: 'Desserts',
  name: 'Vanilla Bean Crème Brûlée',
  desc: 'Bourbon vanilla custard, torched sugar shard, almond biscotti.',
  price: 15,
  kcal: 480,
  prep: 5,
  tags: ['veg', 'gf'],
  accent: '#E5C77A',
  img: img('cremebrulee', 1801),
  badges: ['Classic'],
  mood: ['indulgent', 'date', 'comfort']
}, {
  id: 'p12',
  cat: 'Desserts',
  name: 'Black Sesame Panna Cotta',
  desc: 'Silky panna cotta, miso caramel, toasted sesame brittle.',
  price: 16,
  kcal: 410,
  prep: 5,
  tags: ['veg', 'gf'],
  accent: '#3A2B28',
  img: img('pannacotta', 1812),
  mood: ['light', 'adventurous', 'date']
}, {
  id: 'p13',
  cat: 'Desserts',
  name: 'Hazelnut Praline Semifreddo',
  desc: 'Frangelico-soaked sponge, dark chocolate, gold leaf.',
  price: 17,
  kcal: 510,
  prep: 4,
  tags: ['veg'],
  accent: '#7A4528',
  img: img('semifreddo', 1823),
  mood: ['indulgent', 'date', 'comfort']
}, {
  id: 'p14',
  cat: 'Desserts',
  name: 'Apple Tarte Tatin',
  desc: 'Caramelised apple, buttery puff, vanilla bean ice cream.',
  price: 16,
  kcal: 540,
  prep: 12,
  tags: ['veg'],
  accent: '#C28F5C',
  img: img('tartetatin', 1834),
  mood: ['comfort', 'indulgent', 'date']
}, {
  id: 'p15',
  cat: 'Desserts',
  name: 'Pistachio Baklava',
  desc: 'Layered filo, orange blossom syrup, crushed pistachio, kaymak.',
  price: 14,
  kcal: 480,
  prep: 4,
  tags: ['veg'],
  accent: '#7BA05E',
  img: img('baklava', 1845),
  mood: ['indulgent', 'adventurous', 'social']
}, {
  id: 'p16',
  cat: 'Desserts',
  name: 'Coconut & Lime Sorbet',
  desc: 'House-churned, finger lime, toasted coconut, mint.',
  price: 11,
  kcal: 180,
  prep: 3,
  tags: ['vegan', 'gf'],
  accent: '#9BBE7E',
  img: img('sorbet', 1856),
  mood: ['light', 'quick', 'solo']
}, {
  id: 'p17',
  cat: 'Desserts',
  name: 'Dark Chocolate Truffles',
  desc: 'Three pieces: salted caramel, raspberry, smoked sea salt.',
  price: 12,
  kcal: 280,
  prep: 2,
  tags: ['veg', 'gf'],
  accent: '#2E1A14',
  img: img('truffle', 1867),
  badges: ['For The Table'],
  mood: ['indulgent', 'social', 'date']
}, {
  id: 'p18',
  cat: 'Desserts',
  name: 'Strawberry & Basil Granita',
  desc: 'Crushed ice, macerated strawberry, basil oil, lemon zest.',
  price: 10,
  kcal: 140,
  prep: 3,
  tags: ['vegan', 'gf', 'lc'],
  accent: '#C0473A',
  img: img('granita', 1878),
  mood: ['light', 'quick', 'adventurous']
}];
const MOODS = [{
  id: 'light',
  l: 'Light',
  icon: 'leaf'
}, {
  id: 'hungry',
  l: 'Hungry',
  icon: 'flame'
}, {
  id: 'indulgent',
  l: 'Indulgent',
  icon: 'sparkles'
}, {
  id: 'quick',
  l: 'Quick',
  icon: 'zap'
}, {
  id: 'adventurous',
  l: 'Adventurous',
  icon: 'compass'
}, {
  id: 'comfort',
  l: 'Comfort',
  icon: 'heart'
}];
const OCCASIONS = [{
  id: 'solo',
  l: 'Solo'
}, {
  id: 'date',
  l: 'Date'
}, {
  id: 'friends',
  l: 'Friends'
}, {
  id: 'business',
  l: 'Business'
}];
const CALORIE_BUDGETS = [{
  id: 'any',
  l: 'Any',
  min: 0,
  max: 9999
}, {
  id: 'sub4',
  l: '< 400 kcal',
  min: 0,
  max: 400
}, {
  id: 'mid',
  l: '400–600 kcal',
  min: 400,
  max: 600
}, {
  id: 'big',
  l: '600+ kcal',
  min: 600,
  max: 9999
}];
const DIETARY = [{
  id: 'veg',
  l: 'Vegetarian'
}, {
  id: 'vegan',
  l: 'Vegan'
}, {
  id: 'gf',
  l: 'Gluten-Free'
}, {
  id: 'hp',
  l: 'High Protein'
}, {
  id: 'lc',
  l: 'Low Carb'
}];
const FEATURED = {
  Starters: [{
    itemId: 's02',
    badge: {
      l: 'Chef\u2019s Pick',
      ic: 'starFill',
      tone: 'accent'
    },
    hook: 'Anya\u2019s pick tonight',
    stat: 'Sells out by 9pm'
  }, {
    itemId: 's06',
    badge: {
      l: 'In Season',
      ic: 'leaf',
      tone: 'live'
    },
    hook: 'Shucked to order',
    stat: 'Coffin Bay, this morning'
  }, {
    itemId: 's05',
    badge: {
      l: 'Limited Tonight',
      ic: 'flame',
      tone: 'alert'
    },
    hook: 'A cult favourite',
    stat: 'Only 6 portions left'
  }, {
    itemId: 's01',
    badge: {
      l: 'Trending',
      ic: 'trendingUp',
      tone: 'live'
    },
    hook: 'Ordered 28\u00D7 tonight',
    stat: '#1 starter this week'
  }, {
    itemId: 's11',
    badge: {
      l: 'Adventurous',
      ic: 'compass',
      tone: 'accent'
    },
    hook: 'Bright, sharp, cold',
    stat: 'Tassie scallops, hand-dived'
  }, {
    itemId: 's08',
    badge: {
      l: 'Crowd Favourite',
      ic: 'heart',
      tone: 'alert'
    },
    hook: 'Made to share',
    stat: 'On 1 in 3 tables tonight'
  }],
  Mains: [{
    itemId: 'n01',
    badge: {
      l: 'Most Ordered',
      ic: 'trendingUp',
      tone: 'live'
    },
    hook: 'The signature',
    stat: 'Loved by 92% of diners'
  }, {
    itemId: 'n05',
    badge: {
      l: 'Limited Tonight',
      ic: 'flame',
      tone: 'alert'
    },
    hook: 'Black truffle, fresh-shaved',
    stat: '4 portions left tonight'
  }, {
    itemId: 'n03',
    badge: {
      l: 'Pairs With Wine',
      ic: 'sparkles',
      tone: 'accent'
    },
    hook: 'Try with the Chardonnay',
    stat: '+ 4oz, line-caught'
  }, {
    itemId: 'n08',
    badge: {
      l: 'Chef\u2019s Pick',
      ic: 'starFill',
      tone: 'accent'
    },
    hook: 'Slow-cooked 6 hours',
    stat: 'Falls off the bone'
  }, {
    itemId: 'n10',
    badge: {
      l: 'In Season',
      ic: 'leaf',
      tone: 'live'
    },
    hook: 'Saikyo miso, 48-hour cure',
    stat: 'On the menu \'til Sunday'
  }, {
    itemId: 'n12',
    badge: {
      l: 'Veggie Hero',
      ic: 'leaf',
      tone: 'live'
    },
    hook: 'Roasted whole, sharp-edged',
    stat: 'Highest-rated veg main'
  }, {
    itemId: 'n02',
    badge: {
      l: 'Crowd Favourite',
      ic: 'heart',
      tone: 'alert'
    },
    hook: '640 kcal of comfort',
    stat: 'Hot from the wood oven'
  }],
  Sides: [{
    itemId: 'd01',
    badge: {
      l: 'Crowd Favourite',
      ic: 'flame',
      tone: 'alert'
    },
    hook: 'In 7 of 10 orders',
    stat: 'House classic'
  }, {
    itemId: 'd04',
    badge: {
      l: 'New This Week',
      ic: 'sparkles',
      tone: 'accent'
    },
    hook: 'Wood-fired in-house',
    stat: 'Limited \u2014 12 left'
  }, {
    itemId: 'd06',
    badge: {
      l: 'Comfort Pick',
      ic: 'heart',
      tone: 'alert'
    },
    hook: 'Three-cheese melt',
    stat: 'Best with the Striploin'
  }, {
    itemId: 'd02',
    badge: {
      l: 'Light Pick',
      ic: 'leaf',
      tone: 'live'
    },
    hook: 'Smoky and sharp',
    stat: 'Only 220 kcal'
  }, {
    itemId: 'd09',
    badge: {
      l: 'Indulgent Pick',
      ic: 'sparkles',
      tone: 'accent'
    },
    hook: 'Buttery, decadent',
    stat: 'Pairs with red meat'
  }, {
    itemId: 'd08',
    badge: {
      l: 'Classic',
      ic: 'award',
      tone: 'accent'
    },
    hook: 'Done the proper way',
    stat: 'Anchovies, always'
  }],
  Drinks: [{
    itemId: 'b05',
    badge: {
      l: 'House Signature',
      ic: 'award',
      tone: 'accent'
    },
    hook: 'Our bartender\u2019s build',
    stat: 'Most-shot photo on Insta'
  }, {
    itemId: 'b02',
    badge: {
      l: 'Sommelier Pick',
      ic: 'award',
      tone: 'accent'
    },
    hook: '2022 Voyager Estate',
    stat: 'Pairs with Barramundi'
  }, {
    itemId: 'b07',
    badge: {
      l: 'Sommelier Pick',
      ic: 'award',
      tone: 'accent'
    },
    hook: 'Big, bold, McLaren Vale',
    stat: 'Pairs with the Striploin'
  }, {
    itemId: 'b04',
    badge: {
      l: 'Bar Favourite',
      ic: 'flame',
      tone: 'alert'
    },
    hook: 'Built bitter, served cold',
    stat: 'Ordered 41\u00D7 this week'
  }, {
    itemId: 'b01',
    badge: {
      l: 'Non-Alc Hero',
      ic: 'droplet',
      tone: 'live'
    },
    hook: 'Bright, salty, herbal',
    stat: 'Only 80 kcal'
  }, {
    itemId: 'b08',
    badge: {
      l: 'Slow Sipper',
      ic: 'sparkles',
      tone: 'accent'
    },
    hook: 'Stirred, never shaken',
    stat: 'Local Starward whisky'
  }, {
    itemId: 'b12',
    badge: {
      l: 'Sommelier Pick',
      ic: 'award',
      tone: 'accent'
    },
    hook: 'Light, bright, juicy',
    stat: 'Pairs with the Duck'
  }],
  Desserts: [{
    itemId: 'p02',
    badge: {
      l: 'Most Ordered',
      ic: 'trendingUp',
      tone: 'live'
    },
    hook: 'The classic',
    stat: '5\u2605 across 412 reviews'
  }, {
    itemId: 'p03',
    badge: {
      l: 'Worth The Wait',
      ic: 'clock',
      tone: 'warn'
    },
    hook: 'Order with mains',
    stat: '12-minute cook'
  }, {
    itemId: 'p01',
    badge: {
      l: 'Chef\u2019s Pick',
      ic: 'starFill',
      tone: 'accent'
    },
    hook: 'Baked fresh, daily',
    stat: 'Sells out fast'
  }, {
    itemId: 'p05',
    badge: {
      l: 'For The Table',
      ic: 'users',
      tone: 'accent'
    },
    hook: 'Three cheeses, shareable',
    stat: 'Pairs with the Shiraz'
  }, {
    itemId: 'p07',
    badge: {
      l: 'In Season',
      ic: 'leaf',
      tone: 'live'
    },
    hook: 'Mango, finally',
    stat: 'Aussie summer on a plate'
  }, {
    itemId: 'p08',
    badge: {
      l: 'Comfort Pick',
      ic: 'heart',
      tone: 'alert'
    },
    hook: 'Made in-house',
    stat: 'Marsala-soaked, layered fresh'
  }]
};

/* ── Real food photography (Unsplash) — replaces unreliable keyword image search.
 * Each dish is matched to a relevant food shot by keywords in its name/desc,
 * falling back to a category pool. Guarantees every image is actually food. ── */
const _UPIX = {
  food: '1504674900247-0877df9cc836',
  salad1: '1546069901-ba9599a7e63c',
  salad2: '1540189549336-e6e99c3679fe',
  pizza: '1565299624946-b28f40a0ae38',
  pasta: '1473093295043-cdd812d0e601',
  meat1: '1544025162-d76694265947',
  meat2: '1559339352-11d035aa65de',
  seafood: '1514516345957-556ca7d90a29',
  dessert1: '1551024601-bec78aea704b',
  dessert2: '1488477181946-6428a0291777',
  dessert3: '1432139555190-58524dae6a55',
  cocktail: '1510812431401-41d2bd2722f3',
  coffee: '1470337458703-46ad1756a187'
};
const _UP = (id, w, h) => `https://images.unsplash.com/photo-${id}?w=${w || 600}&h=${h || 400}&fit=crop&crop=entropy&auto=format&q=80`;
const _CATPOOL = {
  Starters: ['salad1', 'salad2', 'seafood', 'food'],
  Mains: ['pasta', 'meat1', 'meat2', 'food'],
  Sides: ['salad2', 'salad1', 'food'],
  Drinks: ['cocktail', 'coffee'],
  Desserts: ['dessert1', 'dessert2', 'dessert3']
};
function _foodKeys(item) {
  const t = (item.name + ' ' + (item.desc || '')).toLowerCase();
  if (item.cat === 'Drinks') return /coffee|espresso|latte|tea|chai|matcha/.test(t) ? ['coffee'] : ['cocktail'];
  if (item.cat === 'Desserts') return ['dessert1', 'dessert2', 'dessert3'];
  if (/steak|beef|wagyu|striploin|ribeye|short.?rib|lamb|pork|duck|chicken|brisket|marrow|tartare|sausage|belly/.test(t)) return ['meat1', 'meat2'];
  if (/tuna|fish|barramundi|salmon|scallop|oyster|prawn|shrimp|squid|kingfish|crab|seafood|ceviche|sashimi|crudo|octopus/.test(t)) return ['seafood'];
  if (/pasta|tagliatelle|risotto|gnocchi|linguine|spaghetti|ravioli|noodle/.test(t)) return ['pasta'];
  if (/pizza|flatbread/.test(t)) return ['pizza'];
  if (/salad|burrata|tomato|beet|greens|slaw|ricotta|caprese|vegetable/.test(t)) return ['salad1', 'salad2'];
  if (/soup|broth|bisque|onion/.test(t)) return ['food'];
  return _CATPOOL[item.cat] || ['food'];
}
function foodPhoto(item, off, w, h) {
  const keys = _foodKeys(item);
  const seed = (parseInt(String(item.id || 'x').replace(/\D/g, ''), 10) || 1) + (off || 0);
  return _UP(_UPIX[keys[seed % keys.length]], w, h);
}
function foodPhotoSet(item, n, w, h) {
  return Array.from({
    length: n
  }, (_, i) => foodPhoto(item, i + 1, w || 600, h || 400));
}
// Override every menu item's image with a relevant real food photo.
MENU.forEach(m => {
  if (m.img !== '') m.img = foodPhoto(m, 0);
});
Object.assign(window, {
  RESTAURANT,
  CATEGORIES,
  MENUS,
  MENU,
  TAG,
  FEATURED,
  MOODS,
  OCCASIONS,
  CALORIE_BUDGETS,
  DIETARY,
  foodPhoto,
  foodPhotoSet,
  ordersToday
});
}).call(window);
