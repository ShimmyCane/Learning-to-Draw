// From Sword to Spoon (rough).
module.exports = {
  rc: { cat: "K", type: 313, level: 1, title: "From Sword to Spoon", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S([[300, 700], [640, 700], [700, 720], [610, 750], [540, 760], [530, 860], [600, 900], [600, 930], [340, 930], [340, 900], [410, 860], [400, 760], [300, 735]], WT.edge, H);
    s += S([[330, 676], [470, 676], [470, 700], [330, 700]], WT.bold, H) + S(earc(520, 690, 54, 20, 0, 360), WT.bold);
    s += C(190, 420, 66) + C(140, 366, 24) + C(240, 366, 24) + S(closed([[110, 520], [280, 510], [320, 700], [300, 930], [120, 930], [90, 690]]));
    s += E(170, 408) + E(214, 408) + S(ribbon([[250, 560], [330, 480], [400, 500]], [30, 24, 18])) + L([[400, 500], [500, 600]], WT.edge, H) + S([[470, 590], [530, 550], [560, 600], [500, 640]], WT.edge, H);
    s += D(smooth([[660, 880], [660, 700], [640, 560], [700, 420], [760, 520], [700, 590], [700, 880]]), 18);
    return s;
  }
};
