/* The Sleeping Giant's Quilt (rough C), a new exploration from the First Sheet "Quilt square". */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Sleeping Giant's Quilt", how: "", inspired: "Learning to Draw: Quilt square" },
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
  const f = (u, v) => [95 + u * 690 + v * -20, 575 - 135 * Math.sin(Math.PI * u) * (1 - v) - 50 * Math.sin(3 * Math.PI * u) * (1 - v) + v * 350 + 18 * Math.sin(6 * u + 3 * v)];
  s += h.grid(f, 6, 3, { c: k.INK, w: WT.part });
  const cell = (i, j, q) => h.on(f, q.map(([u, v]) => [(i + u) / 6, (j + v) / 3]), true, WT.part);
  s += cell(2, 0, [[0.5, 0.15], [0.85, 0.5], [0.5, 0.85], [0.15, 0.5]]) + cell(3, 0, [[0.5, 0.2], [0.8, 0.5], [0.5, 0.8], [0.2, 0.5]]) + cell(2, 1, [[0.2, 0.2], [0.8, 0.2], [0.8, 0.8], [0.2, 0.8]]) + cell(3, 1, [[0.5, 0.15], [0.85, 0.85], [0.15, 0.85]]);
  s += h.S([[60, 520], [80, 400], [160, 340], [250, 370], [280, 460], [240, 560], [120, 590]]) + h.L([[110, 440], [135, 458], [160, 440]], WT.bold) + h.L([[195, 440], [220, 456], [242, 436]], WT.bold) + h.E(182, 490, 24, 30, WT.bold) + h.E(140, 530, 30, 14, WT.part);
  s += h.L([[90, 370], [60, 300], [130, 320], [140, 270], [190, 330], [240, 300], [240, 360]], WT.edge) + h.L([[330, 340], [370, 340], [330, 290], [375, 290]], WT.part) + h.L([[410, 270], [465, 270], [410, 210], [470, 210]], WT.part);
  s += h.E(790, 920, 8, 8, WT.part) + h.L([[75, 960], [300, 945], [560, 975], [800, 950]], WT.bold);
  return s; })(k, h);
  }
};
