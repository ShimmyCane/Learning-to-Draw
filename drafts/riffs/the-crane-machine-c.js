// The Flapping Machine (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Flapping Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // one giant wing: rods and gears, a few feathers hung on, the rest for the child
    const feather = (x, y, len, deg, w) => {
      const a = deg * Math.PI / 180, c = Math.cos(a), n = Math.sin(a);
      const T = (u, v) => [x + u * c - v * n, y + u * n + v * c];
      return S([T(0, 0), T(len * 0.3, -w), T(len * 0.75, -w * 0.9), T(len, 0), T(len * 0.75, w * 0.9), T(len * 0.3, w)], WT.bold) + L([T(0, 0), T(len * 0.85, 0)], WT.part, hard);
    };
    s += feather(665, 372, 250, 72, 40);
    s += feather(575, 362, 300, 88, 44);
    // the arm of the wing: two thick jointed rods and the finger rod
    s += S(k.ribbon([[170, 500], [400, 330]], [24, 20]), WT.edge, hard);
    s += S(k.ribbon([[400, 330], [760, 390]], [20, 10]), WT.edge, hard);
    // pegs waiting for feathers
    for (const [x, y] of [[490, 346], [405, 332], [330, 383], [255, 438]]) { s += S(k.circ(x, y, 16), WT.bold); s += k.dot(x, y, 5, k.INK); }
    for (const [x, y] of [[665, 374], [575, 360]]) s += S(k.circ(x, y, 16), WT.bold);
    // the bird the wing belongs to
    s += S([[150, 400], [112, 300], [128, 262], [178, 262], [176, 330], [215, 420]], WT.edge);
    s += S(k.circ(145, 260, 46), WT.edge) + k.dot(158, 248, 8, k.INK) + S([[185, 245], [270, 272], [182, 286]], WT.edge, hard);
    s += S(k.earc(230, 570, 170, 190, 0, 360), WT.edge, { close: true });
    s += L([[200, 750], [190, 880], [160, 990]], WT.edge) + L([[280, 752], [300, 880], [280, 990]], WT.edge);
    // shoulder gear and crank
    s += S(k.gearPts(170, 500, 92, 14), WT.edge, hard); s += S(k.circ(170, 500, 30), WT.bold);
    s += S(k.ribbon([[170, 500], [120, 640]], [12, 12]), WT.bold, hard);
    s += S(k.circ(122, 650, 28), WT.edge);
    return s;
  }
};
