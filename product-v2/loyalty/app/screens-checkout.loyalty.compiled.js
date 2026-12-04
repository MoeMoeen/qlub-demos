/* Checkout screens: Cart, Payment, Processing, Success */

const {
  Icon: _Icon,
  RESTAURANT: _R,
  Money: _Money,
  DishAccent: _DishAccent,
  KcalChip: _KcalChip,
  ChipBtn: _ChipBtn,
  iconBtn: _iconBtn,
  SheetHeader: _SheetHeader
} = window;

/* ---------- qlub+ loyalty ---------- */

/* External kill-switch: loyalty components can be toggled off from outside the
 * UI (window.__loyaltyEnabled + a 'qlub-loyalty-toggle' event). */
function useLoyaltyEnabled() {
  const [on, setOn] = React.useState(() => typeof window === 'undefined' ? true : window.__loyaltyEnabled !== false);
  React.useEffect(() => {
    const h = () => setOn(window.__loyaltyEnabled !== false);
    window.addEventListener('qlub-loyalty-toggle', h);
    return () => window.removeEventListener('qlub-loyalty-toggle', h);
  }, []);
  return on;
}
const PLUS_PRICE = 4.99;
const PLUS_BENEFITS = [{
  ic: 'wallet',
  l: 'Up to 40% off the bill',
  s: 'At 500+ restaurants'
}];

/* ═══════════════════════════════════════════════════════════════════
   LOYALTY CURRENCIES — Diamonds (qlub+, global) · Coins (restaurant, local)
   Priority is always qlub+ Diamonds. Coins are surfaced ONLY when the guest
   is a qlub+ member AND the restaurant program is on.
   ═══════════════════════════════════════════════════════════════════ */

const DIA_COLOR = '#141419';
const COIN_COLOR = '#a9761f';
const DIAMOND_PER = 3; // 1 Diamond per ⃃3 spent
const COIN_PER = 6; // 1 Coin per ⃃6 spent

function loyaltyEarn(total) {
  const t = Math.max(0, Number(total) || 0);
  return {
    diamonds: Math.max(1, Math.round(t / DIAMOND_PER)),
    coins: Math.max(1, Math.round(t / COIN_PER))
  };
}

/* Membership state for the preview: driven by the on-page toggles
   (window.__qlubPlus / window.__localLoyalty) OR the app's own subscription. */
function useLoyaltyState(statePlus) {
  const read = () => ({
    plus: (typeof window !== 'undefined' && window.__qlubPlus === true || !!statePlus) && window.__qp().qlubPlus,
    local: (typeof window === 'undefined' ? true : window.__localLoyalty !== false) && window.__qp().myClub,
    place: typeof window === 'undefined' ? 'order' : (window.__coinPlacement || 'order'),
    consented: typeof window !== 'undefined' && window.__harvestConsented === true
  });
  const [s, setS] = React.useState(read);
  React.useEffect(() => {
    setS(read());
  }, [statePlus]);
  React.useEffect(() => {
    const h = () => setS(read());
    window.addEventListener('qlub-loyalty-state', h);
    window.addEventListener('qlub-products', h);
    return () => { window.removeEventListener('qlub-loyalty-state', h); window.removeEventListener('qlub-products', h); };
  }, [statePlus]);
  return s;
}

/* Faceted violet gem. tone: 'solid' (violet) | 'white' (for dark tiles). */
function DiamondGlyph({
  size = 16,
  tone = 'solid'
}) {
  const fill = tone === 'white' ? '#ffffff' : '#1c1b22';
  const line = tone === 'white' ? 'rgba(125,0,212,0.45)' : 'rgba(255,255,255,0.55)';
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 9.3 8.5 4.2H15.5L19 9.3 12 20.6Z",
    fill: fill
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5 9.3H19",
    stroke: line,
    strokeWidth: "0.9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 4.2 10 9.3 12 20.6",
    stroke: line,
    strokeWidth: "0.9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15.5 4.2 14 9.3 12 20.6",
    stroke: line,
    strokeWidth: "0.9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 4.2V9.3",
    stroke: line,
    strokeWidth: "0.9"
  }));
}

/* Round gold token. */
function CoinGlyph({
  size = 16
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    fill: "#e0ad4c"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    stroke: "#9c6d1c",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5.6",
    stroke: "rgba(255,255,255,0.6)",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.7",
    fill: "#fff8ea"
  }));
}

/* Small currency label used inline and on the earned bars. */
function CurrencyChip({
  kind,
  value,
  size = 15
}) {
  const dia = kind === 'diamond';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: dia ? DIA_COLOR : COIN_COLOR
    }
  }, dia ? /*#__PURE__*/React.createElement(DiamondGlyph, {
    size: size
  }) : /*#__PURE__*/React.createElement(CoinGlyph, {
    size: size
  }), value != null && /*#__PURE__*/React.createElement("span", null, value));
}

/* ── Loyalty in the order summary ─────────────────────────────────────
   Diamonds are earned by EVERY guest (member or not) and shown as a note.
   qlub+ is pushed on DISCOUNTS (priority #1 for non-members). Members are
   asked to consent to the restaurant's own Harvest Coins program. */

/* "You'll earn Diamonds" note — shown to everyone, member or not. */
function DiamondsEarnNote(p) {
  const __P = window.useQP();
  return __P.qlubPlus ? React.createElement(DiamondsEarnNoteInner, p) : null;
}
function DiamondsEarnNoteInner({
  diamonds
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 7,
      padding: '2px 2px 0',
      fontSize: 11.5,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(DiamondGlyph, {
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textWrap: 'pretty',
      lineHeight: 1.35
    }
  }, "You\u2019ll earn ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: DIA_COLOR,
      fontWeight: 700
    }
  }, diamonds, " Diamonds"), " on this order \u2014 yours to keep and redeem across qlub."));
}

/* Priority-1 push for non-members / signed-out guests: qlub+ DISCOUNTS. */
function QlubPlusUpsell(p) {
  const __P = window.useQP();
  return null; /* Membership upsell removed from the next generation menu */
}
function QlubPlusUpsellInner({
  subtotal,
  onJoin
}) {
  const saving = (subtotal || 0) * 0.15;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      padding: '13px 13px 12px',
      background: 'linear-gradient(135deg, rgba(125,0,212,0.07), rgba(168,85,247,0.07))',
      border: '1px solid rgba(125,0,212,0.18)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 11 }
  }, /*#__PURE__*/React.createElement("span", {
    style: { fontSize: 9.5, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)' }
  }, "Membership"), /*#__PURE__*/React.createElement("span", {
    style: { flex: 1, height: 1, background: 'rgba(125,0,212,0.15)' }
  }), /*#__PURE__*/React.createElement(PlusWordmark, { size: 13, color: "var(--text-heading)" })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Save ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "⃃", saving.toFixed(2)), " on this order"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, "15% off your bill, priority kitchen & member-only dishes")), onJoin && /*#__PURE__*/React.createElement("button", {
    onClick: onJoin,
    style: {
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      flex: 'none',
      background: 'var(--accent)',
      color: 'white',
      borderRadius: 999,
      padding: '9px 15px',
      fontSize: 11.5,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Join")));
}

/* Gold coin badge — Harvest Coins analog of PlusBadge. */
function CoinBadge({
  size = 36
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: 11,
      flex: 'none',
      background: 'linear-gradient(135deg, #c8912f, #e6b656)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(184,132,43,0.45)'
    }
  }, /*#__PURE__*/React.createElement(CoinGlyph, {
    size: Math.round(size * 0.6)
  }));
}

/* Members not yet opted in: consent CTA to claim Harvest Coins. */
function HarvestClaim({
  coins,
  onClaim
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      padding: '12px 13px',
      background: 'linear-gradient(135deg, rgba(200,145,47,0.10), rgba(230,182,86,0.12))',
      border: '1px solid rgba(184,132,43,0.30)',
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement(CoinBadge, {
    size: 34
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      textWrap: 'pretty',
      lineHeight: 1.25
    }
  }, "You\u2019re eligible for ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR
    }
  }, coins, " Harvest Coins"), " on this order"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, "Join La Petite Maison Rewards to claim")), /*#__PURE__*/React.createElement("button", {
    onClick: onClaim,
    style: {
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      flex: 'none',
      background: COIN_COLOR,
      color: 'white',
      borderRadius: 999,
      padding: '9px 16px',
      fontSize: 11.5,
      fontWeight: 700,
      letterSpacing: '-0.01em'
    }
  }, "Claim"));
}

/* Members opted in: their Harvest Rewards card + coins earned this order. */
function HarvestMemberCard({
  coins
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 14,
      padding: '13px 14px',
      background: 'linear-gradient(140deg, #2e2110 0%, #4a3718 55%, #5a431c 100%)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      boxShadow: '0 6px 18px rgba(90,67,28,0.28)'
    }
  }, /*#__PURE__*/React.createElement(CoinBadge, {
    size: 38
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 800,
      letterSpacing: '-0.02em'
    }
  }, "Harvest Rewards"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 3,
      height: 17,
      padding: '0 7px',
      borderRadius: 999,
      background: 'rgba(255,222,150,0.18)',
      color: '#F5D592',
      fontSize: 9,
      fontWeight: 700,
      letterSpacing: '0.04em',
      textTransform: 'uppercase'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 9,
    color: "#F5D592",
    strokeWidth: 3
  }), " Member")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'rgba(255,255,255,0.8)',
      marginTop: 3,
      letterSpacing: '-0.01em'
    }
  }, "You\u2019re earning ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#F5D592',
      fontWeight: 700
    }
  }, coins, " Harvest Coins"), " on this order")));
}

/* Consent sheet — join the local loyalty + opt in to comms. */
function HarvestConsentSheet({
  open,
  coins,
  dispatch,
  onClose
}) {
  const [shown, setShown] = React.useState(false);
  const [joinC, setJoinC] = React.useState(true);
  const [commsC, setCommsC] = React.useState(true);
  React.useEffect(() => {
    if (open) {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }
    setShown(false);
  }, [open]);
  if (!open) return null;
  const confirm = () => {
    if (!joinC) return;
    dispatch({
      type: 'joinHarvest',
      comms: commsC
    });
    try { window.__harvestConsented = true; localStorage.setItem('qlub_harvest_consent', 'true'); } catch (e) {}
    window.dispatchEvent(new CustomEvent('qlub-loyalty-state'));
    if (window.qlubToast) window.qlubToast(`Joined Harvest Rewards — ${coins} Coins on the way`, 'sparkles');
    onClose();
  };
  const Check = ({
    on
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 7,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      background: on ? COIN_COLOR : 'transparent',
      border: on ? `1px solid ${COIN_COLOR}` : '1.5px solid var(--line-400)',
      transition: 'all 140ms'
    }
  }, on && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 13,
    color: "white",
    strokeWidth: 3
  }));
  const consentRow = (on, setOn, title, sub, required) => /*#__PURE__*/React.createElement("button", {
    onClick: () => setOn(v => !v),
    style: {
      width: '100%',
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--surface-app)',
      borderRadius: 12,
      padding: '12px 13px',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 11,
      marginBottom: 9
    }
  }, /*#__PURE__*/React.createElement(Check, {
    on: on
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, title, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR
    }
  }, " *")), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2,
      lineHeight: 1.35,
      letterSpacing: '-0.01em'
    }
  }, sub)));
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 60,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      opacity: shown ? 1 : 0,
      transition: 'opacity 240ms ease'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'white',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: '10px 20px 24px',
      transform: shown ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 320ms cubic-bezier(0.22,1,0.36,1)',
      boxShadow: '0 -12px 40px rgba(0,0,0,0.25)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 4,
      borderRadius: 999,
      background: 'var(--line-400)',
      margin: '0 auto 18px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(CoinBadge, {
    size: 44
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: 'var(--text-heading)'
    }
  }, "Join Harvest Rewards"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, "La Petite Maison\u2019s own loyalty \xB7 free to join"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      background: 'rgba(200,145,47,0.10)',
      border: '1px solid rgba(184,132,43,0.25)',
      borderRadius: 12,
      padding: '11px 13px',
      margin: '14px 0 16px'
    }
  }, /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 18
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, "Claim ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR
    }
  }, coins, " Harvest Coins"), " on this order")), consentRow(joinC, setJoinC, 'Join La Petite Maison Rewards', 'Earn & spend Harvest Coins on visits to La Petite Maison.', true), consentRow(commsC, setCommsC, 'Keep me in the loop', 'Occasional offers, events and news from La Petite Maison. Opt out anytime.', false), /*#__PURE__*/React.createElement("button", {
    onClick: confirm,
    disabled: !joinC,
    style: {
      width: '100%',
      height: 52,
      border: 0,
      cursor: joinC ? 'pointer' : 'not-allowed',
      fontFamily: 'inherit',
      background: joinC ? COIN_COLOR : 'var(--line-400)',
      color: 'white',
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      marginTop: 6,
      boxShadow: joinC ? '0 10px 26px rgba(184,132,43,0.45)' : 'none',
      transition: 'background 160ms'
    }
  }, "Claim ", coins, " Coins ", /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16,
    color: "white",
    strokeWidth: 2.4
  })))), document.getElementById('qlub-phone') || document.body);
}

/* Composed loyalty block for Cart + Payment summaries.
   slot: 'promo' = qlub+ discount push only (priority #1, non-members);
         'earn'  = Harvest claim/member card + Diamonds note;
         undefined = everything (Payment screen). */
function LoyaltyEarnBanner({
  total,
  statePlus,
  state,
  onJoin,
  dispatch,
  slot,
  style
}) {
  const sp = statePlus != null ? statePlus : state && state.plusMember;
  const {
    plus,
    local,
    place,
    consented
  } = useLoyaltyState(sp);
  const {
    diamonds,
    coins
  } = loyaltyEarn(total);
  const harvestJoined = !!(state && state.harvestJoined);
  const [consentOpen, setConsentOpen] = React.useState(false);
  const showPromo = slot !== 'earn';
  const showEarn = slot !== 'promo';
  const coinsReplaceDiamonds = plus && local && place === 'order';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      ...style
    }
  }, showPromo && !plus && /*#__PURE__*/React.createElement(QlubPlusUpsell, {
    subtotal: total,
    onJoin: onJoin
  }), showEarn && local && place === 'order' && (consented ? /*#__PURE__*/React.createElement(HarvestCoinsEarnNote, {
    coins: coins
  }) : plus ? /*#__PURE__*/React.createElement(HarvestClaim, {
    coins: coins,
    onClaim: () => setConsentOpen(true)
  }) : /*#__PURE__*/React.createElement(HarvestCoinsNote, {
    coins: coins,
    onClick: () => setConsentOpen(true)
  })), showEarn && dispatch && /*#__PURE__*/React.createElement(HarvestConsentSheet, {
    open: consentOpen,
    coins: coins,
    dispatch: dispatch,
    onClose: () => setConsentOpen(false)
  }));
}

/* Count-up used by the post-checkout earned bars. */
function HarvestCoinsNote({
  coins,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: '100%',
      textAlign: 'left',
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 7,
      padding: '2px 2px 0',
      fontSize: 11.5,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textWrap: 'pretty',
      lineHeight: 1.35
    }
  }, "You\u2019re eligible for ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR,
      fontWeight: 700
    }
  }, coins, " Harvest Coins"), " \u2014 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR,
      fontWeight: 700
    }
  }, "tap to claim"), "."));
}
function HarvestCoinsEarnNote({
  coins
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 7,
      padding: '2px 2px 0',
      fontSize: 11.5,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      textWrap: 'pretty',
      lineHeight: 1.35
    }
  }, "You\u2019ll earn ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR,
      fontWeight: 700
    }
  }, coins, " Harvest Coins"), " on this order."));
}
function useCountUp(target, run, ms = 1100) {
  const [v, setV] = React.useState(0);
  React.useEffect(() => {
    if (!run) {
      setV(0);
      return;
    }
    let raf, start;
    const step = t => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run, ms]);
  return v;
}

/* Single animated reward bar (fills + glyph rides the leading edge + count-up). */
function EarnBar({
  kind,
  value,
  go,
  delay = 0
}) {
  const dia = kind === 'diamond';
  const shown = useCountUp(value, go, 1700);
  const fillGrad = dia ? 'linear-gradient(90deg, #3a3942, #6d6b76)' : 'linear-gradient(90deg, #b8842b, #e0ad4c)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, dia ? /*#__PURE__*/React.createElement(DiamondGlyph, {
    size: 16
  }) : /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 16
  }), dia ? 'Diamonds' : 'Harvest Coins'), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color: dia ? DIA_COLOR : COIN_COLOR
    }
  }, "+", shown)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 4,
      borderRadius: 999,
      background: 'rgba(20,20,25,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      height: '100%',
      borderRadius: 999,
      width: go ? '100%' : '0%',
      background: fillGrad,
      transition: `width 1.7s cubic-bezier(.32,.72,.26,1) ${delay}ms`,
      boxShadow: dia ? '0 0 8px rgba(20,20,25,0.22)' : '0 0 8px rgba(184,132,43,0.30)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      right: 0,
      top: '50%',
      transform: 'translate(50%,-50%)',
      width: 14,
      height: 14,
      borderRadius: 999,
      background: '#fff',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 1px 3px rgba(0,0,0,0.16)'
    }
  }, dia ? /*#__PURE__*/React.createElement(DiamondGlyph, {
    size: 9
  }) : /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 10
  })))));
}

/* Post-checkout earned component — shown to qlub+ members after payment.
   Two bars fill in parallel: Diamonds always, Coins when the local program is on. */
