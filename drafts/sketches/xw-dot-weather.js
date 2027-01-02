// Dot in the Weather (rough).
module.exports = {
  rc: { cat: "K", type: 323, level: 1, title: "Dot in the Weather", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[250, 780], [290, 660], [420, 640], [540, 700], [560, 810], [440, 860], [300, 850]])) + C(520, 610, 70) + S([[584, 598], [650, 620], [584, 642]], WT.edge, H) + E(540, 590, 8);
    for (const x of [370, 450]) s += L([[x, 856], [x - 6, 930], [x + 30, 934]], WT.edge, H);
    s += S(closed([[230, 660], [300, 590], [380, 620], [340, 660]]), WT.bold) + S([[250, 590], [340, 590], [330, 530], [260, 530]], WT.edge, H) + L([[246, 590], [344, 590]], WT.edge, H);
    s += S(closed([[120, 330], [190, 260], [300, 270], [350, 320], [300, 370], [160, 380]])) + D(closed([[480, 300], [550, 230], [680, 250], [730, 320], [660, 360], [520, 360]]), 17);
    for (const x of [150, 210, 270]) s += L([[x, 400], [x - 20, 470]], WT.bold, H);
    s += L([[55, 940], [798, 940]], WT.part, H) + S(earc(660, 975, 110, 24, 0, 360), WT.bold);
    return s;
  }
};
