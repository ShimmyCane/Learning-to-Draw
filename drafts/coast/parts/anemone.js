/* Sea anemones, open and shut. */
module.exports = function (c) {
  const { L, S, C, Ov, rnd, k, scallop, cone } = c;
  // anemone seen from the side: column + tentacles
  const tent = (x0, y0, x1, y1, w, bend = 0.18) => { const dx = x1 - x0, dy = y1 - y0; return S(k.ribbon([[x0, y0], [x0 + dx * 0.55 - dy * bend, y0 + dy * 0.55 + dx * bend], [x1, y1]], [w, w * 0.75, w * 0.45]), "part") + C(x1, y1, w * 0.45, "small"); };
  const column = (x, y, w, h) => { let s = S([[x - w * 0.62, y + h], [x - w * 0.45, y + h * 0.65], [x - w * 0.42, y + h * 0.3], [x - w * 0.55, y], [x, y - w * 0.14], [x + w * 0.55, y], [x + w * 0.42, y + h * 0.3], [x + w * 0.45, y + h * 0.65], [x + w * 0.62, y + h]], "edge"); for (let i = 0; i < 14; i++) s += C(x - w * 0.3 + rnd() * w * 0.6, y + h * 0.18 + rnd() * h * 0.66, 3 + rnd() * 3, "fine"); return s; };
  const anemone = (x, y, w, h, n = 17, len = 1) => {
    let s = "";
    const tip = (i, m, back) => { const t = (i / (m - 1)) * 210 - 195, r = w * (back ? 1.02 : 0.9) * len; return [x + r * Math.cos(t * Math.PI / 180), y + r * 0.72 * Math.sin(t * Math.PI / 180)]; };
    for (let i = 0; i < n - 4; i++) { const t = tip(i, n - 4, true); s += tent(x + (t[0] - x) * 0.3, y - w * 0.06, t[0], t[1], w * 0.065, i % 2 ? 0.16 : -0.16); }
    s += column(x, y, w, h) + Ov(x, y, w * 0.55, w * 0.17, "bold") + Ov(x, y, w * 0.13, w * 0.045, "small") + L([[x - w * 0.07, y], [x, y + w * 0.012], [x + w * 0.07, y]], "fine");
    for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * 150 + 15, bx = x + w * 0.46 * Math.cos(a * Math.PI / 180), by = y + w * 0.13 * Math.sin(a * Math.PI / 180); s += tent(bx, by, x + (bx - x) * 1.75, by + w * 0.24 + (i % 2) * w * 0.09, w * 0.05, i < n / 2 ? -0.22 : 0.22); }
    return s;
  };
  const shy = (x, y, r) => {
    let s = S([[x - r, y], [x - r * 1.04, y - r * 0.28], [x - r * 0.8, y - r * 0.6], [x - r * 0.42, y - r * 0.8], [x - r * 0.12, y - r * 0.78], [x, y - r * 0.66], [x + r * 0.12, y - r * 0.78], [x + r * 0.42, y - r * 0.8], [x + r * 0.8, y - r * 0.6], [x + r * 1.04, y - r * 0.28], [x + r, y]], "edge");
    for (const d of [-0.55, -0.22, 0.22, 0.55]) s += L([[x + d * r * 0.25, y - r * 0.66], [x + d * r * 0.8, y - r * 0.5], [x + d * r, y - r * 0.34]], "fine");
    s += scallop(x - r * 0.55, y - r * 0.12, r * 0.22, -30) + cone(x + r * 0.1, y - r * 0.28, r * 0.0042, 25) + scallop(x + r * 0.62, y - r * 0.18, r * 0.18, 35);
    for (const [u, v] of [[-0.3, -0.45], [0.45, -0.52], [-0.1, -0.12], [0.3, -0.08], [-0.72, -0.38], [0.8, -0.38]]) s += Ov(x + u * r, y + v * r, r * 0.08, r * 0.055, "small", u * 40);
    return s;
  };
  return { tent, column, anemone, shy };
};
