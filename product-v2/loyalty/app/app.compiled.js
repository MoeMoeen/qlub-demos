/* compiled from app/app.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Login sheet + app shell with router + iOS device frame */

function LoginScreen({
  state,
  dispatch
}) {
  const back = () => dispatch({
    type: 'goto',
    screen: state.prev || 'menu'
  });
  const doLogin = () => {
    const pending = state.pendingFoodNote;
    const pendingFav = state.pendingFav;
    dispatch({
      type: 'login'
    });
    dispatch({
      type: 'goto',
      screen: state.prev || 'menu'
    });
    if (pending != null && window.qlubToast) {
      setTimeout(() => window.qlubToast(pending ? 'Food profile saved' : 'Food note cleared', 'shieldCheck'), 360);
    }
    if (pendingFav != null && window.qlubToast) {
      setTimeout(() => window.qlubToast('Saved to your list', 'heart'), 360);
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '54px 20px 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: back,
    "aria-label": "Close",
    style: {
      width: 34,
      height: 34,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'rgba(0,0,0,0.06)',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'inherit',
      fontSize: 18,
      lineHeight: 1,
      color: 'var(--text-secondary)'
    }
  }, "\u00d7")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      gap: 12,
      padding: '0 24px 120px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.05)',
      display: 'grid',
      placeItems: 'center',
      fontSize: 26,
      color: 'var(--text-tertiary)'
    }
  }, "\u25cb"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Existing sign in screen"), /*#__PURE__*/React.createElement("button", {
    onClick: doLogin,
    style: {
      marginTop: 8,
      height: 48,
      padding: '0 24px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: '0 10px 26px rgba(0,0,0,0.22)'
    }
  }, "Simulate log in")));
}
function PerkRow({
  icon,
  l,
  s
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 14,
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: '0 1px 8px rgba(0,0,0,0.04)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16,
    color: "var(--accent)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, s)));
}

/* ---------- Root App ---------- */

const SCREENS = ['landing', 'menu', 'palate', 'personalizing', 'findfit', 'matches', 'dish', 'restaurant', 'cart', 'payment', 'processing', 'success', 'review', 'login'];
const initialState = {
  screen: (typeof window !== 'undefined' && window.__startScreen) || 'menu',
  prev: null,
  cart: [],
  fit: {
    mood: null,
    occasion: null,
    budget: 'any',
    diet: []
  },
  dishId: null,
  split: 'full',
  splitN: 2,
  splitAmount: 0,
  note: '',
  savedNote: '',
  loggedIn: false,
  favourites: [],
  pendingFav: null,
  theme: 'light',
  personalized: false,
  justPersonalized: false,
  points: 1240,
  plusMember: false,
  harvestJoined: false,
  harvestComms: false,
  dining: { mode: 'dinein', time: null, guests: 2 },
  order: null,
  review: {
    rating: 0,
    unlocked: false,
    code: null
  }
};
function reducer(state, action) {
  if (window.__viewOnly && (action.type === 'add' || action.type === 'update' || (action.type === 'goto' && ['cart', 'payment', 'processing'].indexOf(action.screen) >= 0))) return state;
  switch (action.type) {
    case '__clearCart':
      return { ...state, cart: [], screen: ['cart', 'payment', 'processing'].indexOf(state.screen) >= 0 ? 'menu' : state.screen };
    case 'goto':
      return {
        ...state,
        prev: state.screen,
        screen: action.screen
      };
    case 'selectMenu':
      return {
        ...state,
        prev: state.screen,
        screen: 'menu',
        selectedMenu: action.name
      };
    case 'setDining':
      return {
        ...state,
        dining: action.dining
      };
    case 'openDish':
      return {
        ...state,
        prev: state.screen,
        screen: 'dish',
        dishId: action.id,
        editId: action.edit ? action.id : null,
        editReturn: action.edit ? state.screen : null
      };
    case 'add':
      {
        const it = action.item;
        const addQty = action.qty || 1;
        const meta = action.meta;
        const hasMeta = meta && (meta.note && meta.note.length || meta.prefs && meta.prefs.length || meta.sel);
        const idx = state.cart.findIndex(c => c.id === it.id);
        if (idx >= 0) {
          const next = state.cart.slice();
          next[idx] = {
            ...next[idx],
            qty: next[idx].qty + addQty
          };
          if (hasMeta) next[idx] = {
            ...next[idx],
            note: meta.note,
            prefs: meta.prefs,
            sel: meta.sel
          };
          return {
            ...state,
            cart: next
          };
        }
        const line = {
          id: it.id,
          name: it.name,
          price: it.price,
          kcal: it.kcal,
          prep: it.prep,
          accent: it.accent,
          img: it.img,
          qty: addQty
        };
        if (hasMeta) {
          line.note = meta.note;
          line.prefs = meta.prefs;
          line.sel = meta.sel;
        }
        return {
          ...state,
          cart: [...state.cart, line]
        };
      }
    case 'update':
      {
        const idx = state.cart.findIndex(c => c.id === action.id);
        if (idx < 0) return state;
        const next = state.cart.slice();
        const meta = action.meta || {};
        next[idx] = {
          ...next[idx],
          qty: action.qty || 1,
          note: meta.note,
          prefs: meta.prefs,
          sel: meta.sel
        };
        return {
          ...state,
          cart: next,
          editId: null,
          editReturn: null
        };
      }
    case 'addMany':
      {
        let next = state.cart.slice();
        (action.items || []).forEach(it => {
          const idx = next.findIndex(c => c.id === it.id);
          if (idx >= 0) next[idx] = {
            ...next[idx],
            qty: next[idx].qty + 1
          };else next.push({
            id: it.id,
            name: it.name,
            price: it.price,
            kcal: it.kcal,
            prep: it.prep,
            accent: it.accent,
            img: it.img,
            qty: 1
          });
        });
        return {
          ...state,
          cart: next
        };
      }
    case 'remove':
      {
        const idx = state.cart.findIndex(c => c.id === action.id);
        if (idx < 0) return state;
        const next = state.cart.slice();
        if (next[idx].qty > 1) next[idx] = {
          ...next[idx],
          qty: next[idx].qty - 1
        };else next.splice(idx, 1);
        return {
          ...state,
          cart: next
        };
      }
    case 'setFit':
      return {
        ...state,
        fit: action.fit
      };
    case 'setSplit':
      return {
        ...state,
        split: action.split,
        splitN: action.splitN || state.splitN,
        splitAmount: action.amount != null ? action.amount : state.splitAmount
      };
    case 'setNote':
      return {
        ...state,
        note: action.note
      };
    case 'saveNote':
      return {
        ...state,
        savedNote: action.note
      };
    case 'setItemNote':
      {
        const idx = state.cart.findIndex(c => c.id === action.id);
        if (idx < 0) return state;
        const next = state.cart.slice();
        next[idx] = {
          ...next[idx],
          note: action.note
        };
        return {
          ...state,
          cart: next
        };
      }
    case 'setReview':
      return {
        ...state,
        review: {
          ...state.review,
          ...action.review
        }
      };
    case 'foodProfilePendingLogin':
      return {
        ...state,
        pendingFoodNote: action.note,
        prev: state.screen,
        screen: 'login'
      };
    case 'login':
      if (state.pendingFoodNote != null)
        return {
          ...state,
          loggedIn: true,
          savedNote: state.pendingFoodNote,
          note: state.pendingFoodNote,
          pendingFoodNote: null
        };
      if (state.pendingFav != null)
        return {
          ...state,
          loggedIn: true,
          favourites: state.favourites.includes(state.pendingFav) ? state.favourites : [...state.favourites, state.pendingFav],
          pendingFav: null
        };
      return {
        ...state,
        loggedIn: true
      };
    case 'requireLoginFav':
      return {
        ...state,
        pendingFav: action.id,
        prev: state.screen,
        screen: 'login'
      };
    case 'toggleFav':
      return {
        ...state,
        favourites: state.favourites.includes(action.id) ? state.favourites.filter(x => x !== action.id) : [...state.favourites, action.id]
      };
    case 'logout':
      return {
        ...state,
        loggedIn: false
      };
    case 'plusSubscribe':
      return {
        ...state,
        plusMember: true,
        loggedIn: true
      };
    case 'joinHarvest':
      return {
        ...state,
        harvestJoined: true,
        harvestComms: action.comms !== false
      };
    case 'plusCancel':
      return {
        ...state,
        plusMember: false
      };
    case 'setTheme':
      return {
        ...state,
        theme: action.theme
      };
    case 'setPersonalized':
      return {
        ...state,
        personalized: action.on,
        justPersonalized: action.on,
        prev: state.screen,
        screen: 'menu'
      };
    case 'ackPersonalized':
      return {
        ...state,
        justPersonalized: false
      };
    case 'complete':
      return {
        ...state,
        screen: 'success',
        order: {
          orderId: action.orderId,
          total: action.total,
          earned: action.earned
        }
      };
    case 'reset':
      return {
        ...initialState,
        savedNote: state.savedNote || '',
        note: state.savedNote || '',
        loggedIn: state.loggedIn,
        points: state.loggedIn ? state.points + (state.order?.earned || 0) : state.points
      };
    default:
      return state;
  }
}
function SplashScreen({ phase }) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute', inset: 0, zIndex: 200, background: '#09070F',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', opacity: phase === 'hide' ? 0 : 1, transition: 'opacity .4s ease',
      pointerEvents: phase === 'hide' ? 'none' : 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute', top: '50%', left: '50%', width: 380, height: 380,
      transform: 'translate(-50%,-58%)', borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(150,42,245,.34), rgba(110,2,192,.1) 44%, transparent 70%)',
      filter: 'blur(10px)', animation: 'splashBreath 3.6s ease-in-out infinite'
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: (window.__resources && window.__resources.qlubLogo) || "loyalty/app/assets/qlub-logo-white.svg", alt: "qlub",
    style: { width: 140, height: 'auto', position: 'relative' }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 116, height: 2, borderRadius: 2, background: 'rgba(255,255,255,.12)',
      overflow: 'hidden', marginTop: 40, position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute', inset: 0, width: '50%', borderRadius: 2,
      background: 'linear-gradient(90deg, transparent, #fff, transparent)',
      animation: 'splashLoad 1.4s ease-in-out infinite'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute', bottom: 94, left: 0, right: 0, textAlign: 'center',
      fontSize: 11, fontWeight: 600, letterSpacing: '.24em', textTransform: 'uppercase',
      color: 'rgba(255,255,255,.42)'
    }
  }, ""));
}
function App() {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const __QPv = window.useQP ? window.useQP() : { orderPay: true };
  React.useEffect(() => { if (!__QPv.orderPay) dispatch({ type: '__clearCart' }); }, [__QPv.orderPay]);
  const [splash, setSplash] = React.useState('show');
  React.useEffect(() => {
    const t1 = setTimeout(() => setSplash('hide'), 1500);
    const t2 = setTimeout(() => setSplash('gone'), 1900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Tweaks — host protocol wires this up; defaults below are stable.
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "menuLayout": "simplified",
    "tabStyle": "editorial",
    "filtersStyle": "sheet",
    "menuGrouping": "on",
    "popularImages": true,
    "direction": "rich",
    "photoLayout": "scroll",
    "snippetCount": 2,
    "showOnCards": true,
    "showLandingUpsell": false,
    "showPromoBanners": true,
    "successCta": "menu"
  } /*EDITMODE-END*/;
  const [t, setTweak] = window.useTweaks(TWEAK_DEFAULTS);

  // URL-driven layout: /classic, ?layout=classic, or #classic force the layout
  // (same for "simplified"), so one deployed file can serve both endpoints.
  React.useEffect(() => {
    const s = (location.pathname + location.search + location.hash).toLowerCase();
    if (/classic/.test(s)) setTweak('menuLayout', 'classic');else if (/simplified/.test(s)) setTweak('menuLayout', 'simplified');
  }, []);
  const Screen = {
    landing: window.LandingScreen,
    menu: window.MenuScreen,
    palate: window.PalateScreen,
    personalizing: window.PersonalizingScreen,
    findfit: window.FindFitScreen,
    matches: window.MatchResultsScreen,
    curating: window.CuratingScreen,
    quickfit: window.QuickFitScreen,
    dish: window.DishScreen,
    restaurant: window.RestaurantOverviewScreen,
    cart: window.CartScreen,
    payment: window.PaymentScreen,
    processing: window.ProcessingScreen,
    success: window.SuccessScreen,
    review: window.GoogleReviewScreen,
    login: window.LoginScreen,
    challenge: window.ChallengeScreen,
    birthday: window.BirthdayScreen,
    treat: window.TreatScreen,
    games: window.GamesScreen
  }[state.screen];

  // Auto-scroll the device viewport to top on screen change
  const viewportRef = React.useRef(null);
  React.useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  }, [state.screen]);
  return /*#__PURE__*/React.createElement(window.TweaksCtx.Provider, {
    value: t
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      width: '100%',
      background: 'var(--surface-app)',
      display: 'flex',
      alignItems: 'stretch',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "left-rail",
    style: {
      width: 360,
      flex: 'none',
      padding: '64px 40px 40px 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: 24,
      borderRight: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 14px',
      background: 'white',
      borderRadius: 999,
      boxShadow: '0 2px 12px rgba(0,0,0,0.06)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    style: {
      color: 'var(--accent)'
    }
  }, [0, 1, 2].map(r => [0, 1, 2].map(c => /*#__PURE__*/React.createElement("rect", {
    key: r + '-' + c,
    x: c * 6,
    y: r * 6,
    width: "4.5",
    height: "4.5",
    rx: "1",
    fill: "currentColor"
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--accent)',
      letterSpacing: '-0.02em'
    }
  }, "qlub"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--line-400)'
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      fontWeight: 600
    }
  }, "Order & Pay"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 36,
      fontWeight: 700,
      letterSpacing: '-0.04em',
      lineHeight: 1.05,
      color: 'var(--text-heading)',
      margin: 0
    }
  }, "From ", /*#__PURE__*/React.createElement("em", {
    style: {
      fontStyle: 'italic',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontWeight: 400,
      color: 'var(--accent)'
    }
  }, "scan"), " to dessert", /*#__PURE__*/React.createElement("br", null), "in one app."), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 14,
      fontSize: 14,
      color: 'var(--text-secondary)',
      lineHeight: 1.55,
      letterSpacing: '-0.01em'
    }
  }, "qlub turns the wait for a bill into a moment of delight \u2014 a smarter menu, a kinder split, and a small reward to come back for. Walk through the full flow.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
      marginBottom: 10
    }
  }, "Jump To Screen"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, [{
    k: 'menu',
    l: '1 · Menu',
    ic: 'utensils'
  }, ...(t.menuLayout === 'classic' ? [{
    k: 'palate',
    l: '1.2 · My DNA',
    ic: 'dna'
  }] : []), {
    k: 'restaurant',
    l: '1.5 · About Restaurant',
    ic: 'mapPin'
  }, ...(t.menuLayout === 'classic' ? [{
    k: 'findfit',
    l: '2 · Find Your Fit',
    ic: 'search'
  }] : []), {
    k: 'matches',
    l: '3 · Curated Results',
    ic: 'wand'
  }, {
    k: 'cart',
    l: '4 · Your Order',
    ic: 'shoppingBag'
  }, {
    k: 'payment',
    l: '5 · Payment',
    ic: 'creditCard'
  }, {
    k: 'processing',
    l: '6 · Processing',
    ic: 'clock'
  }, {
    k: 'success',
    l: '7 · Success',
    ic: 'check'
  }, {
    k: 'review',
    l: '7.5 · Rate on Google',
    ic: 'star'
  }, {
    k: 'login',
    l: '8 · Login / Perks',
    ic: 'award'
  }].map(s => /*#__PURE__*/React.createElement("button", {
    key: s.k,
    onClick: () => {
      if (s.k === 'cart' && state.cart.length === 0) {
        // Seed cart for demo
        ['s02', 'n03', 'd02', 'b02'].forEach(id => {
          const it = window.MENU.find(m => m.id === id);
          if (it) dispatch({
            type: 'add',
            item: it
          });
        });
      }
      if ((s.k === 'payment' || s.k === 'processing' || s.k === 'success' || s.k === 'review') && state.cart.length === 0) {
        ['s02', 'n03', 'd02', 'b02'].forEach(id => {
          const it = window.MENU.find(m => m.id === id);
          if (it) dispatch({
            type: 'add',
            item: it
          });
        });
      }
      if (s.k === 'success' && !state.order) {
        setTimeout(() => dispatch({
          type: 'complete',
          orderId: 'HK-4291',
          total: 88.20,
          earned: 882
        }), 0);
        return;
      }
      if (s.k === 'review' && !state.order) {
        dispatch({
          type: 'complete',
          orderId: 'HK-4291',
          total: 88.20,
          earned: 882
        });
      }
      dispatch({
        type: 'goto',
        screen: s.k
      });
    },
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '10px 12px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: state.screen === s.k ? 'var(--accent-soft)' : 'transparent',
      color: state.screen === s.k ? 'var(--accent)' : 'var(--text-strong)',
      borderRadius: 10,
      fontSize: 12,
      fontWeight: 600,
      textAlign: 'left',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: s.ic,
    size: 14,
    color: state.screen === s.k ? 'var(--accent)' : 'var(--text-tertiary)'
  }), s.l)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 'auto',
      fontSize: 10,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, "A working prototype \xB7 La Petite Maison demo data \xB7 Australian GST")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '40px 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(ellipse at 70% 0%, rgba(125,0,212,0.08) 0%, transparent 60%), var(--surface-app)',
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 390,
      height: 844,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(PhoneFrame, {
    viewportRef: viewportRef,
    dark: state.theme === 'dark' || state.screen === 'landing' || state.screen === 'processing' || state.screen === 'success' || state.screen === 'restaurant' || state.screen === 'dish' || state.screen === 'personalizing' || state.screen === 'curating' || state.screen === 'challenge' || state.screen === 'birthday' || state.screen === 'treat' || state.screen === 'games'
  }, /*#__PURE__*/React.createElement("div", {
    key: state.screen,
    className: 'screen-in' + (state.theme === 'dark' && !['curating', 'processing', 'success', 'personalizing'].includes(state.screen) ? ' qlub-dark' : ''),
    style: {
      minHeight: '100%'
    }
  }, Screen ? /*#__PURE__*/React.createElement(Screen, {
    state: state,
    dispatch: dispatch
  }) : null), splash !== 'gone' && /*#__PURE__*/React.createElement(SplashScreen, {
    phase: splash
  }))))), /*#__PURE__*/React.createElement(window.TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Menu page"
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Layout",
    value: t.menuLayout,
    options: [{
      value: 'simplified',
      label: 'Simplified'
    }, {
      value: 'classic',
      label: 'Classic'
    }],
    onChange: v => setTweak('menuLayout', v)
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Section tabs",
    value: t.tabStyle,
    options: [{
      value: 'editorial',
      label: 'Serif'
    }, {
      value: 'caps',
      label: 'Caps'
    }],
    onChange: v => setTweak('tabStyle', v)
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Filters",
    value: t.filtersStyle,
    options: [{
      value: 'inline',
      label: 'Rows'
    }, {
      value: 'sheet',
      label: 'Modal'
    }, {
      value: 'search',
      label: 'Search'
    }],
    onChange: v => setTweak('filtersStyle', v)
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Menu grouping",
    value: t.menuGrouping,
    options: [{
      value: 'off',
      label: 'Off'
    }, {
      value: 'on',
      label: 'On'
    }],
    onChange: v => setTweak('menuGrouping', v)
  }), /*#__PURE__*/React.createElement(window.TweakToggle, {
    label: "Popular photos",
    value: t.popularImages,
    onChange: v => setTweak('popularImages', v)
  }), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Google content"
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Direction",
    value: t.direction,
    options: [{
      value: 'quiet',
      label: 'Quiet'
    }, {
      value: 'rich',
      label: 'Rich'
    }],
    onChange: v => setTweak('direction', v)
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Photo layout",
    value: t.photoLayout,
    options: [{
      value: 'scroll',
      label: 'Scroll'
    }, {
      value: 'grid',
      label: 'Grid'
    }, {
      value: 'stack',
      label: 'Stack'
    }],
    onChange: v => setTweak('photoLayout', v)
  }), /*#__PURE__*/React.createElement(window.TweakSlider, {
    label: "Review snippets",
    value: t.snippetCount,
    min: 1,
    max: 3,
    step: 1,
    onChange: v => setTweak('snippetCount', v)
  }), /*#__PURE__*/React.createElement(window.TweakToggle, {
    label: "Show landing upsell lane",
    value: t.showLandingUpsell,
    onChange: v => setTweak('showLandingUpsell', v)
  }), /*#__PURE__*/React.createElement(window.TweakToggle, {
    label: "Show promo banners",
    value: t.showPromoBanners,
    onChange: v => setTweak('showPromoBanners', v)
  }), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Payment confirmed"
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Bottom action",
    value: t.successCta,
    options: [{
      value: 'menu',
      label: 'Back to menu'
    }, {
      value: 'pay',
      label: 'Pay bill'
    }, {
      value: 'email',
      label: 'Email receipt'
    }],
    onChange: v => setTweak('successCta', v)
  })));
}

