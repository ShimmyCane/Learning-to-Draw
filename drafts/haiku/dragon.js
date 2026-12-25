/* PLAN: Dress the Dragon (LD-K3, type 3)
   Task: the child finishes the dragon's body. The scales, the bands and the dots are done; the child carries them on.
   Art idea: marks that wrap round a form. Cross-bands bend round the body like rings round a tube,
   and scales lie in rows that follow the body's curve.
   Decision: where the scales and bands stop, and what the dots and the tail's end look like.
   Layout (x, y, w, h):
     dragon overall    80, 255, 720, 660   (the main thing, over half the drawing area)
     head              83, 258, 197, 148   upper left, horn up
     neck and body     262, 366, 540, 300  diagonal, big belly centre
     wing              360, 230, 290, 330  raised behind the back, bones drawn, membrane open
     front leg         340, 640, 80, 240
     hind leg          580, 640, 90, 240
     tail              660, 440, 135, 180  curls up right; solid to the middle, then dots run out
     ground            60, 912, 730, 0     with a dotted shadow under the body
*/
const KEYS = [[262, 366], [300, 500], [390, 585], [500, 660], [630, 650], [735, 600], [772, 520], [738, 448]];
const HW = [28, 34, 62, 90, 80, 46, 22, 6];

module.exports = {
  rc: {
    cat: "K", type: 3, level: 2, title: "Dress the Dragon",
    how: "Finish the scales and bands. Invent the tail past the dots.",
    inspired: "Felix Gear Wars",
    about: "Lines that bend round a body, like the rings on a tube, make it look solid and round."
  },
  draw(k) {
    let s = "";
    const { line, solid, smooth, dot, dotted, deg, INK } = k;
    const SP = smooth(KEYS), NMAX = SP.length - 1;

    // the body's frame: a point at any spot along the spine (i: 8 steps per key), across (-1 to 1) from one edge to the other
    const wide = i => { const t = Math.min(i / 8, HW.length - 1), a = Math.floor(t), b = Math.min(HW.length - 1, a + 1); return HW[a] + (HW[b] - HW[a]) * (t - a); };
    const at = i => { i = Math.max(0, Math.min(NMAX, i)); const a = Math.floor(i), b = Math.min(NMAX, a + 1), t = i - a; return [SP[a][0] + (SP[b][0] - SP[a][0]) * t, SP[a][1] + (SP[b][1] - SP[a][1]) * t]; };
    const fr = i => { const a = at(i - 1), c = at(i + 1), L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, T = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; return { T, N: [-T[1], T[0]] }; };
    const surf = (i, across, shift = 0) => { const p = at(i + shift), f = fr(i), w = wide(i); return [p[0] + f.N[0] * w * across, p[1] + f.N[1] * w * across]; };

    // ground, a rocky mound and grass on the left, and the shadow the dragon makes
    s += line([[60, 912], [790, 912]], { w: 4 });
    s += solid([[98, 912], [110, 878], [150, 862], [196, 866], [232, 884], [250, 912]], { w: 4 });
    s += line([[150, 880], [172, 896]], { w: 2.5 }) + line([[200, 892], [222, 908]], { w: 2.5 });
    [[300, 906], [312, 892], [324, 906], [340, 900], [352, 912]].forEach((p, i, a) => { if (i) s += line([a[i - 1], p], { w: 2.5 }); });
    [70, 84, 126].forEach(x => { s += line([[x, 912], [x + 4, 898], [x + 8, 912]], { w: 2.5 }); });
    s += solid([[690, 912], [700, 884], [730, 872], [758, 878], [772, 912]], { w: 4 });
    s += line([[716, 896], [738, 904]], { w: 2.5 });
    [[620, 912], [640, 898], [660, 912]].forEach(p => { s += line([[p[0], p[1]], [p[0] + 4, p[1] - 14], [p[0] + 8, p[1]]], { w: 2.5 }); });
    s += dotted(k.earc(470, 904, 250, 9, 0, 360), 14, 2.2);

    // wing, behind the back, redrawn: an arm up to the wrist, three fingers fanning out, scalloped membrane.
    // Each scallop is echoed inward twice, so the membrane folds toward the body like cloth over struts.
    const S = [395, 560], Wr = [440, 300], F1 = [628, 222], F2 = [676, 338], F3 = [622, 430], T = [470, 528];
    const pull = (a, b, d) => { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = S[0] - m[0], dy = S[1] - m[1], L = Math.hypot(dx, dy) || 1; return [m[0] + dx / L * d, m[1] + dy / L * d]; };
    const scallop = (a, b) => smooth([a, pull(a, b, 34), b], 8);
    const shift = (p, d) => { const dx = S[0] - p[0], dy = S[1] - p[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * d, p[1] + dy / L * d]; };
    const membrane = [].concat(smooth([S, [430, 440], Wr], 8), [F1], scallop(F1, F2), scallop(F2, F3), scallop(F3, T));
    s += solid(membrane, { w: 4.5 });
    [14, 28].forEach(d => { [[F1, F2], [F2, F3], [F3, T]].forEach(([a, b]) => { s += line(scallop(a, b).map(p => shift(p, d)), { w: 2.2 }); }); });
    s += line([S, Wr], { w: 5 });
    s += line([Wr, F1], { w: 3.5 }) + line([Wr, F2], { w: 3 }) + line([Wr, F3], { w: 3 });

    // legs, tucked under the body, with claws
    s += solid(k.ribbon([[400, 640], [385, 760], [378, 870]], [40, 24, 16]), { w: 4.5 });
    s += solid(k.ribbon([[600, 640], [620, 760], [640, 870]], [46, 28, 17]), { w: 4.5 });
    // bands wrap round the legs too, the same way as on the belly: each one runs edge to edge and bows down
    const legBands = (x0, dx, hw0, dhw, ys) => ys.forEach(y => {
      const cx = x0 + (y - 640) * dx, hw = hw0 - (y - 640) * dhw, pts = [];
      for (let u = -1; u <= 1.001; u += 0.25) pts.push([cx + hw * u, y + 7 * (1 - u * u)]);
      s += line(pts, { w: 2.2 });
    });
    legBands(600, 0.16, 46, 0.12, [692, 720, 748, 776, 804, 832]);
    legBands(400, -0.065, 40, 0.104, [690, 718, 746, 774]);
    [366, 378, 390].forEach(x => { s += solid([[x - 4, 868], [x + 4, 868], [x, 884]], { w: 2.5 }); });
    [628, 642, 654].forEach(x => { s += solid([[x - 4, 870], [x + 4, 870], [x, 886]], { w: 2.5 }); });

    // body: solid to the middle of the tail, then the outline runs out into dots
    const L = [], R = [];
    for (let i = 0; i <= 40; i += 0.5) { L.push(surf(i, 1)); R.push(surf(i, -1)); }
    s += line(L.concat(R.reverse()), { w: 4.5, fill: "#fff", c: "#fff" }) + line(L, { w: 4.5 }) + line(R, { w: 4.5 });
    const DL = [], DR = [];
    for (let i = 40; i <= NMAX; i += 0.5) { DL.push(surf(i, 1)); DR.push(surf(i, -1)); }
    s += dotted(DL, 14, 2.4) + dotted(DR, 14, 2.4);
    s += dotted([SP[NMAX], [752, 410], [772, 372]], 14, 2.4);

    // scales: staggered rows that lie over the neck and chest, each one's free edge pointing to the tail
    for (let i = 3, row = 0; i <= 13.5; i += 1.1, row++) {
      const w = wide(i), f = fr(i);
      for (let px = -w * 0.6 + (row % 2) * 12; px <= w * 0.6; px += 24) {
        const c = surf(i, px / w), r = 10, pts = [];
        for (let a = -90; a <= 90; a += 20) pts.push([c[0] + r * (Math.cos(deg(a)) * f.T[0] + Math.sin(deg(a)) * f.N[0]), c[1] + r * (Math.cos(deg(a)) * f.T[1] + Math.sin(deg(a)) * f.N[1])]);
        s += line(pts, { w: 2.2 });
      }
    }

    // bands on the belly: each one bows round the body, like a ring round a tube
    for (let i = 19; i <= 32.5; i += 1.15) {
      const pts = [];
      for (let u = -0.92; u <= 0.921; u += 0.184) pts.push(surf(i, u, 0.9 * (1 - u * u)));
      s += line(pts, { w: 2.2 });
    }

    // dots on the hip, in staggered rows
    for (let i = 33.5, row = 0; i <= 39; i += 1.2, row++) {
      const w = wide(i);
      for (let px = -w * 0.7 + (row % 2) * 10; px <= w * 0.7; px += 20) { const p = surf(i, px / w); s += dot(p[0], p[1], 2.8, INK); }
    }

    // head: a long jaw, one eye, a brow, a horn and back spines
    const head = [[284, 346], [241, 266], [185, 258], [106, 274], [83, 326], [106, 349], [166, 366], [236, 404], [270, 392], [284, 346], [241, 266]];
    s += solid(smooth(head), { w: 4.5 });
    s += solid([[214, 264], [196, 214], [248, 258]], { w: 3.5 });
    s += solid([[150, 262], [162, 232], [178, 258]], { w: 3 }) + solid([[120, 272], [126, 246], [142, 266]], { w: 3 });
    s += line(k.circ(160, 300, 13), { w: 3, close: true, fill: "#fff" }) + dot(164, 300, 6, INK);
    s += line([[136, 292], [160, 276], [186, 286]], { w: 3 });
    s += dot(96, 320, 3.5, INK);
    s += line([[92, 330], [168, 352]], { w: 3 });
    [110, 128, 146].forEach(x => { const y = 330 + (x - 92) * 22 / 76; s += solid([[x - 6, y], [x + 6, y], [x, y + 11]], { w: 2.5 }); });

    return s;
  }
};
