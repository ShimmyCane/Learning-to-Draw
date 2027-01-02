// The Great Blanket (rough).
module.exports = {
  rc: { cat: "K", type: 311, level: 2, title: "The Great Blanket", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[100, 660], [180, 500], [320, 460], [470, 500], [600, 430], [710, 520], [740, 640], [736, 900], [100, 900]]));
    for (const y of [590, 710, 830]) s += L([[104, y], [230, y - 44], [420, y + 10], [610, y - 40], [726, y]], WT.part);
    for (const x of [200, 360, 520, 680]) s += L([[x, 500], [x - 24, 660], [x + 16, 780], [x - 6, 900]], WT.part);
    for (const x of [130, 280, 590]) s += S([[x - 36, 460], [x - 36, 400], [x, 366], [x + 36, 400], [x + 36, 460]], WT.bold, H);
    s += L([[60, 902], [790, 902]], WT.part, H) + C(700, 270, 44, WT.bold);
    return s;
  }
};
