/* Sagebrush sprigs. */
module.exports = function (c) {
  const { L, S, k } = c;
  // one sagebrush sprig: a stem with thread leaves in little forks
  const leaves = (x, y, a, len) => { let s = ""; for (const d of [-22, 0, 24]) { const t = (a + d) * Math.PI / 180, l = len * (d ? 0.75 : 1); s += L([[x, y], [x + l * 0.55 * Math.cos(t - 0.12), y + l * 0.55 * Math.sin(t - 0.12)], [x + l * Math.cos(t + 0.08), y + l * Math.sin(t + 0.08)]], "small"); } return s; };
  const sprig = (pts, len, step, leafy = true) => {
    const sp = k.smooth(pts, 14); let s = S(k.ribbon(pts, pts.map((_, i) => 6 - i * 4.2 / (pts.length - 1))), "part");
    if (!leafy) return s;
    for (let i = step, n = 0; i < sp.length - 1; i += step, n++) { const a = Math.atan2(sp[i + 1][1] - sp[i][1], sp[i + 1][0] - sp[i][0]) * 180 / Math.PI; s += leaves(...sp[i], a + (n % 2 ? 48 : -48), len * (1 - i / sp.length * 0.3)); }
    const e = sp[sp.length - 1], b = sp[sp.length - 3]; return s + leaves(...e, Math.atan2(e[1] - b[1], e[0] - b[0]) * 180 / Math.PI, len * 0.8);
  };
  return { leaves, sprig };
};
