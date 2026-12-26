/* Exercise figure engine (articulated human, side view). Used by index.html and realism-demo.html. */
window.makeFIG = function (OPT) {
  OPT = OPT || {}; const REAL = !!OPT.real;
  const INST = 'f' + Math.random().toString(36).slice(2, 6);   // keeps ids unique when several figures share a page
  const L = { sp: 23, hd: 19, th: 37, sh: 36, ft: 14, ua: 26, fa: 24, hn: 8 };
  const ST = { t: 90, s: 90, f: 0, u: 90, a: 90, h: 90 };
  const C = {"skin": "#f0c4a6", "skinF": "#c99a7d", "cloth": "#1a1a22", "clothF": "#0e0e15", "edge": "#3a3a47", "top": "#22222c", "hair": "#4a2c1e", "mat": "#3b2a55"};
  const SHADE = true;
  const pt = (p, len, deg) => { const r = deg * Math.PI / 180; return [p[0] + len * Math.cos(r), p[1] + len * Math.sin(r)]; };
  const f1 = n => Math.round(n * 10) / 10;

  function limb(hip, sh, o) {
    const knee = pt(hip, L.th, o.t), ank = pt(knee, L.sh, o.s), toe = pt(ank, L.ft, o.f);
    const el = pt(sh, L.ua, o.u), wr = pt(el, L.fa, o.a), hand = pt(wr, L.hn, o.h);
    return { knee, ank, toe, el, wr, hand };
  }
  // ---- realistic mode helpers: cylinder shading with gradients (cheap on phones) ----
  let GD = [], GID = 0, GPFX = 'q';
  const hx = c => { c = c.replace('#', ''); return [0, 2, 4].map(i => parseInt(c.substr(i, 2), 16)); };
  const mix = (c, t, k) => { const A = hx(c), B = hx(t); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  function cyl(a, b, r, fill) {
    if (!REAL || !fill || fill[0] !== '#') return fill;
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
    let nx = -dy / d, ny = dx / d;
    if (nx * -0.55 + ny * -0.83 < 0) { nx = -nx; ny = -ny; }       // lit side faces the light (up-left)
    const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], id = GPFX + (GID++);
    const dark = hx(fill).reduce((x, y) => x + y, 0) < 150;          // black clothes need a stronger sheen
    const hi = dark ? mix(fill, '#a8a8b8', .42) : mix(fill, '#fff7f0', .3);
    const lo = dark ? mix(fill, '#000000', .55) : mix(fill, '#5a2e22', .32);
    GD.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f1(m[0] + nx * r)}" y1="${f1(m[1] + ny * r)}" x2="${f1(m[0] - nx * r)}" y2="${f1(m[1] - ny * r)}">` +
      (ANIME ? `<stop offset="0" stop-color="${mix(fill, hi, .9)}"/><stop offset=".22" stop-color="${mix(fill, hi, .9)}"/><stop offset=".22" stop-color="${fill}"/><stop offset=".6" stop-color="${fill}"/>` +
        `<stop offset=".6" stop-color="${mix(fill, lo, .85)}"/><stop offset="1" stop-color="${mix(fill, lo, .85)}"/></linearGradient>`
      : RIM ? `<stop offset="0" stop-color="${mix(fill, hi, .6)}"/><stop offset=".16" stop-color="${hi}"/><stop offset=".42" stop-color="${fill}"/>` +
        `<stop offset=".74" stop-color="${mix(fill, lo, .75)}"/><stop offset=".9" stop-color="${lo}"/><stop offset="1" stop-color="${mix(fill, '#c9d4ff', dark ? .42 : .3)}"/></linearGradient>`
      : `<stop offset="0" stop-color="${mix(fill, hi, .5)}"/><stop offset=".2" stop-color="${hi}"/><stop offset=".48" stop-color="${fill}"/>` +
        `<stop offset=".82" stop-color="${mix(fill, lo, .6)}"/><stop offset="1" stop-color="${lo}"/></linearGradient>`));
    return `url(#${id})`;
  }
  function capsule(a, b, r1, r2, fill, stroke, shade) {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
    if (REAL) { fill = cyl(a, b, (r1 + r2) / 2, fill); shade = false; }
    const q = (p, r, s) => `${f1(p[0] + s * nx * r)} ${f1(p[1] + s * ny * r)}`;
    const st = stroke ? ` stroke="${stroke}" stroke-width=".6"` : '';
    let o = `<path d="M${q(a, r1, 1)} L${q(b, r2, 1)} L${q(b, r2, -1)} L${q(a, r1, -1)}Z" fill="${fill}"${st}/>` +
      `<circle cx="${f1(a[0])}" cy="${f1(a[1])}" r="${r1}" fill="${fill}"${st}/><circle cx="${f1(b[0])}" cy="${f1(b[1])}" r="${r2}" fill="${fill}"${st}/>`;
    if (!REAL && (shade === true || SHADE)) {
      // soft volume: light band on the lit side, darker band on the shadow side
      const hl = (p, r) => `${f1(p[0] - nx * r * .52)} ${f1(p[1] - ny * r * .52)}`;
      const sd = (p, r) => `${f1(p[0] + nx * r * .62)} ${f1(p[1] + ny * r * .62)}`;
      o += `<path d="M${hl(a, r1)} L${hl(b, r2)}" stroke="#fff" stroke-opacity=".16" stroke-width="${f1(Math.min(r1, r2) * .55)}" stroke-linecap="round" fill="none"/>` +
        `<path d="M${sd(a, r1)} L${sd(b, r2)}" stroke="#000" stroke-opacity=".13" stroke-width="${f1(Math.min(r1, r2) * .6)}" stroke-linecap="round" fill="none"/>`;
    }
    return o;
  }
  function leg(J, far) {
    const cl = far ? C.clothF : C.cloth, sk = far ? C.skinF : C.skin, e = null;
    const fv = [J.toe[0] - J.ank[0], J.toe[1] - J.ank[1]], fl = Math.hypot(fv[0], fv[1]) || 1;
    const heel = [J.ank[0] - fv[0] / fl * 2.2, J.ank[1] - fv[1] / fl * 2.2];
    return capsule(J.hip, J.knee, 10.2, 7.4, cl, e) + capsule(J.knee, J.ank, 7, 4.8, cl, e) +
      (REAL ? '' : `<circle cx="${f1(J.knee[0])}" cy="${f1(J.knee[1])}" r="6.6" fill="${cl}"/>`) +
      capsule(heel, J.toe, 3.7, 2.3, sk, null, false) + `<circle cx="${f1(J.toe[0])}" cy="${f1(J.toe[1])}" r="1.5" fill="${sk}"/>` +
      `<circle cx="${f1(J.ank[0])}" cy="${f1(J.ank[1])}" r="3.5" fill="${REAL ? cyl(J.knee, J.ank, 3.5, sk) : sk}"/>`;
  }
  function arm(J, far) {
    const sk = far ? C.skinF : C.skin;
    const hv = [J.hand[0] - J.wr[0], J.hand[1] - J.wr[1]], hl = Math.hypot(hv[0], hv[1]) || 1;
    const th = [J.wr[0] + hv[0] * .45 - hv[1] / hl * 1.8, J.wr[1] + hv[1] * .45 + hv[0] / hl * 1.8];
    return capsule(J.sh, J.el, 4.8, 3.8, sk) + capsule(J.el, J.wr, 3.8, 2.8, sk) +
      capsule(J.wr, J.hand, 3, 1.9, sk, null, false) + capsule(J.wr, th, 1.6, 1.1, sk, null, false) +
      `<circle cx="${f1(J.el[0])}" cy="${f1(J.el[1])}" r="3.6" fill="${REAL ? cyl(J.el, J.wr, 3.8, sk) : sk}"/>`;
  }
  function torsoF(g) {
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    // spine line hip -> mid -> shoulder, sampled as one path
    const at = t => t < .5 ? lerp(g.hip, g.mid, t * 2) : lerp(g.mid, g.sh, (t - .5) * 2);
    const w = t => 10.2 - 3.4 * Math.sin(Math.min(1, t / .5) * Math.PI / 2) + (t > .5 ? 3.6 * Math.sin((t - .5) * Math.PI) : 0); // waist narrows, chest widens
    const seg = (t0, t1, r0, r1, fill, shade) => capsule(at(t0), at(t1), r0, r1, fill, null, shade);
    return seg(0, .3, w(0), w(.3), C.cloth, true) +
      seg(.28, .56, w(.28) - .6, w(.56) - 1.4, C.skin, true) +       // bare midriff, tapers to the waist
      seg(.54, 1, w(.6) + 1.2, w(.95), C.top||C.cloth, true);               // sports top
  }
  function headF(J, rot, sway) {
    const sw = f1((sway || 0) * 14), sk = C.skin, hr = C.hair;
    return `<g transform="translate(${f1(J.head[0])} ${f1(J.head[1])}) rotate(${f1(rot)}) scale(1)">` +
      `<g transform="rotate(${sw} -6 -5)"><path d="M-6 -5 C-18 -6 -23 5 -18.5 16" stroke="${C.hair}" stroke-width="5.6" fill="none" stroke-linecap="round"/></g><ellipse cx="0" cy="0" rx="8.4" ry="9.4" fill="${sk}"/><ellipse cx="3.4" cy="-3.6" rx="3.6" ry="4.6" fill="#fff" opacity=".22"/><path d="M7.8 .6 Q11.4 3.6 7.6 4.6Z" fill="${sk}"/><circle cx="4.4" cy="-1.2" r="1.1" fill="#3a2a22"/><circle cx="4.7" cy="-1.5" r=".35" fill="#fff"/><path d="M4.6 6.2 Q6.4 7.4 8 6.1" stroke="#c0655f" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="3.2" cy="3.8" rx="2" ry="1.3" fill="#f08a8a" opacity=".35"/><path d="M-9 3 C-11 -10 1 -13 7.6 -7 C2.8 -7.8 -1 -4 -3 -.4 C-5 2.4 -7 4.6 -9 3Z" fill="${hr}"/>` + `</g>`;
  }
  function torsoM(g) {
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const at = t => t < .5 ? lerp(g.hip, g.mid, t * 2) : lerp(g.mid, g.sh, (t - .5) * 2);
    const seg = (t0, t1, r0, r1, fill) => capsule(at(t0), at(t1), r0, r1, fill, null, true);
    return seg(0, .32, 10.6, 9.6, C.cloth) + seg(.3, 1, 9.4, 11.4, C.top);
  }
  function headM(J, rot, sway) {
    const sk = C.skin, hr = C.hair;
    return `<g transform="translate(${f1(J.head[0])} ${f1(J.head[1])}) rotate(${f1(rot)}) scale(1.04)">` +
      `<ellipse cx="0" cy="0" rx="8.6" ry="9.6" fill="${sk}"/>` +
      `<path d="M3 8 C6 10 9 8.6 9.2 6.4 L8.6 9.4 C6.4 11.4 2 11 -1 9Z" fill="${sk}"/>` +
      `<ellipse cx="3.6" cy="-3.8" rx="3.8" ry="4.6" fill="#fff" opacity=".18"/>` +
      `<path d="M8.2 .4 Q12.4 3.8 8 5Z" fill="${sk}"/>` +
      `<circle cx="4.6" cy="-1.2" r="1.15" fill="#3a2a22"/><circle cx="4.9" cy="-1.5" r=".36" fill="#fff"/>` +
      `<path d="M2.4 -3.6 Q4.8 -4.8 7.4 -3.6" stroke="#2b1d18" stroke-width="1.3" fill="none" stroke-linecap="round"/>` +
      `<path d="M4.8 6.6 Q6.6 7.4 8.2 6.4" stroke="#a65450" stroke-width="1.1" fill="none" stroke-linecap="round"/>` +
      `<path d="M-2 6.8 C1 9.6 6 9.6 8.6 7.2 C7.4 10.4 1.6 11.4 -2 8Z" fill="#2b1d18" opacity=".22"/>` +
      `<path d="M-9.2 2.6 C-11 -10.6 1 -13.4 8 -7.2 C8.6 -5.4 7.6 -4.6 6.4 -5.4 C2.6 -7.4 -0.6 -4.6 -2.6 -1 C-4.4 2 -7 4.4 -9.2 2.6Z" fill="${hr}"/>` +
      `<path d="M-3.4 .4 C-4.4 -1 -2.4 -2.4 -1.2 -1 C-.2 .6 -.6 3 -2 3.6 C-3.2 3.8 -4 2 -3.4 .4Z" fill="#d9a58b"/></g>`;
  }
  let MALE = false;
  const PAL_F = Object.assign({}, C);
  const PAL_M = Object.assign({}, C, { skin: '#e9bb9a', skinF: '#cf9d7e', hair: '#2b1d18' });
  const isMale = key => { let h = 5381; for (let i = 0; i < key.length; i++) h = ((h << 5) + h + key.charCodeAt(i)) | 0; return (h & 1) === 1; };
  const torso = g => MALE ? torsoM(g) : torsoF(g);
  const head = (J, r, w) => MALE ? headM(J, r, w) : headF(J, r, w);
  const P = {};
  const def = (keys, spec) => keys.split(' ').forEach(k => P[k] = spec);
  // standing family
  def('breath', { s: [-90, -90], n: -90, N: { u: 86, a: 80, h: 78 }, F: { u: 94, a: 98, h: 100 } });
  def('neck-roll', { s: [-90, -90], n: -42, N: { u: 88, a: 85, h: 85 }, F: { u: 92, a: 95, h: 95 } });
  def('shoulder-roll', { s: [-90, -90], n: -90, N: { u: 84, a: 78, h: 76 }, F: { u: 95, a: 97, h: 99 } });   // arms hang relaxed at the sides
  def('chin', { s: [-90, -90], n: -92, N: { u: 86, a: 80, h: 78 }, F: { u: 94, a: 98, h: 100 } });   // arms relaxed, the head moves
  def('reach', { s: [-90, -92], n: -95, N: { u: -84, a: -86, h: -86 }, F: { u: -88, a: -90, h: -90 } });
  def('side', { s: [-90, -92], n: -92, N: { u: -100, a: -104, h: -106 }, F: { u: 96, a: 98, h: 100 } });   // tall, one arm reaching overhead (a side bend cannot be seen from the side)
  def('chest', { s: [-90, -98], n: -102, hr: -25, N: { u: 108, a: 112, h: 118 }, F: { u: 104, a: 110, h: 116 } });
  def('cactus', { s: [-90, -95], n: -92, N: { u: 168, a: -88, h: -88 }, F: { u: 176, a: -84, h: -84 } });
  def('blade', { s: [-90, -94], n: -92, N: { u: 128, a: 42, h: 40 }, F: { u: 122, a: 46, h: 44 } });
  def('upperback', { s: [-90, -98], n: -94, N: { u: -46, a: 179, h: 170 }, F: { u: -40, a: 176, h: 168 } });   // hands behind the head, elbows up
  def('quad', { s: [-90, -90], n: -90, N: { t: 92, s: -100, f: -160, u: 115, a: 87, h: 80 }, F: { u: -35, a: -22, h: -22 } });   // near hand holds the ankle behind
  def('side-neck', { s: [-90, -90], n: -64, N: { u: 48, a: -118, h: -100 }, F: { u: 94, a: 98, h: 100 } });
  def('trap', { s: [-90, -88], n: -45, N: { u: 22, a: -140, h: -110 }, F: { u: 94, a: 98, h: 100 } });
  def('doorway', { s: [-86, -80], n: -84, N: { t: 62, s: 100, f: 0, u: 4, a: -90, h: -90 }, F: { t: 112, s: 90, f: 0, u: 90, a: 90, h: 90 }, prop: 'door' });
  // folds
  def('wide-fold', { s: [34, 62], n: 85, N: { t: 84, s: 96, u: 52, a: 58, h: 30 }, F: { t: 97, s: 83, u: 46, a: 52, h: 30 } });
  def('forward-fold', { s: [40, 74], n: 100, N: { u: 48, a: 52, h: 20 }, F: { u: 44, a: 50, h: 20 } });
  // seated
  def('twist', { s: [-90, -92], n: -94, N: { t: -55, s: 78, f: 0, u: 40, a: -62, h: -60 }, F: { t: 0, s: 0, f: -80, u: 118, a: 106, h: 100 } });
  def('catcow', { s: [-85, -100], n: -106, N: { t: 0, s: 90, f: 0, u: 50, a: 56, h: 30 }, F: { t: 0, s: 90, f: 0, u: 52, a: 58, h: 30 }, prop: 'chair' });
  def('seated-fold', { s: [-62, -42], n: -24, N: { t: 0, s: 0, f: -80, u: 22, a: 14, h: 0 }, F: { t: 0, s: 0, f: -82, u: 24, a: 16, h: 0 } });
  def('butterfly', { s: [-74, -80], n: -78, N: { t: -14, s: 154, f: 10, u: 83, a: 99, h: 110 }, F: { t: -10, s: 158, f: 10, u: 86, a: 102, h: 112 } });   // sitting on the floor, knees open, hands on the feet
  // floor (kneeling / all fours)
  def('child', { s: [-3, 8], n: 72, N: { t: 19, s: 180, f: 180, u: 5, a: 3, h: 3 }, F: { u: 8, a: 6, h: 6 } });
  def('lunge', { s: [-90, -90], n: -92, N: { t: 0, s: 90, f: 0, u: -80, a: -85, h: -85 }, F: { t: 100, s: 178, f: 178, u: -86, a: -90, h: -90 } });
  def('runner', { s: [-10, 10], n: 22, N: { t: 30, s: 85, f: 0, u: 84, a: 90, h: 10 }, F: { t: 146, s: 146, f: 70, u: 80, a: 88, h: 10 } });
  def('pigeon', { s: [-90, -90], n: -92, N: { t: 5, s: 168, f: 168, u: 80, a: 85, h: 20 }, F: { t: 178, s: 180, f: 180, u: 80, a: 85, h: 20 } });
  def('frog', { s: [-6, 2], n: 8, N: { t: 62, s: 176, f: 176, u: 78, a: 4, h: 4 }, F: { t: 66, s: 176, f: 176, u: 78, a: 4, h: 4 } });
  def('floor-cat', { s: [-26, -26], n: -35, N: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 }, F: { t: 90, s: 180, f: 180, u: 90, a: 90, h: 0 } });
  def('downdog', { s: [42, 42], n: 70, N: { t: 120, s: 120, f: 15, u: 42, a: 42, h: 0 }, F: { t: 122, s: 122, f: 15, u: 42, a: 42, h: 0 } });
  def('cobra', { s: [-10, -52], n: -66, hr: -5, N: { t: 180, s: 180, f: 180, u: 86, a: 0, h: 0 }, F: { t: 180, s: 180, f: 180, u: 86, a: 0, h: 0 } });
  // lying
  const LY = { s: [180, 180], n: 180 };
  def('savasana', { ...LY, N: { t: 0, s: 0, f: -75, u: 8, a: 3, h: 0 }, F: { t: 0, s: 0, f: -85, u: 10, a: 5, h: 0 } });
  def('legs-wall', { ...LY, N: { t: -90, s: -90, f: 150, u: 6, a: 0, h: 0 }, F: { t: -90, s: -90, f: 150, u: 8, a: 2, h: 0 }, prop: 'wall' });
  def('happy', { ...LY, N: { t: -150, s: -100, f: 175, u: -70, a: -95, h: -100 }, F: { t: -154, s: -104, f: 175, u: -66, a: -92, h: -100 } });
  def('supine-twist', { ...LY, N: { t: -48, s: 112, f: 0, u: 18, a: 6, h: 0 }, F: { t: -44, s: 116, f: 0, u: 24, a: 10, h: 0 } });
  def('fig4', { ...LY, N: { t: -100, s: 12, f: -60, u: -48, a: -20, h: -10 }, F: { t: -55, s: 100, f: 0, u: -44, a: -20, h: -10 } });
  def('knee-chest', { ...LY, N: { t: -130, s: -14, f: -60, u: -12, a: -88, h: -20 }, F: { t: 0, s: 0, f: -78, u: -8, a: -92, h: -24 } });   // both hands wrap the shin just below the knee
  def('both-knees', { ...LY, N: { t: -130, s: -14, f: -60, u: -12, a: -88, h: -20 }, F: { t: -133, s: -17, f: -62, u: -8, a: -92, h: -24 } });

  // ---- motion: deltas added at full amplitude (e = 0..1, or -1..1 when sym) ----
  const DEF = { s: [0, -3], n: -2, N: { u: -4, a: -4 } };
  const MOT = {
    'breath': { s: [0, -3], n: -3, N: { u: -140, a: -136, h: -134 }, F: { u: -140, a: -136, h: -134 } },
    'neck-roll': { n: -96, hr: 0 },
    'shoulder-roll': { s: [0, -2], n: -2, N: { u: -9, a: -9, h: -9 }, F: { u: 9, a: 9, h: 9 }, sym: true },
    'chin': { n: -8, N: { a: 6 } },
    'reach': { s: [-4, -8], n: -8, N: { u: -6, a: -4 } },
    'side': { s: [0, -4], n: -6, N: { u: -12, a: -14, h: -14 }, F: {} },
    'chest': { s: [0, -6], n: -6, N: { u: 14, a: 10 }, F: { u: 14, a: 10 } },
    'cactus': { N: { u: 22, a: -4 }, F: { u: 14, a: -4 } },
    'blade': { N: { u: 24, a: -24, h: -24 }, F: { u: 24, a: -24, h: -24 } },
    'upperback': { s: [0, -10], n: -8, N: { u: -20 }, F: { u: -20 } },
    'quad': { s: [-2, -4], N: { t: 6, s: -6, u: 4, a: 4 }, F: { u: -14, a: -10 } },
    'side-neck': { n: 34, N: { u: 6 } },
    'trap': { n: 26, N: { u: 6 } },
    'doorway': { s: [6, 8], n: 6, N: { t: 4 }, F: { t: -4 } },
    'wide-fold': { s: [16, 14], n: 8, N: { u: 10, a: 8 }, F: { u: 10, a: 8 } },
    'forward-fold': { s: [16, 14], n: 8, N: { u: 10, a: 6 }, F: { u: 10, a: 6 } },
    'twist': { s: [3, 3], n: 10, F: { u: 12, a: 10 } },
    'catcow': { s: [-14, 24], n: 38, N: { u: 4, a: 4 } },
    'seated-fold': { s: [24, 22], n: 26, N: { u: -4, a: -2 } },
    'butterfly': { s: [14, 12], n: 12, N: { t: 4, u: 2, a: 24, h: 20 }, F: { t: 4, u: 2, a: 24, h: 20 } },
    'child': { s: [-5, 2], n: 2, N: { u: 3 } },
    'lunge': { s: [-6, -10], n: -8, N: { u: -6 }, F: { u: -6 } },
    'runner': { s: [8, 6], n: 6, N: { t: -6 }, F: { t: -4 } },
    'pigeon': { s: [30, 32], n: 26, N: { u: -40, a: -50, h: -10 }, F: { u: -40, a: -50, h: -10 } },
    'frog': { N: { t: -16 }, F: { t: -16 }, s: [4, 2] },
    'floor-cat': { s: [-22, 24], n: 62, N: {}, F: {} },
    'downdog': { N: { t: 14, s: -6 }, F: { t: -14, s: 6 }, sym: true },
    'cobra': { s: [-4, -10], n: -6, N: { u: -4 }, F: { u: -4 } },
    'savasana': { s: [0, -3], n: 0, N: { u: 3 } },
    'legs-wall': { N: { f: -50 }, F: { f: -46 } },
    'happy': { N: { t: 12, s: 6, u: 8 }, F: { t: 12, s: 6, u: 8 } },
    'supine-twist': { N: { t: 20, s: 14 }, F: { t: 20, s: 14 } },
    'fig4': { N: { t: -10, u: -12, a: -6 }, F: { t: -16, u: -12, a: -6 } },
    'knee-chest': { N: { t: -12, s: -12, u: 9, a: -12 }, F: { t: 0, s: 0, f: 0, u: 9, a: -12, h: 0 } },
    'both-knees': { N: { t: -12, s: -12, u: 9, a: -12 }, F: { t: -12, s: -12, u: 9, a: -12 } }
  };

  Object.entries(window.FIG_EXTRA || {}).forEach(([k, v]) => {
    const base = v.alias ? P[v.alias] : {};
    P[k] = { ...base, ...v.p };
    MOT[k] = v.mot || (v.alias && MOT[v.alias]) || DEF;
  });
  Object.entries(window.FIG_ALIAS || {}).forEach(([k, base]) => { if (!P[k] && P[base]) { P[k] = P[base]; MOT[k] = MOT[base] || DEF; } });
  let BR = 0, NOFX = false;              // NOFX: small pictures skip blur filters (lists can hold hundreds)                                   // breathing 0..1 (realistic mode)
  function ang(key, e) {
    const p = P[key] || P.breath, m = MOT[key] || DEF;
    const d = (v, dv) => v + (dv || 0) * e;
    const sp = [d(p.s[0], m.s && m.s[0]), d(p.s[1], m.s && m.s[1])], n = d(p.n, m.n);
    const N0 = { ...ST, ...p.N }, F0 = { ...ST, ...N0, ...(p.F || {}) };
    const N = {}, F = {};
    Object.keys(ST).forEach(k => {
      N[k] = d(N0[k], m.N && m.N[k]);
      const fd = m.F && m.F[k] !== undefined ? m.F[k] : (m.N && m.N[k]);
      F[k] = d(F0[k], fd);
    });
    const hr = p.hr !== undefined ? d(p.hr, m.hr) : d(p.n + 90, m.hr !== undefined ? m.hr : m.n);
    return { sp, n, N, F, hr };
  }
  function geomA(A) {
    const hip = [0, 0], mid = pt(hip, L.sp, A.sp[0]), sh = pt(mid, L.sp * (1 + .03 * BR), A.sp[1]), headC = pt(sh, L.hd, A.n);
    return { hip, mid, sh, headC, nj: limb(hip, sh, A.N), fj: limb(hip, sh, A.F), hr: A.hr };
  }
  const wrapDeg = x => ((x + 540) % 360) - 180;
  const lerp = (a, b, k) => a + (b - a) * k;
  const lerpAng = (a, b, k) => a + wrapDeg(b - a) * k;
  function lerpA(A, B, k) {
    const J = (x, y) => { const o = {}; Object.keys(ST).forEach(q => o[q] = lerpAng(x[q], y[q], k)); return o; };
    return { sp: [lerpAng(A.sp[0], B.sp[0], k), lerpAng(A.sp[1], B.sp[1], k)], n: lerpAng(A.n, B.n, k), N: J(A.N, B.N), F: J(A.F, B.F), hr: lerpAng(A.hr, B.hr, k) };
  }
  // lowest body point (hands left out, so hanging arms never lift the body)
  function lowNH(g) {
    let y = -1e9; const q = (p, r) => { y = Math.max(y, p[1] + r); };
    q(g.hip, 10.5); q(g.mid, 8.5); q(g.sh, 9.5); q(g.headC, 10);
    [g.nj, g.fj].forEach(j => { q(j.knee, 7.4); q(j.ank, 4); q(j.toe, 3); q(j.el, 4); });
    return y;
  }
  function geom(key, e) {
    const p = P[key] || P.breath, m = MOT[key] || DEF;
    const d = (v, dv) => v + (dv || 0) * e;
    const sp = [d(p.s[0], m.s && m.s[0]), d(p.s[1], m.s && m.s[1])], n = d(p.n, m.n);
    const N0 = { ...ST, ...p.N }, F0 = { ...ST, ...N0, ...(p.F || {}) };
    const N = {}, F = {};
    Object.keys(ST).forEach(k => {
      N[k] = d(N0[k], m.N && m.N[k]);
      const fd = m.F && m.F[k] !== undefined ? m.F[k] : (m.N && m.N[k]);
      F[k] = d(F0[k], fd);
    });
    const hip = [0, 0], mid = pt(hip, L.sp, sp[0]), sh = pt(mid, L.sp, sp[1]), headC = pt(sh, L.hd, n);
    const hrBase = p.hr !== undefined ? p.hr : P0hr(p);
    const hr = p.hr !== undefined ? d(p.hr, m.hr) : d(p.n + 90, m.hr !== undefined ? m.hr : m.n);
    return { p, hip, mid, sh, headC, nj: limb(hip, sh, N), fj: limb(hip, sh, F), hr };
  }
  function P0hr(p) { return p.n + 90; }
  const LAYOUT = {};
  function layout(key) {
    if (LAYOUT[key]) return LAYOUT[key];
    const g = geom(key, 0), pts = [[g.hip, 10.5], [g.mid, 8.5], [g.sh, 9.5], [g.headC, 10]];
    [g.nj, g.fj].forEach(j => { pts.push([j.knee, 7.4], [j.ank, 4], [j.toe, 3], [j.el, 4], [j.wr, 3], [j.hand, 2.4]); });
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    pts.forEach(([q, r]) => { x0 = Math.min(x0, q[0] - r); x1 = Math.max(x1, q[0] + r); y0 = Math.min(y0, q[1] - r); y1 = Math.max(y1, q[1] + r); });
    const w = x1 - x0, h = y1 - y0;
    return LAYOUT[key] = { x0, x1, y0, y1, w, h, s: REAL ? Math.min(1.35, 210 / w, 140 / h) : Math.min(1.2, 200 / w, 136 / h), cx: (x0 + x1) / 2 };
  }
  function body(key, e) {
    MALE = isMale(key); Object.assign(C, MALE ? PAL_M : PAL_F);
    const g = geom(key, e), Y = layout(key), p = g.p;
    let prop = '';
    if (p.prop === 'wall') prop = `<rect x="${f1(Y.x1 + 1)}" y="${f1(Y.y0 - 60)}" width="40" height="${f1(Y.h + 62)}" fill="#e2d4e6"/><rect x="${f1(Y.x1 + 1)}" y="${f1(Y.y0 - 60)}" width="2.2" height="${f1(Y.h + 62)}" fill="#c9b6ce"/>`;
    if (p.prop === 'door') prop = `<rect x="${f1(Y.x1 + 6)}" y="${f1(Y.y0 - 40)}" width="7" height="${f1(Y.h + 42)}" fill="#d9c9de"/><rect x="${f1(Y.x1 + 13)}" y="${f1(Y.y0 - 40)}" width="40" height="${f1(Y.h + 42)}" fill="#efe6f2"/>`;
    if (p.prop === 'chair') prop = `<rect x="-16" y="9" width="52" height="5" rx="2" fill="#8b7a94"/><rect x="-12" y="14" width="4" height="${f1(Y.y1 - 14)}" fill="#75647e"/><rect x="28" y="14" width="4" height="${f1(Y.y1 - 14)}" fill="#75647e"/>`;
    if (p.prop === 'wallL') prop = `<rect x="${f1(Y.x0 - 42)}" y="${f1(Y.y0 - 60)}" width="40" height="${f1(Y.h + 62)}" fill="#e2d4e6"/><rect x="${f1(Y.x0 - 2.2)}" y="${f1(Y.y0 - 60)}" width="2.2" height="${f1(Y.h + 62)}" fill="#c9b6ce"/>`;
    const JN = { hip: g.hip, sh: g.sh, ...g.nj }, JF = { hip: g.hip, sh: g.sh, ...g.fj };
    let dy = 0;
    if (p.pin) { const low = q => Math.max(q.nj.ank[1], q.nj.toe[1], q.fj.ank[1], q.fj.toe[1]); dy = low(geom(key, 0)) - low(g); }
    return `<g transform="translate(0 ${f1(dy)})">` + prop + arm(JF, true) + leg(JF, true) +
      torso(g) +
      capsule(g.sh, g.headC, 3.8, 3.6, C.skin) + head({ head: g.headC }, g.hr, e - 0.5) +
      leg(JN, false) + arm(JN, false) + '</g>';
  }
  // ===== smooth, anatomical figure (OPT.style === 'smooth'): one continuous outline per body part =====
  const STYLE = OPT.style || 'caps', RIM = !!OPT.rim, ANIME = !!OPT.anime;
  const vadd = (a, b) => [a[0] + b[0], a[1] + b[1]], vsub = (a, b) => [a[0] - b[0], a[1] - b[1]], vmul = (a, k) => [a[0] * k, a[1] * k];
  const unit = a => { const l = Math.hypot(a[0], a[1]) || 1; return [a[0] / l, a[1] / l]; };
  const perp = d => [-d[1], d[0]];
  function crPath(P) {                       // smooth closed curve through the points
    const n = P.length; let s = `M${f1(P[0][0])} ${f1(P[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
      s += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
    }
    return s + 'Z';
  }
  function prI(prof, t, k) {
    const W = ANIME ? .9 : 1;
    if (t <= prof[0][0]) return prof[0][k] * W;
    for (let i = 1; i < prof.length; i++) if (t <= prof[i][0]) { const a = prof[i - 1], b = prof[i], u = (t - a[0]) / (b[0] - a[0] || 1); return (a[k] + (b[k] - a[k]) * u) * W; }
    return prof[prof.length - 1][k] * W;
  }
  // outline along at(t) -> { p, n } (n = front side), profile rows [t, front radius, back radius]
  function partPath(at, prof, t0, t1, grow, rA, rB) {
    const g = grow || 0, F = [], B = [], N = 8;
    for (let i = 0; i <= N; i++) { const t = t0 + (t1 - t0) * i / N, q = at(t); F.push(vadd(q.p, vmul(q.n, prI(prof, t, 1) + g))); B.push(vsub(q.p, vmul(q.n, prI(prof, t, 2) + g))); }
    const cap = (t, sgn, round) => { const q = at(t), T = [q.n[1], -q.n[0]], rf = prI(prof, t, 1) + g, rb = prI(prof, t, 2) + g; return vadd(vadd(q.p, vmul(q.n, (rf - rb) / 2)), vmul(T, sgn * (rf + rb) / 2 * (round === false ? .05 : .8))); };
    return crPath([...F, cap(t1, 1, rB), ...B.reverse(), cap(t0, -1, rA)]);
  }
  function lineAt(a, b, frontRef) {
    let n = perp(unit(vsub(b, a)));
    if (frontRef && n[0] * frontRef[0] + n[1] * frontRef[1] < 0) n = vmul(n, -1);
    return t => ({ p: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], n });
  }
  function spineAt(g) {
    const c = vsub(vmul(g.mid, 2), vmul(vadd(g.hip, g.sh), .5));
    return t => {
      const u = 1 - t, p = vadd(vadd(vmul(g.hip, u * u), vmul(c, 2 * t * u)), vmul(g.sh, t * t));
      const d = vadd(vmul(vsub(c, g.hip), 2 * u), vmul(vsub(g.sh, c), 2 * t));
      return { p, n: perp(unit(d)) };
    };
  }
  const PROF = {
    F: { torso: [[0, 9, 10], [.14, 8.6, 10.8], [.3, 7.4, 8.6], [.42, 6.7, 7.3], [.56, 7, 7.3], [.7, 9.2, 7.9], [.82, 9, 8.2], [.93, 7.8, 7.9], [1, 6.6, 6.8]],
      thigh: [[0, 8, 9.2], [.25, 7.6, 8.2], [.55, 6.4, 6.2], [.85, 5.2, 4.9], [1, 4.8, 4.6]],
      shin: [[0, 4.7, 4.5], [.12, 4.2, 5.4], [.3, 3.9, 5.8], [.55, 3.3, 4.1], [.85, 2.6, 2.8], [1, 2.5, 2.7]],
      upper: [[0, 4.3, 4.3], [.15, 4.2, 4.1], [.45, 3.5, 3.4], [.8, 2.9, 2.8], [1, 2.8, 2.8]],
      fore: [[0, 2.8, 2.8], [.25, 3, 2.9], [.7, 2.3, 2.2], [1, 1.9, 1.9]], k: 1 },
    M: { torso: [[0, 9.2, 10.2], [.14, 9, 10.6], [.32, 8.6, 8.8], [.5, 8.8, 8.6], [.72, 10.2, 9.4], [.86, 9.6, 9.4], [1, 6.2, 6.6]],
      thigh: [[0, 8.6, 9], [.25, 8.2, 8.4], [.55, 7, 6.8], [.85, 5.6, 5.3], [1, 5.2, 5]],
      shin: [[0, 5.1, 4.9], [.12, 4.6, 6], [.3, 4.3, 6.4], [.55, 3.6, 4.5], [.85, 2.9, 3.1], [1, 2.8, 3]],
      upper: [[0, 5, 5], [.15, 5, 4.8], [.45, 4.3, 4], [.8, 3.4, 3.3], [1, 3.2, 3.2]],
      fore: [[0, 3.2, 3.2], [.25, 3.5, 3.4], [.7, 2.7, 2.6], [1, 2.2, 2.2]], k: 1.06 }
  };
  const shape = (d, fill, extra) => `<path d="${d}" fill="${fill}"${extra || (ANIME ? ' stroke="#22161c" stroke-width=".55" stroke-linejoin="round"' : '')}/>`;
  function legS(J, far) {
    const cl = far ? C.clothF : C.cloth, sk = far ? C.skinF : C.skin, PR = PROF[MALE ? 'M' : 'F'];
    const f = unit(vsub(J.toe, J.ank));
    let u = perp(f); if (u[0] * (J.knee[0] - J.ank[0]) + u[1] * (J.knee[1] - J.ank[1]) < 0) u = vmul(u, -1);
    const L = (x, y) => vadd(vadd(J.ank, vmul(f, x)), vmul(u, y)), k = PR.k;
    const foot = [[-2.4, 2.6], [-3.7, .4], [-3.2, -2.9], [1.5, -3.7], [8.5, -3.3], [13.4, -2.6], [14.8, -1.2], [13.4, .3], [7.5, 1.7], [2.4, 2.9]].map(([x, y]) => L(x * k, y * k));
    const gr = far ? -.8 : 0;
    return shape(partPath(lineAt(J.hip, J.knee, f), PR.thigh, 0, 1, gr, false, true), cyl(J.hip, J.knee, 5.4 * k, cl)) +
      shape(crPath(foot), cyl(L(0, 2.6), L(0, -3.6), 7, sk)) +
      `<path d="M${f1(L(11.6 * k, -2.9 * k)[0])} ${f1(L(11.6 * k, -2.9 * k)[1])} Q${f1(L(12.4 * k, -1.6 * k)[0])} ${f1(L(12.4 * k, -1.6 * k)[1])} ${f1(L(11.8 * k, -.4 * k)[0])} ${f1(L(11.8 * k, -.4 * k)[1])}" stroke="#b07e66" stroke-width=".45" fill="none" opacity=".7"/>` +
      shape(partPath(lineAt(J.knee, J.ank, f), PR.shin, 0, 1, gr, true, false), cyl(J.knee, J.ank, 5.4 * k, cl)) +
      `<circle cx="${f1(J.knee[0])}" cy="${f1(J.knee[1])}" r="${f1(4.7 * k)}" fill="${cyl(J.knee, J.ank, 5.4 * k, cl)}"/>`;
  }
  function armS(J, far, front) {
    const sk = far ? C.skinF : C.skin, PR = PROF[MALE ? 'M' : 'F'], k = PR.k;
    const h = unit(vsub(J.hand, J.wr)), w = perp(h), H = (x, y) => vadd(vadd(J.wr, vmul(h, x)), vmul(w, y));
    const hand = [[-.5, 1.9], [3, 2.4], [6.8, 2.1], [9.6, 1], [10, -.3], [8.2, -1.6], [3.2, -2], [-.5, -1.8]].map(([x, y]) => H(x * k, y * k));
    const th0 = H(1.2, 1.6), th1 = vadd(J.wr, vadd(vmul(h, 4.6), vmul(w, 3.4)));
    const gr = far ? -.5 : 0;
    return shape(partPath(lineAt(J.sh, J.el, front), PR.upper, 0, 1, gr), cyl(J.sh, J.el, 3.6 * k, sk)) +
      shape(partPath(lineAt(J.el, J.wr, front), PR.fore, 0, 1, gr), cyl(J.el, J.wr, 2.6 * k, sk)) +
      `<circle cx="${f1(J.el[0])}" cy="${f1(J.el[1])}" r="${f1(2.85 * k)}" fill="${cyl(J.el, J.wr, 2.6 * k, sk)}"/>` +
      shape(crPath(hand), cyl(J.wr, J.hand, 2.2 * k, sk)) +
      `<path d="M${f1(H(6.4 * k, .9 * k)[0])} ${f1(H(6.4 * k, .9 * k)[1])} L${f1(H(9.2 * k, .5 * k)[0])} ${f1(H(9.2 * k, .5 * k)[1])} M${f1(H(6.4 * k, -.6 * k)[0])} ${f1(H(6.4 * k, -.6 * k)[1])} L${f1(H(9 * k, -.7 * k)[0])} ${f1(H(9 * k, -.7 * k)[1])}" stroke="#b07e66" stroke-width=".4" fill="none" opacity=".65"/>` +
      shape(partPath(lineAt(th0, th1), [[0, 1.2, 1.2], [1, .9, .9]], 0, 1), sk);
  }
  function torsoS(g) {
    const at = spineAt(g), PR = PROF[MALE ? 'M' : 'F'], P = PR.torso;
    const sk = cyl(g.hip, g.sh, 8.6, C.skin), cl = cyl(g.hip, g.sh, 8.6, C.cloth), tp = cyl(g.hip, g.sh, 8.6, C.top || C.cloth);
    if (MALE) return shape(partPath(at, P, 0, .38, .2, true, false), cl) + shape(partPath(at, P, .3, 1, .1, false, true), tp) +
      `<path d="M${f1(at(.34).p[0] + at(.34).n[0] * 8.9)} ${f1(at(.34).p[1] + at(.34).n[1] * 8.9)} L${f1(at(.34).p[0] - at(.34).n[0] * 9.1)} ${f1(at(.34).p[1] - at(.34).n[1] * 9.1)}" stroke="#000" stroke-opacity=".35" stroke-width=".8"/>`;
    return shape(partPath(at, P, 0, 1), sk) + shape(partPath(at, P, 0, .4, .2, true, false), cl) + shape(partPath(at, P, .55, 1, .15, false, true), tp) +
      `<path d="M${f1(at(.4).p[0] + at(.4).n[0] * 7.1)} ${f1(at(.4).p[1] + at(.4).n[1] * 7.1)} L${f1(at(.4).p[0] - at(.4).n[0] * 7.6)} ${f1(at(.4).p[1] - at(.4).n[1] * 7.6)}" stroke="#3a3a46" stroke-width="1.1" stroke-linecap="round"/>`;
  }
  function headS(c, rot, sway) {
    const sk = C.skin, hair = C.hair, sw = f1((sway || 0) * 12);
    const hg = GPFX + (GID++), sh = GPFX + (GID++), hr = GPFX + (GID++);
    GD.push(`<radialGradient id="${sh}" cx="62%" cy="38%" r="70%"><stop offset=".35" stop-color="#fff2ea" stop-opacity=".25"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6b3324" stop-opacity=".4"/></radialGradient>` +
      `<linearGradient id="${hr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(hair, '#ffffff', .18)}"/><stop offset=".5" stop-color="${hair}"/><stop offset="1" stop-color="${mix(hair, '#000000', .35)}"/></linearGradient>`);
    const face = MALE
      ? 'M-8.2 2 C-9.6 -6.2 -3.2 -11 3 -9.8 C6.6 -9 8.2 -5.8 8.4 -2.6 L8.3 -1.4 C9.2 -.2 10.6 1 10.3 1.9 C10 2.6 9 2.7 8.8 3 C9.2 3.5 9.2 4 8.7 4.3 C9.1 4.7 9.1 5.3 8.6 5.7 C8.6 7.4 8 8.6 6.4 9.3 C4.2 10 1.6 9.4 -.6 8.2 C-4.2 6.8 -7.6 5.2 -8.2 2Z'
      : 'M-8 2 C-9.5 -6 -3 -11 3 -9.6 C6.5 -8.8 8 -5.5 8.2 -2.6 L8.1 -1.4 C9 -.2 10.4 1 10.1 1.8 C9.8 2.5 8.8 2.6 8.6 2.9 C9 3.4 9 3.9 8.5 4.2 C8.9 4.6 8.9 5.2 8.4 5.6 C8.3 7 7.6 8 6 8.6 C4 9.3 1.5 8.6 -.5 7.6 C-4 6.5 -7.4 5 -8 2Z';
    const hairD = MALE
      ? 'M-8.6 1.6 C-10.4 -7.6 -1.6 -12.6 4.6 -10.6 C7.4 -9.7 8.4 -7.6 7.6 -6.3 C4.4 -7.4 1.2 -7 -1 -5.6 C-2.8 -4.2 -3.2 -1.6 -4.8 .8 C-6 1.6 -7.6 2 -8.6 1.6Z'
      : 'M-8.7 3.2 C-10.8 -7 -2.2 -12.8 4.6 -10.2 C7.2 -9.2 8 -7.2 7.4 -6 C4 -7.6 .2 -6.6 -2 -4.6 C-3.6 -3 -3.4 .4 -5 2.8 C-6 4 -7.6 4.2 -8.7 3.2Z';
    const grav = f1(-rot * .78 + (sway || 0) * 12);
    const tail = MALE ? '' : `<g transform="rotate(${grav} -8 -6)"><path d="M-7.6 -7.8 C-13 -8 -16.8 -3 -16 4.6 C-15.6 9 -14 12.6 -12.6 15.2 C-13.4 10.4 -12.6 6 -11.4 2.4 C-10.4 -.6 -9.2 -3.2 -7.4 -4.6Z" fill="url(#${hr})"/><ellipse cx="-8" cy="-6.4" rx="1.4" ry="1.9" fill="#1b1b22"/></g>`;
    return `<g transform="translate(${f1(c[0])} ${f1(c[1])}) rotate(${f1(rot)}) scale(.94)">` + tail +
      `<path d="${face}" fill="${sk}"/><path d="${face}" fill="url(#${sh})"/>` +
      `<ellipse cx="-1.2" cy=".8" rx="1.7" ry="2.5" fill="${C.skinF}"/><path d="M-1.6 -.4 Q-.6 .8 -1.4 2" stroke="#b07e66" stroke-width=".5" fill="none"/>` +
      `<path d="M4.4 -1.6 Q5.7 -2.3 6.9 -1.6 Q5.7 -1.05 4.4 -1.6Z" fill="#2a1c17"/><path d="M4.3 -1.75 Q5.7 -2.5 7 -1.7" stroke="#2a1c17" stroke-width=".55" fill="none" stroke-linecap="round"/><circle cx="5.8" cy="-1.8" r=".28" fill="#fff" opacity=".85"/>` +
      `<path d="M3.6 -3.9 Q5.6 -5 7.7 -4" stroke="${mix(hair, '#000000', .25)}" stroke-width="${MALE ? 1.2 : .9}" fill="none" stroke-linecap="round"/>` +
      `<path d="M8.45 3.35 Q9.05 3.85 8.6 4.35 Q8.9 4.75 8.35 5.15" stroke="#a65a52" stroke-width=".75" fill="none" stroke-linecap="round"/><circle cx="8.75" cy="2.55" r=".32" fill="#b07e66" opacity=".8"/>` +
      (MALE ? '' : `<ellipse cx="5.2" cy="2.2" rx="1.8" ry="1.1" fill="#e89a8a" opacity=".14"/>`) +
      `<path d="${hairD}" fill="url(#${hr})"/></g>`;
  }
  // ===== anime look (OPT.anime, on top of the smooth body): cel shading, ink outline, big eyes =====
  function headA(c, rot, sway) {
    const sk = C.skin, hair = C.hair, sw = f1((sway || 0) * 14), ink = '#22161c';
    const hr = GPFX + (GID++), ir = GPFX + (GID++);
    GD.push(`<linearGradient id="${hr}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(hair, '#ffffff', .12)}"/><stop offset=".55" stop-color="${mix(hair, '#ffffff', .12)}"/><stop offset=".55" stop-color="${mix(hair, '#000000', .3)}"/><stop offset="1" stop-color="${mix(hair, '#000000', .3)}"/></linearGradient>` +
      `<linearGradient id="${ir}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b2e"/><stop offset=".55" stop-color="${MALE ? '#4a3a6e' : '#6a3e8e'}"/><stop offset="1" stop-color="${MALE ? '#7f9ad6' : '#c48ae0'}"/></linearGradient>`);
    const o = ` stroke="${ink}" stroke-width=".6" stroke-linejoin="round"`;
    const face = MALE
      ? 'M-7.8 1.6 C-9.2 -6.4 -3 -10.8 2.8 -9.8 C6.8 -9 8.4 -5.6 8.4 -2.2 C8.4 -.8 8.9 .4 9.5 1.4 C9.7 1.9 8.9 2.2 8.7 2.5 C8.8 3.8 8.6 5 7.9 6.2 C6.8 7.8 4.6 8.8 2.2 8.6 C-1.6 8.2 -6.6 5.6 -7.8 1.6Z'
      : 'M-7.6 1.5 C-9 -6.5 -3 -10.8 2.6 -9.8 C6.6 -9 8.4 -5.6 8.4 -2.2 C8.4 -.6 8.9 .6 9.4 1.6 C9.6 2.1 8.8 2.3 8.6 2.6 C8.7 3.6 8.4 4.6 7.6 5.8 C6.4 7.6 4.4 8.8 2.2 8.6 C-1.6 8.2 -6.4 5.6 -7.6 1.5Z';
    const shadeFace = `<path d="M-7.6 1.5 C-6.4 5.6 -1.6 8.2 2.2 8.6 C3.4 8.7 4.6 8.4 5.6 7.8 C2.4 7.4 -2.6 5.6 -4.6 1.6 C-5.6 -.6 -5.8 -3.4 -5 -5.6 C-7.2 -3.8 -8 -1 -7.6 1.5Z" fill="${mix(sk, '#b0604a', .28)}"/>`;
    const hairD = MALE
      ? 'M-8.6 2.4 C-11 -5 -8 -11 -2 -12.2 L-.4 -14.4 L1.6 -11.8 L4.6 -13.2 L5.2 -10.6 C7.8 -9.6 9.2 -7.4 9 -5 L7.2 -6 L6.6 -3.6 L4.8 -6.6 L3.2 -4.4 L2.6 -7 C.4 -6 -1.4 -4.2 -2.4 -1.6 C-3.2 .4 -4.4 2.2 -6 3.2 Z'
      : 'M-8.8 3.5 C-11.4 -6 -5 -12.6 2.4 -11.6 C6.8 -11 9.4 -8 9 -4.4 L7.4 -6.2 L7 -3.2 L5.2 -6.6 L3.8 -3.8 L2.8 -7.2 C.6 -6 -1.6 -4 -2.6 -1 C-3.4 1.4 -4.6 3.6 -6.2 4.6 Z';
    const tail = MALE ? '' : `<g transform="rotate(${sw} -8 -7)"><path d="M-7.4 -8.4 C-14 -9.6 -18.6 -3 -17.6 5 C-17 10 -15 14 -12.4 18.4 C-13.8 12.4 -13.4 8 -12.2 4.2 L-10.6 6.4 C-10.8 2 -9.6 -2.2 -7.2 -4.8 Z" fill="url(#${hr})"${o}/><path d="M-9.4 -8.6 L-7.2 -9.4 L-6.6 -6.4 L-8.8 -5.8Z" fill="#c9425a"${o}/></g>`;
    return `<g transform="translate(${f1(c[0])} ${f1(c[1])}) rotate(${f1(rot)}) scale(1.12)">` + tail +
      `<path d="${face}" fill="${sk}"${o}/>` + shadeFace +
      `<path d="M-1.6 -.6 C-3 -.4 -3.2 2.6 -1.4 3 C-.6 3.2 -.2 2.2 -.4 1.2" fill="${mix(sk, '#b0604a', .2)}"${o}/>` +
      `<g transform="translate(5.2 -.6) scale(1.3) translate(-5.2 .6)">` +
      `<path d="M3.4 -2.6 Q5.6 -3.6 7 -1.6 Q6.8 1.1 5.2 1.5 Q3.6 .6 3.4 -2.6Z" fill="#fff"/>` +
      `<ellipse cx="5.5" cy="-.4" rx="1.15" ry="1.75" fill="url(#${ir})"/><ellipse cx="5.7" cy="-.2" rx=".5" ry=".9" fill="#140c18"/>` +
      `<circle cx="5.9" cy="-1.1" r=".45" fill="#fff"/><circle cx="5.2" cy=".5" r=".22" fill="#fff"/>` +
      `<path d="M3.1 -2.8 Q5.4 -4 7.3 -1.7" stroke="${ink}" stroke-width="${MALE ? .9 : 1.1}" fill="none" stroke-linecap="round"/>` +
      (MALE ? '' : `<path d="M6.9 -1.9 L7.8 -2.5 M6.6 -2.5 L7.3 -3.3" stroke="${ink}" stroke-width=".45" stroke-linecap="round"/>`) +
      `</g>` +
      `<path d="M3.4 -5.2 Q5.4 -6 7.2 -5" stroke="${mix(hair, '#000000', .3)}" stroke-width="${MALE ? 1.1 : .8}" fill="none" stroke-linecap="round"/>` +
      `<path d="M7.3 4.3 Q7.9 4.6 8.4 4.2" stroke="${ink}" stroke-width=".5" fill="none" stroke-linecap="round"/>` +
      (MALE ? '' : `<path d="M4.2 2.6 L4.8 2 M5.1 2.8 L5.7 2.2 M6 3 L6.6 2.4" stroke="#e07a86" stroke-width=".4" stroke-linecap="round"/>`) +
      `<path d="${hairD}" fill="url(#${hr})"${o}/>` +
      `<path d="M-6.4 -5.4 Q-1 -10.6 5.4 -8.8" stroke="#fff" stroke-opacity=".35" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>`;
  }
  function figureS(g, dy, e) {
    const JN = { hip: g.hip, sh: g.sh, ...g.nj }, JF = { hip: g.hip, sh: g.sh, ...g.fj };
    const front = spineAt(g)(.85).n;
    const neck = shape(partPath(lineAt(g.sh, g.headC, front), [[0, 3.6, 3.8], [.35, 3.1, 3.3], [.62, 3, 3.2]], 0, .62), cyl(g.sh, g.headC, 3.2, C.skin));
    return `<g transform="translate(0 ${f1(dy)})">` +
      `<g opacity=".88">${armS(JF, true, front)}${legS(JF, true)}</g>` + neck + torsoS(g) + (ANIME ? headA : headS)(g.headC, g.hr, e - .5) +
      `<g ${NOFX ? '' : `filter="url(#${GPFX}AO)"`}>${legS(JN, false)}</g><g ${NOFX ? '' : `filter="url(#${GPFX}AO)"`}>${armS(JN, false, front)}</g></g>`;
  }
  const BASE = {};
  const baseNH = key => BASE[key] !== undefined ? BASE[key] : (BASE[key] = lowNH(geomA(ang(key, 0))));
  // floor contact: the points that rest on the floor at the start of the move stay there
  // (a bridge lifts the hips off planted feet and shoulders; a knee hug never lifts the whole body)
  const SUP = {};
  const supPts = g => { const a = [[g.hip, 10.5], [g.mid, 8.5], [g.sh, 9.5], [g.headC, 10]];
    [g.nj, g.fj].forEach(j => a.push([j.knee, 7.4], [j.ank, 4], [j.toe, 3], [j.el, 4])); return a; };
  function support(key) {
    if (SUP[key]) return SUP[key];
    const pts = supPts(geomA(ang(key, 0))), s = [], arm = i => i === 7 || i === 11;   // elbows
    let b = -1e9; pts.forEach(([q, r], i) => { if (!arm(i)) b = Math.max(b, q[1] + r); });
    const useArms = b < baseNH(key) - 3.5;          // body held up on the elbows (forearm plank, sphinx)
    const fl = useArms ? baseNH(key) : b, near = (i, t) => pts[i][0][1] + pts[i][1] > fl - t;
    const torsoDown = [0, 1, 2, 3].some(i => near(i, 3.5));
    pts.forEach(([q, r], i) => {
      if (!useArms && arm(i)) return;
      if (torsoDown && (i === 6 || i === 10) && !near(i - 1, 9)) return;   // lying or sitting: a toe pointing down from a raised foot is not on the mat
      if (near(i, 3.5)) s.push(i);
    });
    return SUP[key] = { s, useArms };
  }
  function floorDy(key, g, base) {
    if ((P[key] || {}).prop === 'chair') return 0;   // sitting: the hips stay on the seat
    const pts = supPts(g), { s, useArms } = support(key);
    let ys = -1e9, ya = -1e9;
    pts.forEach(([q, r], i) => { const y = q[1] + r; if (useArms || (i !== 7 && i !== 11)) ya = Math.max(ya, y); if (s.includes(i)) ys = Math.max(ys, y); });
    return base - Math.max(ys, ya - 14);          // a moving limb may dip into the mat a little; only a deep dip lifts the body
  }
  function propSVG(p, Y) {
    if (p.prop === 'wall' || p.prop === 'wallL') {
      const x = p.prop === 'wall' ? Y.x1 + 1 : Y.x0 - 42, ex = p.prop === 'wall' ? x : x + 37.8;
      return `<rect x="${f1(x)}" y="${f1(Y.y0 - 90)}" width="40" height="${f1(Y.h + 92)}" fill="#f1ecf3"/><rect x="${f1(ex)}" y="${f1(Y.y0 - 90)}" width="2.2" height="${f1(Y.h + 92)}" fill="#d6cbdb"/>`;
    }
    if (p.prop === 'door') return `<rect x="${f1(Y.x1 + 6)}" y="${f1(Y.y0 - 70)}" width="7" height="${f1(Y.h + 72)}" fill="#ddd2e1"/><rect x="${f1(Y.x1 + 13)}" y="${f1(Y.y0 - 70)}" width="40" height="${f1(Y.h + 72)}" fill="#f5f1f7"/>`;
    if (p.prop === 'chair') return `<rect x="-16" y="9" width="52" height="5" rx="2" fill="${cyl([-16, 11.5], [36, 11.5], 2.6, '#8a7d86')}"/><rect x="-12" y="14" width="4" height="${f1(Y.y1 - 14)}" fill="#6f636b"/><rect x="28" y="14" width="4" height="${f1(Y.y1 - 14)}" fill="#6f636b"/>`;
    return '';
  }
  // one frame of the realistic figure; mo = { from, e0, k } while moving from the previous exercise
  function frameR(key, e, mo) {
    MALE = isMale(key); Object.assign(C, MALE ? PAL_M : PAL_F);
    GD = []; GID = 0;
    const p = P[key] || P.breath, Yn = layout(key);
    let A = ang(key, e), Y = Yn, base = baseNH(key), pOp = 1;
    if (mo && mo.k < 1) {
      const k = mo.k * mo.k * (3 - 2 * mo.k), Y0 = layout(mo.from);
      A = lerpA(ang(mo.from, mo.e0), A, k);
      Y = { s: lerp(Y0.s, Yn.s, k), cx: lerp(Y0.cx, Yn.cx, k), y1: lerp(Y0.y1, Yn.y1, k) };
      base = lerp(baseNH(mo.from), base, k); pOp = k;
    }
    const g = geomA(A), dy = mo && mo.k < 1 ? base - lowNH(g) : floorDy(key, g, base);      // keep the body on the floor: no floating or sinking
    const JN = { hip: g.hip, sh: g.sh, ...g.nj }, JF = { hip: g.hip, sh: g.sh, ...g.fj };
    // soft contact shadow under whatever touches the floor
    const pts = [[g.hip, 10.5], [g.mid, 8.5], [g.sh, 9.5], [g.headC, 10]];
    [g.nj, g.fj].forEach(j => pts.push([j.knee, 7.4], [j.ank, 4], [j.toe, 3], [j.el, 4], [j.hand, 2.4]));
    let ax0 = 1e9, ax1 = -1e9, cx0 = 1e9, cx1 = -1e9;
    pts.forEach(([q, r]) => { const y = q[1] + dy + r; ax0 = Math.min(ax0, q[0] - r); ax1 = Math.max(ax1, q[0] + r); if (y > base - 5) { cx0 = Math.min(cx0, q[0] - r); cx1 = Math.max(cx1, q[0] + r); } });
    if (cx0 > cx1) { cx0 = ax0; cx1 = ax1; }
    const shadow = `<ellipse cx="${f1((ax0 + ax1) / 2)}" cy="${f1(base)}" rx="${f1((ax1 - ax0) / 2 + 16)}" ry="6" fill="#2a1f33" opacity=".14" ${NOFX ? '' : `filter="url(#${GPFX}S)"`}/>` +
      `<ellipse cx="${f1((cx0 + cx1) / 2)}" cy="${f1(base - .6)}" rx="${f1((cx1 - cx0) / 2 + 5)}" ry="3" fill="#1d1426" opacity=".5" ${NOFX ? '' : `filter="url(#${GPFX}S2)"`}/>`;
    const prop = propSVG(p, Yn);
    let figure;
    if (STYLE === 'smooth') figure = figureS(g, dy, e); else {
    let hd = head({ head: g.headC }, g.hr, e - 0.5);
    const fid = GPFX + (GID++);
    GD.push(`<radialGradient id="${fid}" cx="38%" cy="30%" r="75%"><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6b3324" stop-opacity=".38"/></radialGradient>`);
    hd = hd.replace(/(<ellipse cx="0" cy="0" rx="(8\.\d)" ry="(9\.\d)" fill="[^"]+"\/>)/, (m0, a, rx, ry) => `${a}<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="url(#${fid})"/>`);
    figure = `<g transform="translate(0 ${f1(dy)})">` +
      `<g opacity=".92">${arm(JF, true)}${leg(JF, true)}</g>` + torso(g) +
      capsule(g.sh, g.headC, 3.8, 3.6, C.skin) + hd +
      `<g ${NOFX ? '' : `filter="url(#${GPFX}AO)"`}>${leg(JN, false)}</g><g ${NOFX ? '' : `filter="url(#${GPFX}AO)"`}>${arm(JN, false)}</g></g>`;
    }
    const inner = `<defs>${GD.join('')}</defs>` + shadow + (prop ? `<g opacity="${f1(pOp)}">${prop}</g>` : '') + figure;
    return `<g class="figG" transform="translate(120 160) scale(${f1(Y.s * 100) / 100}) translate(${f1(-Y.cx)} ${f1(-Y.y1)})">${inner}</g>`;
  }
  // studio backdrop that matches the AI video clips (white-lavender wall, light floor, dark mat)
  function stageR(uid) {
    return `<defs><linearGradient id="w${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#faf8fb"/><stop offset="1" stop-color="#e9e2ee"/></linearGradient>` +
      `<linearGradient id="f${uid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd5e2"/><stop offset="1" stop-color="#cfc6d6"/></linearGradient>` +
      `<filter id="${uid}gS" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>` +
      `<filter id="${uid}gS2" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="1.2"/></filter>` +
      `<filter id="${uid}gAO" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx=".6" dy="1" stdDeviation="1.1" flood-color="#000" flood-opacity=".28"/></filter></defs>` +
      `<rect x="-200" y="-400" width="640" height="557" fill="url(#w${uid})"/><rect x="-200" y="157" width="640" height="400" fill="url(#f${uid})"/>` +
      `<path d="M38 157.4 L202 157.4 L222 171 L18 171Z" fill="#3a393f"/><path d="M38 157.4 L202 157.4" stroke="#56555c" stroke-width="1"/>` +
      `<path d="M18 171 L222 171 L222 172.6 L18 172.6Z" fill="#2a292e"/>`;
  }
  function torsoDetail(g) {
    const dx = g.sh[0] - g.hip[0], dy = g.sh[1] - g.hip[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
    const at = (t, off) => [g.hip[0] + dx * t + nx * off, g.hip[1] + dy * t + ny * off];
    const w0 = at(.06, 0), w1 = at(.1, 0);
    const front = at(.72, 7.5);        // chest volume (front = +normal side of a right-facing figure)
    return `<circle cx="${f1(front[0])}" cy="${f1(front[1])}" r="5.2" fill="${C.cloth}"/>` +
      `<path d="M${f1(at(.1, -8.5)[0])} ${f1(at(.1, -8.5)[1])} L${f1(at(.1, 8.5)[0])} ${f1(at(.1, 8.5)[1])}" stroke="#4a4a5a" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>` +
      `<path d="M${f1(at(.25, 6.5)[0])} ${f1(at(.25, 6.5)[1])} L${f1(at(.8, 7)[0])} ${f1(at(.8, 7)[1])}" stroke="#fff" stroke-opacity=".08" stroke-width="2.6" stroke-linecap="round"/>`;
  }
  function wrap(key, inner) {
    const Y = layout(key);
    return `<g class="figG" transform="translate(120 160) scale(${f1(Y.s * 100) / 100}) translate(${f1(-Y.cx)} ${f1(-Y.y1)})">${inner}</g>`;
  }
  const build = key => wrap(key, body(key, 0));

  // ---- animation ----
  let raf = 0, t0 = 0, paused = false, curVid = null, curImg = null, frameTimer = 0, frameStep = null, playToken = 0, framesPromise = null;
  const loadedChunks = {};
  function loadChunk(src) { if (!loadedChunks[src]) loadedChunks[src] = new Promise(res => { const sc = document.createElement('script'); sc.src = src; sc.onload = () => res(true); sc.onerror = () => { delete loadedChunks[src]; res(false); }; document.head.appendChild(sc); }); return loadedChunks[src]; }
  function resolveKey(key) { let k = (window.FIG_PICK || {})[key] || key, guard = 0; while (guard++ < 5) { const ex = (window.FIG_EXTRA || {})[k]; if (ex && ex.alias && !(window.POSE_IMAGES || {})[k] && !VID()[k]) { k = ex.alias; continue; } const al = (window.FIG_ALIAS || {})[k]; if (al && al !== k && !(window.POSE_IMAGES || {})[k] && !VID()[k]) { k = al; continue; } break; } return k; }
  function loadFrames(key) {
    const k = key ? resolveKey(key) : null;
    if (k && !(window.POSE_IMAGES || {})[k]) return Promise.resolve(false);      // videos and drawn figures have no frames file
    if (k && (window.POSE_FRAMES_AC || {})[k]) return Promise.resolve(true);
    const area = k && (window.POSE_AREA || {})[k];
    return loadChunk(area ? 'poses-frames-' + area + '.js?v=2' : 'poses-frames.js?v=2');
  }
  const framesFor = key => { const k = resolveKey(key); const ac = (window.POSE_FRAMES_AC || {})[k], b = (window.POSE_IMAGES || {})[k]; return (ac && b) ? [ac[0], b, ac[1]] : null; };
  function stop() { playToken++; if (raf) cancelAnimationFrame(raf); raf = 0; if (frameTimer) clearInterval(frameTimer); frameTimer = 0; frameStep = null; if (curVid) curVid.pause(); if (curImg) curImg.style.animationPlayState = 'paused'; }
  function setPaused(v) { paused = v; if (curVid) { if (v) curVid.pause(); else curVid.play().catch(() => {}); } if (curImg) curImg.style.animationPlayState = v ? 'paused' : 'running'; if (frameStep) { if (v) { if (frameTimer) clearInterval(frameTimer); frameTimer = 0; } else if (!frameTimer) frameTimer = setInterval(frameStep, 1900); } }
  const VID = () => (window.POSE_VIDEOS || {});
  let prevKey = null, prevE = 0, prevMale = null, SID = 0;
  // in, hold (breathing), out, short rest: closer to how a person actually stretches
  function curve(u) {
    const ss = x => x * x * x * (x * (x * 6 - 15) + 10);
    if (u < .22) return ss(u / .22);
    if (u < .66) return 1;
    if (u < .9) return 1 - ss((u - .66) / .24);
    return 0;
  }
  function kbStyle() {
    if (document.getElementById('figKB')) return;
    const st = document.createElement('style'); st.id = 'figKB';
    st.textContent = '@keyframes figKB{from{transform:scale(1) translate(0,0)}to{transform:scale(1.015) translate(0,-.4%)}}' +
      '.pose-visual img.poseImg{width:100%;height:100%;object-fit:contain;background:#e3ece4;display:block;animation:figKB 9s ease-in-out infinite alternate}' +
      '.pose-visual .poseFrames{position:relative;width:100%;height:100%;overflow:hidden;background:#e3ece4;animation:figKB 9s ease-in-out infinite alternate}' +
      '.pose-visual .poseFrames img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;opacity:0;transition:opacity .9s ease-in-out}';
    document.head.appendChild(st);
  }
  function play(el, key) {
    stop(); curVid = null; curImg = null;
    const rk = resolveKey(key); const src = (REAL && window.POSE_VIDEOS_LOOP && window.POSE_VIDEOS_LOOP[rk]) || VID()[rk];
    if (src) {
      el.innerHTML = `<video src="${src}" autoplay loop muted playsinline preload="auto"></video>`;
      const v = el.firstChild; curVid = v;
      v.onerror = () => { curVid = null; playSvg(el, key); };
      if (paused) v.pause();
      if (REAL) { prevKey = null; v.style.opacity = 0; v.style.transition = 'opacity .45s'; requestAnimationFrame(() => requestAnimationFrame(() => v.style.opacity = 1)); }
      return;
    }
    const frames = framesFor(key);
    if (frames && frames.length > 1) {
      kbStyle();
      el.style.background = '#e3ece4';
      el.innerHTML = `<div class="poseFrames">${frames.map(f => `<img src="${f}" alt="">`).join('')}</div>`;
      const box = el.firstChild, imgs = [...box.children]; curImg = box;
      const fail = () => { stop(); curImg = null; if (REAL) playReal(el, key); else playSvg(el, key); };
      imgs.forEach(im => im.onerror = fail);
      const seq = frames.length === 3 ? [0, 1, 2, 1] : frames.map((_, i) => i);
      let si = 0;
      imgs[seq[0]].style.opacity = 1;
      frameStep = () => { const prev = seq[si]; si = (si + 1) % seq.length; imgs[prev].style.opacity = 0; imgs[seq[si]].style.opacity = 1; };
      if (paused) box.style.animationPlayState = 'paused'; else frameTimer = setInterval(frameStep, 1900);
      box.style.opacity = 0; box.style.transition = 'opacity .45s';
      requestAnimationFrame(() => requestAnimationFrame(() => box.style.opacity = 1));
      prevKey = null;
      return;
    }
    const img = (window.POSE_IMAGES || {})[rk];
    if (img) {
      kbStyle();
      el.style.background = '#e3ece4';
      el.innerHTML = `<img class="poseImg" src="${img}" alt="">`;
      const im = el.firstChild; curImg = im;
      im.onerror = () => { curImg = null; if (REAL) playReal(el, key); else playSvg(el, key); };
      if (paused) im.style.animationPlayState = 'paused';
      const tok = playToken;
      // still picture first, movement as soon as its frames arrive; a failed download is tried again
      const upgrade = tries => loadFrames(key).then(ok => {
        if (tok !== playToken || curImg !== im) return;
        if (framesFor(key)) play(el, key); else if (!ok && tries > 0) setTimeout(() => { if (tok === playToken && curImg === im) upgrade(tries - 1); }, 4000);
      });
      upgrade(5);
      im.style.opacity = 0; im.style.transition = 'opacity .45s';
      requestAnimationFrame(() => requestAnimationFrame(() => im.style.opacity = 1));
      prevKey = null;
      return;
    }
    if (REAL) return playReal(el, key);
    playSvg(el, key);
  }
  const REAL_SVG_OF = el => { const v = el.querySelector(':scope > svg'); return v && v.querySelector('.figHost') ? v : null; };
  function playReal(el, key) {
    stop();
    if (!P[key]) { el.innerHTML = svg(key); prevKey = null; return; }
    const uid = INST + 'r' + (++SID); GPFX = uid + 'g';
    // similar poses glide into each other; very different ones (standing -> lying) cross-fade instead
    let morph = null;
    if (prevKey && P[prevKey] && prevKey !== key && isMale(prevKey) === isMale(key)) {
      const A0 = ang(prevKey, prevE), A1 = ang(key, 0), L0 = layout(prevKey), L1 = layout(key);
      const far = Math.abs(wrapDeg(A1.sp[0] - A0.sp[0])) + Math.abs(wrapDeg(A1.sp[1] - A0.sp[1])) > 70 || Math.abs(L1.s / L0.s - 1) > .25;
      if (!far) morph = { from: prevKey, e0: prevE, k: 0 };
    }
    const oldSvg = REAL_SVG_OF(el);
    el.innerHTML = `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img" style="overflow:visible">${stageR(uid)}<g class="figHost"></g></svg>`;
    const host = el.querySelector('.figHost'), svgEl = el.firstChild;
    if (!morph && oldSvg) {
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      oldSvg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;transition:opacity .5s;opacity:1';
      el.appendChild(oldSvg);
      requestAnimationFrame(() => requestAnimationFrame(() => { oldSvg.style.opacity = 0; }));
      setTimeout(() => oldSvg.remove(), 600);
    } else if (!morph) { svgEl.style.opacity = 0; svgEl.style.transition = 'opacity .45s'; requestAnimationFrame(() => requestAnimationFrame(() => svgEl.style.opacity = 1)); }
    const m = MOT[key] || DEF, T = m.sym ? 7000 : 6400, MT = 900;
    let acc = 0, macc = 0, bacc = 0, last = performance.now();
    const tick = now => {
      if (!document.body.contains(el)) { raf = 0; return; }
      const dt = Math.min(64, now - last); last = now;
      bacc += dt;                                    // breathing keeps going, even when paused
      if (!paused) { if (morph && macc < MT) macc += dt; else acc += dt; }
      BR = .5 - .5 * Math.cos(bacc / 4600 * 2 * Math.PI);
      const u = (acc % T) / T;
      const e = m.sym ? Math.sin(u * 2 * Math.PI) * (.85 + .15 * Math.sin(u * Math.PI)) : curve(u);
      host.innerHTML = frameR(key, e, morph && macc < MT ? { ...morph, k: macc / MT } : null);
      prevKey = key; prevE = e;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  function playSvg(el, key) {
    stop(); el.innerHTML = svg(key);
    const gEl = el.querySelector(".figG"); if (!gEl) return;
    const m = MOT[key] || DEF, T = 4200; let acc = 0, last = performance.now();
    const tick = now => {
      if (!document.body.contains(el)) { raf = 0; return; }
      const dt = now - last; last = now;
      if (!paused) acc += dt;
      const ph = (acc % T) / T * 2 * Math.PI;
      const e = m.sym ? Math.sin(ph) : 0.5 - 0.5 * Math.cos(ph);
      gEl.innerHTML = body(key, e);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
  function svg(key, e = 0) {
    if (!P[key] && window.fallbackPose) return window.fallbackPose(key);
    if (REAL) {
      const uid = INST + 's' + (++SID); GPFX = uid + 'g'; BR = 0;
      NOFX = true; const out = `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img">${stageR(uid)}${frameR(key, e)}</svg>`; NOFX = false;
      return out;
    }
    const id = 'g' + Math.random().toString(36).slice(2, 7);
    return `<svg viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" role="img">` +
      `<defs><radialGradient id="${id}" cx="50%" cy="60%" r="50%"><stop offset="0" stop-color="#f9f3fb"/><stop offset="1" stop-color="#e9ddef"/></radialGradient></defs>` +
      `<rect width="240" height="180" fill="url(#${id})"/>` +
      `<path d="M26 156 L214 156 L234 176 L6 176Z" fill="${C.mat}"/><path d="M26 156 L214 156" stroke="#4a4a56" stroke-width="1.4"/>` +
      `<path d="M26 156 L214 156 L224 166 L16 166Z" fill="#fff" opacity=".05"/>` +
      `<ellipse cx="120" cy="158.5" rx="70" ry="4.6" fill="rgba(0,0,0,.32)"/><ellipse cx="120" cy="158" rx="40" ry="2.4" fill="rgba(0,0,0,.25)"/>` +
      wrap(key, body(key, e)) + `</svg>`;
  }
  return { svg, play, stop, setPaused, loadFrames, resolveKey, keys: () => Object.keys(P) };
};
