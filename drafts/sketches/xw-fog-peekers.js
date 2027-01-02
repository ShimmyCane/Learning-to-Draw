// Who Is in the Fog? (rough).
module.exports = {
  rc: { cat: "K", type: 325, level: 1, title: "Who Is in the Fog?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    const bank = (y) => S(closed([[76, y], [170, y - 46], [300, y - 8], [430, y - 54], [590, y - 6], [690, y - 42], [772, y], [756, y + 66], [560, y + 84], [300, y + 60], [96, y + 78]]));
    s += S(ribbon([[150, 420], [130, 300], [170, 250]], [24, 12, 4])) + S(ribbon([[250, 420], [270, 300], [226, 250]], [24, 12, 4])) + bank(420);
    s += S(ribbon([[640, 640], [710, 560], [680, 480], [620, 500]], [30, 24, 18, 6])) + bank(640);
    for (const x of [300, 380]) s += S(ribbon([[x, 880], [x + (x - 340) * .3, 790], [x + (x - 340) * .4, 740]], [24, 26, 8]));
    s += bank(880);
    return s;
  }
};
