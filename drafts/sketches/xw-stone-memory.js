// What the Stones Remember (rough).
module.exports = {
  rc: { cat: "K", type: 327, level: 2, title: "What the Stones Remember", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    for (let i = 0; i < 6; i++) { const a = (i * 60 - 90) * Math.PI / 180, x = 425 + 270 * Math.cos(a), y = 610 + 300 * Math.sin(a); s += S(closed([[x - 58, y + 80], [x - 50, y - 50], [x - 10, y - 88], [x + 46, y - 60], [x + 58, y + 80]])); if (i === 0) s += C(x, y - 8, 20, WT.part) + L([[x - 20, y + 30], [x, y + 12], [x + 20, y + 30]], WT.part); }
    s += D(earc(425, 610, 140, 150, 0, 360), 18) + S(earc(425, 640, 40, 26, 0, 360), WT.bold);
    return s;
  }
};
