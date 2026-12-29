/* One Corner Makes a Quilt: a mirror sheet developed to 50% from the picked rough fs-quilt-b. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "One Corner Makes a Quilt", how: "", inspired: "Learning to Draw: Quilt square" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const AX = 425;
    // smooth curve through the points; an end that sits on the fold leaves it square, so the two halves join without a kink
    const cv = (p, closed, tip) => {
      const n = p.length, o = [];
      const g = i => {
        if (closed) return p[(i + n) % n];
        if (i < 0) return !tip && Math.abs(p[0][0] - AX) < 0.5 ? [2 * AX - p[1][0], p[1][1]] : p[0];
        if (i >= n) return !tip && Math.abs(p[n - 1][0] - AX) < 0.5 ? [2 * AX - p[n - 2][0], p[n - 2][1]] : p[n - 1];
        return p[i];
      };
      for (let i = 0; i < (closed ? n : n - 1); i++) for (let j = 0; j < 14; j++) {
        const t = j / 14, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(closed ? p[0] : p[n - 1]);
      return o;
    };
    const raw = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o));
    const L = (p, w = WT.part, o) => raw(p.length > 2 ? cv(p) : p, w, o);
    const T = (p, w = WT.part) => raw(cv(p, false, true), w);                 // a curve that ends in a point
    const fill = p => raw(p, 0, { c: "#fff", fill: "#fff", close: true });
    const F = (p, w = WT.edge, tip) => { const q = cv(p, false, tip); return fill(q) + raw(q, w); };   // white shape, open along the fold
    const S = (p, w = WT.edge) => raw(cv(p, true), w, { fill: "#fff", close: true });
    const E = (x, y, rx, ry, w = WT.part) => raw(k.earc(x, y, rx, ry, 0, 360, 48), w, { fill: "#fff", close: true });
    const C = (x, y, r, w) => E(x, y, r, r, w);
    const H = (y, rx, ry, w = WT.part) => F(k.earc(AX, y, rx, ry, 90, 270, 24).map((q, i, a) => i === 0 || i === a.length - 1 ? [AX, q[1]] : q), w, true);   // half an oval on the fold
    const fold = (a, b) => raw([a, b], WT.part, { c: PREV, dash: "4 9" });
    let s = "";
    const CY = 595, R = 355;                                   // the two folds cross at (AX, CY); u runs left, v runs up
    const P = (u, v) => [AX - u, CY - v];
    // a curve in (u, v); an end on either fold leaves it square, so all four quarters join smoothly
    const Q = (p, w = WT.part, tip) => {
      const n = p.length, o = [];
      const g = i => {
        if (i >= 0 && i < n) return p[i];
        const e = i < 0 ? p[0] : p[n - 1], m = i < 0 ? p[1] : p[n - 2];
        if (!tip && Math.abs(e[0]) < 0.5) return [-m[0], m[1]];
        if (!tip && Math.abs(e[1]) < 0.5) return [m[0], -m[1]];
        return e;
      };
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < 14; j++) {
        const t = j / 14, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(p[n - 1]);
      return raw(o.map(q => P(q[0], q[1])), w);
    };
    const D = p => p.concat(p.slice(0, -1).reverse().map(q => [q[1], q[0]]));   // mirrored about the diagonal
    const arc = (r, w) => raw(k.earc(AX, CY, r, r, 180, 270, 32), w);
    // cloth edge and folds
    s += raw([P(R, R), P(-R, R), P(-R, -R), P(R, -R)], WT.edge, { close: true });
    s += fold([AX, CY - R - 20], [AX, CY + R + 20]) + fold([AX - R - 18, CY], [AX + R + 18, CY]);
    // centre
    s += arc(30, WT.bold) + arc(62, WT.edge) + arc(76, WT.part);
    for (const a of [15, 45, 75]) { const r = a * Math.PI / 180; s += C(AX - 46 * Math.cos(r), CY - 46 * Math.sin(r), 9, WT.part); }
    // half petals lying on each fold
    for (const sw of [p => p, p => [p[1], p[0]]]) {
      s += Q([[0, 76], [30, 100], [54, 145], [52, 190], [28, 230], [0, 262]].map(sw), WT.edge, true);
      s += Q([[0, 105], [20, 135], [27, 172], [15, 205], [0, 222]].map(sw), WT.part, true);
    }
    // the big petal on the slant, with a heart inside
    for (const sw of [p => p, p => [p[1], p[0]]]) {
      s += Q([[54, 54], [62, 105], [82, 160], [118, 212], [170, 240], [220, 230], [238, 238]].map(sw), WT.edge, true);
      s += Q([[100, 100], [103, 130], [120, 165], [148, 190], [178, 196], [190, 180], [180, 180]].map(sw), WT.bold, true);
      s += Q([[62, 62], [100, 100]].map(sw), WT.part, true);
    }
    // corner flower
    const fc = P(265, 265);
    for (let i = 0; i < 6; i++) { const a = i * 60 + 45; const r = a * Math.PI / 180; s += C(fc[0] + 27 * Math.cos(r), fc[1] + 27 * Math.sin(r), 17, WT.bold); }
    s += C(fc[0], fc[1], 18, WT.bold) + k.dot(fc[0], fc[1], 4, INK);
    // leaves running to each fold
    for (const sw of [p => p, p => [p[1], p[0]]]) {
      s += Q([[232, 262], [180, 285], [110, 270], [55, 282], [0, 270]].map(sw), WT.part);
      for (const [u, v, up] of [[185, 283, 1], [125, 273, -1], [62, 281, 1]]) s += Q([[u, v], [u - 8, v + 18 * up], [u - 40, v + 20 * up]].map(sw), WT.bold, true) + Q([[u, v], [u - 28, v + 3 * up], [u - 40, v + 20 * up]].map(sw), WT.bold, true);
      // saw-tooth border, ending in half a tooth on the fold
      s += raw([sw([320, 320]), sw([0, 320])].map(q => P(q[0], q[1])), WT.bold);
      const z = [];
      for (let u = 320; u >= 0; u -= 40) z.push(sw([u, 320]), ...(u >= 40 ? [sw([u - 20, R])] : []));
      s += raw(z.map(q => P(q[0], q[1])), WT.part);
    }
    s += raw([P(320, 320), P(R, R)], WT.part);
    return s;
  }
};