function EarnedRewards({
  state,
  dispatch
}) {
  const {
    plus,
    local,
    place,
    consented
  } = useLoyaltyState(state.plusMember);
  const [go, setGo] = React.useState(false);
  const [consentOpen, setConsentOpen] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setGo(true), 360);
    return () => clearTimeout(t);
  }, []);
  const {
    diamonds,
    coins
  } = loyaltyEarn(state.order && state.order.total || 0);
  const showCoins = local && place === 'confirmation' && consented;
  const showEligible = local && place === 'confirmation' && !consented;
  if (!showCoins && !showEligible) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      background: 'white',
      borderRadius: 16,
      padding: '16px 16px 18px',
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--accent)'
    }
  }, "Rewards earned"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--line-200)'
    }
  }), plus ? /*#__PURE__*/React.createElement(PlusWordmark, {
    size: 12,
    color: "var(--text-heading)"
  }) : /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 14
  })), showCoins && /*#__PURE__*/React.createElement(EarnBar, {
    kind: "coin",
    value: coins,
    go: go
  }), showCoins && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 13,
      letterSpacing: '-0.01em',
      lineHeight: 1.45
    }
  }, "Redeem ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: COIN_COLOR,
      fontWeight: 700
    }
  }, "Harvest Coins"), " at ", _R.name, "."), showEligible && /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 10 }
  }, /*#__PURE__*/React.createElement(HarvestCoinsNote, {
    coins: coins,
    onClick: () => setConsentOpen(true)
  })), showEligible && dispatch && /*#__PURE__*/React.createElement(HarvestConsentSheet, {
    open: consentOpen,
    coins: coins,
    dispatch: dispatch,
    onClose: () => setConsentOpen(false)
  }), plus && /*#__PURE__*/React.createElement("button", {
    onClick: () => { if (window.qlubToast) window.qlubToast('Opening qlub+', 'award'); },
    style: {
      marginTop: 14, width: '100%', height: 42, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)', color: 'white', fontSize: 12.5, fontWeight: 800,
      letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
      boxShadow: '0 3px 10px rgba(125,0,212,0.3)'
    }
  }, "View in ", /*#__PURE__*/React.createElement(PlusWordmark, { size: 13, color: "white" }), " ", /*#__PURE__*/React.createElement(Icon, { name: "arrowRight", size: 15, color: "white", strokeWidth: 2.4 })));
}

/* Mock balances the guest already holds, for the redemption row. */
const REWARD_BALANCE = {
  diamonds: 420,
  coins: 260
};

/* One redeemable currency row with an apply switch. */
function RedeemRow({
  kind,
  balance,
  dollars,
  applied,
  onToggle,
  rname
}) {
  const dia = kind === 'diamond';
  const color = dia ? DIA_COLOR : COIN_COLOR;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onToggle,
    role: "switch",
    "aria-checked": applied,
    style: {
      width: '100%',
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '11px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 9,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      background: dia ? 'rgba(20,20,25,0.06)' : 'rgba(169,118,31,0.10)'
    }
  }, dia ? /*#__PURE__*/React.createElement(DiamondGlyph, {
    size: 17
  }) : /*#__PURE__*/React.createElement(CoinGlyph, {
    size: 18
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, dia ? 'Diamonds' : 'Harvest Coins'), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1,
      letterSpacing: '-0.01em'
    }
  }, balance, " available \xB7 up to ", /*#__PURE__*/React.createElement("span", {
    style: {
      color,
      fontWeight: 700
    }
  }, "⃃", dollars.toFixed(2)), " off")), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 24,
      borderRadius: 999,
      flex: 'none',
      position: 'relative',
      transition: 'background 160ms',
      background: applied ? color : '#dcd8e0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: applied ? 20 : 2,
      width: 20,
      height: 20,
      borderRadius: 999,
      background: '#fff',
      transition: 'left 160ms',
      boxShadow: '0 1px 3px rgba(0,0,0,0.25)'
    }
  })));
}
function PlusWordmark({
  size = 15,
  color = 'white'
}) {
  if (window.PlusLogoMarkup) {
    return /*#__PURE__*/React.createElement("span", {
      role: "img",
      "aria-label": "qlub+",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        color,
        lineHeight: 0,
        height: size
      },
      dangerouslySetInnerHTML: {
        __html: window.PlusLogoMarkup.replace(/width="\d+"/, `width="${(size * (window.PlusLogoAspect || 27 / 8)).toFixed(1)}"`).replace(/height="\d+"/, `height="${size}"`)
      }
    });
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'baseline',
      fontWeight: 800,
      letterSpacing: '-0.03em',
      color,
      fontSize: size
    }
  }, "qlub", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#c084fc',
      marginLeft: 1
    }
  }, "+"));
}
function PlusBadge({
  size = 40
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: 12,
      flex: 'none',
      position: 'relative',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 4px 12px rgba(125,0,212,0.5)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "award",
    size: Math.round(size * 0.48),
    color: "white"
  }));
}
const plusCardShell = {
  marginTop: 12,
  borderRadius: 18,
  position: 'relative',
  overflow: 'hidden',
  color: 'white',
  background: 'linear-gradient(150deg, #1a0533 0%, #0d0820 55%, #160428 100%)',
  boxShadow: '0 10px 28px rgba(125,0,212,0.22), inset 0 0 0 1px rgba(255,255,255,0.07)'
};
function PlusGlow() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '-40% -30%',
      pointerEvents: 'none',
      background: 'radial-gradient(circle at 18% 22%, rgba(125,0,212,0.5) 0%, transparent 52%)',
      filter: 'blur(20px)'
    }
  });
}
function QlubPlusCard(p) {
  const __P = window.useQP();
  return __P.qlubPlus ? React.createElement(QlubPlusCardInner, p) : null;
}
function QlubPlusCardInner({
  state,
  dispatch,
  subtotal,
  onJoin
}) {
  const member = state.plusMember;
  const saving = subtotal * 0.15;
  const pts = Math.round(subtotal * (member ? 20 : 10));
  const [confirming, setConfirming] = React.useState(false);
  const doSubscribe = () => {
    dispatch({
      type: 'plusSubscribe'
    }); // also logs the guest in
    if (window.qlubToast) window.qlubToast('Welcome to qlub+ — benefits applied', 'award');
  };
  if (member) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        ...plusCardShell,
        padding: '15px 16px'
      }
    }, /*#__PURE__*/React.createElement(PlusGlow, null), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 11
      }
    }, /*#__PURE__*/React.createElement(PlusBadge, null), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7
      }
    }, /*#__PURE__*/React.createElement(PlusWordmark, {
      size: 15
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3,
        height: 18,
        padding: '0 8px',
        borderRadius: 999,
        background: 'rgba(126,231,135,0.16)',
        color: '#7ee787',
        fontSize: 9.5,
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 9,
      color: "#7ee787",
      strokeWidth: 3
    }), " Active")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.6)',
        marginTop: 3,
        letterSpacing: '-0.01em'
      }
    }, "Renews 12 Aug \xB7 ⃃", PLUS_PRICE.toFixed(2), "/mo"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        marginTop: 13,
        display: 'flex',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 12,
        padding: '10px 12px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.55)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        fontWeight: 600
      }
    }, "Saved this order"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: '-0.03em',
        marginTop: 3,
        color: '#7ee787'
      }
    }, "⃃", saving.toFixed(2))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: 12,
        padding: '10px 12px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10,
        color: 'rgba(255,255,255,0.55)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        fontWeight: 600
      }
    }, "Saved to date"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: '-0.03em',
        marginTop: 3
      }
    }, "⃃", (saving * 6).toFixed(2)))));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      ...plusCardShell,
      padding: '16px 16px 15px'
    }
  }, /*#__PURE__*/React.createElement(PlusGlow, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      marginBottom: 13
    }
  }, /*#__PURE__*/React.createElement(PlusBadge, null), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(PlusWordmark, {
    size: 16
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'rgba(255,255,255,0.62)',
      marginTop: 3,
      letterSpacing: '-0.01em'
    }
  }, "Membership that pays for itself"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 9,
      background: 'rgba(126,231,135,0.12)',
      border: '1px solid rgba(126,231,135,0.25)',
      borderRadius: 12,
      padding: '10px 12px',
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 15,
    color: "#7ee787",
    strokeWidth: 2.2
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, "Save ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#7ee787'
    }
  }, "⃃", saving.toFixed(2)), " on this order alone")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 11,
      marginBottom: 15
    }
  }, PLUS_BENEFITS.map(b => /*#__PURE__*/React.createElement("div", {
    key: b.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      flex: 'none',
      background: 'rgba(255,255,255,0.08)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.ic,
    size: 14,
    color: "#c084fc",
    strokeWidth: 2.2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      letterSpacing: '-0.02em'
    }
  }, b.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'rgba(255,255,255,0.55)',
      marginTop: 1
    }
  }, b.s))))), !confirming ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    onClick: () => setConfirming(true),
    style: {
      position: 'relative',
      width: '100%',
      height: 48,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'white',
      color: 'var(--ink-800)',
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      boxShadow: '0 8px 20px rgba(0,0,0,0.28)'
    }
  }, "Subscribe to ", /*#__PURE__*/React.createElement(PlusWordmark, {
    size: 14,
    color: "var(--ink-800)"
  }), " \xB7 ⃃", PLUS_PRICE.toFixed(2), "/mo"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      textAlign: 'center',
      fontSize: 10.5,
      color: 'rgba(255,255,255,0.5)',
      marginTop: 9,
      letterSpacing: '-0.01em'
    }
  }, state.loggedIn ? 'Cancel anytime · billed monthly' : 'We’ll set up your account when you join')) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, !state.loggedIn && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8,
      marginBottom: 12,
      padding: '10px 12px',
      background: 'rgba(255,255,255,0.06)',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shieldCheck",
    size: 14,
    color: "#c084fc",
    strokeWidth: 2,
    style: {
      marginTop: 1,
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      color: 'rgba(255,255,255,0.66)',
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    }
  }, "No account yet? We\u2019ll create one and sign you in as you join \u2014 nothing else to fill in.")), /*#__PURE__*/React.createElement("button", {
    onClick: doSubscribe,
    style: {
      width: '100%',
      height: 48,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      color: 'white',
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      boxShadow: '0 10px 26px rgba(125,0,212,0.5)'
    }
  }, state.loggedIn ? 'Confirm — start membership' : 'Join & sign in', /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16,
    color: "white",
    strokeWidth: 2.4
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setConfirming(false),
    style: {
      width: '100%',
      marginTop: 8,
      height: 34,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: 'rgba(255,255,255,0.55)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, "Not now")));
}

/* Slide-up confirmation sheet — the commitment step. On confirm we log the
 * guest in (if needed) and activate the membership. */
function JoinPlusSheet({
  open,
  state,
  dispatch,
  subtotal,
  onClose
}) {
  const [shown, setShown] = React.useState(false);
  React.useEffect(() => {
    if (open) {
      const r = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(r);
    }
    setShown(false);
  }, [open]);
  if (!open) return null;
  const saving = subtotal * 0.15;
  const needsLogin = !state.loggedIn;
  const [step, setStep] = React.useState('form');
  const [phone, setPhone] = React.useState('');
  const [otp, setOtp] = React.useState('');
  React.useEffect(() => {
    if (open) { setStep('form'); setPhone(''); setOtp(''); }
  }, [open]);
  const plusInput = {
    width: '100%',
    height: 46,
    boxSizing: 'border-box',
    border: '1px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: 12,
    color: 'white',
    fontFamily: 'inherit',
    fontSize: 15,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    padding: '0 14px',
    outline: 'none'
  };
  const primaryLabel = needsLogin ? (step === 'form' ? 'Send code' : 'Verify & join') : 'Start membership';
  const confirm = () => {
    dispatch({
      type: 'plusSubscribe'
    }); // also logs the guest in
    if (window.qlubToast) window.qlubToast('Welcome to qlub+ — ⃃30 off your first order', 'award');
    onClose();
  };
  const onPrimary = () => {
    if (needsLogin && step === 'form') {
      if (phone.replace(/\D/g, '').length < 7) return;
      setStep('otp');
      if (window.qlubToast) window.qlubToast('Code sent to ' + phone, 'check');
      return;
    }
    if (needsLogin && step === 'otp') {
      if (otp.length < 4) return;
      confirm();
      return;
    }
    confirm();
  };
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 60,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(0,0,0,0.5)',
      opacity: shown ? 1 : 0,
      transition: 'opacity 240ms ease'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: 'linear-gradient(180deg, #1a0533 0%, #0d0820 100%)',
      color: 'white',
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: '10px 20px 24px',
      transform: shown ? 'translateY(0)' : 'translateY(100%)',
      transition: 'transform 320ms cubic-bezier(0.22,1,0.36,1)',
      boxShadow: '0 -12px 40px rgba(0,0,0,0.4)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(PlusGlow, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 40,
      height: 4,
      borderRadius: 999,
      background: 'rgba(255,255,255,0.25)',
      margin: '0 auto 18px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(PlusBadge, {
    size: 46
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, "Join ", /*#__PURE__*/React.createElement(PlusWordmark, {
    size: 19
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'rgba(255,255,255,0.6)',
      marginTop: 2
    }
  }, "⃃", PLUS_PRICE.toFixed(2), "/month \xB7 cancel anytime"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 13,
      marginBottom: 18
    }
  }, PLUS_BENEFITS.map(b => /*#__PURE__*/React.createElement("div", {
    key: b.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 15,
    color: "#7ee787",
    strokeWidth: 2.6
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, b.l, " \u2014 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'rgba(255,255,255,0.6)',
      fontWeight: 500
    }
  }, b.s))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      background: 'rgba(126,231,135,0.12)',
      border: '1px solid rgba(126,231,135,0.25)',
      borderRadius: 12,
      padding: '11px 13px',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 600
    }
  }, "Flat off your first order"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      color: '#7ee787',
      letterSpacing: '-0.02em'
    }
  }, "⃃30")), needsLogin && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
      marginBottom: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11.5,
      color: 'rgba(255,255,255,0.6)',
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    }
  }, step === 'otp' ? `Enter the 4-digit code sent to ${phone}` : 'Sign in to qlub+ with your mobile number'), step === 'form' ? /*#__PURE__*/React.createElement("input", {
    value: phone,
    onChange: e => setPhone(e.target.value),
    inputMode: 'tel',
    placeholder: '+971 50 000 0000',
    style: plusInput
  }) : /*#__PURE__*/React.createElement("input", {
    value: otp,
    onChange: e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)),
    inputMode: 'numeric',
    autoFocus: true,
    placeholder: '\u2022\u2022\u2022\u2022',
    style: { ...plusInput, letterSpacing: '0.45em', textAlign: 'center', fontWeight: 700 }
  }), step === 'otp' && /*#__PURE__*/React.createElement("button", {
    onClick: () => { if (window.qlubToast) window.qlubToast('Code resent', 'check'); },
    style: {
      alignSelf: 'flex-start',
      background: 'transparent',
      border: 0,
      color: '#c084fc',
      fontSize: 11.5,
      fontWeight: 700,
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: 0
    }
  }, 'Resend code')), /*#__PURE__*/React.createElement("button", {
    onClick: onPrimary,
    style: {
      position: 'relative',
      width: '100%',
      height: 52,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      color: 'white',
      borderRadius: 999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      fontSize: 14,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      boxShadow: '0 10px 26px rgba(125,0,212,0.5)'
    }
  }, primaryLabel, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 16,
    color: "white",
    strokeWidth: 2.4
  })))), document.getElementById('qlub-phone') || document.body);
}

/* ---------- cart modifiers (structured · nested · priced) ---------- */

/* Reconstruct a line's chosen modifiers (mandatory picks + optional add-ons,
   including nested sub-choices) with their price deltas, from c.sel. Falls back
   to plain pref labels (no price) for lines added without a selection. */
function cartModLines(c) {
  const item = (window.MENU || []).find(m => m.id === c.id);
  const sel = c && c.sel;
  if (!item || !sel || typeof window.optionsFor !== 'function') {
    return (c.prefs || []).map(p => ({
      label: p,
      price: 0,
      qty: 1,
      children: []
    }));
  }
  const {
    mandatory,
    addons
  } = window.optionsFor(item);
  const lines = [];
  (mandatory || []).forEach(g => {
    const cid = sel.picks && sel.picks[g.id];
    if (!cid) return;
    const ch = g.choices.find(x => x.id === cid);
    if (ch) lines.push({
      label: ch.label,
      group: g.label,
      price: ch.delta || 0,
      qty: 1,
      children: []
    });
  });
  const byId = {};
  (addons || []).forEach(g => g.choices.forEach(ch => {
    byId[ch.id] = ch;
  }));
  Object.entries(sel.extras || {}).forEach(([id, e]) => {
    const ch = byId[id];
    if (!ch) return;
    const children = [];
    if (ch.nested && e.sub) {
      const sc = ch.nested.choices.find(x => x.id === e.sub);
      if (sc) children.push({
        label: sc.label,
        price: sc.delta || 0,
        qty: 1,
        children: []
      });
    }
    lines.push({
      label: ch.label,
      price: ch.delta || 0,
      qty: e.qty || 1,
      children
    });
  });
  return lines;
}
function _lineExtra(l) {
  const kids = (l.children || []).reduce((a, k) => a + (k.price || 0) * (k.qty || 1), 0);
  return ((l.price || 0) + kids) * (l.qty || 1);
}
/* Per-single-unit price added by a line's modifiers. */
function modUnitExtra(c) {
  return cartModLines(c).reduce((a, l) => a + _lineExtra(l), 0);
}
const _fmtDelta = n => n > 0 ? `+ ⃃${Number.isInteger(n) ? n : n.toFixed(2)}` : null;
const _cartLinkBtn = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 4,
  border: 0,
  background: 'transparent',
  cursor: 'pointer',
  fontFamily: 'inherit',
  color: 'var(--text-secondary)',
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: '-0.01em',
  padding: 0
};

/* Collapsible, itemised modifier list for a cart line. */
function CartModsBlock({
  c
}) {
  const lines = React.useMemo(() => cartModLines(c), [c]);
  const [open, setOpen] = React.useState(false);
  if (!lines.length) return null;
  const total = lines.reduce((a, l) => a + _lineExtra(l), 0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(o => !o),
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--surface-app)',
      borderRadius: open ? '10px 10px 0 0' : 10,
      padding: '8px 11px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 11.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, lines.length, " ", lines.length === 1 ? 'modifier' : 'modifiers'), total > 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      color: 'var(--text-secondary)',
      fontFeatureSettings: '"tnum"'
    }
  }, _fmtDelta(total)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 13,
    color: "var(--text-tertiary)",
    strokeWidth: 2.2,
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform .18s ease'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      borderRadius: '0 0 10px 10px',
      padding: '1px 11px 8px'
    }
  }, lines.map((l, li) => /*#__PURE__*/React.createElement("div", {
    key: li
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 8,
      padding: '5px 0',
      borderTop: li ? '1px dashed var(--line-200)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 4,
      height: 4,
      borderRadius: 999,
      background: 'var(--accent)',
      flex: 'none',
      alignSelf: 'center'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, l.label, l.qty > 1 && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-tertiary)'
    }
  }, " \xD7 ", l.qty)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11.5,
      fontWeight: 700,
      color: l.price > 0 ? 'var(--text-secondary)' : 'var(--text-tertiary)',
      fontFeatureSettings: '"tnum"',
      flex: 'none'
    }
  }, l.price > 0 ? _fmtDelta(l.price * l.qty) : 'Included')), (l.children || []).map((k, ki) => /*#__PURE__*/React.createElement("div", {
    key: ki,
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 7,
      padding: '3px 0 3px 12px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-tertiary)',
      flex: 'none',
      alignSelf: 'center'
    }
  }, "\u21B3"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontSize: 11.5,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, k.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: k.price > 0 ? 'var(--text-secondary)' : 'var(--text-tertiary)',
      fontFeatureSettings: '"tnum"',
      flex: 'none'
    }
  }, k.price > 0 ? _fmtDelta(k.price * k.qty) : 'Included')))))));
}

