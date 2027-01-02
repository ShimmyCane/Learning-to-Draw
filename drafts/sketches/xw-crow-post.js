// The Crow Post (rough).
module.exports = {
  rc: { cat: "K", type: 319, level: 1, title: "The Crow Post", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S([[70, 300], [110, 300], [120, 1000], [60, 1000]], WT.edge, H) + S([[740, 340], [780, 340], [790, 1000], [730, 1000]], WT.edge, H);
    for (const y of [380, 590, 800]) s += L([[90, y - 20], [425, y + 40], [760, y]], WT.part);
    const crow = (x, y) => S(closed([[x - 50, y], [x - 20, y - 40], [x + 24, y - 36], [x + 40, y - 6], [x + 10, y + 16], [x - 30, y + 14]])) + C(x + 34, y - 44, 24) + S([[x + 54, y - 52], [x + 88, y - 40], [x + 54, y - 32]], WT.bold, H) + E(x + 40, y - 48, 4) + S([[x - 44, y - 4], [x - 90, y + 16], [x - 36, y + 12]], WT.bold, H);
    s += crow(230, 402) + crow(510, 612) + crow(300, 822);
    for (const [x, y] of [[360, 412], [330, 620], [560, 820]]) s += L([[x, y + 6], [x, y + 36]], WT.small) + D([[x - 40, y + 36], [x + 40, y + 36], [x + 40, y + 96], [x - 40, y + 96], [x - 40, y + 36]], 12);
    return s;
  }
};
