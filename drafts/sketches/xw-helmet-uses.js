// What Else Is a Helmet? (rough).
module.exports = {
  rc: { cat: "K", type: 315, level: 1, title: "What Else Is a Helmet?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    const helmet = (x, y, up) => { const f = up ? 1 : -1; return S(closed([[x - 110, y], [x - 90, y - 90 * f], [x, y - 128 * f], [x + 90, y - 90 * f], [x + 110, y]])) + S([[x - 130, y - 8], [x + 130, y - 8], [x + 130, y + 12], [x - 130, y + 12]], WT.edge, H); };
    s += helmet(230, 420, true) + helmet(620, 380, false) + helmet(230, 800, false) + helmet(620, 880, true);
    for (const x of [570, 620, 672]) s += L([[x, 372], [x + (x - 620) * .4, 268]]) + C(x + (x - 620) * .4, 256, 18, WT.bold);
    s += C(230, 770, 40) + E(218, 760) + E(244, 760) + S([[222, 776], [238, 776], [230, 794]], WT.bold, H);
    s += D([[520, 990], [720, 990]]) + D([[140, 990], [320, 990]]);
    return s;
  }
};