/* Simple device frame: iPhone-style bezel + status bar + home indicator */
function PhoneFrame({
  children,
  viewportRef,
  dark = false
}) {
  const sbColor = dark ? 'white' : 'var(--ink-700)';
  return /*#__PURE__*/React.createElement("div", {
    id: "qlub-phone",
    style: {
      width: '100%',
      height: '100%',
      borderRadius: 56,
      overflow: 'hidden',
      position: 'relative',
      background: 'var(--surface-app)',
      boxShadow: '0 50px 100px rgba(0,0,0,0.18), 0 0 0 10px #0a0a0a, 0 0 0 11px rgba(255,255,255,0.05)',
      fontFamily: "'Dirham-Sans', var(--font-sans)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: '50%',
      transform: 'translateX(-50%)',
      width: 120,
      height: 34,
      borderRadius: 999,
      background: '#000',
      zIndex: 60
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 54,
      zIndex: 55,
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 600,
      color: sbColor,
      flex: 1,
      letterSpacing: '-0.01em'
    }
  }, "9:41"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "11",
    viewBox: "0 0 17 11"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "7",
    width: "3",
    height: "4",
    rx: "0.6",
    fill: sbColor
  }), /*#__PURE__*/React.createElement("rect", {
    x: "4.5",
    y: "5",
    width: "3",
    height: "6",
    rx: "0.6",
    fill: sbColor
  }), /*#__PURE__*/React.createElement("rect", {
    x: "9",
    y: "2.5",
    width: "3",
    height: "8.5",
    rx: "0.6",
    fill: sbColor
  }), /*#__PURE__*/React.createElement("rect", {
    x: "13.5",
    y: "0",
    width: "3",
    height: "11",
    rx: "0.6",
    fill: sbColor
  })), /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "11",
    viewBox: "0 0 24 11"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "0.5",
    y: "0.5",
    width: "20",
    height: "10",
    rx: "3",
    stroke: sbColor,
    strokeOpacity: "0.5",
    fill: "none"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "17",
    height: "7",
    rx: "1.5",
    fill: sbColor
  })))), /*#__PURE__*/React.createElement("div", {
    ref: viewportRef,
    style: {
      position: 'absolute',
      inset: '0 0 88px 0',
      overflowY: 'auto',
      overflowX: 'hidden'
    }
  }, children), /*#__PURE__*/React.createElement(SafariBar, null), /*#__PURE__*/React.createElement(ToastHost, null), /*#__PURE__*/React.createElement(ShareHost, null), /*#__PURE__*/React.createElement(FoodProfileHost, null), /*#__PURE__*/React.createElement(QuickFitHost, null), /*#__PURE__*/React.createElement(FavHost, null), /*#__PURE__*/React.createElement(FilterSheetHost, null), /*#__PURE__*/React.createElement(DiningHost, null), /*#__PURE__*/React.createElement(JoinPlusHost, null), /*#__PURE__*/React.createElement(HarvestConsentHost, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 8,
      left: 0,
      right: 0,
      zIndex: 70,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 134,
      height: 5,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.32)'
    }
  })));
}
/* iOS Safari bottom bar — matches the landing page's browser chrome */
function SafariBar() {
  const h = React.createElement;
  const ic = (d, c) => h("svg", { width: 17, height: 17, viewBox: "0 0 24 24", fill: "none" }, h("path", { d, stroke: c || '#6B6A78', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }));
  return h("div", { style: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 88, zIndex: 65, padding: '8px 16px 24px', background: 'rgba(246,245,248,0.9)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', boxShadow: '0 -1px 0 rgba(20,16,40,0.08)', display: 'flex', flexDirection: 'column', gap: 8, boxSizing: 'border-box' } },
    h("span", { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: 32, padding: '0 16px', borderRadius: 16, background: 'rgba(20,16,40,0.06)' } },
      h("svg", { width: 11, height: 11, viewBox: "0 0 24 24", fill: "none", style: { flex: 'none' } }, h("rect", { x: 5, y: 10.5, width: 14, height: 9.5, rx: 2.4, stroke: '#6B6A78', strokeWidth: 1.9 }), h("path", { d: "M8.4 10.5V8a3.6 3.6 0 017.2 0v2.5", stroke: '#6B6A78', strokeWidth: 1.9 })),
      h("span", { style: { fontSize: 12, color: '#4A4855', letterSpacing: '-0.01em' } }, "pay.qlub.io")),
    h("span", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' } },
      ic("M15 6l-6 6 6 6", '#B4B2BE'),
      ic("M9 6l6 6-6 6", '#DCDAE2'),
      ic("M12 15V4M8.5 7.5L12 4l3.5 3.5M5 14v5.5h14V14"),
      ic("M5 5h8v8H5zM11 11h8v8h-8z"),
      h("svg", { width: 17, height: 17, viewBox: "0 0 24 24", fill: "none" }, h("rect", { x: 4, y: 6, width: 16, height: 12, rx: 2.4, stroke: '#6B6A78', strokeWidth: 1.8 }), h("path", { d: "M8 10h8", stroke: '#6B6A78', strokeWidth: 1.8, strokeLinecap: 'round' }))));
}

