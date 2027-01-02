// What's in the Pot? (rough).
module.exports = {
  rc: { cat: "K", type: 310, level: 1, title: "What's in the Pot?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[190, 640], [660, 640], [700, 800], [620, 960], [425, 990], [230, 960], [150, 800]]));
    s += S(earc(425, 640, 240, 44, 0, 360, 50)) + L(earc(425, 644, 205, 30, 0, 360, 50));
    s += S(closed([[120, 360], [300, 300], [470, 262], [520, 300], [360, 360], [160, 420]])) + C(310, 300, 26);
    for (const x of [330, 520]) s += D(smooth([[x, 600], [x - 46, 500], [x + 30, 420], [x - 10, 320], [x + 60, 230]]), 17);
    s += L([[560, 632], [700, 420]], WT.edge, H) + C(708, 408, 22);
    return s;
  }
};
