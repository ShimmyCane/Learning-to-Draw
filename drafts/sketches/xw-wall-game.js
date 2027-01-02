// Take Down the Wall (rough).
module.exports = {
  rc: { cat: "K", type: 312, level: 2, title: "Take Down the Wall", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += text(425, 220, "Take turns. Turn one brick into a flower.", { size: 22, anchor: "middle" }) + text(425, 250, "No wall left: you both win.", { size: 22, anchor: "middle" });
    for (let r = 0; r < 9; r++) for (let x = 85 + (r % 2) * 48; x < 700; x += 96) { const y = 330 + r * 68; if (r === 0 && x % 192 < 96) continue; s += S([[x, y], [x + 92, y], [x + 92, y + 62], [x, y + 62]], WT.bold, H); }
    s += L([[55, 946], [798, 946]], WT.part, H);
    for (const x of [150, 700]) { s += L([[x, 1012], [x, 972]]); for (let a = 0; a < 5; a++) s += C(x + 14 * Math.cos(a * 1.26), 972 + 14 * Math.sin(a * 1.26), 9, WT.part); }
    return s;
  }
};