/* Per-item note: shows the saved note, an Edit link (opens the dish editor) and
   an Add/Edit Note link with an inline editor. */
function CartItemActions({
  c,
  dispatch
}) {
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(c.note || '');
  React.useEffect(() => {
    setDraft(c.note || '');
  }, [c.note]);
  const save = () => {
    dispatch({
      type: 'setItemNote',
      id: c.id,
      note: draft.trim()
    });
    setEditing(false);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, c.note && !editing && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 5,
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chat",
    size: 11,
    color: "var(--accent)",
    strokeWidth: 2,
    style: {
      marginTop: 2,
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      lineHeight: 1.35,
      letterSpacing: '-0.01em',
      fontStyle: 'italic'
    }
  }, "\u201C", c.note, "\u201D")), editing ? /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      borderRadius: 10,
      padding: 10
    }
  }, /*#__PURE__*/React.createElement("textarea", {
    autoFocus: true,
    value: draft,
    onChange: e => setDraft(e.target.value),
    rows: 2,
    placeholder: "e.g. no coriander, allergy note, extra napkins\u2026",
    style: {
      width: '100%',
      border: 0,
      outline: 0,
      resize: 'none',
      background: 'transparent',
      fontFamily: 'inherit',
      fontSize: 12.5,
      letterSpacing: '-0.01em',
      color: 'var(--text-heading)',
      lineHeight: 1.4
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: save,
    style: {
      height: 30,
      padding: '0 14px',
      border: 0,
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      fontSize: 11.5,
      fontWeight: 700
    }
  }, "Save Note"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setDraft(c.note || '');
      setEditing(false);
    },
    style: {
      height: 30,
      padding: '0 12px',
      border: 0,
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: 'var(--text-secondary)',
      fontSize: 11.5,
      fontWeight: 700
    }
  }, "Cancel"), c.note && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      dispatch({
        type: 'setItemNote',
        id: c.id,
        note: ''
      });
      setDraft('');
      setEditing(false);
    },
    style: {
      marginLeft: 'auto',
      height: 30,
      padding: '0 10px',
      border: 0,
      borderRadius: 999,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: 'var(--status-alert)',
      fontSize: 11.5,
      fontWeight: 700
    }
  }, "Remove"))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'openDish',
      id: c.id,
      edit: true
    }),
    style: _cartLinkBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sliders",
    size: 11,
    color: "var(--text-secondary)",
    strokeWidth: 2
  }), " Edit"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEditing(true),
    style: _cartLinkBtn
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.note ? 'chat' : 'plus',
    size: 11,
    color: "var(--text-secondary)",
    strokeWidth: 2
  }), " ", c.note ? 'Edit Note' : 'Add Note')));
}

/* ---------- Cart ---------- */

function CartScreen({
  state,
  dispatch
}) {
  const subtotal = state.cart.reduce((a, c) => a + c.qty * (c.price + modUnitExtra(c)), 0);
  const gst = subtotal * 0.10;
  const total = subtotal + gst;
  const kcal = state.cart.reduce((a, c) => a + c.qty * c.kcal, 0);
  const dailyPct = Math.round(kcal / 2000 * 100);
  const splitOptions = [{
    id: 'full',
    l: 'Full Bill',
    icon: 'receipt'
  }, {
    id: 'even',
    l: 'Split Evenly',
    icon: 'users'
  }, {
    id: 'items',
    l: 'My Items',
    icon: 'utensils'
  }];
  const [split, setSplit] = React.useState(state.split || 'full');
  const [splitN, setSplitN] = React.useState(state.splitN || 2);
  const [splitOpen, setSplitOpen] = React.useState(false); // simplified: options drop down on "Split It"
  const cartTweaks = React.useContext(window.TweaksCtx) || {};
  const simplified = cartTweaks.menuLayout !== 'classic';
  const [note, setNote] = React.useState(state.note || '');
  const loyaltyOn = useLoyaltyEnabled();
  const __P = window.useQP();
  const {
    plus: plusMember,
    local: localOn
  } = useLoyaltyState(state.plusMember);
  const [redeemDia, setRedeemDia] = React.useState(false);
  const [redeemCoin, setRedeemCoin] = React.useState(false);
  const [redeemOpen, setRedeemOpen] = React.useState(false);
  const plusSaving = plusMember ? subtotal * 0.15 : 0;
  const _afterPlus = total - plusSaving;
  const diaDollarCap = 0;
  const coinDollarCap = Math.floor(REWARD_BALANCE.coins / 100);
  const diaDisc = 0;
  const coinDisc = redeemCoin && localOn && state.harvestJoined ? Math.min(coinDollarCap, Math.floor(_afterPlus - diaDisc)) : 0;
  const finalTotal = Math.max(0, _afterPlus - diaDisc - coinDisc);
  const [joinOpen, setJoinOpen] = React.useState(false);
  const [payUpsellOpen, setPayUpsellOpen] = React.useState(false);
  const [waterAdded, setWaterAdded] = React.useState(state.cart.some(c => c.id === 'b03'));
  const [amountVal, setAmountVal] = React.useState(0);
  const myShare = split === 'even' ? total / splitN : split === 'items' ? total * 0.5 : split === 'amount' ? Math.min(total, amountVal || total) : total;
  React.useEffect(() => {
    setWaterAdded(state.cart.some(c => c.id === 'b03'));
  }, [state.cart]);
  if (state.cart.length === 0) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--surface-app)',
        minHeight: '100%',
        padding: '54px 20px'
      }
    }, /*#__PURE__*/React.createElement(_SheetHeader, {
      title: "Your Order",
      subtitle: "Nothing here yet.",
      onClose: () => dispatch({
        type: 'goto',
        screen: 'menu'
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 80,
        textAlign: 'center',
        color: 'var(--text-secondary)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shoppingBag",
      size: 48,
      color: "var(--text-tertiary)"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        fontSize: 14
      }
    }, "Add a few dishes to get started."), /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'goto',
        screen: 'menu'
      }),
      style: {
        marginTop: 24,
        height: 48,
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'var(--ink-800)',
        color: 'white',
        borderRadius: 999,
        padding: '0 24px',
        fontSize: 14,
        fontWeight: 700
      }
    }, "Browse the Menu")));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 140
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(248,248,251,0.85)',
      backdropFilter: 'blur(20px) saturate(180%)',
      padding: '54px 20px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'menu'
    }),
    style: _iconBtn,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 20,
    color: "var(--ink-700)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em'
    }
  }, "Your Order"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, "Table ", _R.table, " \xB7 ", _R.name)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 20px 0'
    }
  }, state.personalized && (() => {
    const matched = state.cart.filter(c => {
      const it = window.MENU.find(m => m.id === c.id);
      return it && window.Palate.palateBoosted(it);
    }).length;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12,
        display: 'flex',
        alignItems: 'flex-start',
        gap: 6,
        padding: '0 2px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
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
    }, matched > 0 ? `${matched} of ${state.cart.length} picks are in your DNA tonight — a balanced order.` : `A little outside your usual DNA tonight — nice to branch out.`));
  })(), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 16,
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)',
      overflow: 'hidden'
    }
  }, state.cart.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      padding: 14,
      borderBottom: i < state.cart.length - 1 ? '1px solid var(--line-200)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(_DishAccent, {
    color: c.accent,
    label: c.name.charAt(0),
    size: 44,
    img: c.img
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
      lineHeight: 1.2
    }
  }, c.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement(_KcalChip, {
    kcal: c.kcal
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'var(--surface-app)',
      borderRadius: 999,
      padding: 3,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'remove',
      id: c.id
    }),
    style: qtyBtnLight,
    "aria-label": "Remove one"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: c.qty > 1 ? 'minus' : 'x',
    size: 12,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 16,
      textAlign: 'center',
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-heading)'
    }
  }, c.qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'add',
      item: c
    }),
    style: qtyBtnLight,
    "aria-label": "Add one"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 56,
      textAlign: 'right'
    }
  }, /*#__PURE__*/React.createElement(_Money, {
    amount: (c.price + modUnitExtra(c)) * c.qty,
    size: "sm"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 56
    }
  }, /*#__PURE__*/React.createElement(CartModsBlock, {
    c: c
  }), /*#__PURE__*/React.createElement(CartItemActions, {
    c: c,
    dispatch: dispatch
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'menu'
    }),
    style: {
      width: '100%',
      padding: '12px 14px',
      border: 0,
      borderTop: '1px solid var(--line-200)',
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: 'inherit',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      color: 'var(--accent)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 13
  }), " Add More Items")), __P.upsell && /*#__PURE__*/React.createElement(PairCartSuggestion, {
    state: state,
    dispatch: dispatch
  }), __P.upsell ? /*#__PURE__*/React.createElement(CartRecsLane, {
    state: state,
    dispatch: dispatch
  }) : false && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const water = window.MENU.find(m => m.id === 'b03');
      dispatch({
        type: 'add',
        item: water
      });
    },
    style: {
      marginTop: 12,
      width: '100%',
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'white',
      borderRadius: 16,
      padding: '14px 16px',
      display: 'flex',
      gap: 12,
      alignItems: 'center',
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 12,
      background: 'linear-gradient(135deg, #7CA09C 0%, #5B7E7B 100%)',
      display: 'grid',
      placeItems: 'center',
      flex: 'none',
      boxShadow: '0 4px 12px rgba(124,160,156,0.35)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "droplet",
    size: 20,
    color: "white"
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
  }, "Stay Hydrated"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, "Add still water \u2014 750ml, San Pellegrino")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      background: 'var(--accent-soft)',
      color: 'var(--accent)',
      padding: '6px 10px',
      borderRadius: 999,
      fontSize: 11,
      fontWeight: 700
    }
  }, "+ ", /*#__PURE__*/React.createElement(_Money, {
    amount: 6,
    size: "sm",
    color: "var(--accent)"
  }))), !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      borderRadius: 18,
      padding: 16,
      background: 'linear-gradient(180deg, rgba(8,123,54,0.05) 0%, white 60%)',
      boxShadow: 'inset 0 0 0 1px rgba(8,123,54,0.20), 0 2px 18px rgba(0,0,0,0.04)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -10,
      top: -10,
      opacity: 0.06,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(window.qlubAI.Sparkle, {
    size: 84,
    color: "#087B36"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      height: 22,
      padding: '0 9px',
      borderRadius: 999,
      background: 'rgba(8,123,54,0.10)',
      color: '#087B36',
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      boxShadow: 'inset 0 0 0 1px rgba(8,123,54,0.33)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "leaf",
    size: 10,
    color: "#087B36",
    strokeWidth: 2.2
  }), "Balance Check")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      lineHeight: 1.3,
      marginBottom: 12
    }
  }, dailyPct > 80 ? `Hearty pick — you're at ${dailyPct}% of a daily ${'~2,000'} kcal.` : dailyPct < 30 ? `Light night — plenty of room for dessert.` : `Balanced for one sitting — protein-led, lean on greens.`), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(CalorieRing, {
    pct: dailyPct
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontWeight: 600
    }
  }, "Total Calories"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      marginTop: 2
    }
  }, kcal, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 500,
      color: 'var(--text-secondary)'
    }
  }, "kcal")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 2
    }
  }, dailyPct, "% of your daily ~2,000 kcal"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 12,
      padding: '10px 12px',
      background: 'white',
      borderRadius: 10,
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      boxShadow: 'inset 0 0 0 1px var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(Macro, {
    l: "Protein",
    v: Math.round(kcal * 0.20 / 4),
    u: "g",
    tone: "var(--accent)"
  }), /*#__PURE__*/React.createElement(Macro, {
    l: "Carbs",
    v: Math.round(kcal * 0.45 / 4),
    u: "g",
    tone: "var(--status-warn)"
  }), /*#__PURE__*/React.createElement(Macro, {
    l: "Fat",
    v: Math.round(kcal * 0.35 / 9),
    u: "g",
    tone: "var(--status-alert)"
  })), /*#__PURE__*/React.createElement(window.qlubAI.AIInsight, {
    theme: "balance"
  }, "Crudo lands in ~6 min, mains follow at ~16 \u2014 you'll graze, not stack.")), !simplified && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      background: 'white',
      borderRadius: 16,
      padding: 16,
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Special Instructions"), /*#__PURE__*/React.createElement("textarea", {
    value: note,
    onChange: e => {
      setNote(e.target.value);
      dispatch({
        type: 'setNote',
        note: e.target.value
      });
      dispatch({
        type: 'saveNote',
        note: e.target.value
      });
    },
    placeholder: "Allergies, sensitivities, cooking preferences\u2026",
    rows: 2,
    style: {
      marginTop: 8,
      width: '100%',
      border: 0,
      outline: 0,
      resize: 'none',
      fontFamily: 'inherit',
      fontSize: 13,
      letterSpacing: '-0.01em',
      color: 'var(--text-heading)',
      background: 'transparent'
    }
  }), note.trim().length >= 8 && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      paddingTop: 10,
      borderTop: '1px dashed var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement(window.qlubAI.AIInsight, {
    theme: "explain",
    tight: true
  }, "Translated for the kitchen: ", /*#__PURE__*/React.createElement("strong", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontStyle: 'normal'
    }
  }, "\u201C", kitchenRewrite(note), "\u201D")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      background: 'white',
      borderRadius: 16,
      padding: 16,
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      marginBottom: 10
    }
  }, "Order Summary"), loyaltyOn && !plusMember && /*#__PURE__*/React.createElement(LoyaltyEarnBanner, {
    slot: "promo",
    total: subtotal,
    statePlus: state.plusMember,
    state: state,
    onJoin: () => setJoinOpen(true),
    style: {
      marginBottom: 10
    }
  }), loyaltyOn && localOn && state.harvestJoined && (() => {
    const applied = diaDisc + coinDisc;
    const availOff = diaDollarCap + (localOn && state.harvestJoined ? coinDollarCap : 0);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 10,
        borderRadius: 14,
        overflow: 'hidden',
        background: applied > 0 ? 'rgba(20,20,25,0.05)' : 'rgba(20,20,25,0.035)',
        border: '1px solid rgba(20,20,25,0.12)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setRedeemOpen(o => !o),
      "aria-expanded": redeemOpen,
      style: {
        width: '100%',
        textAlign: 'left',
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        padding: 13
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 10,
        flex: 'none',
        display: 'grid',
        placeItems: 'center',
        background: 'linear-gradient(135deg, #b8842b, #e0ad4c)',
        boxShadow: '0 3px 8px rgba(169,118,31,0.28)'
      }
    }, /*#__PURE__*/React.createElement(CoinGlyph, {
      size: 17
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 13,
        fontWeight: 800,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, applied > 0 ? `Redeeming ⃃${applied.toFixed(2)} on this bill` : 'Use your rewards on this bill'), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 11,
        color: 'var(--text-secondary)',
        marginTop: 2,
        letterSpacing: '-0.01em'
      }
    }, applied > 0 ? 'Tap to adjust what you apply' : /*#__PURE__*/React.createElement(React.Fragment, null, "You have ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: COIN_COLOR,
        fontWeight: 700
      }
    }, REWARD_BALANCE.coins, " Harvest Coins"), " \xB7 up to ⃃", availOff, ".00 off"))), /*#__PURE__*/React.createElement(Icon, {
      name: "chevronRight",
      size: 18,
      color: "var(--text-tertiary)",
      style: {
        transition: 'transform 200ms ease',
        transform: redeemOpen ? 'rotate(90deg)' : 'none'
      }
    })), redeemOpen && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '0 13px 4px',
        borderTop: '1px solid rgba(20,20,25,0.10)',
        background: 'rgba(255,255,255,0.5)'
      }
    }, localOn && state.harvestJoined && /*#__PURE__*/React.createElement(RedeemRow, {
      kind: "coin",
      rname: _R.name,
      balance: REWARD_BALANCE.coins,
      dollars: coinDollarCap,
      applied: redeemCoin,
      onToggle: () => setRedeemCoin(v => !v)
    })));
  })(), loyaltyOn && /*#__PURE__*/React.createElement(LoyaltyEarnBanner, {
    slot: "earn",
    total: subtotal,
    statePlus: state.plusMember,
    state: state,
    dispatch: dispatch,
    onJoin: () => setJoinOpen(true),
    style: {
      marginBottom: 12
    }
  }), /*#__PURE__*/React.createElement(Line, {
    label: "Subtotal",
    value: subtotal,
    muted: true
  }), /*#__PURE__*/React.createElement(Line, {
    label: "GST (10%)",
    value: gst,
    muted: true
  }), plusMember && /*#__PURE__*/React.createElement(Line, {
    label: /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--accent)'
      }
    }, "qlub+ savings"),
    value: -plusSaving,
    muted: true
  }), diaDisc > 0 && /*#__PURE__*/React.createElement(Line, {
    label: /*#__PURE__*/React.createElement("span", {
      style: {
        color: DIA_COLOR
      }
    }, "Diamonds applied ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        opacity: 0.7
      }
    }, "(", diaDisc * 100, ")")),
    value: -diaDisc,
    muted: true
  }), coinDisc > 0 && /*#__PURE__*/React.createElement(Line, {
    label: /*#__PURE__*/React.createElement("span", {
      style: {
        color: COIN_COLOR
      }
    }, "Harvest Coins applied ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        opacity: 0.7
      }
    }, "(", coinDisc * 100, ")")),
    value: -coinDisc,
    muted: true
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-200)',
      margin: '10px 0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)'
    }
  }, "Total"), /*#__PURE__*/React.createElement(_Money, {
    amount: finalTotal,
    size: "lg"
  }))), loyaltyOn && /*#__PURE__*/React.createElement(JoinPlusSheet, {
    open: joinOpen,
    state: state,
    dispatch: dispatch,
    subtotal: subtotal,
    onClose: () => setJoinOpen(false)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'none', /* bill splitting removed from the next generation menu */
      marginTop: 12,
      background: 'white',
      borderRadius: 16,
      padding: 16,
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "How Would You Like to Pay?"), simplified ? (() => {
    const isSplit = split !== 'full';
    const splitSub = {
      even: `÷${splitN} · ⃃${(total / splitN).toFixed(2)} each`,
      items: 'Pay for your items',
      amount: `You pay ⃃${Math.min(total, amountVal || total).toFixed(2)}`
    }[split];
    const RadioDot = ({
      on
    }) => /*#__PURE__*/React.createElement("span", {
      style: {
        width: 18,
        height: 18,
        borderRadius: 999,
        flex: 'none',
        border: on ? '5.5px solid var(--ink-800)' : '2px solid var(--line-400)',
        background: 'white',
        transition: 'border 140ms'
      }
    });
    const cardStyle = on => ({
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      textAlign: 'left',
      background: 'white',
      borderRadius: 14,
      padding: '12px 13px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      boxShadow: on ? '0 0 0 1.5px var(--ink-800), 0 6px 18px rgba(0,0,0,0.12)' : 'inset 0 0 0 1px var(--line-200)',
      transition: 'box-shadow 140ms'
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        setSplit('full');
        dispatch({
          type: 'setSplit',
          split: 'full',
          splitN
        });
      },
      role: "radio",
      "aria-checked": !isSplit,
      style: cardStyle(!isSplit)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "receipt",
      size: 17,
      color: !isSplit ? 'var(--ink-800)' : 'var(--text-tertiary)',
      strokeWidth: 2
    }), /*#__PURE__*/React.createElement(RadioDot, {
      on: !isSplit
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, "Full Bill"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        color: 'var(--text-secondary)',
        marginTop: 2
      }
    }, "One payment \xB7 ⃃", total.toFixed(2)))), /*#__PURE__*/React.createElement("button", {
      onClick: () => setSplitOpen(true),
      role: "radio",
      "aria-checked": isSplit,
      style: cardStyle(isSplit)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "users",
      size: 17,
      color: isSplit ? 'var(--ink-800)' : 'var(--text-tertiary)',
      strokeWidth: 2
    }), /*#__PURE__*/React.createElement(RadioDot, {
      on: isSplit
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em'
      }
    }, "Split"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 10.5,
        color: isSplit ? 'var(--accent)' : 'var(--text-secondary)',
        marginTop: 2,
        fontWeight: isSplit ? 600 : 400
      }
    }, isSplit ? splitSub : 'Evenly, items or amount'))));
  })() : /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      padding: 3,
      background: 'var(--surface-app)',
      borderRadius: 12,
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 3
    }
  }, splitOptions.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.id,
    onClick: () => {
      setSplit(o.id);
      dispatch({
        type: 'setSplit',
        split: o.id,
        splitN
      });
    },
    style: {
      height: 60,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: split === o.id ? 'white' : 'transparent',
      color: split === o.id ? 'var(--text-heading)' : 'var(--text-secondary)',
      borderRadius: 10,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      boxShadow: split === o.id ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
      fontSize: 11,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      transition: 'all 140ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: o.icon,
    size: 16,
    color: split === o.id ? 'var(--accent)' : 'var(--text-tertiary)'
  }), o.l))), !simplified && split === 'even' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: '12px 14px',
      background: 'var(--surface-app)',
      borderRadius: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)'
    }
  }, "Split between"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: 'white',
      borderRadius: 999,
      padding: 3
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const n = Math.max(2, splitN - 1);
      setSplitN(n);
      dispatch({
        type: 'setSplit',
        split,
        splitN: n
      });
    },
    style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "minus",
    size: 12,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      minWidth: 20,
      textAlign: 'center',
      fontSize: 13,
      fontWeight: 700
    }
  }, splitN), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      const n = Math.min(8, splitN + 1);
      setSplitN(n);
      dispatch({
        type: 'setSplit',
        split,
        splitN: n
      });
    },
    style: qtyBtnLight
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 12,
    color: "var(--text-strong)",
    strokeWidth: 2.2
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-heading)'
    }
  }, "Your share (\xF7", splitN, ")"), /*#__PURE__*/React.createElement(_Money, {
    amount: total / splitN,
    size: "md"
  }))), !simplified && split === 'items' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      padding: '12px 14px',
      background: 'var(--surface-app)',
      borderRadius: 12,
      fontSize: 12,
      color: 'var(--text-secondary)',
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 12,
    color: "var(--text-tertiary)",
    style: {
      display: 'inline',
      verticalAlign: '-2px',
      marginRight: 4
    }
  }), "You'll pay for the items you select. Diners at your table can pick the rest."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 22,
      zIndex: 40,
      margin: '12px 16px -72px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => (!window.__qp().upsell ? dispatch({ type: 'goto', screen: 'payment' }) : setPayUpsellOpen(true)),
    style: {
      width: '100%',
      height: 56,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      padding: '0 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 12px 32px rgba(0,0,0,0.24)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 14,
    color: "white"
  }), " Pay Now"), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'white',
      color: 'var(--ink-800)',
      borderRadius: 999,
      padding: '8px 14px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(_Money, {
    amount: myShare,
    size: "sm",
    color: "var(--ink-800)"
  }), /*#__PURE__*/React.createElement(Icon, {
    name: "arrowRight",
    size: 14,
    color: "var(--ink-800)",
    strokeWidth: 2.4
  })))), payUpsellOpen && /*#__PURE__*/React.createElement(CompleteOrderSheet, {
    state: state,
    dispatch: dispatch,
    onClose: () => setPayUpsellOpen(false),
    onContinue: () => {
      setPayUpsellOpen(false);
      dispatch({
        type: 'goto',
        screen: 'payment'
      });
    }
  }), simplified && splitOpen && /*#__PURE__*/React.createElement(SplitSheet, {
    split: split,
    splitN: splitN,
    amountVal: amountVal,
    total: total,
    onClose: () => setSplitOpen(false),
    apply: (s, n, a) => {
      setSplit(s);
      setSplitN(n);
      setAmountVal(a);
      dispatch({
        type: 'setSplit',
        split: s,
        splitN: n,
        amount: a
      });
    }
  }));
}