/* ---------- Toast ---------- */
/* Any screen fires window.qlubToast(msg, iconName); the host lives inside the
 * phone frame so confirmations read as native in-app feedback. */
function ToastHost() {
  const [toast, setToast] = React.useState(null);
  React.useEffect(() => {
    let timer;
    const onToast = e => {
      setToast({
        msg: e.detail.msg,
        icon: e.detail.icon || 'check',
        id: Date.now()
      });
      clearTimeout(timer);
      timer = setTimeout(() => setToast(null), 2400);
    };
    window.addEventListener('qlub:toast', onToast);
    return () => {
      window.removeEventListener('qlub:toast', onToast);
      clearTimeout(timer);
    };
  }, []);
  if (!toast) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 96,
      left: 0,
      right: 0,
      zIndex: 80,
      display: 'flex',
      justifyContent: 'center',
      pointerEvents: 'none',
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    key: toast.id,
    className: "qlub-toast",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      maxWidth: '100%',
      padding: '11px 16px',
      borderRadius: 999,
      background: 'rgba(20,18,28,0.92)',
      color: 'white',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.34)',
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: toast.icon,
    size: 15,
    color: "white",
    strokeWidth: 2.2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, toast.msg)));
}
window.qlubToast = (msg, icon) => window.dispatchEvent(new CustomEvent('qlub:toast', {
  detail: {
    msg,
    icon
  }
}));

