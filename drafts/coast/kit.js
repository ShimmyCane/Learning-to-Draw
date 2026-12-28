/* Shared helpers for the tide pool set. Each file in parts/ and pages/ takes this context and picks what it needs. */
module.exports = function (k) {
  const { WT, INK, PREV } = k;
  const W = (w) => ({ w: WT[w] });
  const L = (p, w = "part", o = {}) => k.line(p, Object.assign(W(w), o));
  const S = (p, w = "part") => k.solid(p, W(w));                       // white shape, hides what is behind
  const C = (x, y, r, w = "part") => k.line(k.circ(x, y, r), { w: WT[w], close: true, fill: "#fff" });
  const Ov = (x, y, rx, ry, w = "part", a = 0) => S(rot(k.earc(x, y, rx, ry, 0, 360, 36).slice(0, -1), x, y, a), w);
  const dash = (p, w = "small") => k.line(p, { w: WT[w], c: PREV, dash: "7 8" });
  const rot = (p, x, y, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return p.map(([u, v]) => [x + (u - x) * c - (v - y) * s, y + (u - x) * s + (v - y) * c]); };
  const at = (p, x, y, s = 1, a = 0) => rot(p.map(([u, v]) => [x + u * s, y + v * s]), x, y, a);
  let seed = 7; const reseed = n => { seed = n; };
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const num = (x, y, n) => C(x, y, 17, "part") + k.text(x, y + 7, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
  const word = (x, y, t, size = 24) => k.text(x, y, t, { size, anchor: "middle", font: "gear" });
  const specks = (x0, y0, x1, y1, n) => { let s = ""; for (let i = 0; i < n; i++) s += k.dot(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 1.1, PREV); return s; };

  return { k, WT, INK, PREV, W, L, S, C, Ov, dash, rot, at, rnd, reseed, num, word, specks };
};
