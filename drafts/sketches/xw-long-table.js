// The Long Table (rough).
module.exports = {
  rc: { cat: "K", type: 314, level: 2, title: "The Long Table", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S([[290, 230], [560, 230], [560, 990], [290, 990]], WT.edge, H);
    for (const [y, x] of [[330, 190], [520, 190], [710, 190], [900, 190], [330, 660], [520, 660], [710, 660], [900, 660]]) { s += C(x, y, 52, WT.bold) + C(x < 400 ? 352 : 498, y, 42, WT.bold) + C(x < 400 ? 352 : 498, y, 28, WT.part); }
    s += D(circ(425, 420, 50)) + D(circ(425, 615, 66)) + D(circ(425, 815, 50));
    return s;
  }
};
