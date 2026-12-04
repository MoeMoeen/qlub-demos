/* Tip: team bubble — plain-JS build of loyalty/tip-team-card.jsx
   (ported from the Simplified with Social Dining variant). */
(function () {
  var h = React.createElement;

  var TIP_CAPS = ['Thanks for dining with us', 'Thanks all the same', "That's kind — thank you", "Generous! They'll be thrilled", 'Really generous — thank you', 'Amazing — you made their day', 'A total legend — huge thanks!'];
  var _ssm = function (a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  var _ANCH = [[0, .04], [10, .45], [15, .74], [20, 1]];
  function joyForPct(p) {
    if (!(p > 0)) return .04;
    for (var i = 1; i < _ANCH.length; i++) {
      if (p <= _ANCH[i][0]) { var a = _ANCH[i - 1][0], av = _ANCH[i - 1][1], b = _ANCH[i][0], bv = _ANCH[i][1]; return av + (bv - av) * (p - a) / (b - a); }
    }
    return 1;
  }
  var joyLevel = function (j) { return j < .08 ? 0 : j < .24 ? 1 : j < .44 ? 2 : j < .64 ? 3 : j < .75 ? 4 : j < .92 ? 5 : 6; };

  function TipFace(props) {
    var joy = props.joy, size = props.size == null ? 13 : props.size;
    var mw = 6.4 + joy * 3.4, sx = 12 - mw / 2, ex = 12 + mw / 2, sy = 15.2, cy = 15.2 + (Math.max(joy, .32) - .16) * 9.6;
    var omT = _ssm(.55, .85, joy), om = omT < .5 ? 0 : omT;
    var dots = 1 - _ssm(.12, .4, joy), arcOp = _ssm(.2, .5, joy), arch = .8 + joy * 1.9;
    var bl = _ssm(.3, .65, joy) * .42, sp = _ssm(.55, .85, joy), te = _ssm(.78, .96, joy);
    return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', style: { overflow: 'visible', display: 'block' } },
      h('circle', { cx: '12', cy: '12', r: '11', fill: '#FBEBD0' }),
      h('circle', { cx: '12', cy: '12', r: '11', fill: 'none', stroke: 'rgba(184,134,47,.35)', strokeWidth: '0.7' }),
      bl > .01 && h('g', { opacity: bl }, h('circle', { cx: '6.3', cy: '13.6', r: '1.2', fill: '#E6785A' }), h('circle', { cx: '17.7', cy: '13.6', r: '1.2', fill: '#E6785A' })),
      dots > .01 && h('g', { opacity: dots }, h('circle', { cx: '8.7', cy: '10.6', r: '1.05', fill: '#7A4A12' }), h('circle', { cx: '15.3', cy: '10.6', r: '1.05', fill: '#7A4A12' })),
      arcOp > .01 && h('g', { opacity: arcOp, stroke: '#7A4A12', strokeWidth: '1.5', strokeLinecap: 'round', fill: 'none' },
        h('path', { d: 'M7.2 11 Q8.75 ' + (11 - arch) + ' 10.3 11' }),
        h('path', { d: 'M13.7 11 Q15.25 ' + (11 - arch) + ' 16.8 11' })),
      omT < .5 && h('path', { d: 'M' + sx + ' ' + sy + ' Q 12 ' + cy + ' ' + ex + ' ' + sy, stroke: '#7A4A12', strokeWidth: '1.6', strokeLinecap: 'round', fill: 'none' }),
      om > .01 && h('g', { opacity: om, style: { transformOrigin: '12px 16px', transform: 'scale(' + (.82 + .32 * joy).toFixed(3) + ')' } },
        h('path', { d: 'M8 14.2 Q12 15.4 16 14.2 Q15.2 19.4 12 19.4 Q8.8 19.4 8 14.2 Z', fill: '#7A2E12' }),
        h('path', { d: 'M8.9 14.7 Q12 15.6 15.1 14.7 L14.8 15.9 Q12 16.6 9.2 15.9 Z', fill: '#fff' }),
        h('ellipse', { cx: '12', cy: '18.3', rx: '2.1', ry: '1.3', fill: '#E8836F' })),
      te > .01 && h('g', { opacity: te, fill: '#6FC0E8' },
        h('path', { d: 'M6.2 12.6 q1.1 1.7 0 2.8 q-1.1 -1.1 0 -2.8 Z' }),
        h('path', { d: 'M17.8 12.6 q1.1 1.7 0 2.8 q-1.1 -1.1 0 -2.8 Z' })),
      sp > .01 && h('g', { opacity: sp, stroke: '#E0A93B', strokeWidth: '1.3', strokeLinecap: 'round' },
        h('path', { d: 'M3 4.4v2.4M1.8 5.6h2.4' }),
        h('path', { d: 'M20.8 7.2v2.2M19.7 8.3h2.2' })));
  }

  var TIP_TEAM = [
    { n: 'Mia', src: 'assets/avatars/avatar-2.png' },
    { n: 'Tom', src: 'assets/avatars/avatar-1.png' },
    { n: 'Sara', src: 'assets/avatars/avatar-3.png' }
  ];
  var tipGlyphSize = function () { return 34; };

  function TipHand(props) {
    var left = props.side === 'l';
    var wrap = { position: 'absolute', top: 7, width: 12, height: 17, transform: left ? 'rotate(-10deg)' : 'rotate(10deg)', pointerEvents: 'none' };
    wrap[left ? 'left' : 'right'] = -3;
    return h('span', { style: wrap },
      h('svg', { width: '12', height: '17', viewBox: '0 0 16 22', fill: 'none' },
        h('g', { transform: left ? undefined : 'translate(16,0) scale(-1,1)' },
          h('g', { stroke: '#C9903F', strokeWidth: '1', strokeLinejoin: 'round' },
            h('rect', { x: '3.2', y: '3.4', width: '2.6', height: '8', rx: '1.3', fill: '#F5CE96' }),
            h('rect', { x: '6.4', y: '2.2', width: '2.6', height: '9.2', rx: '1.3', fill: '#F5CE96' }),
            h('rect', { x: '9.6', y: '3.4', width: '2.6', height: '8', rx: '1.3', fill: '#F5CE96' }),
            h('path', { d: 'M2.4 9.6h10.4a1.6 1.6 0 011.6 1.6v4.2a4.8 4.8 0 01-4.8 4.8H5.6A4.8 4.8 0 01.8 15.4v-4.2a1.6 1.6 0 011.6-1.6z', fill: '#F5CE96' })),
          h('path', { d: 'M13.6 1.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5.5-1.3z', fill: '#E9A62E' }))));
  }

  function useTipIdentity() {
    var read = function () {
      try {
        var v = JSON.parse(localStorage.getItem('__om_tweaks_' + (location.pathname || '')) || '{}');
        return v.tipTeamIdentity || 'named';
      } catch (e) { return 'named'; }
    };
    var st = React.useState(read), m = st[0], set = st[1];
    React.useEffect(function () {
      var f = function () { set(read()); };
      window.addEventListener('tweakchange', f);
      return function () { window.removeEventListener('tweakchange', f); };
    }, []);
    return m;
  }

  var TIP_KEYFRAMES = '@keyframes tipfloat{0%{opacity:0;transform:translateY(4px) scale(.7)}25%{opacity:1;transform:translateY(-4px) scale(1.05)}100%{opacity:0;transform:translateY(-26px) scale(1)}}@keyframes tippop{0%{transform:scale(1)}40%{transform:scale(1.16)}100%{transform:scale(1)}}@keyframes tipcapin{0%{opacity:0;transform:translateY(5px)}100%{opacity:1;transform:none}}';

  function TipTeamCard(props) {
    var myBase = props.myBase, tip = props.tip, setTip = props.setTip, tipMode = props.tipMode, setTipMode = props.setTipMode, customTip = props.customTip, setCustomTip = props.setCustomTip;
    var QP = window.__qp ? window.__qp() : { tipVals: [10, 15, 20], tipFx: false, tipPopIdx: 0 };
    var TIPS = QP.tipVals || [10, 15, 20], FX = !!QP.tipFx, roundAmt = props.roundAmt || 0;
    var customAmt = Math.max(0, parseFloat(customTip) || 0);
    var amount = tipMode === 'custom' ? customAmt : tipMode === 'fixed' ? tip : tipMode === 'round' ? roundAmt : myBase * tip / 100;
    var pct = myBase > 0 ? amount / myBase * 100 : 0;
    var joy = joyForPct(pct);
    var bs = React.useState([]), bursts = bs[0], setBursts = bs[1];
    var ps = React.useState(0), pop = ps[0], setPop = ps[1];
    var es = React.useState(false), editing = es[0], setEditing = es[1];
    var inputRef = React.useRef(null);

    var celebrate = function (p) {
      if (!(p > 0)) return;
      var id = Date.now();
      setBursts(function (b) { return b.concat([{ id: id, joy: joyForPct(p), pct: p }]); });
      setTimeout(function () { setBursts(function (b) { return b.filter(function (x) { return x.id !== id; }); }); }, 1300);
      setPop(function (n) { return n + 1; });
    };
    var pickPct = function (t) { setTip(t); setTipMode(FX ? 'fixed' : 'pct'); setCustomTip(''); setEditing(false); celebrate(FX ? (myBase > 0 ? t / myBase * 100 : 0) : t); };
    var openCustom = function () {
      setTipMode('custom'); setEditing(true);
      if (!customTip) setCustomTip((myBase * 0.15).toFixed(2));
      setTimeout(function () { if (inputRef.current) { inputRef.current.focus(); inputRef.current.select(); } }, 0);
    };
    var tileStyle = function (on) {
      return {
        height: 44, border: 0, cursor: 'pointer', fontFamily: 'inherit', borderRadius: 12,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 1,
        transition: 'all 140ms', background: on ? 'var(--ink-800)' : 'var(--surface-app)', color: on ? '#fff' : 'var(--text-heading)'
      };
    };
    var anon = useTipIdentity() === 'anon';

    return h('div', { style: { marginTop: 12, background: 'white', borderRadius: 16, padding: '14px 16px', boxShadow: '0 2px 18px rgba(0,0,0,0.05)' } },
      h('style', null, TIP_KEYFRAMES),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: anon ? 6 : 10 } },
        h('div', { style: { display: 'flex', flex: 'none', position: 'relative', paddingTop: anon ? 0 : 6 } },
          anon
            ? h('div', { style: { width: 44, position: 'relative', display: 'grid', placeItems: 'center', animation: pop ? 'tippop 420ms cubic-bezier(.2,0,0,1)' : 'none' } },
                h(TipFace, { joy: joy, size: tipGlyphSize(pct) }),
                pct >= 17.5 && h(TipHand, { side: 'l' }),
                pct >= 17.5 && h(TipHand, { side: 'r' }))
            : h('div', { style: { display: 'flex' } },
                TIP_TEAM.map(function (m, i) {
                  return h('img', {
                    key: m.n, src: m.src, width: '32', height: '32', alt: m.n,
                    style: {
                      borderRadius: 999, objectFit: 'cover', display: 'block', border: '2px solid #fff',
                      marginLeft: i ? -11 : 0, animation: pop ? 'tippop 420ms cubic-bezier(.2,0,0,1) ' + (i * 70) + 'ms' : 'none'
                    }
                  });
                })),
          bursts.map(function (b) {
            return [0, 1, 2].map(function (k) {
              return h('span', {
                key: b.id + '-' + k,
                style: { position: 'absolute', left: (anon ? 4 : 12) + k * 22, top: anon ? -6 : 2, pointerEvents: 'none', animation: 'tipfloat 900ms ease-out ' + (k * 90) + 'ms forwards', opacity: 0 }
              }, h(TipFace, { joy: b.joy, size: anon ? 15 : 13 }));
            });
          })),
        h('div', { style: { flex: 1, minWidth: 0, background: 'var(--surface-app)', borderRadius: 12, borderBottomLeftRadius: 4, padding: '8px 10px' } },
          h('div', { key: TIP_CAPS[joyLevel(joy)], style: { fontSize: 11.5, fontWeight: 600, color: 'var(--text-heading)', letterSpacing: '-0.01em', animation: 'tipcapin 260ms cubic-bezier(.2,0,0,1) both' } }, TIP_CAPS[joyLevel(joy)]),
          h('div', { style: { display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 10, color: 'var(--text-secondary)', marginTop: 1 } },
            h('span', null, anon ? 'Shared evenly across the floor team' : 'Split evenly between the three')))),
      h('div', { style: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: 'var(--text-secondary)', margin: '4px 0 0' } },
        h('svg', { width: '11', height: '11', viewBox: '0 0 24 24', fill: 'none', style: { flex: 'none' } },
          h('path', { d: 'M20 6 9 17l-5-5', stroke: 'var(--status-live)', strokeWidth: '3', strokeLinecap: 'round', strokeLinejoin: 'round' })),
        h('span', { style: { whiteSpace: 'nowrap' } },
          anon
            ? h(React.Fragment, null, 'Goes to ', h('b', { style: { color: 'var(--text-heading)', fontWeight: 700 } }, 'tonight\u2019s service team'), ' \u00B7 100% passed on')
            : h(React.Fragment, null, 'Served by ', h('b', { style: { color: 'var(--text-heading)', fontWeight: 700 } }, 'Mia, Tom & Sara'), ' \u00B7 verified staff'))),
      h('div', { style: { marginTop: 12 } },
        editing
          ? h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, height: 44, maxWidth: '100%' } },
              h('button', {
                onClick: function () { setEditing(false); setTipMode('pct'); setCustomTip(''); },
                'aria-label': 'Back to tip options',
                style: { flex: 'none', width: 38, height: 42, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 0, cursor: 'pointer', borderRadius: 12, background: 'var(--surface-app)', fontFamily: 'inherit' }
              }, h('svg', { width: '15', height: '15', viewBox: '0 0 24 24', fill: 'none' }, h('path', { d: 'M15 18l-6-6 6-6', stroke: 'var(--text-secondary)', strokeWidth: '2.2', strokeLinecap: 'round', strokeLinejoin: 'round' }))),
              h('label', { style: { flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 6, height: 42, padding: '0 12px', borderRadius: 12, background: 'var(--surface-app)', boxShadow: 'inset 0 0 0 1.5px var(--line-400)', cursor: 'text', overflow: 'hidden' } },
                h('span', { style: { fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)' } }, '⃃'),
                h('input', {
                  ref: inputRef, type: 'text', inputMode: 'decimal', placeholder: '0.00', value: customTip, size: '1',
                  onChange: function (e) { setCustomTip(e.target.value.replace(/[^0-9.]/g, '')); },
                  style: { flex: 1, width: '100%', minWidth: 0, border: 0, outline: 0, background: 'none', fontFamily: 'inherit', fontSize: 16, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--text-heading)' }
                })),
              h('button', {
                onClick: function () { setEditing(false); celebrate(pct); },
                style: { flex: 'none', height: 42, padding: '0 16px', border: 0, cursor: 'pointer', fontFamily: 'inherit', borderRadius: 999, background: 'var(--ink-800)', color: '#fff', fontSize: 12.5, fontWeight: 700, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }
              }, 'Done'))
          : h(React.Fragment, null, !QP.smartTip && h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5, marginTop: QP.tipPopIdx ? 8 : 0 } },
              TIPS.map(function (t, i) {
                var on = (tipMode === 'pct' || tipMode === 'fixed') && tip === t;
                return h('button', { key: i, onClick: function () { on ? (setTip(0), setTipMode(FX ? 'fixed' : 'pct')) : pickPct(t); }, style: Object.assign(tileStyle(on), { position: 'relative' }) },
                  QP.tipPopIdx === i + 1 && h('span', { style: { position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%)', whiteSpace: 'nowrap', fontSize: 7.5, fontWeight: 700, letterSpacing: '.05em', textTransform: 'uppercase', padding: '2px 6px', borderRadius: 6, background: 'var(--ink-800)', color: '#fff' } }, 'Most Popular'),
                  h('span', { style: { fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' } }, FX ? '⃃' + t : t + '%'),
                  !FX && h('span', { style: { fontSize: 9, fontWeight: 600, color: on ? 'rgba(255,255,255,.7)' : 'var(--text-secondary)' } }, '⃃' + (myBase * t / 100).toFixed(2)));
              }),
              h('button', { onClick: openCustom, style: tileStyle(tipMode === 'custom') },
                tipMode === 'custom'
                  ? h(React.Fragment, null,
                      h('span', { style: { fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em' } }, '⃃' + customAmt.toFixed(2)),
                      h('span', { style: { fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,.7)' } }, 'Custom'))
                  : h('span', { style: { fontSize: 12.5, fontWeight: 700, letterSpacing: '-0.01em' } }, 'Custom'))),
            QP.tipRound && h('button', { onClick: function () { if (tipMode === 'round') { setTip(0); setTipMode(FX ? 'fixed' : 'pct'); } else { setTipMode('round'); setCustomTip(''); celebrate(myBase > 0 ? roundAmt / myBase * 100 : 0); } }, style: Object.assign(tileStyle(tipMode === 'round'), { width: '100%', marginTop: 6, flexDirection: 'row', justifyContent: 'space-between', padding: '0 14px' }) },
              h('span', { style: { fontSize: 12.5, fontWeight: 700 } }, 'Round up to ⃃' + (myBase + roundAmt).toFixed(2)),
              h('span', { style: { fontSize: 10.5, fontWeight: 600, opacity: .75 } }, '⃃' + roundAmt.toFixed(2) + ' tip')),
            QP.tipHint && h('div', { style: { marginTop: 8, fontSize: 10.5, color: 'var(--text-secondary)' } }, 'Tips are shared equally between the kitchen and floor team.'))));
  }

  Object.assign(window, { TipTeamCard: TipTeamCard, TipFace: TipFace, TipHand: TipHand });
})();
