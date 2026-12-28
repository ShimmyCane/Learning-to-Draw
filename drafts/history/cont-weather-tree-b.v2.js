/* A Year on the Wheel */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "A Year on the Wheel", how: "", inspired: "Felix Continents" },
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
    const cx = 425, cy = 606, R = 372;
    s += P(k.earc(cx, cy, R, R, 0, 360, 180), "edge") + P(k.earc(cx, cy, R - 12, R - 12, 0, 360, 180), "fine");
    for (const a of [0, 90, 180, 270]) s += L(at(cx, cy, 1, a)([[66, 0], [R - 12, 0]]), "part");
    // one tree for every season; u goes out from the hub, v across
    const trunk = [[[56, 0], [100, 4], [132, -3], [160, 0]], [25, 17, 13.5, 12]];
    const limbs = [
      [[[150, -2], [185, -26], [208, -62], [248, -82], [272, -108]], [10, 8, 6, 4, 2]],
      [[[154, 0], [196, 8], [236, -6], [276, -2], [316, -14]], [11, 8, 6, 4, 2]],
      [[[142, 4], [172, 32], [187, 74], [216, 96], [232, 130]], [10, 8, 6, 4, 2]]];
    const twigs = [
      [[[208, -62], [222, -98], [216, -122]], [5, 3.2, 1.6]], [[[240, -80], [282, -76], [308, -56]], [4.4, 3, 1.6]],
      [[[236, -6], [256, 28], [292, 42]], [5.4, 3.4, 1.8]], [[[268, -3], [290, -30], [322, -46]], [4, 2.6, 1.5]],
      [[[187, 72], [226, 62], [254, 74]], [5, 3.2, 1.6]], [[[210, 93], [204, 124], [188, 144]], [4, 2.8, 1.5]]];
    const tips = [[272, -108], [216, -122], [308, -56], [316, -14], [322, -46], [292, 42], [254, 74], [232, 130], [188, 144]];
    const tree = (a, l, t) => { const T = at(cx, cy, 1, a), m = ([p, w]) => [T(p), w]; return union([trunk].concat(l.map(i => limbs[i]), t.map(i => twigs[i])).map(m), "bold"); };
    const bark = a => { const T = at(cx, cy, 1, a); return C(T([[70, -9], [96, -4], [128, -8]]), "fine") + C(T([[76, 7], [104, 10], [142, 4]]), "fine") + C(T([[96, 1], [116, -1]]), "fine") + C(T([[112, 7], [120, 3], [116, -1], [108, 3]]), "fine"); };
    const blossom = (x, y, r, turn = 0) => { let o = ""; for (let i = 0; i < 5; i++) { const T = at(x, y, r / 12, turn + i * 72); o += B(T([[2, -2], [7, -7], [12, -5], [11, 0], [12, 5], [7, 7], [2, 2]]), "small"); } return o + E(x, y, r * 0.24, r * 0.24, "small") + dot(x, y, 1.4); };
    const apple = (x, y, q) => { const T = at(x, y, q); return C(T([[0, -11], [1, -19], [5, -24]]), "small") + B(T([[0, -10], [7, -14], [15, -9], [16, 2], [9, 13], [3, 12], [0, 14], [-3, 12], [-9, 13], [-16, 2], [-15, -9], [-7, -14]]), "part") + C(T([[-10, -5], [-11, 2], [-8, 7]]), "fine") + leaf(...T([[2, -18]])[0], 17 * q, -20, "fine"); };
    const flake = (x, y, r) => { let o = ""; for (let i = 0; i < 6; i++) { const T = at(x, y, r / 20, i * 60); o += L(T([[0, 0], [20, 0]]), "small") + L(T([[17, -6], [11, 0], [17, 6]]), "fine"); } return o; };
    const acorn = (x, y, a) => { const T = at(x, y, 1, a); return B(T([[-7, -2], [7, -2], [6, 8], [0, 15], [-6, 8]]), "part") + B(T([[-10, -1], [-8, -7], [0, -10], [8, -7], [10, -1], [0, 1]]), "part") + L(T([[0, -10], [2, -16]]), "small"); };

    // 1 spring (top right): finished, to copy from
    { const a = -45, T = at(cx, cy, 1, a);
      s += tree(a, [0, 1, 2], [0, 1, 2, 3, 4, 5]) + bark(a);
      tips.forEach((p, i) => { const [x, y] = T([p])[0]; s += blossom(x, y, i % 3 ? 12 : 15, i * 23); });
      for (const [u, v] of [[252, -44], [204, 36], [262, 14]]) s += blossom(...T([[u, v]])[0], 10, u);
      for (const [u, v] of [[190, -48], [296, -30], [228, 90], [218, -6]]) { const [x, y] = T([[u, v]])[0]; s += leaf(x, y, 18, u + v) ; }
      // a nest with eggs in the first fork
      const [nx, ny] = T([[170, -12]])[0], N = at(nx, ny, 1);
      for (const u of [-9, 2, 12]) s += E(nx + u, ny - 8, 6, 8, "small");
      s += B(N([[-25, -6], [-10, -2], [8, -1], [26, -7], [20, 9], [4, 15], [-14, 11]]), "part") + C(N([[-22, 0], [-4, 6], [22, -1]]), "fine") + C(N([[-16, 8], [2, 2], [18, 6]]), "fine") + C(N([[-24, -6], [-34, -10]]), "fine") + C(N([[24, -7], [33, -13]]), "fine"); }
    // 2 summer (bottom right): the leaves are only half there
    { const a = 45, T = at(cx, cy, 1, a);
      s += tree(a, [0, 1, 2], [0, 1, 2, 3, 4, 5]) + bark(a);
      // one limb in full leaf
      const spots = [[232, -126, -80], [216, -122, -150], [262, -112, -20], [276, -100, 40], [250, -92, -110], [292, -72, -50], [308, -56, 10], [306, -48, 70], [282, -82, -90], [230, -92, -160], [218, -104, 180], [262, -66, 100], [240, -74, -60], [198, -68, 150], [222, -56, 60], [296, -58, -120]];
      spots.forEach(([u, v, r]) => { const [x, y] = T([[u, v]])[0]; s += leaf(x, y, 26, a + r); });
      s += apple(...T([[258, -78]])[0], 1) + apple(...T([[215, -88]])[0], 0.9);
      // leaves begun on the next
      for (const [u, v, r] of [[316, -14, -30], [322, -46, -60], [296, -20, 90]]) s += leaf(...T([[u, v]])[0], 25, a + r);
      for (const [u, v, r] of [[292, 42, 25], [254, 74, 5], [232, 130, 70]]) { const [x, y] = T([[u, v]])[0], M = at(x, y, 1.15, a + r); s += dots(M([[0, 0], [8, -8], [19, -8], [31, 0], [20, 7], [9, 8], [0, 0]]), 8, 1.4); } }
    // 3 autumn (bottom left): bare, a few leaves falling
    { const a = 135, T = at(cx, cy, 1, a);
      s += tree(a, [0, 1, 2], [0, 2, 4]) + bark(a);
      for (const [u, v, r] of [[272, -108, -10], [318, -14, 60], [236, 132, 120]]) s += leaf(...T([[u, v]])[0], 27, a + r);
      for (const [x, y, r] of [[132, 744, 30], [222, 880, 160], [100, 650, 80]]) s += leaf(x, y, 30, r, "part");
      s += acorn(268, 900, 25) + acorn(288, 892, -20); }
    // 4 winter (top left): only the trunk and one limb; the rest is yours
    { const a = 225, T = at(cx, cy, 1, a);
      s += tree(a, [1], [2]) + bark(a);
      for (const l of [limbs[0], limbs[2]]) s += dots(T(l[0]), 14, 1.8);
      for (const [u, v] of [[222, -4], [268, -3]]) { const [x, y] = T([[u, v]])[0]; s += B([[x - 20, y - 4], [x - 13, y - 14], [x - 3, y - 13], [x + 5, y - 18], [x + 15, y - 11], [x + 21, y - 1], [x + 12, y + 2], [x + 7, y - 4], [x, y - 1], [x - 8, y - 5], [x - 13, y + 1]], "small"); }
      s += flake(150, 448, 17) + flake(336, 292, 13) + flake(100, 520, 9) + flake(250, 340, 8); }
    // the hub: a gear with a crank turns the year
    s += B(k.gearPts(cx, cy, 58, 14).filter((p, i) => i % 1 === 0), "bold", { w: WT.bold });
    s += E(cx, cy, 34, 34, "part") + E(cx, cy, 10, 10, "part") + dot(cx, cy, 3);
    for (const a of [20, 110, 200, 290]) { const [x, y] = at(cx, cy, 1, a)([[22, 0]])[0]; s += E(x, y, 5, 5, "fine"); }
    s += tube([[cx, cy], [cx + 24, cy - 24]], [5, 5], "part") + E(cx + 27, cy - 27, 9, 9, "part");
    // numbers on the rim
    [[-80, 1], [10, 2], [100, 3], [190, 4]].forEach(([a, n]) => { const [x, y] = at(cx, cy, 1, a)([[R - 36, 0]])[0]; s += E(x, y, 17, 17, "part") + k.text(x, y + 8, String(n), { size: 23, anchor: "middle", font: "gear", weight: 700 }); });
    // ideas in the corners
    s += blossom(92, 236, 22, 8) + leaf(128, 262, 40, 40, "part");
    s += apple(755, 240, 1.7) + flake(92, 978, 26) + leaf(722, 990, 62, -35, "part") + acorn(786, 940, 20);
    return s;
  }
};
