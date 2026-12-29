/* The Cat That Is a Hill (rough C), a new exploration from the First Sheet "Cat face". */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Cat That Is a Hill", how: "", inspired: "Learning to Draw: Cat face" },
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
  s += h.S([[75, 955], [78, 830], [150, 720], [260, 640], [400, 590], [540, 610], [660, 690], [760, 800], [790, 960], [600, 985], [300, 985]]);
  s += h.S([[520, 800], [530, 680], [510, 590], [580, 640], [660, 640], [735, 575], [735, 690], [775, 790], [730, 890], [620, 915], [545, 885]]);
  s += h.L([[570, 770], [600, 790], [630, 770]], WT.edge) + h.L([[675, 770], [705, 790], [735, 768]], WT.edge) + h.S([[638, 815], [672, 813], [655, 835]], WT.bold) + h.L([[655, 835], [640, 860], [615, 850]], WT.part) + h.L([[655, 835], [672, 860], [698, 848]], WT.part) + h.L([[585, 830], [500, 815]], WT.part) + h.L([[588, 852], [505, 870]], WT.part);
  s += h.L([[80, 945], [200, 885], [350, 900], [430, 935], [480, 930]], WT.edge);
  s += h.P([[245, 647], [245, 590], [305, 570], [308, 625]], WT.bold) + h.P([[232, 592], [272, 545], [318, 568]], WT.bold) + h.R([[265, 640], [265, 610], [285, 605], [285, 632]]);
  s += h.L([[390, 590], [392, 540]], WT.bold) + h.S([[350, 540], [362, 490], [405, 470], [440, 505], [432, 545], [395, 555]], WT.bold);
  s += h.D([[470, 600], [470, 545], [520, 545], [522, 605]]) + h.L([[120, 760], [190, 700], [250, 720], [330, 650]], WT.part, { dash: "3 9" });
  s += h.S([[110, 380], [150, 340], [210, 345], [240, 320], [290, 350], [280, 390], [180, 405]], WT.part);
  return s; })(k, h);
  }
};