/* ---------- Share host ---------- */
/* window.qlubShare(item) opens the share bottom sheet inside the phone frame. */
function ShareHost() {
  const [item, setItem] = React.useState(null);
  React.useEffect(() => {
    const onShare = e => setItem(e.detail.item);
    window.addEventListener('qlub:share', onShare);
    return () => window.removeEventListener('qlub:share', onShare);
  }, []);
  if (!item || !window.ShareSheet) return null;
  return React.createElement(window.ShareSheet, {
    item,
    onClose: () => setItem(null)
  });
}
window.qlubShare = item => window.dispatchEvent(new CustomEvent('qlub:share', {
  detail: {
    item
  }
}));
function FoodProfileHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail);
    window.addEventListener('qlub:foodprofile', on);
    return () => window.removeEventListener('qlub:foodprofile', on);
  }, []);
  if (!payload || !window.FoodProfileSheet) return null;
  return /*#__PURE__*/React.createElement(window.FoodProfileSheet, {
    savedNote: payload.savedNote,
    loggedIn: payload.loggedIn,
    dispatch: payload.dispatch,
    onClose: () => setPayload(null)
  });
}
window.qlubFoodProfile = opts => window.dispatchEvent(new CustomEvent('qlub:foodprofile', {
  detail: opts
}));
function QuickFitHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail);
    window.addEventListener('qlub:quickfit', on);
    return () => window.removeEventListener('qlub:quickfit', on);
  }, []);
  if (!payload || !window.QuickFitSheet) return null;
  return /*#__PURE__*/React.createElement(window.QuickFitSheet, {
    onClose: () => setPayload(null),
    onDone: fit => { const cb = payload.onDone; setPayload(null); if (cb) cb(fit); }
  });
}
window.qlubQuickFit = onDone => window.dispatchEvent(new CustomEvent('qlub:quickfit', { detail: { onDone } }));
function FavHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail || {});
    window.addEventListener('qlub:favourites', on);
    return () => window.removeEventListener('qlub:favourites', on);
  }, []);
  if (!payload || !window.FavouritesSheet) return null;
  return /*#__PURE__*/React.createElement(window.FavouritesSheet, {
    dispatch: payload.dispatch || (() => {}),
    onClose: () => setPayload(null)
  });
}
window.qlubFavourites = dispatch => window.dispatchEvent(new CustomEvent('qlub:favourites', { detail: { dispatch } }));
function FilterSheetHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail || {});
    window.addEventListener('qlub:filtersheet', on);
    return () => window.removeEventListener('qlub:filtersheet', on);
  }, []);
  if (!payload || !window.FilterSortSheet) return null;
  return /*#__PURE__*/React.createElement(window.FilterSortSheet, {
    dietSel: payload.dietSel || [],
    setDietSel: payload.setDietSel || (() => {}),
    sortBy: payload.sortBy || 'recommended',
    setSortBy: payload.setSortBy || (() => {}),
    onClose: () => setPayload(null)
  });
}
window.qlubFilterSheet = detail => window.dispatchEvent(new CustomEvent('qlub:filtersheet', { detail: detail }));
function DiningHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail || {});
    window.addEventListener('qlub:dining', on);
    return () => window.removeEventListener('qlub:dining', on);
  }, []);
  if (!payload || !window.DiningSheet) return null;
  return /*#__PURE__*/React.createElement(window.DiningSheet, {
    dining: payload.dining,
    dispatch: payload.dispatch || (() => {}),
    onClose: () => setPayload(null)
  });
}
window.qlubDining = detail => window.dispatchEvent(new CustomEvent('qlub:dining', { detail: detail }));
function JoinPlusHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail || {});
    window.addEventListener('qlub:joinplus', on);
    return () => window.removeEventListener('qlub:joinplus', on);
  }, []);
  if (!payload || !window.JoinPlusSheet) return null;
  return /*#__PURE__*/React.createElement(window.JoinPlusSheet, {
    open: true,
    state: payload.state || { loggedIn: false },
    dispatch: payload.dispatch || (() => {}),
    subtotal: payload.subtotal || 0,
    onClose: () => setPayload(null)
  });
}
window.qlubJoinPlus = detail => window.dispatchEvent(new CustomEvent('qlub:joinplus', { detail: detail || {} }));
function HarvestConsentHost() {
  const [payload, setPayload] = React.useState(null);
  React.useEffect(() => {
    const on = e => setPayload(e.detail || {});
    window.addEventListener('qlub:harvestconsent', on);
    return () => window.removeEventListener('qlub:harvestconsent', on);
  }, []);
  if (!payload || !window.HarvestConsentSheet) return null;
  return /*#__PURE__*/React.createElement(window.HarvestConsentSheet, {
    open: true,
    coins: payload.coins || 10,
    dispatch: payload.dispatch || (() => {}),
    onClose: () => setPayload(null)
  });
}
window.qlubHarvestConsent = detail => window.dispatchEvent(new CustomEvent('qlub:harvestconsent', { detail: detail || {} }));
function LandingScreen({
  state,
  dispatch
}) {
  const I = window.Icon;
  const R = window.RESTAURANT || {};
  const rg = window.RESTAURANT_GOOGLE || {};
  const tweaks = React.useContext(window.TweaksCtx);
  const goMenu = () => dispatch({ type: 'goto', screen: 'menu' });
  const orderCount = state.cart.reduce((a, c) => a + c.qty, 0);
  const orderTotal = state.cart.reduce((a, c) => a + c.qty * c.price, 0);
  const [heroIdx, setHeroIdx] = React.useState(0);
  const [saved, setSaved] = React.useState(false);
  const photos = rg.photos || [];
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
  const iconDark = { width: 36, height: 36, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit', background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', display: 'grid', placeItems: 'center' };
  return /*#__PURE__*/React.createElement("div", {
    style: { background: 'var(--surface-app)', minHeight: '100%', paddingBottom: 40 }
  },
  /*#__PURE__*/React.createElement("div", {
    style: { position: 'relative', height: 280, background: '#000' }
  },
    /*#__PURE__*/React.createElement("img", { src: photos[heroIdx] || IMG + 'photo-1414235077428-338989a2e8c0?w=900&h=700&fit=crop&crop=entropy&auto=format&q=80', alt: "", style: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' } }),
    /*#__PURE__*/React.createElement("div", { style: { position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 32%, transparent 60%, rgba(0,0,0,0.65) 100%)' } }),
    /*#__PURE__*/React.createElement("div", { style: { position: 'absolute', top: 54, left: 16, right: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
      /*#__PURE__*/React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6, padding: '0 12px', height: 36, borderRadius: 999, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', color: '#fff', fontSize: 12.5, fontWeight: 700 } },
        /*#__PURE__*/React.createElement(I, { name: "globe", size: 15, color: "#fff", strokeWidth: 2 }),
        /*#__PURE__*/React.createElement("span", null, "EN"),
        /*#__PURE__*/React.createElement(I, { name: "chevronDown", size: 12, color: "rgba(255,255,255,0.7)", strokeWidth: 2.4 })
      ),
      /*#__PURE__*/React.createElement("div", { style: { display: 'flex', gap: 8 } },
        /*#__PURE__*/React.createElement("button", { onClick: () => { window.qlubToast(saved ? 'Removed from saved' : 'Saved to your list', 'heart'); setSaved(x => !x); }, style: iconDark, "aria-label": "Save" },
          /*#__PURE__*/React.createElement(I, { name: saved ? 'heartFill' : 'heart', size: 16, color: saved ? 'var(--status-alert)' : 'white', strokeWidth: 1.8 })
        ),
        /*#__PURE__*/React.createElement("button", { onClick: () => window.qlubShare ? window.qlubShare(window.RESTAURANT) : window.qlubToast('Link copied to clipboard', 'check'), style: iconDark, "aria-label": "Share restaurant" },
          /*#__PURE__*/React.createElement(I, { name: "share", size: 17, color: "white", strokeWidth: 2, style: { transform: 'translateY(-0.5px)' } })
        )
      )
    ),
    /*#__PURE__*/React.createElement("div", { style: { position: 'absolute', bottom: 14, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 4 } },
      photos.slice(0, 5).map((_, i2) => /*#__PURE__*/React.createElement("button", { key: i2, onClick: () => setHeroIdx(i2), "aria-label": `Photo ${i2 + 1}`, style: { width: i2 === heroIdx ? 18 : 6, height: 6, borderRadius: 999, border: 0, padding: 0, cursor: 'pointer', background: i2 === heroIdx ? 'white' : 'rgba(255,255,255,0.55)', transition: 'all 200ms' } }))
    )
  ),
  /*#__PURE__*/React.createElement("div", { style: { padding: '16px 20px 0' } },
    /*#__PURE__*/React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
      /*#__PURE__*/React.createElement("h1", { style: { fontSize: 24, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.035em', margin: 0, lineHeight: 1.15 } }, R.name || 'La Petite Maison'),
      /*#__PURE__*/React.createElement("span", { style: { fontSize: 11, fontWeight: 700, color: 'var(--purple-600)', letterSpacing: '-0.01em', padding: '4px 9px', borderRadius: 999, background: 'rgba(125,0,212,0.08)', border: '1px solid rgba(125,0,212,0.18)' } }, "Table ", R.table || '12')
    ),
    window.DiningChip && /*#__PURE__*/React.createElement("div", { style: { marginTop: 10 } }, /*#__PURE__*/React.createElement(window.DiningChip, { dining: state.dining, dispatch: dispatch, showName: true })),
    /*#__PURE__*/React.createElement("div", { style: { fontSize: 12, color: 'var(--text-secondary)', marginTop: 4, letterSpacing: '-0.01em' } }, "Open ", rg.hours && rg.hours.opens, " – ", rg.hours && rg.hours.closes),
    /*#__PURE__*/React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' } },
      /*#__PURE__*/React.createElement("div", { style: { display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999, background: 'white', border: '1px solid var(--line-200)' } },
        /*#__PURE__*/React.createElement(window.GoogleG, { size: 12 }),
        /*#__PURE__*/React.createElement("span", { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.02em' } }, rg.rating),
        /*#__PURE__*/React.createElement(window.GoogleStars, { rating: rg.rating, size: 11 })
      ),
      /*#__PURE__*/React.createElement("span", { style: { fontSize: 12, color: 'var(--text-secondary)', letterSpacing: '-0.01em' } }, (rg.reviewCount || 0).toLocaleString(), " reviews"),
      /*#__PURE__*/React.createElement("span", { style: { color: 'var(--line-400)' } }, "·"),
      /*#__PURE__*/React.createElement("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--status-live)', fontWeight: 700, letterSpacing: '-0.01em' } },
        /*#__PURE__*/React.createElement("span", { className: "pulse-dot", style: { width: 5, height: 5, borderRadius: 999, background: 'var(--status-live)' } }),
        "Open · closes ", rg.hours && rg.hours.closes
      )
    )
  ),
  /*#__PURE__*/React.createElement("div", { style: { padding: '24px 20px 8px' } },
    /*#__PURE__*/React.createElement("div", { style: { fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-tertiary)', fontWeight: 700, marginBottom: 6 } }, "Our menus"),
    /*#__PURE__*/React.createElement("div", { style: { fontSize: 20, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.02em', marginBottom: 16 } }, "Choose a menu"),
    menus.map(m => /*#__PURE__*/React.createElement("div", { key: m.name, onClick: () => dispatch({ type: 'selectMenu', name: m.name }), role: "button", tabIndex: 0, onKeyDown: e => { if (e.key === 'Enter' || e.key === ' ') dispatch({ type: 'selectMenu', name: m.name }); }, style: { display: 'flex', alignItems: 'flex-start', gap: 15, padding: 12, marginBottom: 12, borderRadius: 20, background: 'white', border: '1px solid var(--line-200)', boxShadow: '0 2px 14px rgba(30,20,50,0.05)', cursor: 'pointer' } },
      /*#__PURE__*/React.createElement("img", { src: m.img, alt: "", loading: "lazy", style: { width: 72, height: 72, borderRadius: 16, objectFit: 'cover', flex: 'none' } }),
      /*#__PURE__*/React.createElement("div", { style: { flex: 1, minWidth: 0 } },
        /*#__PURE__*/React.createElement("div", { style: { fontSize: 15.5, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.01em' } }, m.name),
        /*#__PURE__*/React.createElement("div", { style: { maxHeight: (m.full && expandedMenu === m.name) ? 200 : 36, overflow: 'hidden', transition: 'max-height 340ms cubic-bezier(.2,0,0,1)' } },
          /*#__PURE__*/React.createElement("div", { style: { fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.45 } }, m.full || m.sub)
        ),
        m.full && /*#__PURE__*/React.createElement("button", { onClick: e => { e.stopPropagation(); setExpandedMenu(expandedMenu === m.name ? null : m.name); }, style: { marginTop: 2, padding: 0, border: 0, background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 700, color: 'var(--accent)' } }, expandedMenu === m.name ? 'See less' : 'See more'),
        /*#__PURE__*/React.createElement("div", { style: { fontSize: 11.5, color: 'var(--accent)', fontWeight: 700, marginTop: 7 } }, m.count)
      ),
      /*#__PURE__*/React.createElement(I, { name: "chevronRight", size: 20, color: "var(--text-tertiary)", strokeWidth: 2.2, style: { marginTop: 2 } })
    ))
  ),
  tweaks.showLandingUpsell && window.CartRecsLane && /*#__PURE__*/React.createElement("div", { style: { padding: '0 20px 8px' } },
    /*#__PURE__*/React.createElement(window.CartRecsLane, { state: state, dispatch: dispatch })
  ),
  /*#__PURE__*/React.createElement("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '20px 24px 8px', fontSize: 12, color: 'var(--text-tertiary)', fontWeight: 500 } }, "Powered by ", /*#__PURE__*/React.createElement("b", { style: { color: 'var(--accent)', fontWeight: 700 } }, "qlub")),
  /*#__PURE__*/React.createElement("div", { style: { position: 'sticky', bottom: 0, display: 'flex', alignItems: 'center', gap: 14, padding: '16px 22px 26px', background: 'linear-gradient(180deg,rgba(248,248,251,0),var(--surface-app) 40%)' } },
    orderCount > 0 ? (
      /*#__PURE__*/React.createElement("button", { onClick: () => dispatch({ type: 'goto', screen: 'cart' }), className: "qlub-orderbar-rise", style: { width: '100%', border: 0, cursor: 'pointer', fontFamily: 'inherit', background: 'var(--ink-800)', color: 'white', borderRadius: 999, height: 56, padding: '0 14px 0 20px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 12px 32px rgba(0,0,0,0.28)' } },
        /*#__PURE__*/React.createElement("span", { style: { minWidth: 26, height: 26, padding: '0 8px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700 } }, orderCount),
        /*#__PURE__*/React.createElement("span", { style: { flex: 1, textAlign: 'left' } },
          /*#__PURE__*/React.createElement("div", { style: { fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' } }, "View Order"),
          /*#__PURE__*/React.createElement("div", { style: { fontSize: 10, opacity: 0.6, marginTop: 1 } }, "Table ", R.table || '12', " · seated")
        ),
        /*#__PURE__*/React.createElement("span", { style: { background: 'white', color: 'var(--ink-800)', borderRadius: 999, padding: '8px 14px', display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' } }, /*#__PURE__*/React.createElement(window.Money, { amount: orderTotal }))
      )
    ) : (
      /*#__PURE__*/React.createElement(React.Fragment, null,
        /*#__PURE__*/React.createElement("div", { style: { flex: 1 } },
          /*#__PURE__*/React.createElement("div", { style: { fontSize: 11, color: 'var(--text-tertiary)' } }, "Table ", R.table || '12', " · seated"),
          /*#__PURE__*/React.createElement("div", { style: { fontSize: 14, color: 'var(--text-heading)', fontWeight: 600 } }, "Start your order")
        ),
        /*#__PURE__*/React.createElement("button", { onClick: goMenu, style: { display: 'flex', alignItems: 'center', gap: 9, padding: '15px 24px', borderRadius: 30, background: 'var(--accent)', color: '#fff', fontSize: 15, fontWeight: 700, border: 0, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 12px 28px -10px rgba(125,0,212,0.45)' } }, "View Menu ", /*#__PURE__*/React.createElement(I, { name: "arrowRight", size: 16, color: "#fff", strokeWidth: 2.4 }))
      )
    )
  )
  );
}
window.LandingScreen = LandingScreen;
window.LoginScreen = LoginScreen;
window.App = App;
}).call(window);
