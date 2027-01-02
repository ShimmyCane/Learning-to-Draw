// Who Walked Here? (rough).
module.exports = {
  rc: { cat: "K", type: 322, level: 1, title: "Who Walked Here?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    const paw = (x, y, r) => S(earc(x, y, r, r * .85, 0, 360), WT.bold) + [-1, -.33, .33, 1].map(i => C(x + i * r, y - r * 1.25 + Math.abs(i) * r * .3, r * .3, WT.bold)).join("");
    const web = (x, y) => S([[x, y + 22], [x - 30, y - 22], [x - 10, y - 12], [x, y - 30], [x + 10, y - 12], [x + 30, y - 22]], WT.bold, H);
    for (let i = 0; i < 6; i++) s += paw(110 + (i % 2) * 70, 980 - i * 110, 28);
    for (let i = 0; i < 7; i++) s += web(400 + (i % 2) * 44, 990 - i * 80);
    for (let i = 0; i < 4; i++) s += S(earc(640 + (i % 2) * 70, 970 - i * 130, 24, 36, 0, 360), WT.bold) + L([[640 + (i % 2) * 70, 940 - i * 130], [640 + (i % 2) * 70, 1004 - i * 130]], WT.part, H);
    for (const [x, y] of [[150, 278], [425, 340], [670, 380]]) s += D(circ(x, y, 74), 17);
    return s;
  }
};
