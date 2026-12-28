/* Paint the Lion's Face */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Paint the Lion's Face", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    // smooth curve through the points (closed or open)
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));
    const L = (p, w = "part", o) => k.line(p, o_(w, o));
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 16, r = 1.8) => k.dotted(sm(p, false), step, r);
    // place local points: scale, turn (degrees), mirror
    const at = (x, y, q = 1, a = 0, m = 1) => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return p => p.map(([u, v]) => [x + (u * m * c - v * n) * q, y + (u * m * n + v * c) * q]); };
    // a tapered round-ended tube along a smooth path
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, ws[ws.length - 1]), Z.reverse(), cap(q[0], a0, ws[0])), o_(w, o)); };
    // several tubes joined into one shape, with no lines where they meet
    const union = (list, w = "bold") => list.map(([p, ws]) => tube(p, ws, w)).join("") + list.map(([p, ws]) => tube(p, ws.map(h => Math.max(0.3, h - WT[w] * 0.55)), w, { w: 0 })).join("");
    // a leaf from base (x,y) pointing at angle a (degrees)
    const leaf = (x, y, len, a, w = "small", vein = true) => { const T = at(x, y, len / 30, a); return B(T([[0, 0], [8, -8], [19, -8], [31, 0], [20, 7], [9, 8]]), w) + (vein ? C(T([[1, 0], [12, -1], [24, 0]]), "fine") : ""); };
    let s = "";
    const M = p => p.map(([x, y]) => [850 - x, y]);
    const both = (p, w = "bold") => B(p, w) + B(M(p), w);
    // a band of soft white fur along a path: tufted on both edges
    const fur = (p, h, w = "bold", step = 17) => { const q = sm(p, false, 30), acc = [0]; for (let i = 1; i < q.length; i++) acc.push(acc[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
      const total = acc[q.length - 1], n = Math.max(3, Math.round(total / step)), at_ = d => { let i = 1; while (acc[i] < d && i < q.length - 1) i++; const a = q[i - 1], b = q[i], l = acc[i] - acc[i - 1] || 1, t = (d - acc[i - 1]) / l, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, -dy, dx]; };
      const side = f => { const out = []; for (let j = 0; j < n; j++) for (let m = 0; m < 8; m++) { const t = (j + m / 8) / n, e = Math.min(1, 0.35 + 2.6 * Math.min(t, 1 - t)), [x, y, nx, ny] = at_(t * total), z = f * e * (h * 0.66 + h * 0.6 * Math.pow(Math.sin(Math.PI * m / 8), 0.6)); out.push([x + nx * z, y + ny * z]); } const [x, y] = at_(total); out.push([x, y]); return out; };
      return P(side(1).concat(side(-1).reverse()), w); };
    // a flame: base at x,y, pointing at angle a
    const flame = (x, y, q, a, m = 1, w = "part") => { const T = at(x, y, q, a, m); return B(T([[0, 8], [12, -12], [34, -16], [58, -10], [82, -22], [72, -2], [52, 6], [66, 14], [46, 20], [22, 20]]), w) + C(T([[10, 8], [30, -1], [50, -3]]), "fine"); };
    const spiral = (x, y, r, m = 1, w = "part") => k.line(Array.from({ length: 50 }, (_, i) => { const a = i / 49 * 9.4, q = r * (1 - i / 56); return [x + m * q * Math.cos(a), y + q * Math.sin(a)]; }), o_(w));
    const scales = (x, y, rows, q) => { let o = ""; for (let j = 0; j < rows.length; j++) for (let i = 0; i < rows[j]; i++) { const T = at(x + (i + (j % 2) / 2) * 30 * q, y + j * 20 * q, q); o += C(T([[-13, 0], [-10, 13], [0, 19], [10, 13], [13, 0]]), "small") + C(T([[-7, 1], [0, 10], [7, 1]]), "fine"); } return o; };

    // ears with fur edges
    s += both([[262, 366], [190, 358], [124, 312], [96, 242], [114, 222], [180, 236], [248, 284], [282, 330]], "edge");
    s += both([[236, 344], [182, 332], [138, 290], [122, 248], [172, 262], [230, 298]], "part");
    for (const f of [p => p, M]) s += fur(f([[104, 236], [106, 290], [142, 334], [196, 362], [248, 368]]), 9, "part", 15);
    // pompoms on springs
    for (const [x, m] of [[292, -1], [558, 1]]) { const p = []; for (let i = 0; i <= 90; i++) { const t = i / 90, a = t * 6.283 * 5; p.push([x - m * (1 - t) * 38 + 7 * Math.cos(a), 312 - t * 66 + 4 * Math.sin(a)]); } s += k.line(p, o_("small"));
      const ring = Array.from({ length: 17 }, (_, i) => [x + 25 * Math.cos(i / 16 * 6.283), 226 + 25 * Math.sin(i / 16 * 6.283)]); s += fur(ring, 7, "part", 14) + E(x, 226, 16, 16, "part", { w: 0 }) + C([[x - 10, 224], [x - 5, 216], [x + 4, 215]], "fine"); }
    // the head: domed brow, pinched temples, full cheeks
    const half = [[425, 262], [356, 266], [290, 292], [236, 342], [214, 410], [216, 462], [180, 520], [144, 600], [146, 668], [184, 722], [250, 760], [330, 778], [425, 782]];
    s += B(half.concat(M(half.slice(1, -1)).reverse()), "edge");
    // the horn
    s += B([[386, 282], [390, 246], [408, 222], [404, 204], [414, 192], [436, 192], [446, 204], [442, 222], [460, 246], [464, 282], [425, 272]], "edge") + C([[398, 236], [425, 228], [452, 236]], "small") + C([[390, 256], [425, 246], [460, 256]], "small") + C([[409, 220], [425, 216], [441, 220]], "small") + C([[412, 202], [420, 196], [430, 197]], "fine");
    // forehead mirror
    s += E(425, 340, 48, 48, "edge") + E(425, 340, 36, 36, "part") + C([[402, 332], [411, 316], [428, 311]], "fine") + C([[408, 338], [413, 330]], "fine");

    // ---- the painted half (viewer's left) ----
    s += flame(368, 364, 0.78, 202) + flame(372, 326, 0.68, 194) + flame(388, 300, 0.56, 208);
    s += flame(232, 500, 0.56, 122) + scales(268, 334, [2, 2], 0.8);
    s += spiral(226, 578, 30, 1, "bold") + C([[188, 564], [212, 546], [244, 540], [272, 550]], "part") + C([[176, 556], [166, 590], [176, 622]], "part") + C([[192, 612], [228, 624], [262, 620]], "part");
    for (const [x, y, r] of [[268, 584, 10], [288, 602, 8], [300, 620, 6]]) s += E(x, y, r, r, "small") + dot(x, y, r * 0.35);
    // ---- the other half: only begun ----
    s += dots([[478, 362], [492, 334], [520, 326], [546, 304], [540, 332], [564, 332], [534, 356], [500, 370], [478, 362]], 12);
    s += dots([[622, 548], [648, 556], [660, 580], [646, 604], [618, 608], [602, 590], [606, 570], [624, 564], [636, 578], [628, 590]], 11);
    s += scales(582, 336, [1], 0.8);

    // eyes: round bulging balls under furry lids
    for (const [x, m] of [[318, 1], [532, -1]]) {
      s += E(x, 478, 68, 66, "edge") + E(x + 7 * m, 486, 41, 42, "bold") + dot(x + 9 * m, 489, 26) + dot(x + 9 * m - 10, 477, 9, "#fff") + dot(x + 9 * m + 11, 500, 3.5, "#fff");
      const T = at(x, 478, 1, 0, m);
      s += B(T([[-76, -6], [-62, -54], [-18, -79], [32, -72], [66, -42], [74, -4], [54, -26], [24, -44], [-10, -48], [-46, -32]]), "bold");
      s += fur(T([[-86, -6], [-70, -60], [-22, -90], [34, -82], [74, -46], [82, -14]]), 10);
      // lashes
      for (const a of [20, 40, 60]) { const c = Math.cos(a * Math.PI / 180), q = Math.sin(a * Math.PI / 180); s += C(T([[-68 * c, 66 * q], [-82 * c, 80 * q], [-94 * c, 80 * q]]), "part"); }
      s += C(T([[-50, 66], [-10, 82], [36, 72]]), "small"); }

    // the mouth: wide open, lower jaw swinging below
    s += B([[164, 670], [230, 642], [330, 660], [425, 634], [520, 660], [620, 642], [686, 670], [668, 754], [606, 830], [520, 870], [425, 882], [330, 870], [244, 830], [182, 754]], "edge");
    s += C([[196, 686], [204, 752], [262, 816], [340, 848], [425, 858], [510, 848], [588, 816], [646, 752], [654, 686]], "part");
    for (const x of [252, 300, 348, 396, 454, 502, 550, 598]) { const y = 668 + 18 * Math.sin(Math.abs(x - 425) / 175 * Math.PI) * 0.6 + (Math.abs(x - 425) < 60 ? -6 : 0), h = x === 252 || x === 598 ? 46 : 32; s += B([[x - 19, y], [x, y - 3], [x + 19, y], [x + 11, y + h * 0.7], [x, y + h], [x - 11, y + h * 0.7]], "part"); }
    for (const x of [300, 348, 502, 550]) { const y = 828 - Math.abs(x - 425) * 0.34; s += B([[x - 16, y + 8], [x - 8, y - 14], [x, y - 24], [x + 8, y - 14], [x + 16, y + 8], [x, y + 12]], "part"); }
    s += B([[350, 846], [358, 796], [386, 764], [424, 770], [466, 762], [494, 790], [500, 846], [425, 858]], "bold") + C([[425, 772], [430, 806], [423, 844]], "small") + C([[372, 800], [386, 786], [404, 784]], "fine");
    // beard: long soft locks from the chin
    for (let i = 0; i < 9; i++) { const x = 261 + i * 41, d = Math.abs(i - 4), y = [908, 904, 893, 877, 857][d], m = i < 4 ? -1 : i > 4 ? 1 : 0.4, l = 100 - d * 7;
      s += B([[x - 17, y - 8], [x + 17, y - 8], [x + 17 + m * 9, y + l * 0.3], [x + 4 - m * 4, y + l * 0.62], [x + 14 + m * 8, y + l * 0.86], [x + 6 + m * 22, y + l], [x - 4 + m * 4, y + l * 0.8], [x - 15 - m * 3, y + l * 0.55], [x - 6 + m * 5, y + l * 0.3]], "part") + C([[x, y], [x + m * 8, y + l * 0.32], [x - 5, y + l * 0.62], [x + 4 + m * 10, y + l * 0.86]], "fine"); }
    // fur along the upper lip and the chin
    s += fur([[158, 668], [230, 634], [330, 654], [425, 624], [520, 654], [620, 634], [692, 668]], 13);
    s += fur([[190, 764], [252, 840], [336, 880], [425, 892], [514, 880], [598, 840], [660, 764]], 9);

    // nose: a high round bulb with a curl of nostril on each side
    for (const f of [p => p, M]) s += B(f([[392, 556], [352, 548], [322, 566], [316, 594], [334, 616], [362, 614], [398, 604]]), "bold");
    s += spiral(346, 584, 18, 1, "small") + spiral(504, 584, 18, -1, "small");
    s += B([[425, 520], [458, 528], [478, 554], [476, 586], [456, 608], [425, 616], [394, 608], [374, 586], [372, 554], [392, 528]], "edge") + C([[392, 550], [402, 536], [420, 532]], "fine") + C([[425, 616], [425, 630]], "bold");

    // ---- patterns to borrow ----
    s += scales(66, 884, [3, 3, 3], 1);
    s += flame(70, 976, 1.15, -8, 1);
    s += spiral(752, 906, 34, -1, "part") + C([[756, 872], [720, 870], [700, 890], [690, 884]], "part");
    for (const [x, y, r] of [[678, 996, 10], [704, 982, 9], [730, 978, 8], [755, 981, 6], [776, 990, 4.5]]) s += E(x, y, r, r, "small") + dot(x, y, r * 0.35);
    return s;
  }
};
