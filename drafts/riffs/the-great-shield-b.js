/* Riff: The Tortoise Knight */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Tortoise Knight", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // tortoise from above: four feet, tail, head with a helmet, shell of big plates
    const foot = (x, y, a) => { const c = Math.cos(a), n = Math.sin(a), P = (u, v) => [x + u * c - v * n, y + u * n + v * c];
      return S([P(-10, -48), P(70, -52), P(105, -30), P(80, -14), P(112, 2), P(80, 18), P(105, 36), P(68, 52), P(-10, 46)], WT.edge, H); };
    s += foot(585, 500, -0.6) + foot(265, 500, Math.PI + 0.6) + foot(585, 800, 0.6) + foot(265, 800, Math.PI - 0.6);
    s += S([[395, 880], [425, 990], [455, 880]], WT.edge, H);
    s += S(C(425, 330, 85));
    s += S([...k.earc(425, 320, 90, 95, 180, 360), [515, 320], [335, 320]], WT.edge);
    s += S([[405, 228], [425, 195], [445, 228]], WT.part, H);
    s += k.dot(395, 355, 9, INK) + k.dot(455, 355, 9, INK);
    s += S(k.earc(425, 650, 250, 270, 0, 360, 60));
    const hex = (x, y, r) => [0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]);
    const r = 80, dy = r * Math.sqrt(3);
    const cells = [[425, 650], [425, 650 - dy], [425, 650 + dy], [425 - 1.5 * r, 650 - dy / 2], [425 + 1.5 * r, 650 - dy / 2], [425 - 1.5 * r, 650 + dy / 2], [425 + 1.5 * r, 650 + dy / 2]];
    for (const [x, y] of cells) s += L(hex(x, y, r - 5), WT.bold, { soft: false, close: true });
    // two plates already decorated
    s += L(k.starPts(425, 650 - dy, 44, 20), WT.part, { close: true, soft: false });
    s += L(k.gearPts(305, 650 - dy / 2, 32, 10), WT.part, { close: true, soft: false }) + L(C(305, 650 - dy / 2, 12), WT.part, { close: true });
    return s;
  }
};
