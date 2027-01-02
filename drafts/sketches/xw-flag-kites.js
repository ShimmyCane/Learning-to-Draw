// Flags Become Kites (rough).
module.exports = {
  rc: { cat: "K", type: 316, level: 1, title: "Flags Become Kites", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    const kite = (x, y, w, h) => S([[x, y - h], [x + w, y], [x, y + h * 1.25], [x - w, y]], WT.edge, H) + L([[x, y - h], [x, y + h * 1.25]], WT.part, H) + L([[x - w, y], [x + w, y]], WT.part, H);
    const pts = [[170, 330, 80, 90], [430, 270, 56, 62], [650, 400, 100, 106], [290, 560, 66, 72]];
    for (const [x, y, w, h] of pts) s += L([[x, y + h * 1.25], [x + 40, y + h * 2], [425, 900]], WT.small) + kite(x, y, w, h);
    s += C(425, 900, 30) + S([[390, 925], [460, 925], [480, 985], [370, 985]], WT.edge, H) + E(416, 894) + E(436, 894);
    s += L([[55, 990], [250, 960], [430, 986], [620, 962], [798, 984]], WT.edge);
    return s;
  }
};
