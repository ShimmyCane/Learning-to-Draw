// The Tree Remembers (rough).
module.exports = {
  rc: { cat: "K", type: 308, level: 2, title: "The Tree Remembers", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    for (let r = 330, i = 0; r > 30; r -= 44, i++) { const p = []; for (let a = 0; a < 360; a += 30) { const t = a * Math.PI / 180, q = r + ((a / 30 + i) % 3 - 1) * 9; p.push([425 + q * Math.cos(t), 590 + q * 1.04 * Math.sin(t)]); } s += S(closed(p), i ? WT.bold : WT.edge); }
    s += E(425, 590, 7) + L([[425, 590], [470, 260]], WT.part) + L([[300, 300], [230, 262]]) + L([[230, 262], [200, 240], [236, 232], [230, 262]]);
    s += D(circ(425, 380, 30)) + D(circ(570, 690, 30)) + D(circ(290, 700, 30));
    return s;
  }
};
