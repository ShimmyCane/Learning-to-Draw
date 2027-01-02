// The Wolf's Song (rough).
module.exports = {
  rc: { cat: "K", type: 321, level: 1, title: "The Wolf's Song", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    s += S(closed([[60, 990], [80, 780], [150, 700], [260, 730], [300, 990]]));
    s += S(closed([[100, 720], [80, 600], [120, 500], [150, 560], [200, 540], [230, 480], [250, 580], [340, 540], [350, 580], [290, 620], [340, 660], [260, 690], [200, 730]]));
    s += L([[150, 600], [176, 590], [202, 600]]) + E(346, 556, 10);
    s += S(ribbon([[356, 620], [560, 700], [720, 560], [560, 430], [300, 420], [220, 340], [420, 270], [720, 290]], [8, 34, 52, 60, 66, 68, 70, 72]));
    for (const [x, y] of [[640, 870], [720, 820]]) s += S(earc(x, y, 18, 13, 0, 360)) + L([[x + 17, y], [x + 17, y - 70]], WT.bold, H);
    return s;
  }
};
