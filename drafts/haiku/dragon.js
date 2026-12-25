/* PLAN: Dress the Dragon (LD-K3, type 3)
   Task: the child finishes the dragon's body. The scales, the bands and the dots are begun; the child carries them on.
   Art idea: marks that wrap round a form. Bands bend round the body like rings round a tube,
   and scales lie in rows that follow the body's curve.
   Layout (x, y, w, h):
     dragon overall    80, 255, 720, 660   (the main thing, over half the drawing area)
     head              82, 212, 200, 150   upper left, two horns swept back
     neck and body     262, 366, 540, 300  one S, big belly centre
     wing              360, 222, 300, 340  raised behind the back, bones drawn, membrane scalloped
     four legs         two near, two far, each with a thigh, a knee and a round paw
     tail              660, 372, 135, 180  trails up right; solid to the middle, then dots run out
     ground            60, 912, 730, 0     with a dotted shadow under the body
   Costume begun: a collar with bells at the neck, a saddle cloth on the back (patterned on the left
   half only), three blank bands on the belly.
*/
const KEYS = [[262, 366], [300, 500], [390, 585], [500, 660], [630, 650], [735, 600], [772, 520], [738, 448]];
const HW = [28, 34, 62, 90, 80, 46, 22, 6];

module.exports = {
  rc: {
    cat: "K", type: 3, level: 2, title: "Dress the Dragon",
    how: "",
    inspired: "Felix Gear Wars"
  },
  draw(k) {
    let s = "";
    const { line, solid, smooth, dot, dotted, deg, INK, PREV, ribbon, earc, circ } = k;
    const WT = k.WT || { edge: 2.8, bold: 2, part: 1.4, small: 1, fine: 0.7 };
    const SP = smooth(KEYS), NMAX = SP.length - 1;

    // the body's frame: a point at any spot along the spine (i: 8 steps per key), across (-1 to 1) from one edge to the other
    const wide = i => { const t = Math.min(i / 8, HW.length - 1), a = Math.floor(t), b = Math.min(HW.length - 1, a + 1); return HW[a] + (HW[b] - HW[a]) * (t - a); };
    const at = i => { i = Math.max(0, Math.min(NMAX, i)); const a = Math.floor(i), b = Math.min(NMAX, a + 1), t = i - a; return [SP[a][0] + (SP[b][0] - SP[a][0]) * t, SP[a][1] + (SP[b][1] - SP[a][1]) * t]; };
    const fr = i => { const a = at(i - 1), c = at(i + 1), L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, T = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; return { T, N: [-T[1], T[0]] }; };
    const surf = (i, across, shift = 0) => { const p = at(i + shift), f = fr(i), w = wide(i); return [p[0] + f.N[0] * w * across, p[1] + f.N[1] * w * across]; };
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const toward = (p, q, d) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * d, p[1] + dy / L * d]; };

    // ground, a rocky mound and grass on the left, and the shadow the dragon makes
    s += line([[60, 912], [790, 912]], { w: WT.bold });
    s += solid([[98, 912], [110, 878], [150, 862], [196, 866], [232, 884], [250, 912]], { w: WT.part });
    s += line([[150, 880], [172, 896]], { w: WT.fine }) + line([[200, 892], [222, 908]], { w: WT.fine });
    [[300, 906], [312, 892], [324, 906], [340, 900], [352, 912]].forEach((p, i, a) => { if (i) s += line([a[i - 1], p], { w: WT.small }); });
    [70, 84, 126].forEach(x => { s += line([[x, 912], [x + 4, 898], [x + 8, 912]], { w: WT.small }); });
    s += solid([[690, 912], [700, 884], [730, 872], [758, 878], [772, 912]], { w: WT.part });
    s += dotted(k.earc(470, 904, 250, 9, 0, 360), 14, 2.2);

    // a leg: a ribbon from hip to ankle (wide at the thigh, narrow at the ankle), a round paw, three toes
    const leg = (top, knee, ankle, hws, o) => {
      const c = o.c || INK, w = o.w || WT.part;
      s += solid(ribbon([top, knee, ankle], hws), { w, c });
      const px = ankle[0] - 10, py = ankle[1] + 12;
      s += solid(earc(px, py, 26, 15, 0, 360), { w, c });
      [px - 13, px, px + 13].forEach(x => { s += line([[x - 4, py + 12], [x, py + 17], [x + 4, py + 12]], { w: WT.fine, c }); });
      s += line(earc(top[0] - 4, top[1] + 30, hws[0] * 0.9, 14, 10, 170), { w: WT.fine, c });   // the thigh's edge
      s += line(earc(knee[0] + 4, knee[1] - 10, hws[1] * 0.7, 9, 200, 340), { w: WT.fine, c }); // the knee's bend
    };

    // far legs first, thin and grey, so they sit behind the belly
    leg([446, 600], [456, 742], [468, 866], [36, 22, 15], { c: PREV, w: WT.fine });
    leg([700, 626], [708, 748], [716, 866], [50, 28, 17], { c: PREV, w: WT.fine });

    // wing, behind the back: an arm up to the wrist, three curved fingers, a scalloped membrane
    const S = [395, 560], Wr = [440, 300], F1 = [628, 222], F2 = [676, 338], F3 = [622, 430], T = [470, 528];
    const scallop = (a, b) => [a, toward(lerp(a, b, 1 / 3), S, 22), toward(lerp(a, b, 2 / 3), S, 22), b];
    const membrane = [].concat(smooth([S, [430, 440], Wr], 8), [F1], scallop(F1, F2), scallop(F2, F3), scallop(F3, T));
    s += solid(membrane, { w: WT.part });
    [[F1, F2], [F2, F3], [F3, T]].forEach(([a, b]) => { s += line(scallop(a, b).map(p => toward(p, S, 11)), { w: WT.fine }); });
    s += line([S, [420, 430], Wr], { w: WT.bold });
    s += line([Wr, [540, 210], F1], { w: WT.part }) + line([Wr, [606, 286], F2], { w: WT.part }) + line([Wr, [560, 360], F3], { w: WT.part });

    // near legs: drawn before the body, so the belly hides their tops (the thigh joins the body)
    leg([398, 624], [388, 748], [378, 866], [42, 24, 16], { w: WT.part });
    leg([606, 630], [626, 752], [640, 866], [56, 30, 18], { w: WT.part });

    // body: an edge all round, solid to the middle of the tail, then the outline runs out into dots
    const L = [], R = [];
    for (let i = 0; i <= 40; i += 0.5) { L.push(surf(i, 1)); R.push(surf(i, -1)); }
    s += line(L.concat(R.reverse()), { w: WT.edge, fill: "#fff", c: "#fff" }) + line(L, { w: WT.edge }) + line(R, { w: WT.edge });
    const DL = [], DR = [];
    for (let i = 40; i <= NMAX; i += 0.5) { DL.push(surf(i, 1)); DR.push(surf(i, -1)); }
    s += dotted(DL, 14, 2.4) + dotted(DR, 14, 2.4);
    s += dotted([SP[NMAX], [752, 410], [772, 372]], 14, 2.4);

    // scales: staggered rows on the neck, each one's free edge pointing to the tail; they stop at the chest
    for (let i = 3, row = 0; i <= 13.5; i += 1.1, row++) {
      const w = wide(i), f = fr(i);
      for (let px = -w * 0.6 + (row % 2) * 12; px <= w * 0.6; px += 24) {
        const c = surf(i, px / w), r = 10, pts = [];
        for (let a = -90; a <= 90; a += 20) pts.push([c[0] + r * (Math.cos(deg(a)) * f.T[0] + Math.sin(deg(a)) * f.N[0]), c[1] + r * (Math.cos(deg(a)) * f.T[1] + Math.sin(deg(a)) * f.N[1])]);
        s += line(pts, { w: WT.small });
      }
    }

    // a collar at the neck, with three bells hung on it
    const collar = [];
    for (let u = -1; u <= 1.001; u += 0.25) collar.push(surf(1.6, u, 0.5 * (1 - u * u)));
    s += line(collar, { w: WT.part });
    [-0.6, 0, 0.6].forEach(u => { const p = surf(1.6, u, 0.5 * (1 - u * u)); s += line(circ(p[0], p[1], 5), { w: WT.fine, close: true, fill: "#fff" }); });

    // a saddle cloth on the back: its lower edge drawn, the diamonds only on the left half (the rest is the child's)
    const inner = [];
    for (let i = 16; i <= 24; i += 0.5) inner.push(surf(i, -0.45));
    s += line(inner, { w: WT.part });
    [16.8, 18.2, 19.6].forEach(i => {
      const c = surf(i, -0.72), f = fr(i), r = 6, q = [[r, 0], [0, r], [-r, 0], [0, -r]];
      s += line(q.map(([x, y]) => [c[0] + f.T[0] * x + f.N[0] * y, c[1] + f.T[1] * x + f.N[1] * y]), { w: WT.fine, close: true });
    });

    // three blank bands on the belly: two thin lines each, nothing inside them yet
    [20, 23.5, 27].forEach(i0 => {
      [i0, i0 + 1.1].forEach(i => {
        const pts = [];
        for (let u = -0.92; u <= 0.921; u += 0.184) pts.push(surf(i, u, 0.9 * (1 - u * u)));
        s += line(pts, { w: WT.fine });
      });
    });

    // dots on the hip, in staggered rows: small open circles
    for (let i = 33.5, row = 0; i <= 39; i += 1.2, row++) {
      const w = wide(i);
      for (let px = -w * 0.7 + (row % 2) * 10; px <= w * 0.7; px += 20) { const p = surf(i, px / w); s += line(circ(p[0], p[1], 3), { w: WT.fine, close: true, fill: "#fff" }); }
    }

    // head: a long jaw with a smile, a nostril, one kind eye with a lid, two horns swept back
    const head = [[82, 330], [108, 290], [150, 268], [196, 262], [238, 282], [262, 330], [270, 392], [236, 404], [196, 390], [150, 372], [112, 356], [84, 336]];
    s += solid(smooth(head), { w: WT.bold });
    s += line([[200, 264], [226, 226], [262, 210], [240, 250], [222, 266]], { w: WT.part, close: true, fill: "#fff" });
    s += line([[224, 276], [252, 246], [284, 236], [262, 270]], { w: WT.part, close: true, fill: "#fff" });
    s += line([[138, 280], [160, 274], [184, 282]], { w: WT.small });                    // the brow
    s += dot(92, 316, 2.6, INK);                                                          // nostril
    s += line(circ(152, 298, 12), { w: WT.part, close: true, fill: "#fff" });             // the eye
    s += dot(156, 300, 4.5, INK);                                                         // the pupil
    s += line(earc(152, 298, 14, 14, 196, 344), { w: WT.part });                          // the lid, a little droopy and kind
    s += line([[112, 352], [126, 346], [140, 344]], { w: WT.fine });                      // the smile's corner

    return s;
  }
};
