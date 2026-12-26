/* Figure definitions for the extra exercises (joint angles; see FIG in index.html) */
(function () {
  const X = {};
  const AD = { u: 86, a: 80, h: 78 };            // arms hanging
  const STD = { s: [-90, -90], n: -90 };          // standing, upright
  const SEAT = { t: 0, s: 90, f: 0 };             // seated on a chair
  const LY = { s: [180, 180], n: 180 };           // lying on the back
  const LYL = { t: 0, s: 0, f: -75 };             // lying legs straight
  const BENT = { t: -48, s: 112, f: 0 };          // lying knee bent, foot flat on the mat
  const E = (k, p, mot) => { X[k] = { p, mot }; };
  const A = (k, alias, over, mot) => { X[k] = { alias, p: over || {}, mot }; };

  // ---- hands & wrists ----
  E('wrist-flex', { ...STD, N: { u: 0, a: 0, h: 75 }, F: { u: 22, a: -5, h: -20 } }, { N: { h: 22 }, F: { h: 0 } });
  E('wrist-ext', { ...STD, N: { u: 0, a: 0, h: -75 }, F: { u: 22, a: -5, h: 20 } }, { N: { h: -22 }, F: { h: 0 } });
  E('prayer', { ...STD, N: { u: 80, a: -74, h: -84 } }, { N: { a: 50, h: 50 } });
  E('tendon-glide', { ...STD, N: { u: 48, a: -62, h: -62 } }, { N: { h: -45 }, F: { h: 45 } });
  E('median-glide', { ...STD, n: -92, N: { u: 0, a: 0, h: -62 }, F: { u: 84, a: 80, h: 78 } }, { n: -9, N: { u: -9, h: 28 }, F: { u: 0, a: 0, h: 0 } });
  E('wrist-circles', { ...STD, N: { u: 32, a: -8, h: 0 } }, { N: { h: 40 }, F: { h: -40 }, sym: true });
  E('forearm-rot', { ...STD, N: { u: 90, a: 0, h: 0 } }, { N: { a: -26, h: -26 }, F: { a: 26, h: 26 }, sym: true });
  E('finger-fan', { ...STD, N: { u: 20, a: -34, h: -34 } }, { N: { h: 30 } });
  E('ecc-wrist', { ...STD, N: { u: 22, a: 0, h: -52 } }, { N: { h: 78 }, F: { h: 0 } });

  // ---- legs & feet ----
  E('calf-wall', { s: [-80, -72], n: -70, N: { t: 62, s: 102, f: 0, u: -6, a: -6, h: -6 }, F: { t: 112, s: 112, f: 0 }, prop: 'wall' }, { s: [6, 6], n: 6 });
  E('soleus', { s: [-80, -72], n: -70, N: { t: 62, s: 102, f: 0, u: -6, a: -6, h: -6 }, F: { t: 106, s: 78, f: 0 }, prop: 'wall' }, { s: [5, 5], n: 5, F: { t: 6, s: -8 } });
  E('heel-drop', { ...STD, pin: 1, N: { f: 58, u: 40, a: 20, h: 20 } }, { N: { f: -58 }, F: { f: -58 } });
  E('ankle-circles', { s: [-90, -92], n: -94, prop: 'chair', N: { t: 0, s: 0, f: -35, u: 50, a: 56, h: 30 }, F: SEAT }, { N: { f: 55 }, F: { f: 0 }, sym: true });
  E('calf-hold', { ...STD, pin: 1, N: { f: 60, u: 20, a: -6, h: -6 }, prop: 'wall' }, { N: { f: -5 }, F: { f: -5 } });
  A('plantar', 'butterfly', { s: [-80, -74], n: -62 }, { s: [8, 8], n: 8, N: { t: 4, u: 4 }, F: { t: 4, u: 4 } });
  E('towel-scrunch', { s: [-90, -92], n: -94, prop: 'chair', N: { ...SEAT, u: 50, a: 56, h: 30 } }, { N: { f: -18 }, F: { f: -18 } });
  E('ball-roll', { s: [-90, -92], n: -94, prop: 'chair', N: { t: 22, s: 80, f: 0, u: 50, a: 56, h: 30 }, F: SEAT }, { N: { t: -14, s: 8 } });
  E('heel-slide', { ...LY, N: { ...LYL, u: 8, a: 3, h: 0 }, F: { ...LYL } }, { N: { t: -62, s: 62, f: 60 }, F: { t: 0, s: 0, f: 0 } });
  E('slr', { ...LY, N: { ...LYL, u: 8, a: 3, h: 0 }, F: BENT }, { N: { t: -42, s: -42 }, F: { t: 0, s: 0, f: 0 } });
  E('clamshell', { ...LY, N: { ...BENT, u: 8, a: 3, h: 0 } }, { N: { t: -9, s: -16 }, F: { t: 9, s: 16 } });
  E('wall-sit', { s: [-90, -90], n: -90, pin: 1, prop: 'wallL', N: { t: 14, s: 90, f: 0, u: 40, a: 20, h: 10 } }, { N: { t: -6, s: 4 }, F: { t: -6, s: 4 } });

  // ---- back ----
  E('pelvic-tilt', { ...LY, N: { ...BENT, u: 8, a: 3, h: 0 } }, { s: [-3, -3], N: { t: -3 }, F: { t: -3 } });
  E('bridge', { ...LY, pin: 1, N: { ...BENT, u: 8, a: 3, h: 0 } }, { s: [-31, -29], N: { t: 38, s: -16 }, F: { t: 38, s: -16 } });
  E('bird-dog', { s: [-26, -26], n: -35, N: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 }, F: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 } },
    { N: { u: -100, a: -100, h: -10 }, F: { t: 78, s: -8, f: -4, u: 0, a: 0, h: 0 } });
  E('curl-up', { ...LY, N: { ...LYL, u: 8, a: 3, h: 0 }, F: BENT }, { s: [0, 9], n: 17, N: { t: 0, s: 0, f: 0 }, F: { t: 0, s: 0, f: 0 } });
  E('open-book', { ...LY, N: { ...BENT, u: -90, a: -90, h: -90 }, F: { ...BENT, u: -60, a: -70, h: -70 } },
    { N: { u: -88, a: -88, h: -88 }, F: { u: 0, a: 0, h: 0 }, n: 8 });
  A('lumbar-rot', 'supine-twist', {}, { N: { t: 20, s: 14 }, F: { t: 20, s: 14 } });
  E('thoracic-ext', { s: [-90, -90], n: -92, prop: 'chair', N: { ...SEAT, u: -160, a: -28, h: -20 } }, { s: [-6, -24], n: -24, N: { u: -12, a: -10 } });

  // ---- hips ----
  A('knee-opp', 'knee-chest', {}, { N: { t: -12, s: -12, u: 9, a: -12 }, F: { t: 0, s: 0, f: 0, u: 9, a: -12, h: 0 } });
  E('fig4-seated', { s: [-90, -92], n: -94, prop: 'chair', N: { t: -18, s: 62, f: 20, u: 30, a: 60, h: 60 }, F: SEAT }, { s: [14, 16], n: 18 });
  E('sciatic-slide', { s: [-80, -70], n: -62, prop: 'chair', N: { ...SEAT, u: 50, a: 56, h: 30 } }, { s: [-10, -20], n: -48, N: { s: -88, f: -72 }, F: { s: 0, f: 0 } });
  A('hip-flexor', 'lunge', {}, null);
  E('squat', { s: [-64, -72], n: -80, pin: 1, N: { t: -18, s: 108, f: 0, u: 40, a: -40, h: -50 } }, { N: { t: 6, s: -4 }, F: { t: 6, s: -4 } });
  A('ninety', 'butterfly', { s: [-76, -68], n: -60 }, { s: [14, 16], n: 12 });
  E('hip-circles', { s: [-26, -26], n: -35, N: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 }, F: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 } },
    { N: { t: -24, s: -22 }, F: { t: 0, s: 0 }, sym: true });

  // ---- shoulders ----
  E('pendulum', { s: [-36, -30], n: -32, N: { t: 90, s: 90, f: 0, u: 90, a: 90, h: 90 }, F: { u: 0, a: -10, h: -10 } }, { N: { u: 16, a: 16, h: 16 }, F: { u: 0, a: 0, h: 0 }, sym: true });
  E('cross-body', { ...STD, N: { u: 0, a: 0, h: 0 }, F: { u: 44, a: -70, h: -60 } }, { N: { u: 7, a: 7 }, F: { u: -8, a: -6 } });
  E('wall-walk', { s: [-90, -92], n: -94, prop: 'wall', N: { u: -60, a: -60, h: -60 } }, { s: [3, 4], N: { u: -30, a: -30, h: -30 }, F: { u: -30, a: -30, h: -30 } });
  E('ext-rot', { ...STD, N: { u: 90, a: 0, h: 0 } }, { N: { a: -30, h: -30 }, F: { a: -30, h: -30 } });
  E('eagle', { ...STD, N: { u: 0, a: -92, h: -96 }, F: { u: 4, a: -86, h: -92 } }, { N: { u: -9 }, F: { u: -9 } });
  E('thread', { s: [-26, -26], n: -35, N: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 }, F: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 } },
    { s: [6, 16], n: 36, N: { u: -38, a: -34 }, F: { u: 0, a: 0, h: 0 } });
  A('wall-angel', 'cactus', { prop: 'wallL' }, { N: { u: 80, a: -20 }, F: { u: 80, a: -20 } });
  E('arm-circles', { ...STD, N: { u: 0, a: 0, h: 0 }, F: { u: 4, a: 4, h: 4 } }, { N: { u: -14, a: -14, h: -14 }, F: { u: -14, a: -14, h: -14 }, sym: true });

  // ---- neck ----
  E('neck-rotate', { ...STD, N: AD }, { n: 12, sym: true });
  A('levator', 'trap', {}, { n: 28, N: { u: 6 } });
  A('neck-iso', 'side-neck', {}, { n: 6, N: { u: 4 } });
  A('scalene', 'side-neck', { n: -66 }, { n: 28, N: { u: 4 } });

  // ---- hamstrings ----
  E('ham-strap', { ...LY, N: { t: -80, s: -80, f: 160, u: -48, a: -45, h: -45 }, F: { ...LYL, u: -44, a: -42, h: -42 } },
    { N: { t: -9, s: -9, u: -6, a: -6, h: -6 }, F: { u: -6, a: -6, h: -6, t: 0, s: 0, f: 0 } });
  A('single-fold', 'seated-fold', { F: { t: -14, s: 166, f: 0, u: 24, a: 16, h: 0 } }, null);
  E('half-split', { s: [-60, -45], n: -35, N: { t: 30, s: 30, f: -62, u: 40, a: 30, h: 20 }, F: { t: 90, s: 180, f: 180, u: 40, a: 30, h: 20 } }, { s: [18, 25], n: 24, N: { u: 6, a: 8 } });
  E('hinge', { ...STD, N: { u: 129, a: 65, h: 40 }, F: { u: 126, a: 68, h: 42 } }, { s: [45, 45], n: 40, N: { t: -10, s: 8, u: 30, a: 61, h: 50 }, F: { t: -10, s: 8, u: 30, a: 61, h: 50 } });

  // ---- full body ----
  A('wgs', 'runner', {}, { s: [-26, -46], n: -48, N: { u: -178, a: -176, h: -20 } });
  E('spine-wave', { ...STD, N: AD }, { s: [128, 124], n: 168 });
  E('side-lunge', { ...STD, N: { t: 55, s: 100, f: 0, u: 40, a: -40, h: -40 }, F: { t: 115, s: 115, f: 0 } }, { N: { t: 8, s: -4 }, F: { t: -4, s: -4 } });

  // ---- dedicated figures (added to replace approximate aliases) ----
  A('easy', 'butterfly', { s: [-88, -90], n: -90, N: { t: -14, s: 154, f: 10, u: 66, a: 31, h: 20 }, F: { t: -10, s: 158, f: 10, u: 68, a: 33, h: 22 } }, { s: [-4, -8], n: -6, N: { u: 4 } });
  A('hero', 'child', { s: [-90, -90], n: -90, N: { t: 19, s: 180, f: 180, u: 79, a: 64, h: 40 }, F: { u: 82, a: 66, h: 42 } }, { s: [-6, 6], n: 2, N: { u: 6 } });
  E('march', { ...STD, pin: 1, N: { t: 0, s: 90, f: 0, u: 70, a: 30, h: 20 }, F: { t: 90, s: 90, f: 0, u: 104, a: 96, h: 96 } }, { N: { t: -12, s: 6 }, F: { u: 8 } });
  E('donkey', { s: [-26, -26], n: -35, N: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 }, F: { t: 172, s: -90, f: -90, u: 90, a: 90, h: 0 } }, { F: { t: -18, s: 10, f: 10 } });

  window.FIG_EXTRA = X;

  // ---- picture to show for exercises whose own picture shows a different movement ----
  // (exercises in bank.js choose their picture with the last field of their line)
  window.FIG_PICK = {
    'wrist-flex': 'wrist-ext',        // palm up, fingers pulled back
    'wrist-ext': 'wrist-flex',        // palm down, back of the hand pressed
    'plantar': 'fig4-seated',         // ankle over the knee
    'ninety': 'pigeon',               // front shin bent on the floor
    'curl-up': 'pelvic-tilt',         // the 'curl-up' picture is a dead bug
    'spine-wave': 'forward-fold'      // standing roll down
  };
})();
