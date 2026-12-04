/* Table Games — after checkout, play quick games with your table while the
   food is on its way. Invite by QR or link. Plain JS (no Babel on this page).
   Toggle: window.__tableGames. Exposes window.GamesEntry + window.GamesScreen. */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useRef } = React;
  const Icon = window.Icon;
  const R = window.RESTAURANT || {};
  const MY_TABLE = R.table || '14';
  const CODE = 'PLAY-7F3K';

  (function injectCSS() {
    if (document.getElementById('tg-anim')) return;
    const s = document.createElement('style');
    s.id = 'tg-anim';
    s.textContent = [
      '@keyframes tg-pop{0%{transform:scale(.4);opacity:0}55%{transform:scale(1.12);opacity:1}100%{transform:scale(1);opacity:1}}',
      '.tg-pop{animation:tg-pop .5s cubic-bezier(.2,.7,.3,1.5) both}',
      '@keyframes tg-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}',
      '.tg-rise{animation:tg-rise .5s cubic-bezier(.2,.7,.2,1) both}',
      '@keyframes tg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}',
      '.tg-float{animation:tg-float 3.4s ease-in-out infinite}',
      '@keyframes tg-blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(14px,-18px) scale(1.18)}}',
      '@keyframes tg-wob{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}',
      '.tg-wob{animation:tg-wob 2.6s ease-in-out infinite}',
      '@keyframes tg-conf{0%{transform:translateY(-14px) rotate(0);opacity:1}100%{transform:translateY(360px) rotate(600deg);opacity:0}}',
      '@keyframes tg-ping{0%{transform:scale(.6);opacity:.7}100%{transform:scale(1.8);opacity:0}}',
      '@keyframes tg-shine{0%{transform:translateX(-130%) skewX(-12deg)}55%,100%{transform:translateX(340%) skewX(-12deg)}}',
      '.tg-root button{transition:transform .13s cubic-bezier(.2,.7,.3,1.4)}',
      '.tg-root button:active{transform:scale(.965)}',
      '@keyframes tg-grad{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}',
      '.tg-grad{background-size:220% 220%;animation:tg-grad 7s ease infinite}',
      '@keyframes tg-glowpulse{0%,100%{opacity:.5}50%{opacity:.9}}',
      '@media (prefers-reduced-motion:reduce){.tg-float,.tg-wob,.tg-grad{animation:none}}',
    ].join('');
    document.head.appendChild(s);
  })();

  const PLAYERS = [
    { id: 'you', name: 'You',  c: '#9B30E6' },
    { id: 'p2',  name: 'Sara', c: '#ff4d94' },
    { id: 'p3',  name: 'Mike', c: '#f5a623' },
    { id: 'p4',  name: 'Leo',  c: '#3ddc84' },
  ];

  function Avatar({ p, size, ring }) {
    const s = size || 40;
    return h('div', {
      style: {
        width: s, height: s, borderRadius: 999, flex: 'none', display: 'flex',
        alignItems: 'center', justifyContent: 'center', color: 'white',
        fontWeight: 800, fontSize: s * 0.4, letterSpacing: '-0.02em',
        background: 'linear-gradient(140deg,' + p.c + ',' + shade(p.c) + ')',
        boxShadow: ring ? '0 0 0 3px rgba(255,255,255,0.12)' : '0 4px 12px rgba(0,0,0,0.3)',
      },
    }, p.name[0]);
  }
  function shade(c) { return c; }

  /* ── stylised QR (decorative) ── */
  function QR({ size }) {
    const n = 21, cell = (size || 150) / n;
    const cells = [];
    const finder = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let on;
      if (finder(x, y)) {
        const fx = x >= n - 7 ? x - (n - 7) : x, fy = y >= n - 7 ? y - (n - 7) : y;
        on = (fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4));
      } else {
        on = ((x * 7 + y * 13 + x * y * 3) % 3 === 0);
      }
      if (on) cells.push(h('div', { key: x + '-' + y, style: { position: 'absolute', left: x * cell, top: y * cell, width: cell + 0.6, height: cell + 0.6, background: '#160a2e', borderRadius: cell * 0.18 } }));
    }
    return h('div', { style: { position: 'relative', width: size, height: size, background: 'white', borderRadius: 14, padding: 0, overflow: 'hidden' } }, cells);
  }

  /* ── 3D arcade joystick ── */
  function Joystick3D({ size }) {
    const s = size || 56;
    return h('div', { style: { width: s, height: s, position: 'relative', flex: 'none' } },
      h('div', { style: { position: 'absolute', left: '12%', right: '12%', bottom: '6%', height: '22%', borderRadius: '50%', background: 'radial-gradient(circle at 50% 28%, #6a3fa0, #1c0f33)', boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.3), 0 5px 10px rgba(0,0,0,0.55)' } }),
      h('div', { className: 'tg-wob', style: { position: 'absolute', left: '50%', bottom: '15%', transformOrigin: 'bottom center', translate: '-50% 0' } },
        h('div', { style: { width: s * 0.15, height: s * 0.44, borderRadius: s * 0.09, margin: '0 auto', background: 'linear-gradient(90deg,#4a0d86,#9B30E6 48%,#d0a6ff)', boxShadow: 'inset 1.5px 0 1px rgba(255,255,255,0.45), inset -1.5px 0 2px rgba(0,0,0,0.45)' } }),
        h('div', { style: { position: 'absolute', top: s * -0.08, left: '50%', translate: '-50% 0', width: s * 0.42, height: s * 0.42, borderRadius: '50%', background: 'radial-gradient(circle at 34% 28%, #ffd0e6, #ff2d75 52%, #a8004f)', boxShadow: '0 5px 12px rgba(170,0,75,0.65), inset 0 -3px 6px rgba(110,0,45,0.65), inset 3px 3px 5px rgba(255,255,255,0.55)' } }),
      ),
    );
  }

  /* ═══════════════ ENTRY CARD (on Success screen) ═══════════════ */
  function GamesEntry({ state, dispatch }) {
    const [, force] = useState(0);
    useEffect(() => {
      const f = () => force(x => x + 1);
      window.addEventListener('qlub-games', f);
      return () => window.removeEventListener('qlub-games', f);
    }, []);
    if (!window.__tableGames) return null;
    return h('button', {
      onClick: () => dispatch({ type: 'goto', screen: 'games' }),
      style: {
        width: '100%', marginTop: 14, textAlign: 'left', cursor: 'pointer',
        border: 0, fontFamily: 'inherit', borderRadius: 20, padding: '17px 16px',
        color: 'white', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(125deg,#5b12b8 0%,#a01fc6 46%,#f5a623 128%)',
        display: 'flex', alignItems: 'center', gap: 14,
        boxShadow: '0 14px 34px -12px rgba(160,20,180,0.8)',
      },
    },
      /* glow orbs */
      h('div', { style: { position: 'absolute', width: 120, height: 120, borderRadius: 999, top: -50, right: 40, background: 'radial-gradient(circle, rgba(255,209,102,0.5), transparent 65%)', filter: 'blur(14px)', pointerEvents: 'none' } }),
      /* shine sweep */
      h('div', { style: { position: 'absolute', top: 0, bottom: 0, width: '32%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.32),transparent)', animation: 'tg-shine 4.6s ease-in-out infinite', pointerEvents: 'none' } }),
      /* joystick tile */
      h('div', { style: { width: 58, height: 58, flex: 'none', borderRadius: 16, position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#2a0b52,#160830)', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.18), inset 0 -4px 8px rgba(0,0,0,0.5), 0 6px 14px -4px rgba(0,0,0,0.5)' } },
        h('div', { className: 'tg-float', style: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Joystick3D, { size: 44 })),
      ),
      h('div', { style: { flex: 1, minWidth: 0, position: 'relative' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 8 } },
          h('span', { style: { fontSize: 16, fontWeight: 900, letterSpacing: '-0.02em' } }, 'Play While You Wait'),
        ),
        h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.9)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.35 } },
          'Quick games with your table till the food lands'),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 7, marginTop: 9 } },
          h('span', { style: pill('rgba(255,255,255,0.16)') }, h('span', { style: { width: 6, height: 6, borderRadius: 999, background: '#3ddc84' } }), '3 games'),
          h('span', { style: pill('rgba(255,255,255,0.16)') }, h(Icon, { name: 'users', size: 11, color: 'white' }), 'Whole table'),
          h('span', { style: pill('rgba(255,209,102,0.28)') }, '~12 min'),
        ),
      ),
      h('div', { style: { position: 'relative', width: 34, height: 34, flex: 'none', borderRadius: 999, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        h(Icon, { name: 'arrowRight', size: 18, color: 'white', strokeWidth: 2.4 })),
    );
  }

  function pill(bg) {
    return { display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 8px', borderRadius: 999, background: bg, fontSize: 10, fontWeight: 800, letterSpacing: '0.01em', color: 'white', whiteSpace: 'nowrap' };
  }

  /* ═══════════════ shared chrome ═══════════════ */
  function TopBar({ onClose, label, onBack }) {
    return h('div', { style: { position: 'sticky', top: 0, zIndex: 10, padding: '52px 18px 12px', display: 'flex', alignItems: 'center', gap: 10 } },
      h('button', { onClick: onBack || onClose, 'aria-label': 'Back', style: { width: 38, height: 38, borderRadius: 999, border: 0, cursor: 'pointer', background: 'rgba(255,255,255,0.12)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' } },
        h(Icon, { name: 'chevronLeft', size: 20, color: 'white' })),
      h('div', { style: { flex: 1, fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' } }, label),
      h('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600 } },
        h('span', { style: { width: 7, height: 7, borderRadius: 999, background: '#3ddc84' } }), 'Table ', MY_TABLE),
    );
  }

  const gamesShell = (children) => h('div', {
    className: 'tg-root',
    style: { minHeight: '844px', color: 'white', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', background: 'radial-gradient(120% 62% at 12% -6%, #6a12c4 0%, transparent 52%), radial-gradient(110% 60% at 104% 2%, #a01fc6 0%, transparent 48%), radial-gradient(120% 80% at 80% 108%, #7a3a06 0%, transparent 52%), linear-gradient(180deg,#1a0838 0%,#0b0b16 100%)' },
  },
    h('div', { style: { position: 'absolute', width: 280, height: 280, borderRadius: 999, filter: 'blur(72px)', background: 'radial-gradient(circle,rgba(255,45,117,0.42),transparent 65%)', top: -90, right: -70, animation: 'tg-blob 10s ease-in-out infinite', pointerEvents: 'none' } }),
    h('div', { style: { position: 'absolute', width: 240, height: 240, borderRadius: 999, filter: 'blur(70px)', background: 'radial-gradient(circle,rgba(245,166,35,0.4),transparent 65%)', bottom: 30, left: -80, animation: 'tg-blob 13s ease-in-out infinite', pointerEvents: 'none' } }),
    h('div', { style: { position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', zIndex: 1 } }, children),
  );

  /* ═══════════════ MAIN SCREEN ═══════════════ */
  function GamesScreen({ state, dispatch }) {
    const [view, setView] = useState('lobby'); // lobby|trivia|wyr|likely
    const [bet, setBet] = useState(null);
    const [pending, setPending] = useState(null);
    const goSuccess = () => dispatch({ type: 'goto', screen: 'success' });
    const back = () => setView('lobby');
    const startGame = (b) => { setBet(b); setView(pending); setPending(null); };
    if (view === 'lobby') return gamesShell([
      h(Lobby, { key: 'lob', onClose: goSuccess, onPick: setPending }),
      pending ? h(BetModal, { key: 'bm', game: GAMES.find(g => g.id === pending), onClose: () => setPending(null), onStart: startGame }) : null,
    ]);
    if (view === 'trivia') return gamesShell(h(Trivia, { onBack: back, bet: bet }));
    if (view === 'wyr') return gamesShell(h(WouldYouRather, { onBack: back, bet: bet }));
    return gamesShell(h(MostLikely, { onBack: back, bet: bet }));
  }

  /* bet prompt shown when a game is selected */
  function BetModal({ game, onClose, onStart }) {
    const [sel, setSel] = useState(BET_DISHES[0]);
    return h('div', { style: { position: 'absolute', inset: 0, zIndex: 60, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' } },
      h('div', { onClick: onClose, style: { position: 'absolute', inset: 0, background: 'rgba(6,4,14,0.66)', backdropFilter: 'blur(2px)' } }),
      h('div', { className: 'tg-rise', style: { position: 'relative', borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: '10px 20px 26px', background: 'linear-gradient(180deg,#241041,#160b2c)', border: '1px solid rgba(255,255,255,0.1)', borderBottom: 0 } },
        h('div', { style: { width: 40, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.2)', margin: '0 auto 16px' } }),
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 12 } },
          h('div', { style: { width: 44, height: 44, flex: 'none', borderRadius: 13, background: 'linear-gradient(140deg,#ff7a45,#e0480f)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px -6px rgba(255,90,40,0.7)' } },
            h(Icon, { name: 'utensils', size: 22, color: 'white', strokeWidth: 2.2 })),
          h('div', { style: { flex: 1, minWidth: 0 } },
            h('div', { style: { fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Bet a dish?'),
            h('div', { style: { fontSize: 12.5, color: 'rgba(255,255,255,0.62)', marginTop: 2, lineHeight: 1.35 } }, 'Playing ' + (game ? game.name : 'a game') + ' — the losing table pays for it.'))),
        h('div', { style: { display: 'flex', gap: 8, overflowX: 'auto', margin: '18px -20px 0', padding: '0 20px 2px' }, className: 'hide-scrollbar' },
          BET_DISHES.map(d => h('button', { key: d.id, onClick: () => setSel(d), style: betChip(sel && sel.id === d.id) },
            d.name, h('span', { style: { opacity: 0.7, marginLeft: 6 } }, '⃃' + d.price)))),
        h('button', { onClick: () => onStart(sel), style: Object.assign(cta('#e0480f', '#ff9f4a'), { marginTop: 20 }) },
          h(Icon, { name: 'utensils', size: 16, color: 'white' }), 'Play — Loser Buys the ' + (sel ? sel.name : 'Dish')),
        h('button', { onClick: () => onStart(null), style: ghostBtn() }, 'Just Play for Fun'),
      ),
    );
  }

  const BET_DISHES = [
    { id: 'pasta',  name: 'Truffle Pasta', price: 24 },
    { id: 'slider', name: 'Wagyu Slider',  price: 18 },
    { id: 'bass',   name: 'Sea Bass',      price: 26 },
  ];

  /* loser-pays stakes bar */
  function BetCallout({ bet, who }) {
    if (!bet) return null;
    return h('div', { style: { display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 14, background: 'linear-gradient(90deg, rgba(255,107,74,0.3), rgba(255,159,64,0.2))', border: '1px solid rgba(255,159,64,0.4)' } },
      h('div', { style: { width: 28, height: 28, flex: 'none', borderRadius: 9, background: '#ff7a45', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(255,90,40,0.5)' } },
        h(Icon, { name: 'utensils', size: 15, color: 'white', strokeWidth: 2.2 })),
      h('div', { style: { flex: 1, minWidth: 0, textAlign: 'left' } },
        h('div', { style: { fontSize: 13, fontWeight: 900, color: '#ffd7c2', letterSpacing: '-0.01em' } }, who ? who + ' buys the ' + bet.name : 'Loser buys the ' + bet.name),
        h('div', { style: { fontSize: 11, color: 'rgba(255,215,194,0.85)', marginTop: 1 } }, 'Added to their tab · ⃃' + bet.price.toFixed(2))),
    );
  }

  /* shared game-over screen */
  function EndScreen({ onBack, tag, tagColor, headline, sub, loser, bet, accentA, accentB, onReplay }) {
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      h(Confetti, null),
      h(GameHead, { onBack: onBack, tag: tag, tagColor: tagColor }),
      h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '10px 26px 30px' } },
        loser
          ? h('div', { className: 'tg-pop', style: { position: 'relative' } },
              h(Avatar, { p: loser, size: 104, ring: true }),
              h('div', { style: { position: 'absolute', right: -6, bottom: -6, width: 40, height: 40, borderRadius: 999, background: '#ff7a45', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 16px rgba(255,90,40,0.6)' } }, h(Icon, { name: 'wallet', size: 20, color: 'white' })))
          : h('div', { className: 'tg-pop', style: { width: 100, height: 100, borderRadius: 999, background: 'linear-gradient(140deg,' + accentA + ',' + accentB + ')', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 46px -8px ' + accentB } }, h(Icon, { name: 'award', size: 48, color: 'white' })),
        h('h1', { style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 40, margin: '18px 0 4px', letterSpacing: '-0.02em', lineHeight: 1 } }, headline),
        h('p', { style: { fontSize: 14, color: 'rgba(255,255,255,0.68)', margin: '0 auto', maxWidth: 264, lineHeight: 1.45 } }, sub),
        bet && h('div', { style: { width: '100%', marginTop: 20 } }, h(BetCallout, { bet: bet, who: loser ? loser.name : null })),
        h('button', { onClick: onReplay, style: cta(accentA, accentB) }, h(Icon, { name: 'refresh', size: 16, color: 'white' }), 'Play Again'),
        h('button', { onClick: onBack, style: ghostBtn() }, 'Back to Games'),
      ),
    );
  }

  const GAMES = [
    { id: 'trivia', name: 'Snack Trivia',     desc: 'Race to answer first', icon: 'zap',     g: 'linear-gradient(135deg,#7d00d4,#c026d3)', shadow: 'rgba(160,20,180,0.85)' },
    { id: 'wyr',    name: 'Would You Rather',  desc: 'Settle the debate',    icon: 'compass', g: 'linear-gradient(135deg,#f5a623,#ff4d94)', shadow: 'rgba(255,77,148,0.75)' },
    { id: 'likely', name: 'Most Likely To',    desc: 'Call out your table',  icon: 'users',   g: 'linear-gradient(135deg,#3ddc84,#22a3c9)', shadow: 'rgba(34,163,201,0.75)' },
  ];

  /* ── Lobby: invite + players + game picker ── */
  function Lobby({ onClose, onPick }) {
    const [joined, setJoined] = useState(1); // You already in
    useEffect(() => {
      const t1 = setTimeout(() => setJoined(2), 1500);
      const t2 = setTimeout(() => setJoined(3), 3200);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);
    const share = () => { if (window.qlubToast) window.qlubToast('Invite link copied — share it with your table', 'link'); };
    return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } },
      h(TopBar, { onClose: onClose, label: 'Game Night' }),
      h('div', { style: { padding: '2px 20px 40px' } },
        h('div', { className: 'tg-float', style: { display: 'flex', justifyContent: 'center', marginTop: 4, marginBottom: 4 } },
          h('div', { style: { width: 66, height: 66, borderRadius: 20, position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg,#2a0b52,#160830)', boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -4px 8px rgba(0,0,0,0.5), 0 14px 30px -8px rgba(160,20,180,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
            h('div', { style: { position: 'absolute', top: 0, bottom: 0, width: '40%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.25),transparent)', animation: 'tg-shine 4.4s ease-in-out infinite' } }),
            h(Joystick3D, { size: 50 }))),
        h('h1', { className: 'tg-rise', style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 40, textAlign: 'center', margin: '8px 0 2px', letterSpacing: '-0.02em', lineHeight: 1 } }, 'Gather the table'),
        h('p', { className: 'tg-rise', style: { animationDelay: '60ms', textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.66)', margin: '0 auto', maxWidth: 250, lineHeight: 1.45 } }, 'Invite everyone, then pick a game to play while the kitchen works.'),

        /* invite card */
        h('div', { className: 'tg-rise', style: { animationDelay: '120ms', marginTop: 20, borderRadius: 22, padding: 18, background: 'linear-gradient(160deg, rgba(255,255,255,0.11), rgba(255,255,255,0.03))', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', boxShadow: '0 14px 34px -14px rgba(0,0,0,0.6)', display: 'flex', gap: 16, alignItems: 'center' } },
          h('div', { className: 'tg-float', style: { flex: 'none', padding: 8, background: 'white', borderRadius: 18, boxShadow: '0 10px 26px rgba(0,0,0,0.4)' } }, h(QR, { size: 104 })),
          h('div', { style: { flex: 1, minWidth: 0 } },
            h('div', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Scan to join'),
            h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.6)', marginTop: 3, lineHeight: 1.4 } }, 'Point a camera at the code, or tap below to share a link.'),
            h('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 7, marginTop: 10, padding: '7px 11px', borderRadius: 9, background: 'rgba(255,255,255,0.08)', border: '1px dashed rgba(255,255,255,0.25)', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.04em' } },
              h(Icon, { name: 'qrcode', size: 13, color: '#c88bff' }), CODE),
            h('button', { onClick: share, style: { marginTop: 10, width: '100%', height: 42, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12.5, fontWeight: 800, letterSpacing: '-0.01em', color: 'white', background: 'linear-gradient(120deg,#7d00d4,#c026d3)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 } },
              h(Icon, { name: 'share', size: 14, color: 'white' }), 'Share Invite Link'),
          ),
        ),

        /* players */
        h('div', { style: { marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 } },
          h('div', { style: { display: 'flex' } },
            PLAYERS.slice(0, joined).map((p, i) => h('div', { key: p.id, className: 'tg-pop', style: { marginLeft: i ? -10 : 0 } }, h(Avatar, { p: p, size: 38, ring: true }))),
            h('div', { style: { marginLeft: -10, width: 38, height: 38, borderRadius: 999, background: 'rgba(255,255,255,0.08)', border: '1px dashed rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' } },
              h('span', { style: { position: 'absolute', inset: -1, borderRadius: 999, border: '2px solid rgba(61,220,132,0.6)', animation: 'tg-ping 1.6s ease-out infinite' } }),
              h(Icon, { name: 'plus', size: 15, color: 'rgba(255,255,255,0.6)' })),
          ),
          h('div', { style: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: 600 } }, joined + ' joined · waiting for more'),
        ),

        /* game picker */
        h('div', { className: 'tg-rise', style: { animationDelay: '160ms', fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '22px 0 10px', paddingLeft: 2 } }, 'Choose a game'),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
          GAMES.map((gm, i) => h('button', {
            key: gm.id, onClick: () => onPick(gm.id), className: 'tg-rise',
            style: { animationDelay: (200 + i * 80) + 'ms', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', border: 0, borderRadius: 20, padding: 0, position: 'relative', overflow: 'hidden', background: gm.g, boxShadow: '0 14px 30px -14px ' + gm.shadow, display: 'block' },
          },
            h('div', { style: { position: 'absolute', top: 0, bottom: 0, width: '32%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.3),transparent)', animation: 'tg-shine ' + (4.2 + i * 0.5) + 's ease-in-out infinite', pointerEvents: 'none' } }),
            h('div', { style: { position: 'relative', display: 'flex', alignItems: 'center', gap: 14, padding: '15px 15px' } },
              h('div', { style: { width: 50, height: 50, flex: 'none', borderRadius: 15, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.45), inset 0 -3px 5px rgba(0,0,0,0.28)' } },
                h(Icon, { name: gm.icon, size: 25, color: 'white', strokeWidth: 2.2 })),
              h('div', { style: { flex: 1, minWidth: 0, color: 'white' } },
                h('div', { style: { fontSize: 17, fontWeight: 900, letterSpacing: '-0.02em' } }, gm.name),
                h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.9)', marginTop: 2 } }, gm.desc)),
              h('div', { style: { width: 32, height: 32, flex: 'none', borderRadius: 999, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                h(Icon, { name: 'arrowRight', size: 17, color: 'white', strokeWidth: 2.4 }))),
          )),
        ),
      ),
    );
  }

  function Confetti() {
    const cols = ['#FFD166', '#9B30E6', '#3ddc84', '#ff6b9d', '#4dabf7', '#fff'];
    const bits = [];
    for (let i = 0; i < 42; i++) bits.push(h('span', { key: i, style: { position: 'absolute', top: -14, left: (Math.random() * 100) + '%', width: 7 + Math.random() * 5, height: 10 + Math.random() * 6, background: cols[i % cols.length], borderRadius: 2, animation: 'tg-conf ' + (1.5 + Math.random() * 1.5) + 's ease-in ' + (Math.random() * 0.7) + 's forwards' } }));
    return h('div', { style: { position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 40 } }, bits);
  }

  function GameHead({ onBack, tag, tagColor }) {
    return h('div', { style: { padding: '52px 18px 4px', display: 'flex', alignItems: 'center', gap: 10 } },
      h('button', { onClick: onBack, 'aria-label': 'Back', style: { width: 38, height: 38, borderRadius: 999, border: 0, cursor: 'pointer', background: 'rgba(255,255,255,0.12)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' } },
        h(Icon, { name: 'chevronLeft', size: 20, color: 'white' })),
      h('div', { style: { flex: 1, fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: tagColor || 'rgba(255,255,255,0.7)' } }, tag),
      h('div', { style: { display: 'flex' } }, PLAYERS.slice(0, 3).map((p, i) => h('div', { key: p.id, style: { marginLeft: i ? -8 : 0 } }, h(Avatar, { p: p, size: 26, ring: true })))),
    );
  }

  /* ═══════════════ GAME 1 · Snack Trivia ═══════════════ */
  const TRIVIA = [
    { q: 'Which fruit is about 25% air, so it floats?', a: ['Apple', 'Grape', 'Cherry'], correct: 0 },
    { q: 'Which of these never spoils if sealed?', a: ['Milk', 'Honey', 'Bread'], correct: 1 },
    { q: 'What was the table\u2019s most-ordered dish tonight?', a: ['Truffle Pasta', 'Sea Bass', 'Wagyu Slider'], correct: 0 },
  ];
  function Trivia({ onBack, bet }) {
    const [qi, setQi] = useState(0);
    const [picked, setPicked] = useState(null);
    const [score, setScore] = useState(0);
    const [done, setDone] = useState(false);
    const others = useRef({ p2: 1 + Math.floor(Math.random() * 3), p3: 1 + Math.floor(Math.random() * 3) });
    const q = TRIVIA[qi];
    const choose = (i) => {
      if (picked != null) return;
      setPicked(i);
      if (i === q.correct) setScore(s => s + 1);
      setTimeout(() => {
        if (qi + 1 < TRIVIA.length) { setQi(qi + 1); setPicked(null); }
        else setDone(true);
      }, 1100);
    };
    if (done) {
      const board = [{ p: PLAYERS[0], s: score }, { p: PLAYERS[1], s: others.current.p2 }, { p: PLAYERS[2], s: others.current.p3 }].sort((a, b) => b.s - a.s);
      const loser = board[board.length - 1].p;
      const youWon = board[0].p.id === 'you';
      return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
        h(Confetti, null),
        h(GameHead, { onBack, tag: 'Snack Trivia', tagColor: '#c88bff' }),
        h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4px 24px 30px' } },
          h('div', { className: 'tg-pop', style: { width: 88, height: 88, borderRadius: 999, background: 'linear-gradient(140deg,#c026d3,#7d00d4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 18px 46px -8px rgba(160,20,180,0.7)' } }, h(Icon, { name: 'award', size: 42, color: 'white' })),
          h('h1', { style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 36, margin: '14px 0 2px', letterSpacing: '-0.02em' } }, youWon ? 'You topped the table!' : board[0].p.name + ' wins!'),
          h('p', { style: { fontSize: 13.5, color: 'rgba(255,255,255,0.66)', margin: 0 } }, 'You scored ' + score + ' / ' + TRIVIA.length),
          h('div', { style: { width: '100%', marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 } },
            board.map((row, idx) => h('div', { key: row.p.id, style: { display: 'flex', alignItems: 'center', gap: 11, padding: '10px 13px', borderRadius: 13, background: idx === 0 ? 'rgba(192,38,211,0.18)' : idx === board.length - 1 && bet ? 'rgba(255,122,69,0.16)' : 'rgba(255,255,255,0.06)', border: '1px solid ' + (idx === 0 ? 'rgba(192,38,211,0.45)' : idx === board.length - 1 && bet ? 'rgba(255,122,69,0.4)' : 'rgba(255,255,255,0.1)') } },
              h('span', { style: { fontSize: 12, fontWeight: 800, color: 'rgba(255,255,255,0.5)', width: 14 } }, idx + 1),
              h(Avatar, { p: row.p, size: 32 }),
              h('span', { style: { flex: 1, textAlign: 'left', fontSize: 14, fontWeight: 800, letterSpacing: '-0.01em' } }, row.p.name),
              idx === board.length - 1 && bet && h('span', { style: { fontSize: 10, fontWeight: 800, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#ff9f6b' } }, 'Pays'),
              h('span', { style: { fontSize: 15, fontWeight: 900, color: idx === 0 ? '#e2a6ff' : 'white' } }, row.s))),
          ),
          bet && h('div', { style: { width: '100%', marginTop: 14 } }, h(BetCallout, { bet: bet, who: loser.name })),
          h('button', { onClick: () => { setQi(0); setPicked(null); setScore(0); setDone(false); others.current = { p2: 1 + Math.floor(Math.random() * 3), p3: 1 + Math.floor(Math.random() * 3) }; }, style: cta('#7d00d4', '#c026d3') }, h(Icon, { name: 'refresh', size: 16, color: 'white' }), 'Play Again'),
          h('button', { onClick: onBack, style: ghostBtn() }, 'Back to Games'),
        ),
      );
    }
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      h(GameHead, { onBack, tag: 'Snack Trivia', tagColor: '#c88bff' }),
      h('div', { style: { padding: '10px 22px 30px', flex: 1, display: 'flex', flexDirection: 'column' } },
        h('div', { style: { display: 'flex', gap: 6, marginBottom: 20 } }, TRIVIA.map((_, i) => h('div', { key: i, style: { flex: 1, height: 5, borderRadius: 999, background: i < qi ? '#c026d3' : i === qi ? 'rgba(192,38,211,0.5)' : 'rgba(255,255,255,0.12)' } }))),
        h('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' } }, 'Question ' + (qi + 1)),
        h('h2', { key: qi, className: 'tg-rise', style: { fontSize: 26, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, margin: '8px 0 24px', textWrap: 'balance' } }, q.q),
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 11 } },
          q.a.map((opt, i) => {
            const isPicked = picked === i, isCorrect = i === q.correct, reveal = picked != null;
            let bg = 'rgba(255,255,255,0.07)', bd = 'rgba(255,255,255,0.12)';
            if (reveal && isCorrect) { bg = 'rgba(61,220,132,0.22)'; bd = '#3ddc84'; }
            else if (reveal && isPicked) { bg = 'rgba(255,77,110,0.2)'; bd = '#ff4d6e'; }
            return h('button', { key: i, onClick: () => choose(i), style: { textAlign: 'left', cursor: reveal ? 'default' : 'pointer', fontFamily: 'inherit', border: '1.5px solid ' + bd, background: bg, color: 'white', borderRadius: 15, padding: '16px 16px', fontSize: 15.5, fontWeight: 700, letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'all .18s' } },
              opt,
              reveal && isCorrect && h(Icon, { name: 'check', size: 18, color: '#3ddc84' }),
              reveal && isPicked && !isCorrect && h(Icon, { name: 'x', size: 18, color: '#ff4d6e' }),
            );
          }),
        ),
        h('div', { style: { marginTop: 'auto', paddingTop: 20, textAlign: 'center', fontSize: 12.5, color: 'rgba(255,255,255,0.5)' } }, 'Score ' + score + ' · first to buzz wins the round'),
      ),
    );
  }

  /* ═══════════════ GAME 2 · Would You Rather ═══════════════ */
  const WYR = [
    { a: 'Free dessert for life', b: 'Never wait for a table again' },
    { a: 'Only ever eat pizza', b: 'Only ever eat sushi' },
    { a: 'Brunch every day', b: 'Late dinners every night' },
  ];
  function WouldYouRather({ onBack, bet }) {
    const [i, setI] = useState(0);
    const [pick, setPick] = useState(null);
    const [ended, setEnded] = useState(false);
    const votes = useRef(rand());
    function rand() { const a = 20 + Math.floor(Math.random() * 60); return { a: a, b: 100 - a }; }
    const choose = (side) => { if (pick) return; setPick(side); };
    const next = () => {
      if (i + 1 >= WYR.length) { setEnded(true); return; }
      setI(i + 1); setPick(null); votes.current = rand();
    };
    if (ended) {
      const loser = PLAYERS[1 + Math.floor(Math.random() * (PLAYERS.length - 1))];
      return h(EndScreen, {
        onBack, tag: 'Would You Rather', tagColor: '#ffb877',
        accentA: '#f5a623', accentB: '#ff4d94', bet: bet, loser: bet ? loser : null,
        headline: bet ? loser.name + "'s buying!" : 'Debate settled',
        sub: bet ? loser.name + ' was the odd one out most often — that\u2019s a bill with their name on it.' : 'That\u2019s all ' + WYR.length + ' rounds. Rematch the table?',
        onReplay: () => { setI(0); setPick(null); setEnded(false); votes.current = rand(); },
      });
    }
    const cur = WYR[i];
    const Side = ({ side, text, from, to }) => {
      const chosen = pick === side, reveal = !!pick, v = votes.current[side];
      return h('button', { onClick: () => choose(side), style: { flex: 1, cursor: reveal ? 'default' : 'pointer', fontFamily: 'inherit', border: 0, borderRadius: 20, padding: 0, position: 'relative', overflow: 'hidden', color: 'white', background: 'linear-gradient(150deg,' + from + ',' + to + ')', opacity: reveal && !chosen ? 0.6 : 1, transform: chosen ? 'scale(1.02)' : 'none', transition: 'all .25s', boxShadow: chosen ? '0 14px 34px -10px ' + to : 'none' } },
        h('div', { style: { padding: '26px 18px', minHeight: 150, display: 'flex', flexDirection: 'column', justifyContent: 'center' } },
          h('div', { style: { fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, textWrap: 'balance' } }, text),
          reveal && h('div', { style: { marginTop: 14 } },
            h('div', { style: { fontSize: 30, fontWeight: 900, letterSpacing: '-0.03em' } }, v + '%'),
            h('div', { style: { height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.25)', marginTop: 6, overflow: 'hidden' } }, h('div', { style: { height: '100%', width: v + '%', background: 'white', borderRadius: 999, transition: 'width .6s cubic-bezier(.2,.7,.2,1)' } })),
            h('div', { style: { fontSize: 11, color: 'rgba(255,255,255,0.85)', marginTop: 5, fontWeight: 600 } }, 'of your table'),
          ),
        ),
      );
    };
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      h(GameHead, { onBack, tag: 'Would You Rather', tagColor: '#ffb877' }),
      h('div', { style: { padding: '10px 20px 30px', flex: 1, display: 'flex', flexDirection: 'column' } },
        h('h2', { style: { textAlign: 'center', fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 30, margin: '4px 0 6px', letterSpacing: '-0.02em' } }, 'Would you rather…'),
        h('div', { style: { textAlign: 'center', fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: 14 } }, 'Round ' + (i + 1) + ' of ' + WYR.length),
        h('div', { style: { display: 'flex', gap: 12 } },
          h(Side, { side: 'a', text: cur.a, from: '#f5a623', to: '#ff4d94' }),
          h(Side, { side: 'b', text: cur.b, from: '#7d00d4', to: '#4f2bd6' }),
        ),
        !pick && h('div', { style: { textAlign: 'center', fontSize: 12.5, color: 'rgba(255,255,255,0.55)', marginTop: 16, fontWeight: 600 } }, 'Everyone taps their pick — no wrong answers'),
        pick && h('button', { onClick: next, style: Object.assign(cta('#c026d3', '#f5a623'), { marginTop: 20 }) }, i + 1 >= WYR.length ? 'See Result' : 'Next Round', h(Icon, { name: 'arrowRight', size: 16, color: 'white' })),
      ),
    );
  }

  /* ═══════════════ GAME 3 · Most Likely To ═══════════════ */
  const LIKELY = [
    '…to fall asleep right after dinner',
    '…to order the spiciest thing on the menu',
    '…to sneak a chip off your plate',
    '…to start karaoke uninvited',
    '…to forget their card at the table',
  ];
  function MostLikely({ onBack, bet }) {
    const [i, setI] = useState(0);
    const [pick, setPick] = useState(null);
    const [ended, setEnded] = useState(false);
    const choose = (id) => { if (pick) return; setPick(id); };
    const next = () => {
      if (i + 1 >= LIKELY.length) { setEnded(true); return; }
      setI(i + 1); setPick(null);
    };
    const votes = useRef({});
    if (ended) {
      const tally = {};
      Object.values(votes.current).forEach(id => { tally[id] = (tally[id] || 0) + 1; });
      let loserId = PLAYERS[0].id, max = -1;
      Object.keys(tally).forEach(id => { if (tally[id] > max) { max = tally[id]; loserId = id; } });
      const loser = PLAYERS.find(p => p.id === loserId) || PLAYERS[0];
      return h(EndScreen, {
        onBack, tag: 'Most Likely To', tagColor: '#7ef0b0',
        accentA: '#22a3c9', accentB: '#3ddc84', bet: bet, loser: bet ? loser : loser,
        headline: loser.name + ' it is!',
        sub: bet ? loser.name + ' racked up the most votes across all ' + LIKELY.length + ' rounds \u2014 the bill\u2019s theirs.' : loser.name + ' got called out most across all ' + LIKELY.length + ' rounds.',
        onReplay: () => { setI(0); setPick(null); setEnded(false); votes.current = {}; },
      });
    }
    if (!votes.current[i]) { const w = PLAYERS[Math.floor(Math.random() * PLAYERS.length)].id; votes.current[i] = w; }
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      pick && h(Confetti, null),
      h(GameHead, { onBack, tag: 'Most Likely To', tagColor: '#7ef0b0' }),
      h('div', { style: { padding: '10px 22px 30px', flex: 1, display: 'flex', flexDirection: 'column' } },
        h('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', textAlign: 'center' } }, 'Round ' + (i + 1) + ' of ' + LIKELY.length),
        h('div', { style: { fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)', textAlign: 'center', marginTop: 8 } }, 'Who is most likely…'),
        h('h2', { key: i, className: 'tg-rise', style: { textAlign: 'center', fontSize: 27, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2, margin: '10px 0 24px', textWrap: 'balance' } }, LIKELY[i]),
        h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 } },
          PLAYERS.map(p => {
            const chosen = pick === p.id, reveal = !!pick, winner = votes.current[i] === p.id;
            return h('button', { key: p.id, onClick: () => choose(p.id), style: { cursor: reveal ? 'default' : 'pointer', fontFamily: 'inherit', border: '1.5px solid ' + (reveal && winner ? '#3ddc84' : chosen ? 'rgba(255,255,255,0.4)' : 'rgba(255,255,255,0.12)'), background: reveal && winner ? 'rgba(61,220,132,0.18)' : 'rgba(255,255,255,0.06)', color: 'white', borderRadius: 18, padding: '18px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: reveal && !winner && !chosen ? 0.55 : 1, transition: 'all .2s' } },
              h(Avatar, { p: p, size: 56, ring: true }),
              h('div', { style: { fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em' } }, p.name),
              reveal && winner && h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#3ddc84' } }, 'Table\u2019s pick'),
            );
          }),
        ),
        pick && h('button', { onClick: next, style: Object.assign(cta('#22a3c9', '#3ddc84'), { marginTop: 22 }) }, i + 1 >= LIKELY.length ? 'See Result' : 'Next One', h(Icon, { name: 'arrowRight', size: 16, color: 'white' })),
      ),
    );
  }

  /* ── shared button styles ── */
  function betChip(on) {
    return { flex: 'none', cursor: 'pointer', fontFamily: 'inherit', border: '1.5px solid ' + (on ? '#ff9f6b' : 'rgba(255,255,255,0.14)'), background: on ? 'rgba(255,122,69,0.2)' : 'rgba(255,255,255,0.06)', color: 'white', borderRadius: 999, padding: '10px 15px', fontSize: 13, fontWeight: 800, letterSpacing: '-0.01em', whiteSpace: 'nowrap', transition: 'all .15s' };
  }
  function cta(from, to) {
    return { width: '100%', height: 54, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em', color: 'white', background: 'linear-gradient(120deg,' + from + ',' + to + ')', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, boxShadow: '0 12px 30px -10px ' + to, marginTop: 24 };
  }
  function ghostBtn() {
    return { width: '100%', height: 48, borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit', fontSize: 13.5, fontWeight: 700, color: 'rgba(255,255,255,0.8)', background: 'transparent', border: '1.5px solid rgba(255,255,255,0.18)', marginTop: 10 };
  }

  window.GamesEntry = GamesEntry;
  window.GamesScreen = GamesScreen;
})();