/* ── Simplified cart pieces ────────────────────────────────────────────── */

/* Recommendation lane — items that complement the order (replaces the single
 * water upsell). Excludes anything already in the cart. */
function CartRecsLane(p) {
  const __P = window.useQP();
  return __P.upsell ? React.createElement(CartRecsLaneInner, p) : null;
}
function CartRecsLaneInner({
  state,
  dispatch,
  hideTitle
}) {
  const recs = React.useMemo(() => {
    const pool = ['Drinks', 'Sides', 'Desserts'].flatMap(cat => (window.MENU || []).filter(m => m.cat === cat).slice(0, 2));
    return pool.filter((m, i, a) => a.findIndex(x => x.cat === m.cat) === i).slice(0, 3);
  }, []);
  if (!recs.length) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14
    }
  }, !hideTitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      opacity: 0.55,
      padding: '0 2px',
      marginBottom: 9
    }
  }, "You might also like"), /*#__PURE__*/React.createElement("div", {
    className: "hide-scrollbar",
    style: {
      display: 'flex',
      gap: 10,
      overflowX: 'auto',
      marginLeft: -20,
      marginRight: -20,
      padding: '2px 20px 6px'
    }
  }, recs.map(m => {
    const line = state.cart.find(c => c.id === m.id);
    return /*#__PURE__*/React.createElement("div", {
      key: m.id,
      style: {
        flex: 'none',
        width: 126,
        background: 'white',
        borderRadius: 15,
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 68,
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
    })), !line ? /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        dispatch({
          type: 'add',
          item: m
        });
        if (window.qlubToast) window.qlubToast(`${m.name.split(',')[0]} added`, 'check');
      },
      "aria-label": `Add ${m.name}`,
      style: {
        position: 'absolute',
        top: 42,
        right: 8,
        width: 30,
        height: 30,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'white',
        color: 'var(--ink-800)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 4px 14px rgba(16,12,24,0.18), 0 0 0 1px rgba(16,12,24,0.05)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 14,
      color: "var(--ink-800)",
      strokeWidth: 2.4
    })) : /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 42,
        right: 8,
        height: 30,
        borderRadius: 999,
        background: 'white',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        padding: '0 3px',
        boxShadow: '0 4px 14px rgba(16,12,24,0.18), 0 0 0 1px rgba(16,12,24,0.05)'
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'remove',
        id: m.id
      }),
      "aria-label": `Remove ${m.name}`,
      style: {
        width: 24,
        height: 24,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'transparent',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "minus",
      size: 13,
      color: "var(--ink-800)",
      strokeWidth: 2.4
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        minWidth: 14,
        textAlign: 'center',
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--text-heading)'
      }
    }, line.qty), /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'add',
        item: m
      }),
      "aria-label": `Add ${m.name}`,
      style: {
        width: 24,
        height: 24,
        borderRadius: 999,
        border: 0,
        cursor: 'pointer',
        background: 'transparent',
        display: 'grid',
        placeItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 13,
      color: "var(--ink-800)",
      strokeWidth: 2.4
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '8px 10px 10px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        fontWeight: 700,
        color: 'var(--text-heading)',
        letterSpacing: '-0.02em',
        lineHeight: 1.25,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        minHeight: 28
      }
    }, m.name), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5
      }
    }, /*#__PURE__*/React.createElement(_Money, {
      amount: m.price,
      size: "sm"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9.5,
        color: 'var(--text-tertiary)',
        fontWeight: 500
      }
    }, m.kcal, " kcal"))));
  })));
}

/* Renders sheet overlays at the phone-frame level so their absolute/fixed
 * positioning escapes the transformed `.screen-in` subtree (whose transform
 * would otherwise become the containing block and push the sheet off-screen). */
function sheetPortal(node) {
  const host = typeof document !== 'undefined' && document.getElementById('qlub-phone') || typeof document !== 'undefined' && document.body;
  return host && window.ReactDOM && window.ReactDOM.createPortal ? window.ReactDOM.createPortal(node, host) : node;
}

