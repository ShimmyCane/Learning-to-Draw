// The River Gate (rough).
module.exports = {
  rc: { cat: "K", type: 318, level: 3, title: "The River Gate", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S([[360, 520], [480, 520], [480, 930], [360, 930]], WT.edge, H);
    for (let y = 560; y < 930; y += 60) s += L([[360, y], [480, y]], WT.part, H);
    for (const y of [640, 690]) s += L([[55, y - 40], [140, y - 52], [250, y - 36], [358, y - 44]]);
    s += L([[482, 850], [600, 838], [700, 856], [798, 844]]);
    s += S(gearPts(420, 420, 76, 14), WT.edge, H) + C(420, 420, 16) + S(gearPts(538, 380, 44, 9), WT.edge, H) + D(circ(652, 380, 66)) + L([[420, 420], [420, 520]], WT.edge, H);
    s += C(190, 380, 56) + S(closed([[130, 430], [260, 430], [290, 560], [120, 570]])) + E(172, 366) + E(212, 366) + S([[178, 402], [204, 402], [204, 428], [178, 428]], WT.bold, H);
    s += L([[55, 935], [798, 935]], WT.edge, H);
    return s;
  }
};
