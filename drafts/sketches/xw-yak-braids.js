// Braid the Yak (rough).
module.exports = {
  rc: { cat: "K", type: 317, level: 1, title: "Braid the Yak", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[425, 380], [640, 440], [730, 640], [740, 930], [110, 930], [120, 640], [210, 440]]));
    s += S(closed([[325, 420], [525, 420], [540, 580], [480, 680], [370, 680], [310, 580]]));
    for (const f of [-1, 1]) s += S(ribbon([[425 + f * 100, 440], [425 + f * 210, 400], [425 + f * 240, 300], [425 + f * 190, 250]], [30, 24, 15, 3]));
    s += E(372, 520, 8) + E(478, 520, 8) + S(earc(425, 630, 60, 36, 0, 360)) + E(402, 628, 7) + E(448, 628, 7);
    for (let x = 160; x <= 700; x += 60) s += D(smooth([[x, 720], [x - 16, 790], [x + 16, 850], [x, 920]]), 13);
    for (const x of [180, 240, 300]) s += L([[x, 690], [x - 14, 760], [x + 12, 830], [x - 8, 900]]);
    return s;
  }
};
