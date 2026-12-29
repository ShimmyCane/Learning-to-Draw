/* Every Scale a Secret (rough B), a new exploration from the First Sheet "Dot-to-dot fish". */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Every Scale a Secret", how: "", inspired: "Learning to Draw: Dot-to-dot fish" },
  draw(k) {
    const h = (function (k) {
  const { WT, INK, GUIDE, PREV } = k;
  const cr = (p, closed, n = 10) => {                       // smooth curve through the points
    const g = i => closed ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))], o = [];
    for (let i = 0; i < (closed ? p.length : p.length - 1); i++) for (let j = 0; j < n; j++) {
      const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
      o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
    }
    o.push(closed ? o[0] : p[p.length - 1]);
    return o;
  };
  const raw = (p, o) => k.line(p, Object.assign({ soft: false }, o));
  const S = (p, w = WT.edge) => raw(cr(p, true), { w, close: true, fill: "#fff" });
  const P = (p, w = WT.edge) => raw(p, { w, close: true, fill: "#fff" });
  const L = (p, w = WT.part, o = {}) => raw(p.length > 2 ? cr(p, false) : p, Object.assign({ w }, o));
  const R = (p, w = WT.part, o = {}) => raw(p, Object.assign({ w }, o));
  const E = (x, y, rx, ry, w = WT.edge) => raw(k.earc(x, y, rx, ry, 0, 360, 48), { w, close: true, fill: "#fff" });
  const C = (x, y, r, w = WT.edge) => E(x, y, r, r, w);
  const A = (x, y, rx, ry, a0, a1, w = WT.part) => raw(k.earc(x, y, rx, ry, a0, a1), { w });
  const eye = (x, y, r) => C(x, y, r, WT.bold) + k.dot(x + r * 0.15, y + r * 0.1, r * 0.45, INK);
  const D = (p, gap = 14, r = 2.1) => k.dotted(p.length > 2 ? cr(p, false) : p, gap, r);
  const fold = (a, b) => raw([a, b], { w: WT.part, c: PREV, dash: "4 9" });
  const faint = (p, o = {}) => raw(p.length > 2 ? cr(p, false) : p, Object.assign({ w: WT.part, c: GUIDE }, o));
  const num = (p, start = 1, size = 17) => {                // dot-to-dot: a small dot and its number, outside the shape
    const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length;
    return p.map(([x, y], i) => { const l = Math.hypot(x - cx, y - cy) || 1; return k.dot(x, y, 3.4, INK) + k.text(x + (x - cx) / l * 17, y + (y - cy) / l * 17 + 6, String(start + i), { size, anchor: "middle", font: "ui", weight: 600 }); }).join("");
  };
  const mx = (p, x) => p.map(q => [2 * x - q[0], q[1]]);
  const my = (p, y) => p.map(q => [q[0], 2 * y - q[1]]);
  // a grid that may be soft: warp(u, v) gives the page point for u, v in 0..1
  const flat = (x, y, w, h) => (u, v) => [x + u * w, y + v * h];
  const bulge = (x, y, w, h, a = 26, b = 1) => (u, v) => [x + u * w + a * Math.sin(Math.PI * u) * Math.sin(2 * Math.PI * v * b), y + v * h + a * Math.sin(2 * Math.PI * u * b) * Math.sin(Math.PI * v)];
  const grid = (f, nx, ny, o = {}) => {
    let s = "";
    const line = g => raw(Array.from({ length: 41 }, (_, i) => g(i / 40)), Object.assign({ w: WT.fine, c: PREV }, o));
    for (let i = 0; i <= nx; i++) s += line(t => f(i / nx, t));
    for (let j = 0; j <= ny; j++) s += line(t => f(t, j / ny));
    return s;
  };
  const on = (f, p, closed = false, w = WT.bold, o = {}) => raw(cr(p, closed, 12).map(q => f(q[0], q[1])), Object.assign({ w }, o));
  return { cr, S, P, L, R, E, C, A, eye, D, fold, faint, num, mx, my, flat, bulge, grid, on };
})(k);
    return ((k, h) => { const { WT } = k; let s = "";
  s += h.S([[75, 610], [150, 420], [330, 320], [520, 360], [630, 520], [640, 640], [530, 800], [330, 870], [150, 790]]);
  s += h.D([[630, 530], [700, 420], [790, 370], [745, 580], [790, 800], [700, 750], [632, 640]]);
  s += h.D([[250, 345], [300, 240], [420, 215], [520, 270], [520, 360]]) + h.D([[300, 865], [350, 960], [470, 950], [470, 835]]);
  s += h.L([[265, 390], [300, 500], [310, 620], [285, 740], [230, 815]], WT.bold);
  s += h.eye(175, 540, 42) + h.L([[80, 640], [125, 665], [180, 650]], WT.bold);
  for (const [x, y, t] of [[355, 450, 0], [445, 450, 1], [535, 450, 2], [400, 540, 3], [490, 540, 4], [580, 540, 5], [355, 630, 5], [445, 630, 5], [535, 630, 5], [400, 720, 5], [490, 720, 5]]) {
    s += h.A(x, y, 45, 52, 0, 180, WT.part);
    if (t === 0) s += h.C(x, y + 20, 14, WT.small) + h.C(x, y + 20, 5, WT.small);
    if (t === 1) s += k.line(k.starPts(x, y + 22, 20, 9), { w: WT.small, close: true, soft: false });
    if (t === 2) s += h.L([[x - 22, y + 20], [x - 10, y + 8], [x, y + 20], [x + 10, y + 32], [x + 22, y + 20]], WT.small);
    if (t === 3) s += k.line(k.heartPts(x, y + 22, 17), { w: WT.small, close: true, soft: false });
  }
  return s; })(k, h);
  }
};
