/* Rocks and things found on them: shells, star, barnacle. */
module.exports = function (c) {
  const { L, S, C, Ov, rot, at, k } = c;
  const rock = (x, y, w, h, wt = "bold") => {
    const p = [[x + w * 0.06, y + h], [x, y + h * 0.72], [x + w * 0.09, y + h * 0.56], [x + w * 0.07, y + h * 0.36], [x + w * 0.22, y + h * 0.16], [x + w * 0.36, y + h * 0.2], [x + w * 0.46, y], [x + w * 0.62, y + h * 0.04], [x + w * 0.72, y + h * 0.22], [x + w * 0.88, y + h * 0.26], [x + w * 0.93, y + h * 0.5], [x + w, y + h * 0.74], [x + w * 0.92, y + h], [x + w * 0.66, y + h * 0.94], [x + w * 0.4, y + h]];
    return S(p, wt) + L([[x + w * 0.46, y], [x + w * 0.52, y + h * 0.2], [x + w * 0.64, y + h * 0.3]], "fine") + L([[x + w * 0.2, y + h * 0.5], [x + w * 0.3, y + h * 0.34], [x + w * 0.46, y + h * 0.3]], "fine") + L([[x + w * 0.68, y + h * 0.4], [x + w * 0.8, y + h * 0.6]], "fine");
  };
  // scallop: hinge at the bottom
  const scallop = (x, y, r, a = 0) => {
    const rim = []; for (let i = 0; i <= 8; i++) { const t = (200 + i * 17.5) * Math.PI / 180; rim.push([x + r * Math.cos(t), y + r * Math.sin(t)]); if (i < 8) { const m = (208.75 + i * 17.5) * Math.PI / 180; rim.push([x + r * 1.1 * Math.cos(m), y + r * 1.1 * Math.sin(m)]); } }
    let s = S(rot([[x - r * 0.18, y + r * 0.02], ...rim, [x + r * 0.18, y + r * 0.02]], x, y, a), "bold");
    for (let i = 1; i < 8; i++) { const t = (200 + i * 17.5) * Math.PI / 180; s += L(rot([[x, y - r * 0.08], [x + r * 0.55 * Math.cos(t), y + r * 0.55 * Math.sin(t)], [x + r * 0.96 * Math.cos(t), y + r * 0.96 * Math.sin(t)]], x, y, a), "fine"); }
    return s + S(rot([[x - r * 0.36, y], [x + r * 0.36, y], [x + r * 0.22, y + r * 0.18], [x - r * 0.22, y + r * 0.18]], x, y, a), "small");
  };
  const mussel = (x, y, s, a = 0) => S(at([[-50, 0], [-30, -16], [5, -24], [36, -17], [50, 0], [36, 13], [0, 15], [-30, 9]], x, y, s, a), "bold") + [0.78, 0.55].map(q => L(at([[-50 * q + 8, 0], [-10 * q, -20 * q], [34 * q, -13 * q], [46 * q, 0]], x, y, s, a), "fine")).join("");
  const limpet = (x, y, s) => { let o = S(at([[-40, 14], [-22, -10], [-5, -27], [6, -27], [24, -8], [42, 14], [0, 22]], x, y, s), "bold"); for (const d of [-28, -12, 6, 24]) o += L(at([[2, -24], [d * 0.6, -4], [d, 16]], x, y, s), "fine"); return o + L(at(k.earc(0, -26, 7, 4, 0, 360, 14), x, y, s), "small"); };
  const turban = (x, y, s) => S(at([[-38, 20], [-40, -4], [-24, -22], [-20, -34], [-6, -38], [2, -50], [12, -42], [10, -34], [28, -22], [40, 0], [34, 22], [0, 30]], x, y, s), "bold") + L(at([[-24, -20], [0, -16], [28, -22]], x, y, s), "small") + L(at([[-38, -2], [-4, 4], [38, -4]], x, y, s), "small") + Ov(x + 6 * s, y + 16 * s, 17 * s, 11 * s, "small", -12);
  const cone = (x, y, s, a = 0) => { let o = S(at([[-44, 0], [-10, -20], [14, -20], [22, -26], [34, -14], [44, -2], [34, 10], [22, 22], [14, 18], [-10, 17]], x, y, s, a), "bold"); o += L(at([[14, -20], [22, 0], [14, 18]], x, y, s, a), "small") + L(at([[28, -18], [34, -2], [28, 14]], x, y, s, a), "fine"); for (const u of [-24, -8, 6]) o += L(at([[u, -10], [u + 4, 0], [u, 10]], x, y, s, a), "fine"); return o; };
  const star5 = (x, y, r, a = 0) => { const p = []; for (let i = 0; i < 5; i++) { const t = -90 + i * 72 + a, P = (d, q) => [x + q * Math.cos((t + d) * Math.PI / 180), y + q * Math.sin((t + d) * Math.PI / 180)]; p.push(P(-20, r * 0.42), P(-9, r * 0.8), P(0, r), P(9, r * 0.8), P(20, r * 0.42)); } let s = S(p, "bold"); for (let i = 0; i < 5; i++) { const t = (-90 + i * 72 + a) * Math.PI / 180; for (const q of [0.28, 0.45, 0.62, 0.78]) s += C(x + r * q * Math.cos(t), y + r * q * Math.sin(t), r * 0.035, "fine"); } return s + C(x, y, r * 0.08, "small"); };
  const barnacle = (x, y, r) => S([[x - r, y + r * 0.6], [x - r * 0.7, y - r * 0.2], [x - r * 0.35, y - r * 0.6], [x, y - r * 0.35], [x + r * 0.35, y - r * 0.65], [x + r * 0.75, y - r * 0.15], [x + r, y + r * 0.6]], "small") + L([[x - r * 0.3, y - r * 0.1], [x, y + r * 0.2], [x + r * 0.3, y - r * 0.1]], "fine");
  return { rock, scallop, mussel, limpet, turban, cone, star5, barnacle };
};
