/* Robot Looks Down (rough D), a new exploration from the First Sheet "Robot on the grid". */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Robot Looks Down", how: "", inspired: "Learning to Draw: Robot on the grid" },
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
  s += h.S([[300, 240], [390, 215], [470, 245], [485, 330], [420, 370], [320, 360], [285, 300]]) + h.eye(350, 295, 26) + h.eye(425, 295, 26) + h.L([[385, 218], [380, 195]], WT.bold);
  s += h.S([[310, 390], [465, 390], [520, 470], [500, 560], [390, 590], [275, 560], [260, 470]]) + h.C(390, 478, 40, WT.bold) + h.L([[390, 478], [412, 458]], WT.bold);
  s += h.L([[275, 440], [180, 470], [140, 540], [170, 590]], WT.edge) + h.L([[505, 440], [600, 400], [640, 320]], WT.edge) + h.C(648, 298, 28, WT.bold) + h.C(178, 602, 22, WT.bold);
  s += h.L([[345, 588], [330, 635]], WT.edge) + h.L([[440, 588], [455, 635]], WT.edge) + h.E(318, 645, 46, 20) + h.E(470, 645, 46, 20);
  s += h.L([[50, 672], [160, 664], [280, 678], [390, 666], [510, 678], [640, 664], [800, 674]], WT.bold);
  s += h.D([[280, 690], [230, 750], [260, 780]]) + h.D([[505, 690], [545, 750], [515, 780]]);
  for (const [x, y] of [[100, 760], [640, 790], [150, 950], [620, 960]]) s += h.L([[x, y], [x + 40, y - 8], [x + 85, y + 3]], WT.part);
  s += h.S([[665, 880], [710, 855], [750, 882], [775, 858], [772, 915], [748, 893], [710, 910]], WT.part) + h.eye(690, 878, 7);
  return s; })(k, h);
  }
};
