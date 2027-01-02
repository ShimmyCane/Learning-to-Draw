// The Great Yawn (rough).
module.exports = {
  rc: { cat: "K", type: 326, level: 1, title: "The Great Yawn", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[60, 990], [90, 700], [200, 520], [425, 450], [650, 520], [712, 700], [738, 990]]));
    s += S(closed([[240, 780], [330, 690], [520, 690], [610, 780], [560, 930], [425, 965], [290, 930]]));
    s += L([[240, 640], [290, 616], [340, 640]], WT.edge) + L([[510, 640], [560, 616], [610, 640]], WT.edge) + S(closed([[380, 900], [425, 860], [470, 900], [450, 940], [400, 940]]), WT.bold);
    for (const [x, y] of [[220, 340], [425, 270], [640, 350]]) s += D(circ(x, y, 54), 17);
    for (const [x, y] of [[330, 420], [520, 410], [425, 390]]) s += L([[x, y], [x + 8, y - 34]], WT.part);
    s += S([[150, 420], [200, 400], [196, 440]], WT.bold, H) + C(690, 450, 16);
    return s;
  }
};
