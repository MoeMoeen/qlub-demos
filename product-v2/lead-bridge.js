
// Market details in the Next Gen menu: phone placeholder follows the lead's country; UAE-only partners hidden elsewhere
(function () {
  var L = null; try { L = JSON.parse(localStorage.getItem('qlubLead.v1') || 'null'); } catch (e) {}
  var code = L && L.currency && L.currency.code || 'AED';
  var DIAL = { AED: '+971 50 000 0000', SAR: '+966 50 000 0000', GBP: '+44 7700 900000', EUR: '+34 600 000 000' }[code] || '+1 555 000 0000';
  var fix = function (root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('input[placeholder*="+971"]').forEach(function (i) { i.placeholder = DIAL; });
    if (code !== 'AED') {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, hit = [];
      while ((n = w.nextNode())) if (/Skywards/.test(n.nodeValue)) hit.push(n);
      hit.forEach(function (n) { var el = n.parentElement, k = 0; while (k++ < 5 && el.parentElement && el.parentElement !== document.body && (el.parentElement.textContent || '').length < 160) el = el.parentElement; el.style.setProperty('display', 'none', 'important'); });
    }
  };
  var start = function () { fix(document.body); new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (x) { fix(x.nodeType === 1 ? x : x.parentElement); }); }); }).observe(document.body, { childList: true, subtree: true }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// qlub+ switch from the host prototype: when off, hide anything in the menu that mentions qlub+
(function () {
  var on = true;
  try { on = (JSON.parse(localStorage.getItem('qlubPatProducts.v3') || '{}') || {}).qlubPlus !== false; } catch (e) {}
  if (/[?&]qp=0\b/.test(location.search)) on = false;
  if (on) return;
  window.__qlubPlus = false;
  var RX = /qlub\s?\+|qlub plus/i;
  var hideFor = function (t) {
    var el = t.parentElement, k = 0; if (!el) return;
    while (k++ < 4 && el.parentElement && el.parentElement !== document.body && (el.parentElement.textContent || '').length < 140 && !/\d[.,]\d\d/.test((el.parentElement.textContent || '').replace(el.textContent, ''))) el = el.parentElement;
    el.style.setProperty('display', 'none', 'important');
  };
  var scan = function (n) {
    if (n.nodeType === 3) { if (RX.test(n.nodeValue)) hideFor(n); return; }
    if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
    var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), t, hit = [];
    while ((t = w.nextNode())) if (RX.test(t.nodeValue)) hit.push(t);
    hit.forEach(hideFor);
    if (n.querySelectorAll) n.querySelectorAll('img[src*="qlub-plus"],img[alt*="qlub+"]').forEach(function (i) { hideFor({ parentElement: i }); });
  };
  var start = function () { scan(document.body); new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') scan(m.target); else m.addedNodes.forEach(scan); }); }).observe(document.body, { childList: true, subtree: true, characterData: true }); };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
/* Lead bridge for the Next Gen menu.
 * The host page (index.html) writes the selected lead profile to localStorage
 * ('qlubLead.v1'). Loaded right after data.compiled.js: swaps the restaurant's
 * content (name, dishes, prices, photos, currency) into the menu's own data,
 * leaving every colour, font and layout untouched.
 * Part 2 (applyGoogle) runs after data-google.compiled.js. */
;(function () {
  var L = null;
  try { L = JSON.parse(localStorage.getItem('qlubLead.v1') || 'null'); } catch (e) {}
  if (!L || L.menuOverride === false) { window.__leadGoogle = function () {}; return; }
  window.__LEAD = L;
  var up = function (u) { return (!u || /^(https?:|data:|blob:|\/|\.\.\/)/.test(u)) ? u : '../' + u; };

  var R = window.RESTAURANT;
  if (R) { R.name = L.name; R.mark = L.mark || R.mark; R.table = String(L.table || R.table); R.vibe = [L.cuisine, L.area].filter(Boolean).join(' · ') || R.vibe; }

  var TAGMAP = { v: 'veg', vg: 'vegan', vegan: 'vegan', veg: 'veg', gf: 'gf', spicy: 'spicy' };
  var MENU = window.MENU || [];
  var cats = ['Starters', 'Mains', 'Sides', 'Drinks', 'Desserts'];
  var keep = [];
  cats.forEach(function (cat) {
    var slots = MENU.filter(function (m) { return m.cat === cat; });
    var dishes = (L.dishes || []).filter(function (d) { return d.cat === cat; });
    dishes.forEach(function (d, i) {
      var base = slots[i] || { id: 'x' + cat.charAt(0).toLowerCase() + i, cat: cat, kcal: 400, prep: 10, accent: '#8B4A3A', mood: [] };
      var m = Object.assign({}, base, {
        name: d.name, desc: d.desc || '', price: d.price,
        tags: (d.tags || []).map(function (t) { return TAGMAP[t] || t; }).filter(function (t) { return window.TAG && window.TAG[t]; })
      });
      delete m.sale; delete m.subtitle; m.badges = [];
      m.img = up(d.img) || (window.foodPhoto ? window.foodPhoto(m, 0) : base.img);
      if (d.kcal) m.kcal = d.kcal;
      d._menuId = m.id;
      keep.push(m);
    });
  });
  MENU.length = 0; keep.forEach(function (m) { MENU.push(m); });

  // Featured rows point at item ids: keep only live ones, drop invented hooks/stats
  var ids = {}; MENU.forEach(function (m) { ids[m.id] = m; });
  var F = window.FEATURED || {};
  Object.keys(F).forEach(function (k) {
    if (!Array.isArray(F[k])) return;
    var live = F[k].filter(function (f) { return ids[f.itemId]; });
    live.forEach(function (f) { f.hook = (ids[f.itemId].desc || '').split(/[,.]/)[0]; f.stat = ''; if (f.badge) f.badge.l = 'Popular'; });
    F[k].length = 0; live.forEach(function (f) { F[k].push(f); });
  });
  var MS = window.MENUS;
  if (Array.isArray(MS)) {
    var present = {}; MENU.forEach(function (m) { present[m.cat] = 1; });
    MS.forEach(function (g) { g.cats = g.cats.filter(function (c) { return present[c]; }); });
    for (var i = MS.length - 1; i >= 0; i--) if (!MS[i].cats.length) MS.splice(i, 1);
  }

  // Currency: the menu prints the dirham sign; swap it for the lead's symbol everywhere it renders
  var sym = (L.currency && L.currency.symbol) || '⃃';
  if (sym !== '⃃') {
    var fix = function (n) {
      if (n.nodeType === 3) { if (n.nodeValue.indexOf('⃃') > -1) n.nodeValue = n.nodeValue.replace(/⃃\s?/g, sym); return; }
      if (n.nodeType !== 1 || n.tagName === 'SCRIPT' || n.tagName === 'STYLE') return;
      var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) if (t.nodeValue.indexOf('⃃') > -1) t.nodeValue = t.nodeValue.replace(/⃃\s?/g, sym);
    };
    var obs = new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') fix(m.target); else m.addedNodes.forEach(fix); }); });
    var start = function () { fix(document.body); obs.observe(document.body, { childList: true, subtree: true, characterData: true }); };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }

  // Part 2: real Google data for the restaurant; per-dish review cards only where a real review names the dish
  window.__leadGoogle = function () {
    var g = L.google || {}, RG = window.RESTAURANT_GOOGLE, GD = window.GOOGLE_DISH || {};
    if (RG) {
      if (g.rating) RG.rating = g.rating;
      if (g.reviewCount) RG.reviewCount = g.reviewCount;
      if (g.priceLevel) RG.priceLevel = g.priceLevel;
      if (L.address) RG.address = L.address;
      if (L.area) RG.neighbourhood = L.area;
      if (L.phone) RG.phone = L.phone;
      if (g.hours) RG.hours = Object.assign({ open: true }, g.hours);
      if (g.distribution) RG.distribution = g.distribution;
      if (g.highlights) RG.highlights = g.highlights.map(function (h) { return { l: h, ic: 'sparkles' }; });
      if (L.photos && L.photos.length) RG.photos = L.photos.map(up);
      if (g.photoCount) RG.photoCount = g.photoCount;
      RG.topReviews = (g.reviews || []).map(function (r) {
        var a = r.author || 'Google reviewer';
        return { author: a, initial: a.charAt(0).toUpperCase(), color: '#5A5866', rating: r.rating || 5, date: r.date || '', visits: 1, text: r.text, photos: [], helpful: 0 };
      });
    }
    var reviews = g.reviews || [];
    Object.keys(GD).forEach(function (k) { delete GD[k]; });
    MENU.forEach(function (m) {
      var key = m.name.toLowerCase().replace(/\(.*?\)/g, '').trim();
      var words = key.split(/\s+/).filter(function (w) { return w.length > 4; });
      var hits = reviews.filter(function (r) { var t = (r.text || '').toLowerCase(); return t.indexOf(key) > -1 || (words.length && words.every(function (w) { return t.indexOf(w) > -1; })); });
      if (!hits.length) return;
      GD[m.id] = {
        rating: g.rating || 4.5, mentions: hits.length, photos: [], photoCount: 0, shortName: m.name,
        reviews: hits.map(function (r) { var a = r.author || 'Google reviewer'; return { author: a, initial: a.charAt(0).toUpperCase(), color: '#5A5866', rating: r.rating || 5, date: r.date || '', snippet: r.text, photos: [], helpful: 0 }; })
      };
    });
  };
})();