/* Bottom sheet for choosing how to split the bill. */
/* "Complete your order" upsell drawer shown when the guest taps Pay Now. */
function CompleteOrderSheet({
  state,
  dispatch,
  onClose,
  onContinue
}) {
  return sheetPortal(/*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 90
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes split-scrim { from { opacity: 0; } to { opacity: 1; } }
        @keyframes split-up { from { transform: translateY(100%); } to { transform: none; } }
      `), /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(10,6,20,0.45)',
      animation: 'split-scrim 200ms ease both'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      margin: '0 auto',
      width: '100%',
      maxWidth: 430,
      background: 'var(--surface-app)',
      borderRadius: '24px 24px 0 0',
      padding: '10px 16px calc(18px + env(safe-area-inset-bottom, 0px))',
      boxShadow: '0 -18px 50px rgba(0,0,0,0.25)',
      animation: 'split-up 280ms cubic-bezier(.2,0,0,1) both'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 999,
      background: 'var(--line-400)',
      margin: '2px auto 12px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 10,
      padding: '0 2px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 17,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Complete Your Order"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 2,
      letterSpacing: '-0.01em'
    }
  }, "A little something before you pay?")), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      width: 28,
      height: 28,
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
    size: 14,
    color: "var(--text-secondary)",
    strokeWidth: 2.2
  }))), /*#__PURE__*/React.createElement(CartRecsLane, {
    state: state,
    dispatch: dispatch,
    hideTitle: true
  }), /*#__PURE__*/React.createElement("button", {
    onClick: onContinue,
    style: {
      marginTop: 8,
      width: '100%',
      height: 54,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 15,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: '0 12px 32px rgba(0,0,0,0.22)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 14,
    color: "white"
  }), " Continue to Payment"))));
}
function SplitSheet({
  split,
  splitN,
  amountVal,
  total,
  onClose,
  apply
}) {
  const [sel, setSel] = React.useState(split === 'full' ? 'even' : split);
  const [n, setN] = React.useState(splitN);
  const [amt, setAmt] = React.useState(amountVal || Math.round(total / 2));
  const confirm = () => {
    apply(sel, n, sel === 'amount' ? Math.max(1, Math.min(total, Number(amt) || 0)) : amountVal);
    onClose();
  };
  const share = sel === 'even' ? total / n : sel === 'items' ? total * 0.5 : sel === 'amount' ? Math.max(1, Math.min(total, Number(amt) || 0)) : total;
  const OPTIONS = [{
    id: 'even',
    ic: 'users',
    l: 'Split Evenly',
    s: 'Everyone pays the same'
  }, {
    id: 'items',
    ic: 'utensils',
    l: 'My Items',
    s: 'Pay for what you ordered'
  }, {
    id: 'amount',
    ic: 'wallet',
    l: 'By Amount',
    s: 'Choose exactly what you pay'
  }];
  return sheetPortal(/*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      zIndex: 90
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes split-scrim { from { opacity: 0; } to { opacity: 1; } }
        @keyframes split-up { from { transform: translateY(100%); } to { transform: none; } }
      `), /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'absolute',
      inset: 0,
      background: 'rgba(10,6,20,0.45)',
      animation: 'split-scrim 200ms ease both'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      background: 'var(--surface-app)',
      borderRadius: '24px 24px 0 0',
      padding: '10px 16px calc(20px + env(safe-area-inset-bottom, 0px))',
      boxShadow: '0 -18px 50px rgba(0,0,0,0.25)',
      animation: 'split-up 280ms cubic-bezier(.2,0,0,1) both'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 4,
      borderRadius: 999,
      background: 'var(--line-400)',
      margin: '2px auto 12px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 12,
      padding: '0 2px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Split the bill"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      width: 28,
      height: 28,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'rgba(0,0,0,0.05)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "x",
    size: 14,
    color: "var(--text-secondary)",
    strokeWidth: 2.2
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      padding: '26px 16px 10px',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      borderRadius: 999,
      background: 'rgba(0,0,0,0.05)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 24,
    color: "var(--text-tertiary)",
    strokeWidth: 1.8
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Existing design"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      apply('even', 2, amountVal);
      onClose();
    },
    style: {
      marginTop: 6,
      height: 44,
      padding: '0 22px',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      boxShadow: '0 10px 26px rgba(0,0,0,0.22)'
    }
  }, "Simulate split")))));
}
function Line({
  label,
  value,
  muted
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: muted ? 'var(--text-secondary)' : 'var(--text-heading)',
      fontWeight: muted ? 500 : 600
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: muted ? 600 : 700,
      color: muted ? 'var(--text-strong)' : 'var(--text-heading)',
      fontVariantNumeric: 'tabular-nums'
    }
  }, value < 0 ? '−' : '', "⃃", Math.abs(value).toFixed(2)));
}
function Macro({
  l,
  v,
  u,
  tone
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: 'var(--text-secondary)',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em'
    }
  }, l), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4,
      fontSize: 14,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, v, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      marginLeft: 2
    }
  }, u)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      height: 3,
      borderRadius: 999,
      background: tone,
      opacity: 0.85
    }
  }));
}
function PerkChip({
  icon,
  l
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      borderRadius: 12,
      padding: '10px 6px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 16,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em'
    }
  }, l));
}
function CalorieRing({
  pct
}) {
  const r = 24,
    c = 2 * Math.PI * r;
  const offset = c - Math.min(pct, 100) / 100 * c;
  return /*#__PURE__*/React.createElement("svg", {
    width: "60",
    height: "60",
    viewBox: "0 0 60 60",
    style: {
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "30",
    r: r,
    fill: "none",
    stroke: "var(--line-200)",
    strokeWidth: "6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "30",
    cy: "30",
    r: r,
    fill: "none",
    stroke: "var(--status-warn)",
    strokeWidth: "6",
    strokeDasharray: c,
    strokeDashoffset: offset,
    strokeLinecap: "round",
    transform: "rotate(-90 30 30)",
    style: {
      transition: 'stroke-dashoffset 600ms'
    }
  }), /*#__PURE__*/React.createElement("text", {
    x: "30",
    y: "34",
    textAnchor: "middle",
    fontSize: "13",
    fontWeight: "700",
    fill: "var(--text-heading)",
    letterSpacing: "-0.02em"
  }, pct, "%"));
}
const qtyBtnLight = {
  width: 24,
  height: 24,
  borderRadius: 999,
  border: 0,
  cursor: 'pointer',
  background: 'transparent',
  display: 'grid',
  placeItems: 'center'
};

/* ---------- Payment ---------- */

function PaymentScreen({
  state,
  dispatch
}) {
  const __P = window.useQP();
  const {
    plus: isPlus
  } = useLoyaltyState(state.plusMember);
  const subtotal = state.cart.reduce((a, c) => a + c.qty * c.price, 0);
  const gst = subtotal * 0.10;
  const base = subtotal + gst;
  const myBase = state.split === 'even' ? base / (state.splitN || 2) : state.split === 'amount' ? Math.min(base, state.splitAmount || base) : base;
  const [tip, setTip] = React.useState(() => window.__qp().tipInit.tip);
  const [tipMode, setTipMode] = React.useState(() => window.__qp().tipInit.mode); // 'pct' | 'fixed' | 'round' | 'custom'
  const __tipSig = JSON.stringify([__P.tipMode, __P.tipOptsPct, __P.tipOptsFixed, __P.tipDefault, __P.smartTip]);
  React.useEffect(() => { const i = window.__qp().tipInit; setTip(i.tip); setTipMode(i.mode); }, [__tipSig]);
  const roundAmt = +(Math.floor(myBase + 1e-9) + 1 - myBase).toFixed(2);
  const [customTip, setCustomTip] = React.useState('');
  const customAmt = Math.max(0, parseFloat(customTip) || 0);
  const tipAmount = !__P.tip ? 0 : (tipMode === 'custom' ? customAmt : tipMode === 'fixed' ? tip : tipMode === 'round' ? roundAmt : myBase * (tip / 100));
  const odfActive = __P.fees !== false && !!__P.odf, odfUi = __P.odfRound ? 'switch' : (__P.odfUi || 'banner');
  const [odfSt, setOdfSt] = React.useState(null);
  React.useEffect(() => setOdfSt(null), [JSON.stringify([__P.odf, __P.odfUi, __P.odfDefault, __P.odfRound])]);
  const odfOn = odfActive && (odfSt != null ? odfSt : (odfUi === 'banner' || __P.odfDefault !== false));
  const odfAmt = !odfActive ? 0 : __P.odfRound ? +(Math.floor(myBase + tipAmount + 1e-9) + 1 - (myBase + tipAmount)).toFixed(2) : +(myBase * 0.02).toFixed(2);
  const total = myBase + tipAmount + (odfOn ? odfAmt : 0);
  const earned = Math.round(total * 10);
  const [method, setMethod] = React.useState(() => window.__qp().payMethods ? 'apple' : 'card');
  React.useEffect(() => { if (method === 'gift' && !(__P.gift && __P.giftPay)) setMethod('card'); });
  React.useEffect(() => { if (!__P.payMethods && method !== 'card') setMethod('card'); });
  const [joinOpen, setJoinOpen] = React.useState(false);
  const TIPS = [0, 10, 15, 20];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 140
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'rgba(248,248,251,0.85)',
      backdropFilter: 'blur(20px) saturate(180%)',
      padding: '54px 20px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'cart'
    }),
    style: _iconBtn,
    "aria-label": "Back"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "chevronLeft",
    size: 20,
    color: "var(--ink-700)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em'
    }
  }, "Payment"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1
    }
  }, state.split === 'full' ? 'Full bill' : state.split === 'even' ? `Split ÷ ${state.splitN}` : state.split === 'amount' ? 'By amount' : 'My items', " \xB7 Table ", _R.table)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 10,
      color: 'var(--text-secondary)',
      fontWeight: 600
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 11,
    color: "var(--status-live)"
  }), " Secured by qlub"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'white',
      borderRadius: 18,
      padding: '22px 20px',
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em'
    }
  }, "Amount Due"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 10
    }
  }, /*#__PURE__*/React.createElement(_Money, {
    amount: total.toFixed(2),
    size: "xl"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontSize: 11,
      color: 'var(--text-tertiary)'
    }
  }, __P.tip ? "Incl. 10% GST \xB7 Tip " : "Incl. 10% GST", !__P.tip ? null : tipMode === 'pct' && tip > 0 ? `${tip}% ⃃${tipAmount.toFixed(2)}` : `⃃${tipAmount.toFixed(2)}`), false && /*#__PURE__*/React.createElement("button", {
    onClick: () => setJoinOpen(true),
    style: { width: '100%', marginTop: 14, paddingTop: 12, border: 0, borderTopWidth: 1, borderTopStyle: 'solid', borderTopColor: 'var(--line-200)', background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: 11.5, color: 'var(--text-secondary)', letterSpacing: '-0.01em', textWrap: 'pretty', lineHeight: 1.35 }
  }, "Save ", /*#__PURE__*/React.createElement("span", { style: { color: 'var(--accent)', fontWeight: 700 } }, "⃃", (subtotal * 0.15).toFixed(2)), " on this order with ", /*#__PURE__*/React.createElement(PlusWordmark, { size: 11.5, color: "var(--text-heading)" }), " \xB7 ", /*#__PURE__*/React.createElement("span", { style: { color: 'var(--accent)', fontWeight: 700 } }, "Tap to join"))), __P.tip && /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 12, fontSize: 11, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: -4, paddingLeft: 4 }
  }, "Leave a Tip"), __P.tip && /*#__PURE__*/React.createElement(window.TipTeamCard, {
    myBase: myBase, roundAmt: roundAmt, tip: tip, setTip: setTip, tipMode: tipMode, setTipMode: setTipMode, customTip: customTip, setCustomTip: setCustomTip
  }), window.TableChallengeEntry && __P.quests ? /*#__PURE__*/React.createElement(window.TableChallengeEntry, {
    state: state,
    dispatch: dispatch
  }) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: 8,
      paddingLeft: 4
    }
  }, "Payment Method"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, __P.payMethods && /*#__PURE__*/React.createElement(PayMethod, {
    icon: "apple",
    l: "Apple Pay",
    sub: "Touch ID to confirm \xB7 ending 4242",
    active: method === 'apple',
    onClick: () => setMethod('apple'),
    accent: "#000"
  }), __P.payMethods && /*#__PURE__*/React.createElement(PayMethod, {
    icon: "google",
    l: "Google Pay",
    sub: "Tap to pay",
    active: method === 'google',
    onClick: () => setMethod('google'),
    accent: "#4285F4"
  }), /*#__PURE__*/React.createElement(PayMethod, {
    icon: "creditCard",
    l: "Credit / Debit Card",
    sub: "Visa \xB7 Mastercard \xB7 Amex",
    active: method === 'card',
    onClick: () => setMethod('card'),
    accent: "var(--accent)"
  }), __P.gift && __P.giftPay && /*#__PURE__*/React.createElement(PayMethod, {
    icon: "gift",
    l: "Gift card",
    sub: "Use a qlub gift card balance",
    active: method === 'gift',
    onClick: () => setMethod('gift'),
    accent: "var(--accent)"
  }))), odfActive && /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 12, background: 'white', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 2px 18px rgba(0,0,0,0.04)' }
  }, /*#__PURE__*/React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /*#__PURE__*/React.createElement("div", { style: { fontSize: 13, fontWeight: 600, color: 'var(--text-heading)' } }, __P.odfLabel || (__P.odfRound ? 'Round up the bill' : 'Optional service fee')), /*#__PURE__*/React.createElement("div", { style: { fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 } }, __P.odfTooltip || (__P.odfRound ? 'Rounds your bill up to the nearest whole number' : 'Supports the team. You can remove it.'))), /*#__PURE__*/React.createElement("span", { style: { fontSize: 13, fontWeight: 700, color: odfOn ? 'var(--text-heading)' : 'var(--text-tertiary)' } }, '\u20C3' + odfAmt.toFixed(2)), odfUi === 'banner' ? /*#__PURE__*/React.createElement("button", { onClick: () => setOdfSt(!odfOn), style: { border: 0, background: 'none', cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, fontWeight: 700, color: 'var(--text-heading)', textDecoration: 'underline' } }, odfOn ? 'Remove' : 'Add back') : /*#__PURE__*/React.createElement("button", { onClick: () => setOdfSt(!odfOn), 'aria-label': 'Optional fee', style: odfUi === 'checkbox' ? { width: 22, height: 22, borderRadius: 7, border: '1.5px solid ' + (odfOn ? 'var(--ink-800)' : 'var(--line-400)'), background: odfOn ? 'var(--ink-800)' : 'white', color: 'white', cursor: 'pointer', padding: 0, fontSize: 12, fontWeight: 700 } : { position: 'relative', width: 38, height: 22, borderRadius: 11, border: 0, background: odfOn ? 'var(--ink-800)' : '#D9D7DF', cursor: 'pointer', padding: 0 } }, odfUi === 'checkbox' ? (odfOn ? '\u2713' : '') : /*#__PURE__*/React.createElement("span", { style: { position: 'absolute', top: 2, left: odfOn ? 18 : 2, width: 18, height: 18, borderRadius: 999, background: 'white', transition: 'left .2s' } }))), __P.ksa && /*#__PURE__*/React.createElement("div", {
    style: { marginTop: 12, background: 'rgba(14,159,87,0.07)', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, fontWeight: 600, color: '#0B8F4D', letterSpacing: '-0.01em' }
  }, /*#__PURE__*/React.createElement("span", { style: { width: 16, height: 16, borderRadius: 999, flex: 'none', background: 'linear-gradient(150deg,#3FD38B,#0B8F4D)' } }), "You'll earn \u20C3", (total * 0.05).toFixed(2), " cashback on this payment"), __P.partner && /*#__PURE__*/React.createElement("button", {
    onClick: () => { if (window.qlubToast) window.qlubToast('Link your Skywards Everyday number to earn Miles', 'sparkles'); },
    style: { marginTop: 12, width: '100%', textAlign: 'left', border: 0, cursor: 'pointer', fontFamily: 'inherit', background: 'white', borderRadius: 14, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 2px 18px rgba(0,0,0,0.04)' }
  }, /*#__PURE__*/React.createElement("div", { style: { width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(134deg,#D8142F,#96081E)', display: 'grid', placeItems: 'center' } }, /*#__PURE__*/React.createElement(Icon, { name: "sparkles", size: 17, color: "white" })), /*#__PURE__*/React.createElement("div", { style: { flex: 1 } }, /*#__PURE__*/React.createElement("div", { style: { fontSize: 13, fontWeight: 700, color: 'var(--text-heading)', letterSpacing: '-0.02em' } }, "Earn partner points"), /*#__PURE__*/React.createElement("div", { style: { fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 } }, "Link your loyalty account"))), /*#__PURE__*/React.createElement(LoyaltyEarnBanner, {
    slot: "earn",
    total: total,
    statePlus: state.plusMember,
    state: state,
    dispatch: dispatch,
    onJoin: () => setJoinOpen(true),
    style: {
      marginTop: 12
    }
  }), /*#__PURE__*/React.createElement(JoinPlusSheet, {
    open: joinOpen,
    state: state,
    dispatch: dispatch,
    subtotal: subtotal,
    onClose: () => setJoinOpen(false)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      bottom: 22,
      zIndex: 40,
      margin: '12px 16px -72px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      dispatch({
        type: 'goto',
        screen: 'processing'
      });
      setTimeout(() => dispatch({
        type: 'complete',
        orderId: 'HK-' + Math.floor(1000 + Math.random() * 9000),
        total,
        earned
      }), 2400);
    },
    style: {
      width: '100%',
      height: 60,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--ink-800)',
      color: 'white',
      borderRadius: 999,
      padding: '0 14px 0 20px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: '0 12px 32px rgba(0,0,0,0.28)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: method === 'apple' ? 'apple' : method === 'google' ? 'google' : 'lock',
    size: 18,
    color: "white"
  }), /*#__PURE__*/React.createElement("span", {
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
  }, "Confirm Payment"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: 0.6,
      marginTop: 1
    }
  }, method === 'apple' ? 'Apple Pay · Touch ID' : method === 'google' ? 'Google Pay' : method === 'gift' ? 'Gift card' : 'Card · 3D Secure')), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'white',
      color: 'var(--ink-800)',
      borderRadius: 999,
      padding: '10px 16px',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 14,
      fontWeight: 700
    }
  }, /*#__PURE__*/React.createElement(_Money, {
    amount: total.toFixed(2),
    size: "sm",
    color: "var(--ink-800)"
  })))));
}
function PayMethod({
  icon,
  l,
  sub,
  active,
  onClick,
  accent
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      width: '100%',
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'white',
      borderRadius: 14,
      padding: '14px 16px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      boxShadow: active ? '0 4px 18px rgba(0,0,0,0.10)' : '0 2px 18px rgba(0,0,0,0.04)',
      outline: active ? '2px solid var(--ink-800)' : '2px solid transparent',
      outlineOffset: -2,
      transition: 'all 140ms'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: accent === '#000' || accent === 'var(--accent)' ? accent : 'white',
      border: accent === '#4285F4' ? '1px solid var(--line-200)' : 'none',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 18,
    color: icon === 'google' ? '#4285F4' : 'white'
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
      marginTop: 2
    }
  }, sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 22,
      height: 22,
      borderRadius: 999,
      background: active ? 'var(--ink-800)' : 'transparent',
      border: active ? 'none' : '1.5px solid var(--line-400)',
      display: 'grid',
      placeItems: 'center'
    }
  }, active && /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 12,
    color: "white",
    strokeWidth: 2.6
  })));
}

/* ---------- Processing ---------- */

