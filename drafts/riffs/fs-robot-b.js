/* A Robot Needs Two Hands (rough B), a new exploration from the First Sheet "Robot on the grid". */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "A Robot Needs Two Hands", how: "", inspired: "Learning to Draw: Robot on the grid" },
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
  s += h.S([[320, 250], [425, 230], [530, 250], [550, 340], [500, 395], [350, 395], [300, 340]]) + h.eye(375, 320, 30) + h.eye(475, 320, 30) + h.L([[390, 368], [425, 378], [460, 368]], WT.bold) + h.L([[425, 232], [425, 205]], WT.bold);
  s += h.S([[330, 415], [520, 415], [585, 520], [570, 660], [425, 705], [280, 660], [265, 520]]) + h.C(425, 540, 55, WT.bold) + k.line(k.gearPts(425, 540, 38, 10), { w: WT.part, close: true, soft: false });
  s += h.L([[285, 470], [190, 450], [150, 520], [170, 575]], WT.edge) + h.L([[275, 520], [215, 510], [195, 540], [210, 580]], WT.edge) + h.C(190, 610, 35, WT.bold) + h.L([[165, 630], [130, 680], [160, 700], [180, 660]], WT.bold) + h.L([[215, 630], [245, 680], [215, 700], [200, 660]], WT.bold);
  s += h.D([[565, 470], [660, 450], [700, 520], [685, 580]]) + h.D([[575, 520], [635, 510], [655, 540], [640, 582]]);
  s += h.L([[370, 700], [350, 780]], WT.edge) + h.L([[480, 700], [500, 780]], WT.edge) + h.C(350, 810, 30) + h.C(500, 810, 30);
  s += k.line([[60, 865], [790, 865]], { w: WT.part, dash: "10 10", soft: false });
  s += k.line(k.gearPts(140, 940, 42, 9), { w: WT.part, close: true, soft: false }) + h.C(140, 940, 12, WT.part);
  s += h.L([[300, 990], [305, 940], [280, 920], [285, 890], [305, 915], [325, 915], [345, 890], [350, 920], [325, 940], [330, 990]], WT.part);
  s += h.L([[490, 990], [510, 940]], WT.bold) + h.S([[500, 938], [505, 895], [545, 885], [535, 945]], WT.part);
  s += h.C(680, 925, 34, WT.part) + h.L([[680, 960], [680, 1000]], WT.bold) + h.L([[660, 915], [680, 900], [700, 915]], WT.part);
  return s; })(k, h);
  }
};
