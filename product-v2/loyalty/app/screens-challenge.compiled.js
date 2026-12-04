/* Table Duel — challenge another table to a mini-game, winner's table wins a
   shareable platter. CHALLENGER SIDE ONLY (opponent is simulated).
   Plain JS (this page has no in-browser Babel). Toggle: window.__tableChallenge. */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useRef, useCallback } = React;
  const Icon = window.Icon;
  const R = window.RESTAURANT || {};
  const MY_TABLE = R.table || '14';

  const ACCENT = '#9B30E6';
  const GOLD = '#FFD166';

  const PRIZE = {
    name: 'Mezze Sharing Platter',
    desc: 'Hummus, falafel, halloumi, warm flatbread & dips',
    value: '⃃28',
  };

  const TABLES = [
    { id: '8',  name: 'Table 8',  who: '2 guests', vibe: 'Window booth' },
    { id: '12', name: 'Table 12', who: '4 guests', vibe: 'Big group' },
    { id: '5',  name: 'Table 5',  who: '3 guests', vibe: 'Bar side' },
    { id: '21', name: 'Table 21', who: '2 guests', vibe: 'Terrace' },
  ];

  /* ── one-time keyframes ── */
  (function injectCSS() {
    if (document.getElementById('tc-anim')) return;
    const s = document.createElement('style');
    s.id = 'tc-anim';
    s.textContent = [
      '@keyframes tc-ring{0%{transform:scale(.7);opacity:.55}100%{transform:scale(2.1);opacity:0}}',
      '.tc-ring{animation:tc-ring 2s ease-out infinite}',
      '@keyframes tc-pop{0%{transform:scale(.3);opacity:0}55%{transform:scale(1.15);opacity:1}100%{transform:scale(1);opacity:1}}',
      '.tc-pop{animation:tc-pop .45s cubic-bezier(.2,.7,.3,1.4) both}',
      '@keyframes tc-count{0%{transform:scale(1.6);opacity:0}25%{transform:scale(1);opacity:1}75%{opacity:1}100%{transform:scale(.6);opacity:0}}',
      '.tc-count{animation:tc-count 1s ease-in-out both}',
      '@keyframes tc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}',
      '.tc-float{animation:tc-float 3.2s ease-in-out infinite}',
      '@keyframes tc-tap{0%{transform:scale(1)}40%{transform:scale(.9)}100%{transform:scale(1)}}',
      '.tc-tap{animation:tc-tap .16s ease-out}',
      '@keyframes tc-confetti{0%{transform:translateY(-12px) rotate(0);opacity:1}100%{transform:translateY(340px) rotate(560deg);opacity:0}}',
      '@keyframes tc-glow{0%,100%{box-shadow:0 0 0 0 rgba(155,48,230,0)}50%{box-shadow:0 0 34px 4px rgba(155,48,230,.55)}}',
      '.tc-glow{animation:tc-glow 2.2s ease-in-out infinite}',
      '@keyframes tc-tilt{0%,100%{transform:rotateX(13deg) rotateY(-17deg)}50%{transform:rotateX(5deg) rotateY(16deg)}}',
      '.tc-tilt{animation:tc-tilt 4.8s ease-in-out infinite}',
      '@keyframes tc-shine{0%{transform:translateX(-130%) rotate(8deg)}55%,100%{transform:translateX(260%) rotate(8deg)}}',
      '@keyframes tc-scorepop{0%{transform:scale(1)}50%{transform:scale(1.35)}100%{transform:scale(1)}}',
      '@media (prefers-reduced-motion:reduce){.tc-ring,.tc-float,.tc-glow,.tc-tilt{animation:none}}',
    ].join('');
    document.head.appendChild(s);
  })();

  /* ── 3D game-style Table Duel emblem ── */
  function Badge3D({ size, icon, face, edge, edge2, drop, iconFill, chip, chipFace }) {
    const s = size || 84;
    const r = Math.round(s * 0.3);
    return h('div', { style: { width: s, height: s, perspective: (s * 7) + 'px', position: 'relative', flex: 'none' } },
      h('div', {
        className: 'tc-tilt',
        style: {
          position: 'relative', width: '100%', height: '100%', borderRadius: r,
          transformStyle: 'preserve-3d', overflow: 'hidden',
          background: face,
          boxShadow: [
            '0 ' + (s * 0.055) + 'px 0 ' + edge,
            '0 ' + (s * 0.1) + 'px 0 ' + edge2,
            '0 ' + (s * 0.16) + 'px ' + (s * 0.24) + 'px -' + (s * 0.03) + 'px ' + drop,
            'inset 0 ' + (s * 0.035) + 'px ' + (s * 0.05) + 'px rgba(255,255,255,0.6)',
            'inset 0 -' + (s * 0.06) + 'px ' + (s * 0.07) + 'px rgba(0,0,0,0.35)',
          ].join(','),
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        },
      },
        h('div', { style: { position: 'absolute', top: '6%', left: '9%', right: '32%', height: '32%', borderRadius: r * 0.7, background: 'linear-gradient(180deg,rgba(255,255,255,0.65),rgba(255,255,255,0))', pointerEvents: 'none' } }),
        h('div', { className: 'tc-glow', style: { position: 'absolute', inset: 0, borderRadius: r, pointerEvents: 'none' } }),
        h('div', { style: { position: 'absolute', top: 0, bottom: 0, width: '38%', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)', animation: 'tc-shine 4.8s ease-in-out infinite', pointerEvents: 'none' } }),
        h(Icon, { name: icon, size: Math.round(s * 0.5), color: 'white', strokeWidth: 2.2, fill: iconFill || 'rgba(255,255,255,0.25)', style: { position: 'relative', filter: 'drop-shadow(0 ' + (s * 0.03) + 'px ' + (s * 0.03) + 'px rgba(0,0,0,0.5))' } }),
      ),
      chip && h('div', {
        style: {
          position: 'absolute', right: -s * 0.09, bottom: -s * 0.05,
          background: chipFace || 'linear-gradient(145deg,#ffe28c,#f0a500)', color: '#3a2600',
          fontFamily: 'inherit', fontWeight: 900, fontSize: Math.round(s * 0.2), letterSpacing: '-0.03em',
          padding: (s * 0.02) + 'px ' + (s * 0.09) + 'px', borderRadius: s * 0.2, lineHeight: 1.15,
          boxShadow: '0 ' + (s * 0.045) + 'px ' + (s * 0.09) + 'px rgba(110,70,0,0.45), inset 0 1px 0 rgba(255,255,255,0.75)',
        },
      }, chip),
    );
  }
  function DuelBadge({ size }) {
    return h(Badge3D, { size: size, icon: 'zap', face: 'linear-gradient(150deg,#c88bff 0%,#9B30E6 42%,#5a10a8 100%)', edge: '#4a0d86', edge2: '#360a63', drop: 'rgba(70,10,130,0.85)', chip: 'VS' });
  }
  function BirthdayBadge({ size }) {
    return h(Badge3D, { size: size, icon: 'gift', face: 'linear-gradient(150deg,#ffb0d6 0%,#ff4d94 42%,#c11a6b 100%)', edge: '#9e1250', edge2: '#7a0d3e', drop: 'rgba(160,20,90,0.85)' });
  }

  /* ═══════════════ ENTRY CARD (on Payment screen) ═══════════════ */
  function TableChallengeEntry({ state, dispatch }) {
    const [, force] = useState(0);
    useEffect(() => {
      const f = () => force(x => x + 1);
      const evs = ['qlub-table-challenge', 'qlub-birthday', 'qlub-treat'];
      evs.forEach(e => window.addEventListener(e, f));
      return () => evs.forEach(e => window.removeEventListener(e, f));
    }, []);
    const items = [];
    // Birthday mode takes precedence and hides the Table Duel game.
    if (window.__birthdayMode) items.push(h(BirthdayBanner, { key: 'b', state: state, dispatch: dispatch }));
    if (window.__treatMode) items.push(h(TreatBanner, { key: 't', state: state, dispatch: dispatch }));
    if (window.__tableChallenge && !window.__birthdayMode) items.push(h(DuelBanner, { key: 'd', state: state, dispatch: dispatch }));
    return items.length ? items : null;
  }

  function DuelBanner({ dispatch }) {
    return h('button', {
      onClick: () => dispatch({ type: 'goto', screen: 'challenge' }),
      className: 'tc-glow',
      style: {
        width: '100%', marginTop: 12, textAlign: 'left', cursor: 'pointer',
        border: 0, fontFamily: 'inherit', borderRadius: 16, padding: '16px 16px',
        color: 'white', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(120deg,#2a0752,#6d13c4 55%,#9B30E6)',
        display: 'flex', alignItems: 'center', gap: 13,
      },
    },
      h('div', {
        style: {
          width: 52, height: 52, flex: 'none', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
        },
      }, h(DuelBadge, { size: 40 })),
      h('div', { style: { flex: 1, minWidth: 0 } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 7 } },
          h('span', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Table Duel'),
          h('span', {
            style: {
              fontSize: 8.5, fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase',
              background: GOLD, color: '#3a2600', borderRadius: 5, padding: '2px 6px',
            },
          }, 'New'),
        ),
        h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.78)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.35 } },
          'Challenge another table — losers buy the winners a sharing platter'),
      ),
      h(Icon, { name: 'chevronRight', size: 20, color: 'rgba(255,255,255,0.75)' }),
    );
  }

  /* ═══════════════ shared chrome ═══════════════ */
  function TopBar({ onClose, label }) {
    return h('div', {
      style: {
        position: 'sticky', top: 0, zIndex: 10, padding: '52px 18px 12px',
        display: 'flex', alignItems: 'center', gap: 10,
      },
    },
      h('button', {
        onClick: onClose, 'aria-label': 'Close',
        style: {
          width: 38, height: 38, borderRadius: 999, border: 0, cursor: 'pointer',
          background: 'rgba(255,255,255,0.12)', color: 'white', display: 'flex',
          alignItems: 'center', justifyContent: 'center', flex: 'none',
        },
      }, h(Icon, { name: 'chevronLeft', size: 20, color: 'white' })),
      h('div', { style: { flex: 1, fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)' } }, label),
      h('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600 } },
        h('span', { style: { width: 7, height: 7, borderRadius: 999, background: '#3ddc84' } }),
        'Table ', MY_TABLE),
    );
  }

  const shell = (children) => h('div', {
    style: {
      minHeight: '844px', color: 'white', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      background: 'radial-gradient(120% 80% at 50% -10%, #3a0b6e 0%, #1a0435 45%, #0c0c14 100%)',
    },
  }, children);

  /* ═══════════════ MAIN SCREEN ═══════════════ */
  function ChallengeScreen({ state, dispatch }) {
    const [phase, setPhase] = useState('setup'); // setup|waiting|ready|playing|result
    const [target, setTarget] = useState(null);
    const [outcome, setOutcome] = useState(null); // {me, them, win}
    const goPay = () => dispatch({ type: 'goto', screen: 'payment' });

    if (phase === 'setup')
      return shell(h(SetupPhase, {
        target, setTarget, onClose: goPay,
        onSend: () => setPhase('waiting'),
      }));
    if (phase === 'waiting')
      return shell(h(WaitingPhase, { target, onReady: () => setPhase('ready') }));
    if (phase === 'ready')
      return shell(h(ReadyPhase, { target, onGo: () => setPhase('playing') }));
    if (phase === 'playing')
      return shell(h(PlayPhase, {
        target,
        onDone: (res) => { setOutcome(res); setPhase('result'); },
      }));
    return shell(h(ResultPhase, {
      target, outcome,
      onRematch: () => { setOutcome(null); setPhase('ready'); },
      onClaim: () => {
        if (window.qlubToast) window.qlubToast(PRIZE.name + ' added — Table ' + target + ' pays', 'award');
        goPay();
      },
      onClose: goPay,
    }));
  }

  /* ── Prize card (reused) ── */
  function PrizeCard({ compact }) {
    return h('div', {
      style: {
        borderRadius: 18, overflow: 'hidden',
        background: 'linear-gradient(135deg, rgba(255,209,102,0.16), rgba(255,209,102,0.05))',
        border: '1px solid rgba(255,209,102,0.32)',
      },
    },
      h('div', { style: { padding: compact ? '13px 15px' : '16px 16px', display: 'flex', alignItems: 'center', gap: 13 } },
        h('div', {
          style: {
            width: 48, height: 48, borderRadius: 14, flex: 'none',
            background: 'rgba(255,209,102,0.18)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          },
        }, h(Icon, { name: 'utensils', size: 24, color: GOLD })),
        h('div', { style: { flex: 1, minWidth: 0 } },
          h('div', { style: { fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: GOLD } }, "Winner's Prize"),
          h('div', { style: { fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 2 } }, PRIZE.name),
          !compact && h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.66)', marginTop: 2, lineHeight: 1.35 } }, PRIZE.desc),
        ),
        h('div', { style: { textAlign: 'right', flex: 'none' } },
          h('div', { style: { fontSize: 16, fontWeight: 800, color: GOLD, letterSpacing: '-0.02em' } }, PRIZE.value),
        ),
      ),
      /* Stakes bar — LOSER PAYS, highlighted */
      h('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: 9, padding: compact ? '9px 15px' : '11px 16px',
          background: 'linear-gradient(90deg, rgba(255,107,74,0.32), rgba(255,159,64,0.22))',
          borderTop: '1px solid rgba(255,159,64,0.4)',
        },
      },
        h('div', { style: { width: 26, height: 26, flex: 'none', borderRadius: 8, background: '#ff7a45', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(255,90,40,0.5)' } },
          h(Icon, { name: 'receipt', size: 15, color: 'white', strokeWidth: 2.2 })),
        h('div', { style: { flex: 1, minWidth: 0 } },
          h('span', { style: { fontSize: 13, fontWeight: 900, letterSpacing: '-0.01em', color: '#ffd7c2' } }, 'The losing table pays the bill'),
          !compact && h('div', { style: { fontSize: 11, color: 'rgba(255,215,194,0.8)', marginTop: 1, letterSpacing: '-0.01em' } }, 'Win and it\u2019s on them \u2014 lose and the ' + PRIZE.value + ' is on you.'),
        ),
      ),
    );
  }

  /* ═══════════════ SETUP ═══════════════ */
  function SetupPhase({ target, setTarget, onClose, onSend }) {
    return h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } },
      h(TopBar, { onClose, label: 'Table Duel' }),
      h('div', { style: { padding: '4px 20px 40px' } },
        h('div', { className: 'tc-float', style: { textAlign: 'center', margin: '18px 0 4px', display: 'flex', justifyContent: 'center' } },
          h(DuelBadge, { size: 92 }),
        ),
        h('h1', {
          style: {
            fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic',
            fontSize: 38, textAlign: 'center', margin: '14px 0 4px', letterSpacing: '-0.02em', lineHeight: 1,
          },
        }, 'Duel a table'),
        h('p', { style: { textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.66)', margin: '0 auto', maxWidth: 260, lineHeight: 1.45 } },
          'Pick a table, play a quick tap-off — the losing table foots the bill for a sharing platter.'),

        h('div', { style: { marginTop: 20 } }, h(PrizeCard, {})),

        h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '24px 0 10px', paddingLeft: 2 } }, 'Choose your rival'),
        h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
          TABLES.map(tb => {
            const on = target === tb.id;
            return h('button', {
              key: tb.id,
              onClick: () => setTarget(tb.id),
              style: {
                textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
                borderRadius: 15, padding: '13px 14px', color: 'white',
                background: on ? 'rgba(155,48,230,0.22)' : 'rgba(255,255,255,0.06)',
                border: on ? '1.5px solid ' + ACCENT : '1.5px solid rgba(255,255,255,0.1)',
                transition: 'all .15s',
              },
            },
              h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
                h('span', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, tb.name),
                on && h('span', {
                  style: { width: 18, height: 18, borderRadius: 999, background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center' },
                }, h(Icon, { name: 'check', size: 12, color: 'white' })),
              ),
              h('div', { style: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 } },
                h(Icon, { name: 'users', size: 12, color: 'rgba(255,255,255,0.5)' }), tb.who),
              h('div', { style: { fontSize: 10.5, color: 'rgba(255,255,255,0.4)', marginTop: 2 } }, tb.vibe),
            );
          }),
        ),
      ),
      /* sticky CTA */
      h('div', { style: { position: 'sticky', bottom: 0, padding: '14px 20px 26px', background: 'linear-gradient(0deg,#0c0c14 55%,transparent)' } },
        h('button', {
          onClick: () => target && onSend(),
          disabled: !target,
          style: {
            width: '100%', height: 56, borderRadius: 999, border: 0,
            cursor: target ? 'pointer' : 'default', fontFamily: 'inherit',
            fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em', color: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
            background: target ? 'linear-gradient(120deg,#7D00D4,#9B30E6)' : 'rgba(255,255,255,0.1)',
            opacity: target ? 1 : 0.55,
            boxShadow: target ? '0 12px 30px -8px rgba(155,48,230,0.8)' : 'none',
            transition: 'all .18s',
          },
        },
          h(Icon, { name: 'send', size: 17, color: 'white' }),
          target ? 'Send Challenge to Table ' + target : 'Pick a table to challenge',
        ),
      ),
    );
  }

  /* ═══════════════ WAITING ═══════════════ */
  function WaitingPhase({ target, onReady }) {
    const [accepted, setAccepted] = useState(false);
    useEffect(() => {
      const t1 = setTimeout(() => setAccepted(true), 2400);
      const t2 = setTimeout(onReady, 3700);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 30px', textAlign: 'center' } },
      h('div', { style: { position: 'relative', width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 26 } },
        !accepted && [0, 1, 2].map(i => h('span', {
          key: i, className: 'tc-ring',
          style: { position: 'absolute', width: 90, height: 90, borderRadius: 999, border: '2px solid ' + ACCENT, animationDelay: (i * 0.6) + 's' },
        })),
        h('div', {
          className: accepted ? 'tc-pop' : '',
          style: {
            width: 92, height: 92, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: accepted ? 'linear-gradient(140deg,#3ddc84,#1f9d5b)' : 'linear-gradient(140deg,#9B30E6,#5a10a8)',
            boxShadow: '0 16px 40px -8px rgba(155,48,230,0.7)', position: 'relative', zIndex: 2,
          },
        }, h(Icon, { name: accepted ? 'check' : 'send', size: 38, color: 'white' })),
      ),
      h('div', {
        key: accepted ? 'a' : 'w',
        className: 'tc-pop',
        style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 32, letterSpacing: '-0.02em' },
      }, accepted ? 'Table ' + target + ' is in!' : 'Challenge sent'),
      h('div', { style: { fontSize: 13.5, color: 'rgba(255,255,255,0.66)', marginTop: 8, maxWidth: 240, lineHeight: 1.45 } },
        accepted ? 'Get ready to tap…' : 'Waiting for Table ' + target + ' to accept the duel'),
    );
  }

  /* ═══════════════ READY (countdown) ═══════════════ */
  function ReadyPhase({ target, onGo }) {
    const [n, setN] = useState(3);
    useEffect(() => {
      if (n <= 0) { const t = setTimeout(onGo, 650); return () => clearTimeout(t); }
      const t = setTimeout(() => setN(n - 1), 1000);
      return () => clearTimeout(t);
    }, [n]);
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 30 } },
      h('div', { style: { fontSize: 12, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 6 } },
        'You  vs  Table ' + target),
      h('div', { style: { fontSize: 13.5, color: 'rgba(255,255,255,0.7)', marginBottom: 30, maxWidth: 220, lineHeight: 1.4 } },
        'Tap the platter as fast as you can for 8 seconds'),
      h('div', {
        key: n,
        className: 'tc-count',
        style: {
          fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic',
          fontSize: 120, lineHeight: 1, color: 'white',
          textShadow: '0 0 40px rgba(155,48,230,0.8)',
        },
      }, n <= 0 ? 'GO' : n),
    );
  }

  /* ═══════════════ PLAY (tap blitz) ═══════════════ */
  const DURATION = 8;
  function PlayPhase({ target, onDone }) {
    const [taps, setTaps] = useState(0);
    const [them, setThem] = useState(0);
    const [left, setLeft] = useState(DURATION);
    const [bump, setBump] = useState(0);
    const tapsRef = useRef(0);
    const themRef = useRef(0);
    // Opponent target: beatable but competitive (~30–37 taps over 8s)
    const themGoal = useRef(30 + Math.floor(Math.random() * 8));
    const startRef = useRef(Date.now());
    const doneRef = useRef(false);

    const finish = useCallback(() => {
      if (doneRef.current) return;
      doneRef.current = true;
      const me = tapsRef.current, t = themRef.current;
      onDone({ me, them: t, win: me >= t });
    }, [onDone]);

    useEffect(() => {
      const iv = setInterval(() => {
        const elapsed = (Date.now() - startRef.current) / 1000;
        const rem = Math.max(0, DURATION - elapsed);
        setLeft(rem);
        // opponent progresses toward its goal, with slight jitter
        const prog = Math.min(1, elapsed / DURATION);
        const eased = prog * prog * (3 - 2 * prog);
        const val = Math.min(themGoal.current, Math.round(eased * themGoal.current + (Math.random() < 0.3 ? 1 : 0)));
        if (val > themRef.current) { themRef.current = val; setThem(val); }
        if (rem <= 0) { clearInterval(iv); finish(); }
      }, 90);
      return () => clearInterval(iv);
    }, [finish]);

    const tap = () => {
      if (doneRef.current) return;
      tapsRef.current += 1;
      setTaps(tapsRef.current);
      setBump(b => b + 1);
    };

    const pct = (v) => Math.min(100, (v / Math.max(themGoal.current + 6, 40)) * 100);
    const leading = taps >= them;

    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      /* timer bar */
      h('div', { style: { padding: '50px 20px 0' } },
        h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 } },
          h('span', { style: { fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)' } }, 'Tap Blitz'),
          h('span', { style: { fontSize: 22, fontWeight: 800, letterSpacing: '-0.02em', color: left <= 3 ? GOLD : 'white', fontVariantNumeric: 'tabular-nums' } }, left.toFixed(1) + 's'),
        ),
        h('div', { style: { height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden' } },
          h('div', { style: { height: '100%', width: (left / DURATION * 100) + '%', background: left <= 3 ? GOLD : ACCENT, borderRadius: 999, transition: 'width .09s linear' } }),
        ),
      ),
      /* scoreboard */
      h('div', { style: { padding: '18px 20px 6px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 } },
        h(ScoreCol, { label: 'You', score: taps, on: leading, me: true, pct: pct(taps) }),
        h(ScoreCol, { label: 'Table ' + target, score: them, on: !leading, me: false, pct: pct(them) }),
      ),
      /* tap target */
      h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '10px 20px 40px' } },
        h('button', {
          key: bump,
          onClick: tap,
          className: bump ? 'tc-tap' : '',
          style: {
            width: 220, height: 220, borderRadius: 999, border: 0, cursor: 'pointer',
            background: 'radial-gradient(circle at 38% 32%, #b862ff, #7D00D4 60%, #4c0a86)',
            color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 60px -12px rgba(155,48,230,0.9), inset 0 4px 14px rgba(255,255,255,0.25)',
            WebkitTapHighlightColor: 'transparent', userSelect: 'none', touchAction: 'manipulation',
          },
        },
          h(Icon, { name: 'utensils', size: 46, color: 'white' }),
          h('div', { style: { fontSize: 15, fontWeight: 800, letterSpacing: '-0.01em', marginTop: 8 } }, 'TAP!'),
        ),
        h('div', { style: { marginTop: 20, fontSize: 12.5, color: 'rgba(255,255,255,0.55)', fontWeight: 600 } },
          leading ? "You're ahead — keep going!" : 'Table ' + target + ' is winning!'),
      ),
    );
  }

  function ScoreCol({ label, score, on, me, pct }) {
    return h('div', {
      style: {
        borderRadius: 16, padding: '12px 14px',
        background: on ? (me ? 'rgba(155,48,230,0.2)' : 'rgba(255,209,102,0.15)') : 'rgba(255,255,255,0.05)',
        border: '1px solid ' + (on ? (me ? 'rgba(155,48,230,0.5)' : 'rgba(255,209,102,0.4)') : 'rgba(255,255,255,0.1)'),
        transition: 'all .2s',
      },
    },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
        h('span', { style: { fontSize: 11.5, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, label),
        on && h('span', { style: { fontSize: 8.5, fontWeight: 800, letterSpacing: '0.08em', color: me ? '#d8a6ff' : GOLD } }, 'LEAD'),
      ),
      h('div', {
        key: score,
        style: { fontSize: 40, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, marginTop: 2, animation: 'tc-scorepop .18s ease-out', fontVariantNumeric: 'tabular-nums' },
      }, score),
      h('div', { style: { height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.12)', overflow: 'hidden', marginTop: 6 } },
        h('div', { style: { height: '100%', width: pct + '%', background: me ? ACCENT : GOLD, borderRadius: 999, transition: 'width .12s ease-out' } }),
      ),
    );
  }

  /* ═══════════════ RESULT ═══════════════ */
  function ResultPhase({ target, outcome, onRematch, onClaim, onClose }) {
    const win = outcome && outcome.win;
    return h('div', { style: { flex: 1, display: 'flex', flexDirection: 'column' } },
      win && h(Confetti, null),
      h(TopBar, { onClose, label: win ? 'You won' : 'So close' }),
      h('div', { style: { flex: 1, padding: '4px 22px 30px', display: 'flex', flexDirection: 'column' } },
        h('div', { style: { textAlign: 'center', marginTop: 8 } },
          h('div', {
            className: 'tc-pop',
            style: {
              width: 96, height: 96, borderRadius: 999, margin: '0 auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: win ? 'linear-gradient(140deg,#FFD166,#f0a500)' : 'linear-gradient(140deg,#6a4a9e,#3a2560)',
              boxShadow: win ? '0 18px 50px -8px rgba(255,209,102,0.7)' : 'none',
            },
          }, h(Icon, { name: win ? 'award' : 'zap', size: 46, color: win ? '#3a2600' : 'white' })),
          h('h1', {
            style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 42, margin: '16px 0 4px', letterSpacing: '-0.02em', lineHeight: 1 },
          }, win ? 'You won!' : 'Rematch?'),
          h('p', { style: { fontSize: 13.5, color: 'rgba(255,255,255,0.66)', margin: '0 auto', maxWidth: 260, lineHeight: 1.45 } },
            win ? 'Your table beat Table ' + target + " — they're buying the sharing platter. Go enjoy it."
                : 'Table ' + target + ' edged you out — the platter is on you this round. Rematch?'),
        ),
        /* final score */
        h('div', { style: { display: 'flex', alignItems: 'stretch', gap: 10, margin: '22px 0 4px' } },
          h(FinalScore, { label: 'You', score: outcome ? outcome.me : 0, win: win }),
          h('div', { style: { display: 'flex', alignItems: 'center', fontSize: 13, fontWeight: 800, color: 'rgba(255,255,255,0.4)' } }, 'vs'),
          h(FinalScore, { label: 'Table ' + target, score: outcome ? outcome.them : 0, win: !win }),
        ),
        win && h('div', { style: { marginTop: 18 } }, h(PrizeCard, { compact: true })),
        h('div', { style: { flex: 1 } }),
        /* CTAs */
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22 } },
          win
            ? h('button', {
                onClick: onClaim,
                style: {
                  width: '100%', height: 56, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em', color: '#3a2600',
                  background: 'linear-gradient(120deg,#FFD166,#f0a500)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                  boxShadow: '0 12px 30px -8px rgba(255,209,102,0.7)',
                },
              }, h(Icon, { name: 'utensils', size: 17, color: '#3a2600' }), 'Claim Platter for the Table')
            : h('button', {
                onClick: onRematch,
                style: {
                  width: '100%', height: 56, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit',
                  fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em', color: 'white',
                  background: 'linear-gradient(120deg,#7D00D4,#9B30E6)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                  boxShadow: '0 12px 30px -8px rgba(155,48,230,0.8)',
                },
              }, h(Icon, { name: 'zap', size: 17, color: 'white' }), 'Rematch'),
          h('button', {
            onClick: win ? onRematch : onClose,
            style: {
              width: '100%', height: 50, borderRadius: 999, cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 13.5, fontWeight: 700, letterSpacing: '-0.01em', color: 'rgba(255,255,255,0.8)',
              background: 'transparent', border: '1.5px solid rgba(255,255,255,0.18)',
            },
          }, win ? 'Play Again' : 'Back to Payment'),
        ),
      ),
    );
  }

  function FinalScore({ label, score, win }) {
    return h('div', {
      style: {
        flex: 1, borderRadius: 16, padding: '14px 12px', textAlign: 'center',
        background: win ? 'rgba(255,209,102,0.14)' : 'rgba(255,255,255,0.05)',
        border: '1px solid ' + (win ? 'rgba(255,209,102,0.4)' : 'rgba(255,255,255,0.1)'),
      },
    },
      h('div', { style: { fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.6)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, label),
      h('div', { style: { fontSize: 34, fontWeight: 800, letterSpacing: '-0.03em', color: win ? GOLD : 'white', marginTop: 2 } }, score),
      h('div', { style: { fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600 } }, 'taps'),
    );
  }

  function Confetti() {
    const cols = ['#FFD166', '#9B30E6', '#3ddc84', '#ff6b9d', '#4dabf7', '#fff'];
    const bits = [];
    for (let i = 0; i < 46; i++) {
      bits.push(h('span', {
        key: i,
        style: {
          position: 'absolute', top: -14, left: (Math.random() * 100) + '%',
          width: 7 + Math.random() * 5, height: 10 + Math.random() * 6,
          background: cols[i % cols.length], borderRadius: 2,
          animation: 'tc-confetti ' + (1.6 + Math.random() * 1.6) + 's ease-in ' + (Math.random() * 0.9) + 's forwards',
        },
      }));
    }
    return h('div', { style: { position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 30 } }, bits);
  }

  /* ═══════════════ BIRTHDAY: banner + screen ═══════════════ */
  const BDAY = {
    name: 'Mike',
    sub: 'Table ' + MY_TABLE + " · turning 30 today",
    gifts: [
      { id: 'cake',   name: 'Birthday Cake Slice', desc: 'With a candle & sparkler', price: 9,  icon: 'flame' },
      { id: 'fizz',   name: 'Bottle of Prosecco',  desc: 'Chilled, for the table',   price: 34, icon: 'droplet' },
      { id: 'fondant',name: 'Chocolate Fondant',   desc: 'Molten centre, two spoons', price: 11, icon: 'utensils' },
      { id: 'martini',name: 'Espresso Martini',    desc: 'A birthday nightcap',       price: 14, icon: 'star' },
    ],
  };

  function BirthdayBanner({ state, dispatch }) {
    return h('button', {
      onClick: () => dispatch({ type: 'goto', screen: 'birthday' }),
      className: 'tc-glow',
      style: {
        width: '100%', marginTop: 12, textAlign: 'left', cursor: 'pointer',
        border: 0, fontFamily: 'inherit', borderRadius: 16, padding: '16px 16px',
        color: 'white', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(120deg,#5a0a3e,#b5185f 55%,#ff4d94)',
        display: 'flex', alignItems: 'center', gap: 13,
      },
    },
      h('div', { style: { width: 52, height: 52, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        h(BirthdayBadge, { size: 40 })),
      h('div', { style: { flex: 1, minWidth: 0 } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 7 } },
          h('span', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, "Hey — it's " + BDAY.name + "'s birthday!"),
          h('span', { style: { fontSize: 8.5, fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: '#ffd166', color: '#3a2600', borderRadius: 5, padding: '2px 6px' } }, 'Today'),
        ),
        h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.82)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.35 } },
          'Buy them something special \u2014 we\u2019ll surprise the table'),
      ),
      h(Icon, { name: 'chevronRight', size: 20, color: 'rgba(255,255,255,0.8)' }),
    );
  }

  const bdayShell = (children) => h('div', {
    style: {
      minHeight: '844px', color: 'white', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      background: 'radial-gradient(120% 80% at 50% -10%, #7a1152 0%, #360a3a 46%, #0c0c14 100%)',
    },
  }, children);

  function BirthdayScreen({ state, dispatch }) {
    const [sel, setSel] = useState('cake');
    const [msg, setMsg] = useState('');
    const goPay = () => dispatch({ type: 'goto', screen: 'payment' });
    const gift = BDAY.gifts.find(g => g.id === sel);
    const send = () => {
      if (window.qlubToast) window.qlubToast('Surprise for ' + BDAY.name + ' sent to the kitchen', 'gift');
      goPay();
    };
    return bdayShell(
      h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } },
        h(TopBar, { onClose: goPay, label: 'Birthday Surprise' }),
        h('div', { style: { padding: '4px 20px 40px' } },
          h('div', { className: 'tc-float', style: { textAlign: 'center', margin: '18px 0 4px', display: 'flex', justifyContent: 'center' } },
            h(BirthdayBadge, { size: 92 })),
          h('h1', { style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 38, textAlign: 'center', margin: '14px 0 4px', letterSpacing: '-0.02em', lineHeight: 1 } },
            "It's " + BDAY.name + "'s birthday"),
          h('p', { style: { textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.68)', margin: '0 auto', maxWidth: 272, lineHeight: 1.45 } },
            'Send a treat to the table \u2014 we\u2019ll keep it a secret until it arrives.'),

          /* person card */
          h('div', { style: { marginTop: 20, borderRadius: 16, padding: '13px 15px', display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' } },
            h('div', { style: { width: 44, height: 44, borderRadius: 999, flex: 'none', background: 'linear-gradient(140deg,#ff8ac2,#c11a6b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18 } }, BDAY.name[0]),
            h('div', { style: { flex: 1, minWidth: 0 } },
              h('div', { style: { fontSize: 15, fontWeight: 800, letterSpacing: '-0.02em' } }, BDAY.name),
              h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.6)', marginTop: 1 } }, BDAY.sub)),
            h('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 10.5, fontWeight: 700, color: '#ffd166', background: 'rgba(255,209,102,0.15)', borderRadius: 999, padding: '5px 10px' } },
              h(Icon, { name: 'gift', size: 12, color: '#ffd166' }), 'Birthday'),
          ),

          h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '24px 0 10px', paddingLeft: 2 } }, 'Pick a surprise'),
          h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
            BDAY.gifts.map(g => {
              const on = sel === g.id;
              return h('button', {
                key: g.id, onClick: () => setSel(g.id),
                style: {
                  textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 15, padding: '13px 14px', color: 'white',
                  background: on ? 'rgba(255,77,148,0.2)' : 'rgba(255,255,255,0.06)',
                  border: on ? '1.5px solid #ff4d94' : '1.5px solid rgba(255,255,255,0.1)',
                  transition: 'all .15s',
                },
              },
                h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
                  h('div', { style: { width: 34, height: 34, borderRadius: 10, background: on ? 'rgba(255,77,148,0.25)' : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                    h(Icon, { name: g.icon, size: 18, color: on ? '#ffb0d6' : 'rgba(255,255,255,0.75)' })),
                  on && h('span', { style: { width: 18, height: 18, borderRadius: 999, background: '#ff4d94', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Icon, { name: 'check', size: 12, color: 'white' })),
                ),
                h('div', { style: { fontSize: 13.5, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 9 } }, g.name),
                h('div', { style: { fontSize: 10.5, color: 'rgba(255,255,255,0.55)', marginTop: 2, lineHeight: 1.3 } }, g.desc),
                h('div', { style: { fontSize: 13, fontWeight: 800, color: '#ffb0d6', marginTop: 6 } }, '⃃' + g.price.toFixed(2)),
              );
            }),
          ),

          /* message */
          h('div', { style: { marginTop: 14 } },
            h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 8, paddingLeft: 2 } }, 'Add a note (optional)'),
            h('textarea', {
              value: msg, onChange: e => setMsg(e.target.value), rows: 2,
              placeholder: 'Have an inside joke you want the waiter to say to ' + BDAY.name + '?',
              style: {
                width: '100%', border: '1px solid rgba(255,255,255,0.14)', outline: 'none',
                background: 'rgba(255,255,255,0.06)', color: 'white', fontFamily: 'inherit',
                fontSize: 13.5, lineHeight: 1.4, borderRadius: 12, padding: '13px 14px', letterSpacing: '-0.01em',
                resize: 'none', display: 'block',
              },
            }),
          ),
        ),
        /* sticky CTA */
        h('div', { style: { position: 'sticky', bottom: 0, padding: '14px 20px 26px', background: 'linear-gradient(0deg,#0c0c14 55%,transparent)' } },
          h('button', {
            onClick: send,
            style: {
              width: '100%', height: 56, borderRadius: 999, border: 0, cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em', color: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
              background: 'linear-gradient(120deg,#c11a6b,#ff4d94)',
              boxShadow: '0 12px 30px -8px rgba(255,77,148,0.8)',
            },
          },
            h(Icon, { name: 'gift', size: 17, color: 'white' }),
            'Send ' + BDAY.name + "'s Surprise · ⃃" + (gift ? gift.price.toFixed(2) : '0.00')),
        ),
      ),
    );
  }

  /* ═══════════════ TREAT: buy someone at another table a drink ═══════════════ */
  const TREAT = {
    drinks: [
      { id: 'lager',  name: 'Pint of Lager',    desc: 'Ice-cold draught',      price: 6.5,  icon: 'droplet' },
      { id: 'wine',   name: 'House Red, 175ml',  desc: 'A generous glass',      price: 8,    icon: 'droplet' },
      { id: 'negroni',name: 'Negroni',           desc: 'Bittersweet & stirred', price: 12,   icon: 'star' },
      { id: 'soft',   name: 'Soft Drink',        desc: 'Anything from the bar', price: 3.5,  icon: 'droplet' },
    ],
  };

  function TreatBanner({ dispatch }) {
    return h('button', {
      onClick: () => dispatch({ type: 'goto', screen: 'treat' }),
      className: 'tc-glow',
      style: {
        width: '100%', marginTop: 12, textAlign: 'left', cursor: 'pointer',
        border: 0, fontFamily: 'inherit', borderRadius: 16, padding: '16px 16px',
        color: 'white', position: 'relative', overflow: 'hidden',
        background: 'linear-gradient(120deg,#4a2c02,#c47a10 55%,#f5a623)',
        display: 'flex', alignItems: 'center', gap: 13,
      },
    },
      h('div', { style: { width: 52, height: 52, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
        h(TreatBadge, { size: 40 })),
      h('div', { style: { flex: 1, minWidth: 0 } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: 7 } },
          h('span', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Send a Drink'),
          h('span', { style: { fontSize: 8.5, fontWeight: 800, letterSpacing: '0.09em', textTransform: 'uppercase', background: '#fff0d0', color: '#5a3a00', borderRadius: 5, padding: '2px 6px' } }, 'New'),
        ),
        h('div', { style: { fontSize: 11.5, color: 'rgba(255,255,255,0.85)', marginTop: 3, letterSpacing: '-0.01em', lineHeight: 1.35 } },
          'Spot someone across the room? Buy their table a round'),
      ),
      h(Icon, { name: 'chevronRight', size: 20, color: 'rgba(255,255,255,0.8)' }),
    );
  }

  function TreatBadge({ size }) {
    return h(Badge3D, { size: size, icon: 'droplet', face: 'linear-gradient(150deg,#ffd98b 0%,#f5a623 42%,#b45309 100%)', edge: '#8a4a05', edge2: '#6b3803', drop: 'rgba(150,80,10,0.85)' });
  }

  const treatShell = (children) => h('div', {
    style: {
      minHeight: '844px', color: 'white', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
      background: 'radial-gradient(120% 80% at 50% -10%, #5a3705 0%, #2a1a06 46%, #0c0c14 100%)',
    },
  }, children);

  function TreatScreen({ state, dispatch }) {
    const [table, setTable] = useState(null);
    const [item, setItem] = useState('lager');
    const [custom, setCustom] = useState('');
    const [note, setNote] = useState('');
    const goPay = () => dispatch({ type: 'goto', screen: 'payment' });
    const isCustom = item === 'custom';
    const chosen = TREAT.drinks.find(d => d.id === item);
    const canSend = table && (!isCustom || custom.trim());
    const send = () => {
      if (!canSend) return;
      const what = isCustom ? (custom.trim() || 'A treat') : chosen.name;
      if (window.qlubToast) window.qlubToast(what + ' sent to Table ' + table, 'gift');
      goPay();
    };
    const AMBER = '#f5a623';
    return treatShell(
      h('div', { style: { flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' } },
        h(TopBar, { onClose: goPay, label: 'Send a Drink' }),
        h('div', { style: { padding: '4px 20px 40px' } },
          h('div', { className: 'tc-float', style: { textAlign: 'center', margin: '18px 0 4px', display: 'flex', justifyContent: 'center' } },
            h(TreatBadge, { size: 92 })),
          h('h1', { style: { fontFamily: '"Instrument Serif", Georgia, serif', fontStyle: 'italic', fontSize: 38, textAlign: 'center', margin: '14px 0 4px', letterSpacing: '-0.02em', lineHeight: 1 } },
            'Buy someone a drink'),
          h('p', { style: { textAlign: 'center', fontSize: 13, color: 'rgba(255,255,255,0.68)', margin: '0 auto', maxWidth: 274, lineHeight: 1.45 } },
            'Send a drink \u2014 or anything off the menu \u2014 to another table, with a note.'),

          /* choose table */
          h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '22px 0 10px', paddingLeft: 2 } }, 'Send it to'),
          h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
            TABLES.map(tb => {
              const on = table === tb.id;
              return h('button', {
                key: tb.id, onClick: () => setTable(tb.id),
                style: {
                  textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 15, padding: '13px 14px', color: 'white',
                  background: on ? 'rgba(245,166,35,0.2)' : 'rgba(255,255,255,0.06)',
                  border: on ? '1.5px solid ' + AMBER : '1.5px solid rgba(255,255,255,0.1)', transition: 'all .15s',
                },
              },
                h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
                  h('span', { style: { fontSize: 14.5, fontWeight: 800, letterSpacing: '-0.02em' } }, tb.name),
                  on && h('span', { style: { width: 18, height: 18, borderRadius: 999, background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Icon, { name: 'check', size: 12, color: '#3a2600' })),
                ),
                h('div', { style: { fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 5 } },
                  h(Icon, { name: 'users', size: 12, color: 'rgba(255,255,255,0.5)' }), tb.who),
                h('div', { style: { fontSize: 10.5, color: 'rgba(255,255,255,0.4)', marginTop: 2 } }, tb.vibe),
              );
            }),
          ),

          /* choose what */
          h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: '22px 0 10px', paddingLeft: 2 } }, 'What are you sending?'),
          h('div', { style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 } },
            TREAT.drinks.map(d => {
              const on = item === d.id;
              return h('button', {
                key: d.id, onClick: () => setItem(d.id),
                style: {
                  textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', borderRadius: 15, padding: '13px 14px', color: 'white',
                  background: on ? 'rgba(245,166,35,0.2)' : 'rgba(255,255,255,0.06)',
                  border: on ? '1.5px solid ' + AMBER : '1.5px solid rgba(255,255,255,0.1)', transition: 'all .15s',
                },
              },
                h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
                  h('div', { style: { width: 34, height: 34, borderRadius: 10, background: on ? 'rgba(245,166,35,0.25)' : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                    h(Icon, { name: d.icon, size: 18, color: on ? '#ffd98b' : 'rgba(255,255,255,0.75)' })),
                  on && h('span', { style: { width: 18, height: 18, borderRadius: 999, background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Icon, { name: 'check', size: 12, color: '#3a2600' })),
                ),
                h('div', { style: { fontSize: 13.5, fontWeight: 800, letterSpacing: '-0.02em', marginTop: 9 } }, d.name),
                h('div', { style: { fontSize: 10.5, color: 'rgba(255,255,255,0.55)', marginTop: 2, lineHeight: 1.3 } }, d.desc),
                h('div', { style: { fontSize: 13, fontWeight: 800, color: '#ffd98b', marginTop: 6 } }, '⃃' + d.price.toFixed(2)),
              );
            }),
          ),
          /* something else */
          h('button', {
            onClick: () => setItem('custom'),
            style: {
              width: '100%', marginTop: 10, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit',
              borderRadius: 15, padding: '13px 14px', color: 'white', display: 'flex', alignItems: 'center', gap: 11,
              background: isCustom ? 'rgba(245,166,35,0.2)' : 'rgba(255,255,255,0.06)',
              border: isCustom ? '1.5px solid ' + AMBER : '1.5px solid rgba(255,255,255,0.1)', transition: 'all .15s',
            },
          },
            h('div', { style: { width: 34, height: 34, flex: 'none', borderRadius: 10, background: isCustom ? 'rgba(245,166,35,0.25)' : 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
              h(Icon, { name: 'utensils', size: 18, color: isCustom ? '#ffd98b' : 'rgba(255,255,255,0.75)' })),
            h('div', { style: { flex: 1, minWidth: 0 } },
              h('div', { style: { fontSize: 13.5, fontWeight: 800, letterSpacing: '-0.02em' } }, 'Something else'),
              h('div', { style: { fontSize: 10.5, color: 'rgba(255,255,255,0.55)', marginTop: 2 } }, 'Send anything from the menu')),
            isCustom && h('span', { style: { width: 18, height: 18, borderRadius: 999, background: AMBER, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' } }, h(Icon, { name: 'check', size: 12, color: '#3a2600' })),
          ),
          isCustom && h('input', {
            value: custom, onChange: e => setCustom(e.target.value),
            placeholder: 'e.g. a slice of the chocolate tart',
            style: {
              width: '100%', marginTop: 10, border: '1px solid rgba(255,255,255,0.14)', outline: 'none',
              background: 'rgba(255,255,255,0.06)', color: 'white', fontFamily: 'inherit',
              fontSize: 13.5, borderRadius: 12, padding: '13px 14px', letterSpacing: '-0.01em',
            },
          }),

          /* note */
          h('div', { style: { marginTop: 16 } },
            h('div', { style: { fontSize: 10.5, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 8, paddingLeft: 2 } }, 'Add a note (optional)'),
            h('textarea', {
              value: note, onChange: e => setNote(e.target.value), rows: 2,
              placeholder: 'This one\u2019s on us \u2014 enjoy the night!',
              style: {
                width: '100%', border: '1px solid rgba(255,255,255,0.14)', outline: 'none',
                background: 'rgba(255,255,255,0.06)', color: 'white', fontFamily: 'inherit',
                fontSize: 13.5, lineHeight: 1.4, borderRadius: 12, padding: '13px 14px', letterSpacing: '-0.01em',
                resize: 'none', display: 'block',
              },
            }),
          ),
        ),
        /* sticky CTA */
        h('div', { style: { position: 'sticky', bottom: 0, padding: '14px 20px 26px', background: 'linear-gradient(0deg,#0c0c14 55%,transparent)' } },
          h('button', {
            onClick: send, disabled: !canSend,
            style: {
              width: '100%', height: 56, borderRadius: 999, border: 0, cursor: canSend ? 'pointer' : 'default', fontFamily: 'inherit',
              fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
              background: canSend ? 'linear-gradient(120deg,#f5a623,#ffd98b)' : 'rgba(255,255,255,0.1)',
              color: canSend ? '#3a2600' : 'rgba(255,255,255,0.6)',
              opacity: canSend ? 1 : 0.7,
              boxShadow: canSend ? '0 12px 30px -8px rgba(245,166,35,0.8)' : 'none', transition: 'all .18s',
            },
          },
            h(Icon, { name: 'send', size: 17, color: canSend ? '#3a2600' : 'rgba(255,255,255,0.6)' }),
            !table ? 'Pick a table' : (isCustom ? 'Send to Table ' + table : 'Send to Table ' + table + ' · ⃃' + chosen.price.toFixed(2))),
        ),
      ),
    );
  }

  window.TableChallengeEntry = TableChallengeEntry;
  window.ChallengeScreen = ChallengeScreen;
  window.BirthdayScreen = BirthdayScreen;
  window.TreatScreen = TreatScreen;
})();
