/* compiled from app/kitchen-anim.jsx — do not edit; edit the .jsx and recompile */
;(function(){
"use strict";
/* Animated "your order is being prepared" kitchen scene — chef cooks, server
 * carries the dish across, customer is served. Minimal, premium, brand-tinted. */

function KitchenAnimation() {
  const steps = [{
    l: 'Received'
  }, {
    l: 'Cooking'
  }, {
    l: 'On its way'
  }, {
    l: 'Served'
  }];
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
      background: 'var(--status-live)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: 700,
      color: 'var(--text-heading)',
      letterSpacing: '-0.02em'
    }
  }, "Now in the kitchen")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      fontWeight: 600,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.01em'
    }
  }, "Ready in ~12 min")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 10px 2px'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 128",
    width: "100%",
    style: {
      display: 'block',
      overflow: 'visible'
    },
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("ellipse", {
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
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '2px 16px 16px',
      display: 'flex',
      alignItems: 'center'
    }
  }, steps.map((s, i) => {
    const done = i < 2,
      active = i === 2;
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
    }, s.l)), i < steps.length - 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: 2,
        borderRadius: 2,
        marginBottom: 16,
        background: i < 2 ? 'var(--status-live)' : 'var(--line-300)'
      }
    }));
  })));
}
window.KitchenAnimation = KitchenAnimation;
}).call(window);