function ProcessingScreen({
  state
}) {
  const STEPS = ['Securing connection', 'Authorizing payment', 'Confirming with your bank'];
  const [step, setStep] = React.useState(0);
  const [done, setDone] = React.useState(false);
  React.useEffect(() => {
    const id = setInterval(() => setStep(s => Math.min(s + 1, STEPS.length - 1)), 600);
    const d = setTimeout(() => setDone(true), 1950);
    return () => {
      clearInterval(id);
      clearTimeout(d);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      overflow: 'hidden',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 40,
      background: 'radial-gradient(150% 120% at 50% -10%, #2a1250 0%, #170b30 44%, #0a0517 100%)'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
        @keyframes proc-drift-a { 0%,100%{transform:translate(-8%,-6%) scale(1)} 50%{transform:translate(14%,12%) scale(1.28)} }
        @keyframes proc-drift-b { 0%,100%{transform:translate(10%,10%) scale(1.12)} 50%{transform:translate(-14%,-8%) scale(0.96)} }
        @keyframes proc-halo    { 0%{transform:scale(0.62);opacity:0.75} 100%{transform:scale(2);opacity:0} }
        @keyframes proc-fade    { from{opacity:0;transform:translateY(5px)} to{opacity:1;transform:none} }
        @keyframes proc-core-breathe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
        .proc-aurora{ position:absolute; width:440px; height:440px; border-radius:50%; filter:blur(72px); pointer-events:none; }
        .proc-aurora-a{ background:radial-gradient(circle, rgba(155,48,230,0.85), transparent 62%); top:-140px; left:-130px; animation:proc-drift-a 9s ease-in-out infinite; }
        .proc-aurora-b{ background:radial-gradient(circle, rgba(79,43,214,0.8), transparent 62%); bottom:-150px; right:-130px; animation:proc-drift-b 11s ease-in-out infinite; }
        .proc-ring{ position:absolute; width:138px; height:138px; border-radius:50%;
          background:conic-gradient(from 0deg, transparent 0deg, rgba(155,48,230,0.12) 130deg, var(--accent) 300deg, #e2b8ff 360deg);
          -webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3.5px));
                  mask:radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3.5px));
          animation:qlub-spin 1.15s linear infinite; }
        .proc-halo{ position:absolute; width:104px; height:104px; border-radius:50%; border:1px solid rgba(180,120,255,0.55); animation:proc-halo 2.4s ease-out infinite; }
        .proc-halo-2{ animation-delay:1.2s; }
        .proc-core{ position:relative; z-index:2; width:92px; height:92px; border-radius:50%;
          background:linear-gradient(150deg, rgba(255,255,255,0.16), rgba(255,255,255,0.03));
          border:1px solid rgba(255,255,255,0.16); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px);
          display:grid; place-items:center; box-shadow:0 12px 44px rgba(125,0,212,0.45);
          animation:proc-core-breathe 2.6s ease-in-out infinite; }
        .proc-status{ animation:proc-fade 360ms ease both; }
        @keyframes proc-ring-in { 0%{transform:scale(0.72) rotate(-40deg);opacity:0} 100%{transform:scale(1) rotate(0);opacity:1} }
        .proc-ring-done{ position:absolute; width:138px; height:138px; border-radius:50%; border:3px solid var(--accent); box-shadow:0 0 26px rgba(155,48,230,0.55); animation:proc-ring-in 460ms cubic-bezier(.2,.7,.3,1.3) both; }
        @keyframes proc-core-pop { 0%{transform:scale(0.86)} 60%{transform:scale(1.09)} 100%{transform:scale(1)} }
        .proc-core-done{ animation:proc-core-pop 460ms cubic-bezier(.2,.7,.3,1.3) both !important; }
        @media (prefers-reduced-motion: reduce){
          .proc-aurora-a,.proc-aurora-b,.proc-ring,.proc-ring-done,.proc-halo,.proc-core,.proc-core-done,.proc-status{ animation:none; }
        }
      `), /*#__PURE__*/React.createElement("div", {
    className: "proc-aurora proc-aurora-a"
  }), /*#__PURE__*/React.createElement("div", {
    className: "proc-aurora proc-aurora-b"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 150,
      height: 150,
      display: 'grid',
      placeItems: 'center',
      marginBottom: 30
    }
  }, !done && /*#__PURE__*/React.createElement("span", {
    className: "proc-halo"
  }), !done && /*#__PURE__*/React.createElement("span", {
    className: "proc-halo proc-halo-2"
  }), done ? /*#__PURE__*/React.createElement("div", {
    className: "proc-ring-done"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "proc-ring"
  }), /*#__PURE__*/React.createElement("div", {
    className: done ? 'proc-core proc-core-done' : 'proc-core',
    style: done ? {
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      border: 'none',
      boxShadow: '0 14px 46px rgba(125,0,212,0.6)'
    } : undefined
  }, done ? /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 36,
    color: "white",
    strokeWidth: 2.6
  }) : /*#__PURE__*/React.createElement(Icon, {
    name: "lock",
    size: 30,
    color: "white"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      fontSize: 19,
      fontWeight: 700,
      letterSpacing: '-0.03em'
    }
  }, done ? 'Payment Confirmed' : 'Processing Payment'), /*#__PURE__*/React.createElement("div", {
    key: done ? 'done' : step,
    className: "proc-status",
    style: {
      position: 'relative',
      marginTop: 8,
      fontSize: 12.5,
      color: 'rgba(255,255,255,0.6)',
      minHeight: 18
    }
  }, done ? 'Bon appétit — enjoy your meal' : STEPS[step]), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      marginTop: 22,
      display: 'flex',
      gap: 6
    }
  }, STEPS.map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 6,
      height: 6,
      borderRadius: 999,
      background: done || i <= step ? 'var(--accent)' : 'rgba(255,255,255,0.18)',
      transition: 'background 320ms ease'
    }
  }))));
}

/* ---------- Order details (compact, expandable) — shown on Success ---------- */
function OrderDetails({
  state
}) {
  const [open, setOpen] = React.useState(false);
  const o = state.order;
  const cart = state.cart || [];
  if (!o) return null;
  const lineTotal = c => (c.price + modUnitExtra(c)) * c.qty;
  const subtotal = cart.reduce((a, c) => a + lineTotal(c), 0);
  const gst = subtotal * 0.10;
  const diff = o.total - subtotal - gst; // + = tip; - = split/discount adjustment
  const tip = diff > 0.005 ? diff : 0;
  const adjustment = diff < -0.005 ? diff : 0;
  const count = cart.reduce((a, c) => a + c.qty, 0);
  const fx = n => `⃃${n.toFixed(2)}`;
  const SumRow = ({
    l,
    v,
    strong
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '3px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: strong ? 13 : 12,
      fontWeight: strong ? 700 : 500,
      color: strong ? 'var(--text-heading)' : 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, l), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: strong ? 13 : 12,
      fontWeight: strong ? 700 : 600,
      color: strong ? 'var(--text-heading)' : 'var(--text-secondary)',
      letterSpacing: '-0.02em'
    }
  }, v));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 14,
      background: 'white',
      borderRadius: 16,
      boxShadow: '0 2px 18px rgba(0,0,0,0.05)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(v => !v),
    "aria-expanded": open,
    style: {
      width: '100%',
      textAlign: 'left',
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '13px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 9,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      background: 'var(--surface-app)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "receipt",
    size: 16,
    color: "var(--text-secondary)",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Order details"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-secondary)',
      marginTop: 1,
      letterSpacing: '-0.01em'
    }
  }, count, " item", count !== 1 ? 's' : '', " \xB7 #", o.orderId)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, fx(o.total)), /*#__PURE__*/React.createElement(Icon, {
    name: "chevronDown",
    size: 16,
    color: "var(--text-tertiary)",
    style: {
      transform: open ? 'rotate(180deg)' : 'none',
      transition: 'transform 200ms'
    }
  })), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 16px 14px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-200)',
      marginBottom: 8
    }
  }), cart.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.id,
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 9,
      padding: '4px 0'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: 'var(--text-secondary)',
      minWidth: 20,
      flex: 'none'
    }
  }, c.qty, "\xD7"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 0,
      fontSize: 12.5,
      color: 'var(--text-heading)',
      letterSpacing: '-0.01em',
      lineHeight: 1.3
    }
  }, c.name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 600,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em',
      flex: 'none'
    }
  }, fx(lineTotal(c))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-200)',
      margin: '9px 0'
    }
  }), /*#__PURE__*/React.createElement(SumRow, {
    l: "Subtotal",
    v: fx(subtotal)
  }), /*#__PURE__*/React.createElement(SumRow, {
    l: "GST (10%)",
    v: fx(gst)
  }), tip > 0 && /*#__PURE__*/React.createElement(SumRow, {
    l: "Tip",
    v: fx(tip)
  }), adjustment < 0 && /*#__PURE__*/React.createElement(SumRow, {
    l: "Split / adjustment",
    v: `\u2212${fx(-adjustment)}`
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--line-200)',
      margin: '8px 0'
    }
  }), /*#__PURE__*/React.createElement(SumRow, {
    l: "Total paid",
    v: fx(o.total),
    strong: true
  })));
}

/* ---------- Order timeline: Verifying → Bank → Kitchen → Complete ----------
 * Overrides the single-state window.KitchenAnimation (kitchen-anim.compiled.js).
 * Self-advances through four macro states, each with its own on-brand SVG
 * animation in the same visual language as the kitchen scene. */
function OrderTimeline() {
  const PHASES = [{
    key: 'verify',
    title: 'Verifying',
    sub: 'Checking your order',
    dot: 'var(--accent)',
    dur: 2200
  }, {
    key: 'bank',
    title: 'Confirming with the bank',
    sub: 'Authorising payment',
    dot: 'var(--accent)',
    dur: 2600
  }, {
    key: 'kitchen',
    title: 'Now in the kitchen',
    sub: 'Ready in ~12 min',
    dot: 'var(--status-live)',
    dur: 3600
  }, {
    key: 'done',
    title: 'Order complete',
    sub: 'Enjoy your meal',
    dot: 'var(--status-live)',
    dur: 0
  }];
  const STEP_LABELS = ['Verify', 'Bank', 'Kitchen', 'Done'];
  const [phase, setPhase] = React.useState(0);
  const [runId, setRunId] = React.useState(0);
  React.useEffect(() => {
    const h = () => { setPhase(0); setRunId(n => n + 1); };
    window.addEventListener('qlub-replay-anim', h);
    return () => window.removeEventListener('qlub-replay-anim', h);
  }, []);
  React.useEffect(() => {
    if (phase >= PHASES.length - 1) return;
    const t = setTimeout(() => setPhase(p => p + 1), PHASES[phase].dur);
    return () => clearTimeout(t);
  }, [phase]);
  const p = PHASES[phase];
  const Scene = [VerifyScene, BankScene, KitchenScene, CompleteScene][phase];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12,
      borderRadius: 18,
      overflow: 'hidden',
      background: 'linear-gradient(165deg, #ffffff 0%, #faf7ff 100%)',
      boxShadow: '0 2px 18px rgba(0,0,0,0.06)',
      border: '1px solid var(--line-200)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 16px 4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "pulse-dot",
    style: {
      width: 7,
      height: 7,
      borderRadius: 999,
      background: p.dot
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, p.title)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, p.sub)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 10px 2px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    key: p.key + '-' + runId,
    className: "kx-scene-in"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 128",
    width: "100%",
    style: {
      display: 'block',
      overflow: 'visible'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Scene, null)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '2px 16px 16px',
      display: 'flex',
      alignItems: 'center'
    }
  }, STEP_LABELS.map((l, i) => {
    const done = i < phase,
      active = i === phase;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 5,
        flex: 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 16,
        height: 16,
        borderRadius: 999,
        display: 'grid',
        placeItems: 'center',
        transition: 'background 300ms, box-shadow 300ms',
        background: done ? 'var(--status-live)' : active ? 'var(--accent)' : 'var(--line-300)',
        boxShadow: active ? '0 0 0 4px var(--accent-soft)' : 'none'
      }
    }, done ? /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 9,
      color: "white",
      strokeWidth: 3.2
    }) : active ? /*#__PURE__*/React.createElement("span", {
      className: "pulse-dot",
      style: {
        width: 5,
        height: 5,
        borderRadius: 999,
        background: '#fff'
      }
    }) : null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontWeight: active ? 700 : 600,
        color: active ? 'var(--accent)' : done ? 'var(--text-secondary)' : 'var(--text-tertiary)',
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap'
      }
    }, l)), i < STEP_LABELS.length - 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 2,
        borderRadius: 2,
        marginBottom: 16,
        transition: 'background 300ms',
        background: i < phase ? 'var(--status-live)' : 'var(--line-300)'
      }
    }));
  })));
}

/* Scene 1 — Verifying: pages feed continuously through a scanner. Each sheet
 * enters plain from the top, passes behind the scanner bar, and comes out the
 * bottom "read" in purple. Two sheets offset by half a cycle = endless loop. */
const DOC_ROWS = [[136, 12, 44, 5, 2.5], [136, 24, 56, 3.5, 2], [136, 32, 48, 3.5, 2], [136, 40, 52, 3.5, 2], [136, 48, 30, 3.5, 2]];
function ScanSheet({ purple }) {
  return /*#__PURE__*/React.createElement("g", null,
    /*#__PURE__*/React.createElement("rect", { x: "126", y: "40", width: "68", height: "60", rx: "6", fill: "#fff", stroke: purple ? '#d9bdf0' : '#e3e0ee', strokeWidth: "1.5" }),
    /*#__PURE__*/React.createElement("g", { transform: "translate(-10,44)" },
      DOC_ROWS.map(([x, y, w, h, r], i) => /*#__PURE__*/React.createElement("rect", {
        key: i, x: x, y: y, width: w, height: h, rx: r,
        fill: purple ? '#7D00D4' : i === 0 ? '#e7e2f2' : '#efeaf8',
        opacity: purple ? (i === 0 ? 0.85 : 0.4) : 1
      })),
      purple && /*#__PURE__*/React.createElement("path", { d: "M170 46 l3.4 3.6 6.6 -8", stroke: "#7D00D4", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })));
}
function VerifyScene() {
  const sheets = [0, -1.4, -2.8];
  return /*#__PURE__*/React.createElement("g", null,
    /*#__PURE__*/React.createElement("ellipse", { cx: "160", cy: "122", rx: "58", ry: "4", fill: "rgba(43,39,51,0.05)" }),
    /*#__PURE__*/React.createElement("g", { clipPath: "url(#kxSceneClip)" },
      sheets.map(d => /*#__PURE__*/React.createElement("g", { key: 'a' + d, className: "kx-feed", style: { animationDelay: d + 's' } }, /*#__PURE__*/React.createElement(ScanSheet, null))),
      /*#__PURE__*/React.createElement("g", { mask: "url(#kxBelowSlot)" },
        sheets.map(d => /*#__PURE__*/React.createElement("g", { key: 'b' + d, className: "kx-feed", style: { animationDelay: d + 's' } }, /*#__PURE__*/React.createElement(ScanSheet, { purple: true }))))),
    /*#__PURE__*/React.createElement("g", null,
      /*#__PURE__*/React.createElement("rect", { x: "96", y: "55", width: "128", height: "20", rx: "10", fill: "#2b2733" }),
      /*#__PURE__*/React.createElement("rect", { x: "104", y: "63", width: "112", height: "4", rx: "2", fill: "#7D00D4", opacity: "0.35" }),
      /*#__PURE__*/React.createElement("rect", { className: "kx-spill", x: "104", y: "63", width: "112", height: "4", rx: "2", fill: "#a855f7" }),
      /*#__PURE__*/React.createElement("circle", { cx: "212", cy: "65", r: "2.4", fill: "#7D00D4", className: "kx-spill" })),
    /*#__PURE__*/React.createElement("rect", { x: "100", y: "75", width: "120", height: "16", fill: "url(#kxSpillGrad)", opacity: "0.55" }),
    [0, 0.45, 0.9].map((d, i) => /*#__PURE__*/React.createElement("path", {
      key: i, className: "kx-spark",
      style: { animationDelay: d + 's', transformOrigin: 236 + i * 7 + 'px 62px' },
      d: 'M' + (236 + i * 7) + ' 58 l1.5 3.4 3.4 1.5 -3.4 1.5 -1.5 3.4 -1.5 -3.4 -3.4 -1.5 3.4 -1.5 z',
      fill: "#7D00D4"
    })),
    /*#__PURE__*/React.createElement("defs", null,
      /*#__PURE__*/React.createElement("clipPath", { id: "kxSceneClip" }, /*#__PURE__*/React.createElement("rect", { x: "0", y: "0", width: "320", height: "118" })),
      /*#__PURE__*/React.createElement("mask", { id: "kxBelowSlot", maskUnits: "userSpaceOnUse", x: "0", y: "0", width: "320", height: "130" },
        /*#__PURE__*/React.createElement("rect", { x: "0", y: "68", width: "320", height: "62", fill: "#fff" })),
      /*#__PURE__*/React.createElement("linearGradient", { id: "kxSpillGrad", x1: "0", y1: "0", x2: "0", y2: "1" },
        /*#__PURE__*/React.createElement("stop", { offset: "0", stopColor: "#7D00D4", stopOpacity: "0.3" }),
        /*#__PURE__*/React.createElement("stop", { offset: "1", stopColor: "#7D00D4", stopOpacity: "0" }))));
}

/* Scene 2 — Confirming with the bank: card on the left, bank on the right, a
 * payment token travelling across, then an approval spark. */
function BankScene() {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
    cx: "72",
    cy: "114",
    rx: "34",
    ry: "3.6",
    fill: "rgba(43,39,51,0.05)"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "244",
    cy: "114",
    rx: "40",
    ry: "4",
    fill: "rgba(43,39,51,0.05)"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-tap",
    style: {
      transformOrigin: '72px 66px'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "34",
    y: "46",
    width: "76",
    height: "48",
    rx: "8",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "34",
    y: "46",
    width: "76",
    height: "48",
    rx: "8",
    fill: "url(#kxCardGrad)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "44",
    y: "58",
    width: "16",
    height: "12",
    rx: "2.5",
    fill: "#e9c589"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "44",
    y: "80",
    width: "40",
    height: "4",
    rx: "2",
    fill: "rgba(255,255,255,0.55)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "98",
    cy: "84",
    r: "6",
    fill: "#7D00D4",
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "93",
    cy: "84",
    r: "6",
    fill: "#a855f7",
    opacity: "0.8"
  })), /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M212 52 l32 -16 32 16 z",
    fill: "#efeaf8",
    stroke: "#e3e0ee",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "214",
    y: "52",
    width: "60",
    height: "6",
    rx: "2",
    fill: "#e3dbf3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "218",
    y: "58",
    width: "6",
    height: "36",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "231",
    y: "58",
    width: "6",
    height: "36",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "244",
    y: "58",
    width: "6",
    height: "36",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "257",
    y: "58",
    width: "6",
    height: "36",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.3"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "212",
    y: "94",
    width: "64",
    height: "7",
    rx: "2.5",
    fill: "#efeaf8",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "244",
    cy: "45",
    r: "2.4",
    fill: "#7D00D4"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-pop",
    style: {
      transformOrigin: '244px 30px'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "244",
    cy: "30",
    r: "9",
    fill: "var(--status-live)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M240 30 l2.6 2.8 5.2 -5.4",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), /*#__PURE__*/React.createElement("g", {
    className: "kx-travel"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "120",
    cy: "70",
    r: "9",
    fill: "#7D00D4"
  }), /*#__PURE__*/React.createElement("text", {
    x: "120",
    y: "74",
    textAnchor: "middle",
    fontSize: "10",
    fontWeight: "700",
    fill: "#fff",
    fontFamily: "var(--font-sans)"
  }, "\xA3")));
}

/* Scene 3 — Now in the kitchen: chef stirs a steaming pot, a server carries the
 * plate across, the diner is served. (Ported from the original kitchen scene.) */
function KitchenScene() {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
    cx: "44",
    cy: "114",
    rx: "22",
    ry: "3.4",
    fill: "rgba(43,39,51,0.06)"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "252",
    cy: "114",
    rx: "28",
    ry: "3.8",
    fill: "rgba(43,39,51,0.06)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "94",
    width: "122",
    height: "16",
    rx: "5",
    fill: "#efeaf8"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "94",
    width: "122",
    height: "4",
    rx: "2",
    fill: "#e3dbf3"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '0s'
    },
    d: "M59 90 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.32)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '0.8s'
    },
    d: "M68 90 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.24)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '1.5s'
    },
    d: "M77 90 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.18)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "68",
    cy: "90",
    rx: "17",
    ry: "4.2",
    fill: "#3a3442"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "51",
    y: "90",
    width: "34",
    height: "13",
    rx: "5",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "46",
    y: "93",
    width: "6",
    height: "4",
    rx: "2",
    fill: "#3a3442"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "84",
    y: "93",
    width: "6",
    height: "4",
    rx: "2",
    fill: "#3a3442"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-bob"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "30",
    y: "64",
    width: "28",
    height: "44",
    rx: "12",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "44",
    cy: "78",
    r: "1.5",
    fill: "#dcd8ea"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "44",
    cy: "86",
    r: "1.5",
    fill: "#dcd8ea"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "44",
    cy: "55",
    r: "9.5",
    fill: "#E8B894"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "41",
    cy: "55",
    r: "1.1",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "47",
    cy: "55",
    r: "1.1",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "35",
    y: "43",
    width: "18",
    height: "7",
    rx: "2",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "39",
    cy: "41",
    r: "5",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "44",
    cy: "38",
    r: "6",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "49",
    cy: "41",
    r: "5",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  })), /*#__PURE__*/React.createElement("g", {
    className: "kx-stir",
    style: {
      transformOrigin: '52px 73px'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "50",
    y: "70",
    width: "21",
    height: "6.5",
    rx: "3.2",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "70",
    cy: "73",
    r: "3.6",
    fill: "#E8B894"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "68",
    y: "62",
    width: "2.4",
    height: "13",
    rx: "1.2",
    fill: "#b9974f",
    transform: "rotate(14 69 69)"
  })), Array.from({
    length: 7
  }).map((_, i) => /*#__PURE__*/React.createElement("circle", {
    key: i,
    cx: 106 + i * 15,
    cy: "72",
    r: "1.6",
    fill: "#d7d9e4"
  })), /*#__PURE__*/React.createElement("g", {
    className: "kx-serve"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "98",
    cy: "114",
    rx: "13",
    ry: "3",
    fill: "rgba(43,39,51,0.05)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "87",
    y: "68",
    width: "22",
    height: "40",
    rx: "10",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M89 80 h18 v18 a9 9 0 0 1 -18 0 z",
    fill: "#7D00D4",
    opacity: "0.95"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "94",
    y: "72",
    width: "8",
    height: "10",
    rx: "2",
    fill: "#7D00D4",
    opacity: "0.95"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "98",
    cy: "58",
    r: "9",
    fill: "#E8B894"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M89 57 a9 9 0 0 1 18 0 q-9 -7 -18 0 z",
    fill: "#36303E"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "95",
    cy: "58",
    r: "1.05",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "101",
    cy: "58",
    r: "1.05",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "105",
    y: "72",
    width: "12",
    height: "5.5",
    rx: "2.7",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-trayhop",
    style: {
      transformOrigin: '120px 70px'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "109",
    y: "70",
    width: "24",
    height: "3.4",
    rx: "1.7",
    fill: "#C9CCD8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M111 70 a10 8 0 0 1 20 0 z",
    fill: "#D7DAE4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M111 70 a10 8 0 0 1 20 0",
    fill: "none",
    stroke: "#EDEFF5",
    strokeWidth: "1.4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "121",
    cy: "60.5",
    r: "1.8",
    fill: "#EDEFF5"
  }))), /*#__PURE__*/React.createElement("rect", {
    x: "250",
    y: "92",
    width: "4",
    height: "18",
    rx: "2",
    fill: "#cfc9dd"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "252",
    cy: "92",
    rx: "23",
    ry: "5.6",
    fill: "#E7E1F2"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "252",
    cy: "90.5",
    rx: "23",
    ry: "5",
    fill: "#efeaf8"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "252",
    cy: "89",
    rx: "9",
    ry: "2.6",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-bob",
    style: {
      animationDelay: '0.6s'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "264",
    y: "64",
    width: "26",
    height: "42",
    rx: "12",
    fill: "#2b2733"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "277",
    cy: "55",
    r: "9.5",
    fill: "#E8B894"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M267 55 a10 10 0 0 1 20 0 q-10 -7 -20 0 z",
    fill: "#36303E"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "274",
    cy: "55",
    r: "1.1",
    fill: "#fff",
    opacity: "0.9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "280",
    cy: "55",
    r: "1.1",
    fill: "#fff",
    opacity: "0.9"
  })), /*#__PURE__*/React.createElement("g", {
    className: "kx-pop",
    style: {
      transformOrigin: '250px 66px'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M250 56 l2.2 5.4 5.4 2.2 -5.4 2.2 -2.2 5.4 -2.2 -5.4 -5.4 -2.2 5.4 -2.2 z",
    fill: "#7D00D4"
  })));
}

/* Scene 4 — Order complete: the diner enjoys a steaming plated dish with a
 * celebratory check + sparkles. */
function CompleteScene() {
  return /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("ellipse", {
    cx: "160",
    cy: "116",
    rx: "66",
    ry: "4.2",
    fill: "rgba(43,39,51,0.05)"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '0s'
    },
    d: "M150 78 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.30)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '0.7s'
    },
    d: "M162 78 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.22)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-steam",
    style: {
      animationDelay: '1.4s'
    },
    d: "M174 78 q-4 -7 0 -13 q4 -6 0 -12",
    fill: "none",
    stroke: "rgba(125,0,212,0.16)",
    strokeWidth: "2.4",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "160",
    cy: "98",
    rx: "52",
    ry: "11",
    fill: "#E7E1F2"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "160",
    cy: "95.5",
    rx: "52",
    ry: "10",
    fill: "#efeaf8"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "160",
    cy: "93",
    rx: "34",
    ry: "6.4",
    fill: "#fff",
    stroke: "#e3e0ee",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("ellipse", {
    cx: "160",
    cy: "91.5",
    rx: "20",
    ry: "4",
    fill: "#E8B894"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "152",
    cy: "90",
    r: "3",
    fill: "#7D00D4",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "166",
    cy: "91",
    r: "2.4",
    fill: "#087B36",
    opacity: "0.55"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "172",
    cy: "89.5",
    r: "2",
    fill: "#b9974f",
    opacity: "0.7"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "98",
    y: "72",
    width: "2.6",
    height: "30",
    rx: "1.3",
    fill: "#cfc9dd"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "220",
    y: "72",
    width: "2.6",
    height: "30",
    rx: "1.3",
    fill: "#cfc9dd"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M216 72 v10 M220 72 v10 M224 72 v10",
    stroke: "#cfc9dd",
    strokeWidth: "2",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("g", {
    className: "kx-poploop",
    style: {
      transformOrigin: '160px 42px'
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "160",
    cy: "42",
    r: "17",
    fill: "url(#kxDoneGrad)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M152 42 l5 5.4 11 -11",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), /*#__PURE__*/React.createElement("path", {
    className: "kx-pop",
    style: {
      transformOrigin: '128px 34px',
      animationDelay: '0.2s'
    },
    d: "M128 28 l1.8 4.4 4.4 1.8 -4.4 1.8 -1.8 4.4 -1.8 -4.4 -4.4 -1.8 4.4 -1.8 z",
    fill: "#7D00D4"
  }), /*#__PURE__*/React.createElement("path", {
    className: "kx-pop",
    style: {
      transformOrigin: '196px 40px',
      animationDelay: '0.9s'
    },
    d: "M196 35 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4 z",
    fill: "var(--status-live)"
  }), /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "kxDoneGrad",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "#0a9d47"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "#087B36"
  }))));
}
window.KitchenAnimation = OrderTimeline;

/* ---------- Success ---------- */

/* ---------- Review-for-voucher incentive ---------- */

const VOUCHER = {
  pct: 15,
  code: 'HARVEST15',
  valid: '30 days'
};
function StarGlyph({
  size = 40,
  on
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.3L5.8 21.5 7 14.5 2 9.5l7-1z",
    fill: on ? '#FBBC04' : 'rgba(60,64,67,0.16)'
  }));
}

/* The card shown on the confirmation screen — offers a voucher for a Google review,
 * and flips to an "unlocked" voucher once she's posted one. */
function ReviewReward({
  state,
  dispatch
}) {
  const r = state.review || {
    rating: 0,
    unlocked: false
  };
  const [hover, setHover] = React.useState(0);
  const pick = n => {
    dispatch({
      type: 'setReview',
      review: {
        rating: n
      }
    });
    dispatch({
      type: 'goto',
      screen: 'review'
    });
  };

  /* ── Unlocked: thank-you + voucher ticket ── */
  if (r.unlocked) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "success-tick",
      style: {
        width: 32,
        height: 32,
        borderRadius: 999,
        flex: 'none',
        background: 'var(--status-live)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 4px 12px rgba(8,123,54,0.32)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 17,
      color: "white",
      strokeWidth: 2.8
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
    }, "Thanks for the review!"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginTop: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        gap: 1
      }
    }, [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement(StarGlyph, {
      key: i,
      size: 11,
      on: i <= r.rating
    }))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: 'var(--text-secondary)',
        letterSpacing: '-0.01em'
      }
    }, "Posted to"), /*#__PURE__*/React.createElement(window.GoogleG, {
      size: 11
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        borderRadius: 18,
        overflow: 'hidden',
        background: 'linear-gradient(135deg, #2a0552 0%, #4c0a8f 48%, #7D00D4 100%)',
        color: 'white',
        boxShadow: '0 12px 30px rgba(125,0,212,0.32)'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "150",
      height: "150",
      viewBox: "0 0 150 150",
      style: {
        position: 'absolute',
        right: -24,
        top: -24,
        opacity: 0.14,
        pointerEvents: 'none'
      }
    }, [0, 1, 2, 3, 4, 5, 6].map(rr => [0, 1, 2, 3, 4, 5, 6].map(cc => /*#__PURE__*/React.createElement("rect", {
      key: rr + '-' + cc,
      x: cc * 20,
      y: rr * 20,
      width: "9",
      height: "9",
      rx: "2",
      fill: "white"
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        padding: '16px 18px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 'none',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 38,
        fontWeight: 800,
        letterSpacing: '-0.04em',
        lineHeight: 1
      }
    }, VOUCHER.pct, "%"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: '0.16em',
        opacity: 0.85,
        marginTop: 2
      }
    }, "OFF")), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        alignSelf: 'stretch',
        borderLeft: '1.5px dashed rgba(255,255,255,0.32)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        marginBottom: 5,
        padding: '3px 8px',
        borderRadius: 999,
        background: 'rgba(255,255,255,0.16)',
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: '0.1em',
        textTransform: 'uppercase'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "award",
      size: 11,
      color: "white"
    }), " Voucher Unlocked"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        lineHeight: 1.25
      }
    }, VOUCHER.pct, "% off your next visit"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.7)',
        marginTop: 3,
        letterSpacing: '-0.01em'
      }
    }, "Auto-applied at checkout \xB7 valid ", VOUCHER.valid))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: -7,
        top: -7,
        width: 14,
        height: 14,
        borderRadius: 999,
        background: 'var(--surface-app)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: -7,
        top: -7,
        width: 14,
        height: 14,
        borderRadius: 999,
        background: 'var(--surface-app)'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: '1.5px dashed rgba(255,255,255,0.28)',
        padding: '11px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(0,0,0,0.12)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 600,
        color: 'rgba(255,255,255,0.6)',
        letterSpacing: '0.04em',
        textTransform: 'uppercase'
      }
    }, "Code"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: '0.12em'
      }
    }, r.code || VOUCHER.code)))), state.loggedIn ? /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        fontSize: 12,
        fontWeight: 700,
        color: 'var(--status-live)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 13,
      color: "var(--status-live)",
      strokeWidth: 2.6
    }), " Saved to your account") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      onClick: () => dispatch({
        type: 'goto',
        screen: 'login'
      }),
      style: {
        marginTop: 10,
        width: '100%',
        height: 46,
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'var(--ink-800)',
        color: 'white',
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 7,
        boxShadow: '0 6px 16px rgba(0,0,0,0.16)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "user",
      size: 15,
      color: "white"
    }), " Log in to save this voucher"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 7,
        textAlign: 'center',
        fontSize: 11,
        color: 'var(--text-tertiary)',
        letterSpacing: '-0.01em'
      }
    }, "Add it to your account so it's ready next time.")));
  }

  /* ── Offer: rate to unlock ── */
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12,
      background: 'white',
      borderRadius: 16,
      padding: '16px 16px 18px',
      boxShadow: '0 2px 18px rgba(0,0,0,0.06)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement(window.GoogleG, {
    size: 13
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 700,
      color: 'var(--text-tertiary)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em'
    }
  }, "Rate on Google")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.025em',
      lineHeight: 1.2
    }
  }, "Loved ", _R.name, "?"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-secondary)',
      marginTop: 4,
      lineHeight: 1.45,
      letterSpacing: '-0.01em',
      maxWidth: '34ch'
    }
  }, "Leave a quick rating and unlock ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--accent)'
    }
  }, VOUCHER.pct, "% off"), " your next visit.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none',
      textAlign: 'center',
      borderRadius: 12,
      border: '1.5px dashed var(--accent)',
      background: 'var(--accent-soft)',
      padding: '8px 12px',
      color: 'var(--accent)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1
    }
  }, VOUCHER.pct, "%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 8,
      fontWeight: 700,
      letterSpacing: '0.14em',
      marginTop: 2
    }
  }, "OFF"))), /*#__PURE__*/React.createElement("div", {
    onMouseLeave: () => setHover(0),
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 6,
      marginTop: 16
    }
  }, [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("button", {
    key: i,
    onMouseEnter: () => setHover(i),
    onClick: () => pick(i),
    "aria-label": `${i} star${i > 1 ? 's' : ''}`,
    style: {
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      padding: 2,
      lineHeight: 0
    }
  }, /*#__PURE__*/React.createElement(StarGlyph, {
    size: 38,
    on: (hover || 0) >= i
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 8,
      fontSize: 11,
      color: 'var(--text-tertiary)',
      letterSpacing: '-0.01em'
    }
  }, "Tap a star \u2014 it only takes a moment."));
}

/* ---------- Google Maps review screen (simulated) ---------- */

function GoogleReviewScreen({
  state,
  dispatch
}) {
  const rg = window.RESTAURANT_GOOGLE;
  const [phase, setPhase] = React.useState('opening'); // opening | compose | posting
  const [rating, setRating] = React.useState(state.review?.rating || 0);
  const [hover, setHover] = React.useState(0);
  const [text, setText] = React.useState('');
  React.useEffect(() => {
    const t = setTimeout(() => setPhase('compose'), 1050);
    return () => clearTimeout(t);
  }, []);
  const back = () => dispatch({
    type: 'goto',
    screen: 'success'
  });
  const post = () => {
    if (!rating) return;
    setPhase('posting');
    setTimeout(() => {
      dispatch({
        type: 'setReview',
        review: {
          rating,
          unlocked: true,
          code: VOUCHER.code
        }
      });
      dispatch({
        type: 'goto',
        screen: 'success'
      });
      if (window.qlubToast) window.qlubToast(`Review posted · ${VOUCHER.pct}% voucher unlocked`, 'award');
    }, 1500);
  };
  const G = '#202124',
    G2 = '#5f6368',
    BLUE = '#1a73e8',
    LINE = '#dadce0';

  /* opening / posting splash */
  if (phase === 'opening' || phase === 'posting') {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: '100%',
        background: 'white',
        color: G,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        padding: '0 40px',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement(window.GoogleG, {
      size: 46
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 26,
        height: 26,
        borderRadius: 999,
        border: '3px solid #e8eaed',
        borderTopColor: BLUE
      },
      className: "spin-ring"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: G2,
        letterSpacing: '-0.01em'
      }
    }, phase === 'opening' ? 'Opening Google Maps…' : 'Posting your review…'));
  }

  /* compose */
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100%',
      background: 'white',
      color: G,
      paddingBottom: 96
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 30,
      background: 'white',
      padding: '52px 12px 12px',
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      borderBottom: `1px solid ${LINE}`
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: back,
    "aria-label": "Back",
    style: {
      width: 40,
      height: 40,
      borderRadius: 999,
      border: 0,
      cursor: 'pointer',
      background: 'transparent',
      display: 'grid',
      placeItems: 'center',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrowLeft",
    size: 22,
    color: G
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      color: G
    }
  }, "Rate and review"), /*#__PURE__*/React.createElement(window.GoogleG, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 46,
      height: 46,
      borderRadius: 10,
      flex: 'none',
      background: _R.brand,
      display: 'grid',
      placeItems: 'center',
      color: 'white',
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontSize: 22
    }
  }, _R.mark), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: '-0.02em',
      color: G
    }
  }, _R.name), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginTop: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: '#e37400'
    }
  }, rg.rating), /*#__PURE__*/React.createElement(window.GoogleStars, {
    rating: rg.rating,
    size: 12
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: G2
    }
  }, "(", rg.reviewCount.toLocaleString(), ")")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: G2,
      marginTop: 1
    }
  }, _R.vibe, " \xB7 ", rg.priceLevel))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginTop: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 38,
      height: 38,
      borderRadius: 999,
      flex: 'none',
      background: BLUE,
      display: 'grid',
      placeItems: 'center',
      color: 'white',
      fontSize: 16,
      fontWeight: 600
    }
  }, "Y"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: G
    }
  }, "You"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4,
      fontSize: 11,
      color: G2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "globe",
    size: 11,
    color: G2
  }), " Posting publicly across Google"))), /*#__PURE__*/React.createElement("div", {
    onMouseLeave: () => setHover(0),
    style: {
      display: 'flex',
      justifyContent: 'center',
      gap: 6,
      marginTop: 24
    }
  }, [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("button", {
    key: i,
    onMouseEnter: () => setHover(i),
    onClick: () => setRating(i),
    "aria-label": `${i} star${i > 1 ? 's' : ''}`,
    style: {
      background: 'transparent',
      border: 0,
      cursor: 'pointer',
      padding: 3,
      lineHeight: 0
    }
  }, /*#__PURE__*/React.createElement(StarGlyph, {
    size: 42,
    on: (hover || rating) >= i
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 10,
      fontSize: 14,
      fontWeight: 600,
      minHeight: 18,
      letterSpacing: '-0.01em',
      color: hover || rating ? '#e37400' : '#9aa0a6'
    }
  }, ['Tap a star to rate', 'Poor', 'Fair', 'Good', 'Great', 'Loved it!'][hover || rating]), /*#__PURE__*/React.createElement("textarea", {
    value: text,
    onChange: e => setText(e.target.value.slice(0, 300)),
    placeholder: "Share details of your own experience at this place",
    rows: 4,
    style: {
      width: '100%',
      marginTop: 20,
      resize: 'none',
      border: `1px solid ${LINE}`,
      borderRadius: 14,
      padding: '14px 16px',
      background: 'white',
      color: G,
      fontFamily: 'inherit',
      fontSize: 14,
      lineHeight: 1.5,
      letterSpacing: '-0.01em',
      outline: 'none'
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => window.qlubToast && window.qlubToast('Photos are optional', 'camera'),
    style: {
      marginTop: 12,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      padding: '9px 14px',
      borderRadius: 999,
      border: `1px solid ${LINE}`,
      background: 'white',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 600,
      color: BLUE
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "camera",
    size: 16,
    color: BLUE
  }), " Add photos"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '12px 14px',
      borderRadius: 14,
      background: 'var(--accent-soft)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 8,
      flex: 'none',
      background: 'var(--accent)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "award",
    size: 16,
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--text-strong)',
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    }
  }, "Posting unlocks ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: 'var(--accent)'
    }
  }, VOUCHER.pct, "% off"), " your next visit with qlub."))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      padding: '14px 20px 22px',
      background: 'linear-gradient(180deg, rgba(255,255,255,0) 0%, white 24%)'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: post,
    disabled: !rating,
    style: {
      width: '100%',
      height: 50,
      border: 0,
      borderRadius: 999,
      cursor: rating ? 'pointer' : 'default',
      fontFamily: 'inherit',
      background: rating ? BLUE : '#e8eaed',
      color: rating ? 'white' : '#9aa0a6',
      fontSize: 15,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      boxShadow: rating ? '0 6px 18px rgba(26,115,232,0.32)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send",
    size: 16,
    color: rating ? 'white' : '#9aa0a6'
  }), " Post review")));
}

/* ---------- Exclusive members-club invitation ---------- */

function MembershipCard({
  state,
  dispatch
}) {
  const {
    plus,
    local
  } = useLoyaltyState(state.plusMember);
  const [joined, setJoined] = React.useState(false);
  const memberNo = '4471 ' + String(2200 + (state.order?.earned || 0) % 7000).padStart(4, '0');

  /* Local loyalty is only surfaced to qlub+ members, who are auto-enrolled
     in the restaurant's Members Club the moment they join qlub+. */
  if (!plus || !local) return null;

  /* ── Members Club digital card (auto-enrolled with qlub+) ── */
  if (plus && local || joined) {
    const FOIL = 'linear-gradient(100deg,#f7ead0 0%,#e6c78c 26%,#bd8f45 50%,#f2ddb0 72%,#c99e56 100%)';
    return /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 12
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        marginBottom: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "success-tick",
      style: {
        width: 30,
        height: 30,
        borderRadius: 999,
        flex: 'none',
        background: 'var(--accent)',
        display: 'grid',
        placeItems: 'center',
        boxShadow: '0 4px 12px rgba(125,0,212,0.4)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 16,
      color: "white",
      strokeWidth: 2.8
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
    }, "You're a Members Club member"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: 'var(--text-secondary)',
        marginTop: 1
      }
    }, "Included with qlub+ \xB7 card in your wallet."))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        borderRadius: 16,
        overflow: 'hidden',
        padding: '15px 16px 14px',
        color: '#fff',
        background: 'radial-gradient(135% 105% at 100% -12%, rgba(233,197,137,0.30), transparent 50%), linear-gradient(158deg,#3a323f 0%,#241d2b 40%,#150f1a 72%,#0a070e 100%)',
        boxShadow: '0 16px 34px rgba(12,6,26,0.55), inset 0 1px 0 rgba(255,255,255,0.12)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 5,
        borderRadius: 12,
        border: '1px solid rgba(233,197,137,0.34)',
        boxShadow: 'inset 0 0 0 3px rgba(10,7,16,0.35)',
        pointerEvents: 'none'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: 8,
        bottom: -20,
        fontFamily: '"Instrument Serif", Georgia, serif',
        fontSize: 96,
        lineHeight: 1,
        letterSpacing: '-0.03em',
        background: FOIL,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        opacity: 0.14,
        pointerEvents: 'none'
      }
    }, _R.mark), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 8.5,
        fontWeight: 800,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'rgba(233,197,137,0.62)'
      }
    }, "Members Club"), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 8.5,
        fontWeight: 800,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        padding: '4px 9px',
        borderRadius: 999,
        border: '1px solid rgba(233,197,137,0.4)',
        background: 'linear-gradient(180deg,rgba(233,197,137,0.14),rgba(233,197,137,0.04))'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 10,
      color: "#e6c489"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        background: FOIL,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }
    }, "Founding Member"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        marginTop: 13,
        display: 'flex',
        alignItems: 'center',
        gap: 11
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 27,
        borderRadius: 6,
        flex: 'none',
        background: 'linear-gradient(148deg,#f7ead0 0%,#e2c185 38%,#c69a4c 56%,#f0dcae 100%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7), inset 0 -2px 3px rgba(90,60,15,0.45), 0 2px 5px rgba(0,0,0,0.35)'
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 7,
        fontWeight: 800,
        letterSpacing: '0.18em',
        textTransform: 'uppercase',
        color: 'rgba(233,197,137,0.55)'
      }
    }, "Member Since"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: '"Instrument Serif", Georgia, serif',
        fontSize: 14,
        color: 'rgba(248,238,220,0.94)',
        letterSpacing: '0.05em',
        lineHeight: 1,
        marginTop: 2
      }
    }, "2024"))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        marginTop: 12,
        fontFamily: '"Instrument Serif", Georgia, serif',
        fontSize: 24,
        letterSpacing: '0.01em',
        lineHeight: 1,
        background: FOIL,
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }
    }, _R.name), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        marginTop: 14,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 7.5,
        fontWeight: 700,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'rgba(233,197,137,0.5)'
      }
    }, "Member No."), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'ui-monospace, "SF Mono", Menlo, monospace',
        fontSize: 13,
        letterSpacing: '0.18em',
        marginTop: 3,
        color: 'rgba(248,238,220,0.95)'
      }
    }, memberNo)), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        color: 'rgba(248,238,220,0.9)'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      width: "15",
      height: "15",
      viewBox: "0 0 16 16"
    }, [0, 1, 2].map(r => [0, 1, 2].map(c => /*#__PURE__*/React.createElement("rect", {
      key: r + '-' + c,
      x: c * 5.5,
      y: r * 5.5,
      width: "4",
      height: "4",
      rx: "1",
      fill: "#e6c489"
    })))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 12,
        fontWeight: 800
      }
    }, "qlub")))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 8,
        textAlign: 'center',
        fontSize: 11,
        color: 'var(--text-tertiary)',
        letterSpacing: '-0.01em'
      }
    }, "Show it on your next visit for member-only perks."));
  }

  /* ── Invitation ── minimal, restaurant-branded ── */
  const BENEFITS = [{
    ic: 'star',
    l: 'Priority tables',
    s: `First pick of seatings at ${_R.name}`
  }, {
    ic: 'utensils',
    l: 'Members-only dishes',
    s: 'Off-menu specials from the kitchen'
  }, {
    ic: 'award',
    l: 'A treat on your birthday',
    s: 'On the house, every year'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 12,
      background: '#fff',
      border: '1px solid var(--accent-soft)',
      borderRadius: 18,
      overflow: 'hidden',
      boxShadow: '0 14px 32px rgba(125,0,212,0.18)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      height: 128,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "https://loremflickr.com/640/360/restaurant,fine,dining,plated?lock=7",
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    onError: e => {
      e.currentTarget.style.display = 'none';
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(10,5,20,0.05) 0%, rgba(10,5,20,0.35) 45%, rgba(10,5,20,0.82) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      right: 12,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '5px 10px',
      borderRadius: 999,
      background: 'rgba(255,255,255,0.16)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      border: '1px solid rgba(255,255,255,0.28)',
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '0.05em',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 11,
    color: "#ffd9a8"
  }), " Founding Member"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 16,
      right: 16,
      bottom: 13,
      display: 'flex',
      alignItems: 'center',
      gap: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 42,
      height: 42,
      borderRadius: 12,
      flex: 'none',
      background: 'rgba(255,255,255,0.16)',
      border: '1px solid rgba(255,255,255,0.34)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      display: 'grid',
      placeItems: 'center',
      color: '#fff',
      fontSize: 16,
      fontWeight: 800,
      letterSpacing: '0.01em'
    }
  }, _R.mark), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 9.5,
      fontWeight: 700,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.82)'
    }
  }, "Members Club"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      fontWeight: 700,
      color: '#fff',
      letterSpacing: '-0.02em',
      marginTop: 1,
      textShadow: '0 1px 8px rgba(0,0,0,0.35)',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, _R.name)))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '15px 18px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 19,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.03em',
      lineHeight: 1.15
    }
  }, "An invitation to the club."), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      color: 'var(--text-secondary)',
      marginTop: 5,
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, "Join ", _R.name, "'s own loyalty and unlock benefits only its regulars get."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 13
    }
  }, BENEFITS.map((b, i) => /*#__PURE__*/React.createElement("div", {
    key: b.l,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 11,
      padding: '9px 0',
      borderTop: i ? '1px solid var(--line-200)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 9,
      flex: 'none',
      background: 'var(--accent-soft)',
      display: 'grid',
      placeItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: b.ic,
    size: 15,
    color: "var(--accent)",
    strokeWidth: 2
  })), /*#__PURE__*/React.createElement("div", {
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
  }, b.l), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--text-tertiary)',
      marginTop: 1,
      letterSpacing: '-0.01em'
    }
  }, b.s))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setJoined(true);
      if (window.qlubToast) window.qlubToast('Membership card issued', 'award');
    },
    style: {
      marginTop: 16,
      width: '100%',
      height: 48,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'var(--accent)',
      color: '#fff',
      borderRadius: 999,
      fontSize: 13.5,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      boxShadow: '0 8px 20px rgba(125,0,212,0.26)'
    }
  }, "Join the ", _R.name, " Club"), /*#__PURE__*/React.createElement("button", {
    onClick: () => dispatch({
      type: 'goto',
      screen: 'menu'
    }),
    style: {
      marginTop: 6,
      width: '100%',
      height: 36,
      border: 0,
      cursor: 'pointer',
      fontFamily: 'inherit',
      background: 'transparent',
      color: 'var(--text-secondary)',
      fontSize: 12,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, "Maybe later"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: 'flex',
      alignItems: 'flex-start',
      gap: 6,
      fontSize: 10,
      color: 'var(--text-tertiary)',
      lineHeight: 1.45,
      letterSpacing: '-0.01em'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "shieldCheck",
    size: 12,
    color: "var(--text-tertiary)"
  }), /*#__PURE__*/React.createElement("span", null, "Your name & contact are shared with ", _R.name, " to issue your digital card on qlub."))));
}
function QPCard({ eye, title, sub, tone }) {
  const bg = { green: 'linear-gradient(118deg,#0B1611,#050A07)', red: 'linear-gradient(134deg,#D8142F,#96081E 56%,#42060E)', purple: 'radial-gradient(60% 70% at 88% 4%,rgba(255,201,92,.22),transparent 68%),linear-gradient(150deg,#3D0F78,#1B0538)' }[tone] || '#141419';
  return /*#__PURE__*/React.createElement("div", { style: { marginTop: 12, borderRadius: 16, padding: '14px 16px', background: bg, color: 'white', boxShadow: '0 10px 26px rgba(10,6,20,0.16)' } }, /*#__PURE__*/React.createElement("div", { style: { fontSize: 10, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', opacity: 0.72 } }, eye), /*#__PURE__*/React.createElement("div", { style: { fontSize: 15, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 3 } }, title), /*#__PURE__*/React.createElement("div", { style: { fontSize: 11.5, opacity: 0.74, marginTop: 2 } }, sub));
}
function QPDownload() {
  const [done, setDone] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", { onClick: () => setDone(true), style: { marginTop: 12, width: '100%', height: 48, border: 0, borderRadius: 999, background: 'white', boxShadow: 'inset 0 0 0 1px var(--line-200)', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 700, color: 'var(--text-heading)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 } }, /*#__PURE__*/React.createElement(Icon, { name: done ? 'check' : 'receipt', size: 16, color: "var(--text-heading)" }), done ? 'Receipt downloaded' : 'Download receipt');
}
function SuccessScreen({
  state,
  dispatch
}) {
  const __P = window.useQP();
  const o = state.order;
  if (!o) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--surface-app)',
      minHeight: '100%',
      paddingBottom: 120
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'radial-gradient(150% 120% at 50% -10%, #2a1250 0%, #170b30 55%, #0a0517 100%)',
      color: 'white',
      padding: '76px 24px 34px',
      textAlign: 'center',
      borderBottomLeftRadius: 28,
      borderBottomRightRadius: 28,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("style", null, `
          @keyframes succ-drift-a{0%,100%{transform:translate(-6%,-8%) scale(1)}50%{transform:translate(12%,10%) scale(1.22)}}
          @keyframes succ-drift-b{0%,100%{transform:translate(8%,10%) scale(1.1)}50%{transform:translate(-12%,-6%) scale(0.98)}}
          .succ-aurora{position:absolute;border-radius:50%;filter:blur(64px);pointer-events:none}
          .succ-aurora-a{width:360px;height:360px;background:radial-gradient(circle,rgba(155,48,230,0.8),transparent 62%);top:-160px;left:-120px;animation:succ-drift-a 9s ease-in-out infinite}
          .succ-aurora-b{width:340px;height:340px;background:radial-gradient(circle,rgba(79,43,214,0.75),transparent 62%);top:-130px;right:-120px;animation:succ-drift-b 11s ease-in-out infinite}
          @media (prefers-reduced-motion: reduce){.succ-aurora-a,.succ-aurora-b{animation:none}}
        `), /*#__PURE__*/React.createElement("div", {
    className: "succ-aurora succ-aurora-a"
  }), /*#__PURE__*/React.createElement("div", {
    className: "succ-aurora succ-aurora-b"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 44,
      height: 44,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -9,
      borderRadius: 999,
      background: 'radial-gradient(circle, rgba(125,0,212,0.6) 0%, transparent 70%)',
      filter: 'blur(6px)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "success-tick",
    style: {
      position: 'relative',
      width: 44,
      height: 44,
      borderRadius: 999,
      background: 'linear-gradient(135deg, var(--accent), #a855f7)',
      display: 'grid',
      placeItems: 'center',
      boxShadow: '0 8px 20px rgba(125,0,212,0.55), inset 0 0 0 1.5px rgba(255,255,255,0.25)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 21,
    color: "white",
    strokeWidth: 2.6
  })), /*#__PURE__*/React.createElement("span", {
    className: "sparkle-1",
    style: {
      position: 'absolute',
      top: -3,
      right: -5
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 11,
    color: "#e9d5ff"
  })), /*#__PURE__*/React.createElement("span", {
    className: "sparkle-1",
    style: {
      position: 'absolute',
      bottom: -1,
      left: -5,
      animationDelay: '0.5s'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 8,
    color: "#c084fc"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 18,
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: '0.2em',
      textTransform: 'uppercase',
      color: 'rgba(255,255,255,0.55)'
    }
  }, "Payment Confirmed"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      fontFamily: '"Instrument Serif", Georgia, serif',
      fontStyle: 'italic',
      fontSize: 28,
      letterSpacing: '-0.02em',
      lineHeight: 1
    }
  }, "Bon app\xE9tit."))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0'
    }
  }, /*#__PURE__*/React.createElement(window.KitchenAnimation, null), window.GamesEntry && __P.quests ? /*#__PURE__*/React.createElement(window.GamesEntry, {
    state: state,
    dispatch: dispatch
  }) : null, /*#__PURE__*/React.createElement(EarnedRewards, {
    state: state,
    dispatch: dispatch
  }), /*#__PURE__*/React.createElement(OrderDetails, {
    state: state
  }), __P.review && __P.google !== 'never' && /*#__PURE__*/React.createElement(ReviewReward, {
    state: state,
    dispatch: dispatch
  }), __P.crm && __P.voucher && /*#__PURE__*/React.createElement(QPCard, { eye: 'Come back soon', title: '10% off your next visit', sub: 'Valid for 30 days at ' + _R.name, tone: __P.voucherType === 'promotion' ? 'purple' : '' }), __P.ksa && /*#__PURE__*/React.createElement(QPCard, { eye: 'Cashback', title: '\u20C3' + ((o.total || 0) * 0.05).toFixed(2) + ' cashback earned', sub: 'Lands in your qlub wallet within 24 hours.', tone: 'green' }), __P.partner && /*#__PURE__*/React.createElement(QPCard, { eye: 'Partner loyalty \u00b7 Skywards', title: 'Earn Skywards Miles on this bill', sub: 'Link your Skywards Everyday number.', tone: 'red' }), __P.myClub && /*#__PURE__*/React.createElement(MembershipCard, {
    state: state,
    dispatch: dispatch
  }), __P.account && __P.dlReceipt ? /*#__PURE__*/React.createElement(QPDownload, null) : null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 22,
      left: 16,
      right: 16,
      zIndex: 40
    }
  }, (() => {
    const cta = (React.useContext(window.TweaksCtx) || {}).successCta || 'menu';
    const CTA = {
      menu: {
        label: 'Back to Menu',
        icon: 'utensils',
        onClick: () => dispatch({
          type: 'reset'
        })
      },
      pay: {
        label: 'Pay Bill',
        icon: 'wallet',
        onClick: () => dispatch({
          type: 'goto',
          screen: 'cart'
        })
      },
      email: {
        label: 'Email Receipt',
        icon: 'mail',
        onClick: () => {
          if (window.qlubToast) window.qlubToast('Receipt sent to your email', 'mail');
        }
      }
    }[cta] || {};
    return /*#__PURE__*/React.createElement("button", {
      onClick: CTA.onClick,
      style: {
        width: '100%',
        height: 52,
        border: 0,
        cursor: 'pointer',
        fontFamily: 'inherit',
        background: 'white',
        color: 'var(--text-heading)',
        borderRadius: 999,
        fontSize: 14,
        fontWeight: 700,
        letterSpacing: '-0.01em',
        boxShadow: '0 4px 16px rgba(0,0,0,0.10)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: CTA.icon,
      size: 16,
      color: "var(--text-heading)",
      strokeWidth: 2.2
    }), " ", CTA.label);
  })()));
}
window.CartScreen = CartScreen;
window.CartRecsLane = CartRecsLane;
window.PaymentScreen = PaymentScreen;
window.ProcessingScreen = ProcessingScreen;
window.SuccessScreen = SuccessScreen;
window.GoogleReviewScreen = GoogleReviewScreen;
window.CalorieRing = CalorieRing;
window.JoinPlusSheet = JoinPlusSheet;
window.HarvestConsentSheet = HarvestConsentSheet;
window.PlusWordmark = PlusWordmark;
window.PlusBadge = PlusBadge;

/* ───────────────────────────────────────────────────────────────────
   Decentralized AI surfaces — inline in the cart screen.
   ────────────────────────────────────────────────────────────────── */

/* Pick a drink to pair from MENU — cheapest first, deterministic. */
function pickPairedDrink(cart, mainItem) {
  if (!window.MENU || !mainItem) return null;
  const drinks = window.MENU.filter(m => m.cat === 'Drinks' && !cart.find(c => c.id === m.id)).filter(m => !/water/i.test(m.name));
  if (!drinks.length) return null;
  // Prefer wines / cocktails for rich mains (high kcal); spritzes for lighter.
  const rich = mainItem.kcal >= 700;
  const ranked = drinks.slice().sort((a, b) => {
    const aW = rich ? /\b(wine|red|grenache|shiraz|pinot|cab|chianti|barolo|negroni|martini)/i.test(a.name) ? -1 : 1 : /\b(spritz|sparkling|tonic|aperol|gimlet|spritzer|highball)/i.test(a.name) ? -1 : 1;
    const bW = rich ? /\b(wine|red|grenache|shiraz|pinot|cab|chianti|barolo|negroni|martini)/i.test(b.name) ? -1 : 1 : /\b(spritz|sparkling|tonic|aperol|gimlet|spritzer|highball)/i.test(b.name) ? -1 : 1;
    if (aW !== bW) return aW - bW;
    return a.price - b.price;
  });
  return ranked[0];
}
function PairCartSuggestion({
  state,
  dispatch
}) {
  // Resolve the first main in cart to its full MENU object (cart rows are projections).
  const cartMain = state.cart.find(c => {
    const m = window.MENU.find(x => x.id === c.id);
    return m && m.cat === 'Mains';
  });
  const mainObj = cartMain ? window.MENU.find(m => m.id === cartMain.id) : null;
  const drink = mainObj ? pickPairedDrink(state.cart, mainObj) : null;
  const [dismissed, setDismissed] = React.useState(false);
  if (!drink || dismissed) return null;
  const reason = window.qlubAI.pairReasonFor(mainObj, drink);
  const mainFirstWord = mainObj.name.split(' ')[0];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(window.qlubAI.AISuggestion, {
    theme: "pair",
    kicker: `for your ${mainFirstWord.toLowerCase()}`,
    title: `${drink.name} — ${'⃃' + drink.price}`,
    body: reason,
    primaryLabel: `Add · ⃃${drink.price}`,
    secondaryLabel: "Not now",
    onPrimary: () => dispatch({
      type: 'add',
      item: drink
    }),
    onSecondary: () => setDismissed(true)
  }));
}

/* Tiny rule-based rewrite for kitchen-speak. Not a real LLM — just a
 * believable demo that turns common diner phrasings into one short
 * imperative sentence the kitchen can act on. Deterministic per note. */
function kitchenRewrite(note) {
  const t = (note || '').toLowerCase();
  // No-onion patterns
  if (/(no|hold|without|skip).{0,12}\bonion/.test(t)) return 'Omit raw onion from the dish.';
  if (/(no|hold|without|skip).{0,12}\bgluten/.test(t)) return 'Prepare gluten-free; flag with kitchen GF protocol.';
  if (/(no|hold|without|skip).{0,12}\bdairy/.test(t)) return 'Prepare dairy-free; substitute butter with olive oil.';
  if (/(no|hold|without|skip).{0,12}\bnut/.test(t)) return 'Strict nut-free preparation; advise chef.';
  if (/(no|hold|without|skip).{0,12}\bgarlic/.test(t)) return 'Omit garlic from the dish.';
  if (/(no|hold|without|skip).{0,12}\bsalt/.test(t)) return 'Prepare with no added salt.';
  if (/(no|hold|without|skip).{0,12}\bspic/.test(t)) return 'Reduce chilli; serve mild.';
  // Course timing
  if (/(after|then|once).{0,30}\b(entr[ée]e|starter|appet)/.test(t)) return 'Course the mains after starters clear.';
  if (/(before|first).{0,30}\bdrink/.test(t)) return 'Bring drinks ahead of food.';
  if (/together|same time|at once/.test(t)) return 'Serve all dishes together.';
  // Doneness
  if (/well.?done|cooked.?through/.test(t)) return 'Cook through, no pink.';
  if (/medium.?rare|pink/.test(t)) return 'Cook to medium-rare.';
  // Quiet / surprise / celebration
  if (/birth(day)?|anniversary|celebrat/.test(t)) return 'Birthday — candle on dessert if available.';
  if (/quick|in a rush|hurry|asap/.test(t)) return 'Prioritise quick prep where possible.';
  // Allergies / kids
  if (/kid|toddler|child|baby/.test(t)) return 'Course one dish kid-friendly; cool to safe temp.';
  if (/allergy|allergic/.test(t)) return 'Allergy on file — confirm with diner before plating.';
  // Fallback: tighten the user's phrasing to a single imperative sentence.
  const trimmed = note.trim().replace(/\s+/g, ' ').replace(/[.!?]+$/, '');
  if (trimmed.length < 60) return trimmed.charAt(0).toUpperCase() + trimmed.slice(1) + '.';
  return trimmed.slice(0, 80).replace(/\s+\S*$/, '') + '…';
}