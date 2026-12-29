/* What Is Under the Boat? (rough D), a new exploration from the First Sheet "Sailboat". */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "What Is Under the Boat?", how: "", inspired: "Learning to Draw: Sailboat" },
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
  s += h.S([[300, 285], [360, 320], [480, 322], [545, 282], [440, 290]]) + h.R([[425, 290], [425, 205]], WT.bold) + h.S([[430, 212], [500, 245], [505, 280], [430, 278]], WT.bold) + h.S([[415, 222], [360, 255], [345, 280], [415, 278]], WT.bold);
  s += h.L([[50, 340], [140, 328], [240, 346], [340, 330], [430, 346], [540, 330], [640, 346], [720, 330], [800, 340]], WT.bold);
  s += h.L([[320, 318], [290, 450], [340, 560], [310, 680], [330, 750]], WT.part) + h.L([[330, 745], [330, 830]], WT.edge) + h.L([[285, 790], [295, 835], [330, 850], [368, 832], [376, 790]], WT.edge) + h.C(330, 738, 12, WT.bold) + h.R([[310, 765], [352, 765]], WT.bold);
  s += h.eye(620, 640, 46) + h.eye(720, 655, 34) + h.D([[560, 620], [600, 560], [700, 565], [780, 620]]);
  s += h.L([[90, 1015], [120, 900], [85, 820], [120, 740]], WT.bold) + h.L([[150, 1015], [175, 920], [155, 870], [180, 800]], WT.bold) + h.L([[50, 1018], [250, 995], [500, 1015], [800, 985]], WT.edge);
  s += h.S([[110, 470], [150, 445], [190, 470], [215, 450], [210, 500], [188, 482], [150, 495]], WT.part) + h.eye(132, 468, 6) + h.L([[520, 940], [530, 900], [575, 880], [610, 905], [615, 945]], WT.part);
  return s; })(k, h);
  }
};
