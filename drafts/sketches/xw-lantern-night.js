// Lantern Night (rough).
module.exports = {
  rc: { cat: "K", type: 320, level: 1, title: "Lantern Night", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += L([[55, 830], [230, 760], [430, 800], [640, 730], [798, 780]], WT.edge);
    for (const [x, y, r] of [[150, 690, 50], [330, 560, 70], [560, 480, 90], [660, 250, 44], [200, 330, 56]]) s += S(earc(x, y, r * .78, r, 0, 360)) + L(earc(x, y, r * .3, r, 0, 360), WT.part) + S([[x - 24, y + r - 4], [x + 24, y + r - 4], [x + 20, y + r + 16], [x - 20, y + r + 16]], WT.bold, H);
    s += D(earc(420, 300, 44, 56, 0, 360)) + D(earc(700, 600, 40, 52, 0, 360));
    for (const x of [150, 330, 560]) { s += C(x, 905, 30) + S(closed([[x - 40, 1010], [x - 24, 936], [x + 24, 936], [x + 40, 1010]])); s += L([[x + 24, 950], [x + 60, 850], [x, x === 150 ? 760 : x === 330 ? 660 : 590]], WT.small); }
    return s;
  }
};
