// Under the Hill (rough).
module.exports = {
  rc: { cat: "K", type: 309, level: 2, title: "Under the Hill", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += L([[55, 330], [220, 280], [420, 320], [640, 270], [798, 310]], WT.edge);
    const room = (x, y, rx, ry) => S(earc(x, y, rx, ry, 0, 360, 40), WT.edge);
    for (const t of [[[200, 300], [230, 460], [190, 560]], [[190, 560], [330, 640], [470, 560], [620, 620]], [[470, 560], [440, 780], [300, 880]], [[620, 620], [640, 800], [560, 940]]]) s += S(ribbon(t, t.map(() => 22)), WT.bold);
    s += room(190, 560, 90, 66) + room(630, 620, 100, 72) + room(300, 890, 110, 74) + room(580, 940, 80, 56);
    s += C(190, 576, 34) + E(178, 566) + E(202, 566) + C(190, 590, 10);
    s += D(smooth([[630, 690], [720, 780], [760, 900]]), 18) + D(earc(300, 660, 70, 45, 0, 360), 14);
    return s;
  }
};
