// Two Banks, One Root (rough).
module.exports = {
  rc: { cat: "K", type: 324, level: 2, title: "Two Banks, One Root", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    const S = (p, w = WT.edge, o = {}) => solid(p, Object.assign({ w }, o)), L = (p, w = WT.bold, o = {}) => line(p, Object.assign({ w }, o)), H = { soft: false };
    const C = (x, y, r, w) => S(circ(x, y, r), w), D = (p, g = 15) => dotted(p, g, 2.2), E = (x, y, r = 5) => dot(x, y, r, INK), closed = p => smooth(p.concat([p[0]]));
    let s = "";
    for (const y of [800, 850, 900]) s += L([[300, y], [370, y - 14], [430, y], [490, y + 14], [550, y]]);
    for (const [x, f] of [[170, 1], [670, -1]]) { s += S(closed([[x - 100, 992], [x - 96, 760], [x, 730], [x + 104, 770], [x + 100, 992]])); s += S(ribbon([[x, 750], [x - 10 * f, 600], [x, 470]], [40, 30, 24])); if (f > 0) { s += S(closed([[90, 470], [80, 330], [150, 250], [280, 300], [300, 440], [180, 500]])); s += L([[x, 750], [250, 690], [340, 720], [420, 680]], WT.edge); } else { s += D(closed([[560, 470], [550, 330], [650, 250], [750, 300], [756, 440], [670, 500]]), 18); s += D(smooth([[680, 750], [600, 690], [510, 720], [430, 680]]), 16); } }
    return s;
  }
};
