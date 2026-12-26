// Scribble Lion. The wind is in his mane: comb it with long wavy strokes. A few locks show how.
module.exports = {
  rc: { cat: "K", type: 99, level: 2, title: "Scribble Lion", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    // a closed outline rounded right through its points (no flat sides)
    const R = (p, w = WT.part) => { const q = k.smooth([p[p.length - 1]].concat(p, [p[0], p[1]]), 8); return S(q.slice(8, -8), w); };
    // ---------- savanna ----------
    s += S(k.circ(744, 252, 40), WT.bold);
    for (let a = 0; a < 360; a += 30) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += L([[744 + c * 47, 252 + n * 47], [744 + c * 55, 252 + n * 55]], WT.part); }
    // wind
    s += L(k.smooth([[52, 270], [88, 268], [118, 258], [142, 242], [146, 228], [136, 216], [122, 218], [115, 228], [118, 240], [128, 241]], 8), WT.part) + L([[60, 312], [108, 310], [140, 300]], WT.part) + L([[52, 700], [80, 694], [96, 682]], WT.part);
    s += L([[50, 960], [160, 950], [300, 968], [500, 956], [660, 966], [800, 948]], WT.part);

    // ---------- the mane: one big head of hair in pointed tufts; wavy strands below, bare on top ----------
    const O = [300, 580];
    const tips = [[240, 262], [420, 214], [610, 258], [776, 356], [797, 506], [786, 672], [694, 806], [530, 880], [318, 912], [138, 868], [54, 728], [62, 540], [96, 372]];
    const n = tips.length;
    const sw = (p, a) => { const c = Math.cos(a), q = Math.sin(a), x = p[0] - O[0], y = p[1] - O[1]; return [O[0] + x * c - y * q, O[1] + x * q + y * c]; };
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const valley = i => mix(O, mix(tips[i % n], tips[(i + 1) % n], 0.5), 0.73);
    let mane = [];
    tips.forEach((tip, i) => {
      const v0 = valley(i + n - 1), v1 = valley(i);
      mane = mane.concat(k.smooth([v0, sw(mix(v0, tip, 0.55), -0.07), tip], 8), k.smooth([tip, sw(mix(tip, v1, 0.45), -0.09), v1], 8).slice(1, -1));
    });
    s += S(mane, WT.edge);
    // a few long locks, combed: they show the stroke, the rest of the mane is the child's
    const strand = (end, side, from = 0, to = 1) => {
      const a = mix(O, end, 0.36), p = [];
      const l = Math.hypot(end[0] - a[0], end[1] - a[1]), nx = -(end[1] - a[1]) / l, ny = (end[0] - a[0]) / l;
      for (let i = 0; i <= 48; i++) { const u = from + (to - from) * i / 48, q = sw(mix(a, end, u), -0.09 * Math.sin(u * Math.PI)), w = Math.sin(u * l / 24 + side) * 8 * Math.min(1, u * 3); p.push([q[0] + nx * w, q[1] + ny * w]); }
      return L(p, WT.part);
    };
    const lock = (i, v) => strand(mix(O, mix(tips[i % n], valley(i + v), 0.5), 0.9), v ? 0.7 : 1.5, 0.05, 0.94);
    [6, 7].forEach(i => { s += strand(mix(O, tips[i], 0.9), 0, 0, 0.96) + lock(i, 0); });
    s += strand(mix(O, tips[9], 0.9), 1, 0, 0.94) + strand(mix(O, tips[5], 0.9), 2, 0, 0.96);
    // three more only just begun, in small light dots
    [4, 1, 2].forEach(i => { const end = mix(O, tips[i], 0.88), p = []; for (let j = 0; j <= 30; j++) { const u = 0.08 + 0.62 * j / 30, q = sw(mix(mix(O, end, 0.36), end, u), -0.09 * Math.sin(u * Math.PI)); p.push([q[0] + Math.sin(j / 3.2) * 7, q[1]]); } s += k.dotted(p, 9, 1.4); });

    // ---------- tail and body ----------
    s += S(k.ribbon([[200, 936], [130, 956], [84, 930], [78, 880]], [14, 12, 10, 9]), WT.edge);
    s += R([[78, 896], [54, 868], [64, 832], [96, 802], [94, 836], [112, 858], [102, 888]], WT.bold) + L([[78, 880], [76, 850], [86, 828]], WT.small);
    s += R([[150, 940], [160, 850], [240, 800], [360, 806], [456, 866], [468, 944], [400, 966], [220, 966]], WT.edge);
    const paw = x => { let o = R([[x - 60, 970], [x - 56, 934], [x - 30, 912], [x + 4, 908], [x + 38, 918], [x + 54, 944], [x + 52, 972], [x + 20, 984], [x - 30, 984]], WT.edge); [-26, 2, 28].forEach(a => { o += L([[x + a, 984], [x + a - 2, 966], [x + a + 4, 952]], WT.part); }); return o; };
    s += paw(200) + paw(372);

    // ---------- the face ----------
    const hx = 278, hy = 580;
    [-1, 1].forEach(d => { s += S(k.circ(hx + d * 106, hy - 112, 44), WT.edge) + S(k.circ(hx + d * 104, hy - 108, 23), WT.part); });
    s += R([[hx, hy - 148], [hx + 76, hy - 132], [hx + 128, hy - 72], [hx + 138, hy + 10], [hx + 118, hy + 88], [hx + 66, hy + 140], [hx, hy + 160], [hx - 66, hy + 140], [hx - 118, hy + 88], [hx - 138, hy + 10], [hx - 128, hy - 72], [hx - 76, hy - 132]], WT.edge);
    s += L([[hx - 16, hy - 146], [hx - 8, hy - 116], [hx, hy - 132], [hx + 8, hy - 116], [hx + 16, hy - 146]], WT.part);
    [-1, 1].forEach(d => {
      const ex = hx + d * 54, ey = hy - 40;
      s += S(k.earc(ex, ey, 27, 29, 0, 360), WT.bold) + k.dot(ex, ey + 4, 16, k.INK) + k.dot(ex - 6, ey - 3, 6, "#fff");
      s += S(k.ribbon([[ex - d * 30, ey - 40], [ex, ey - 52], [ex + d * 32, ey - 42]], [3, 7, 3]), WT.bold);
    });
    s += L([[hx - 24, hy - 10], [hx - 20, hy + 34]], WT.part) + L([[hx + 24, hy - 10], [hx + 20, hy + 34]], WT.part);
    s += R([[hx - 62, hy + 74], [hx - 46, hy + 48], [hx - 16, hy + 46], [hx, hy + 60], [hx + 16, hy + 46], [hx + 46, hy + 48], [hx + 62, hy + 74], [hx + 40, hy + 104], [hx, hy + 96], [hx - 40, hy + 104]], WT.bold);
    s += R([[hx - 24, hy + 118], [hx, hy + 110], [hx + 24, hy + 118], [hx + 14, hy + 136], [hx, hy + 140], [hx - 14, hy + 136]], WT.part);
    s += R([[hx - 28, hy + 28], [hx, hy + 22], [hx + 28, hy + 28], [hx + 14, hy + 50], [hx, hy + 58], [hx - 14, hy + 50]], WT.bold) + L([[hx, hy + 58], [hx, hy + 92]], WT.part);
    [-1, 1].forEach(d => { [[26, 70], [38, 82], [24, 86]].forEach(([a, y]) => { s += k.dot(hx + d * a, hy + y, 2.4, k.INK); }); s += L([[hx + d * 50, hy + 76], [hx + d * 100, hy + 66], [hx + d * 152, hy + 72]], WT.small) + L([[hx + d * 48, hy + 88], [hx + d * 96, hy + 90], [hx + d * 144, hy + 108]], WT.small); });

    // ---------- a mouse with a gear comb ----------
    const mx = 632, my = 934;
    s += L([[mx + 30, my + 20], [mx + 74, my + 34], [mx + 112, my + 18], [mx + 130, my + 34]], WT.part);
    s += R([[mx - 30, my + 30], [mx - 34, my - 4], [mx - 12, my - 24], [mx + 16, my - 18], [mx + 36, my + 10], [mx + 30, my + 34]], WT.bold);
    s += S(k.circ(mx - 2, my - 66, 17), WT.bold) + S(k.circ(mx - 58, my - 62, 17), WT.bold);
    s += R([[mx - 62, my - 24], [mx - 46, my - 54], [mx - 18, my - 56], [mx + 2, my - 36], [mx - 8, my - 12], [mx - 34, my - 10]], WT.bold) + k.dot(mx - 36, my - 36, 5, k.INK) + k.dot(mx - 61, my - 24, 4, k.INK) + L([[mx - 58, my - 22], [mx - 78, my - 12]], WT.fine) + L([[mx - 56, my - 18], [mx - 68, my - 2]], WT.fine);
    s += S([[mx + 34, my - 92], [mx + 94, my - 92], [mx + 94, my - 76], [mx + 34, my - 76]], WT.part, { soft: false });
    for (let x = mx + 40; x < mx + 94; x += 10) s += L([[x, my - 76], [x, my - 54]], WT.part);
    s += S(k.gearPts(mx + 64, my - 100, 10, 8), WT.small, { soft: false }) + S(k.ribbon([[mx - 4, my - 4], [mx + 20, my - 34], [mx + 40, my - 80]], [8, 7, 6]), WT.part);
    return s;
  }
};
