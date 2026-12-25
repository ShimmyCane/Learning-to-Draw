/* ROUGH: The Line of Action (LD-K-rough). Six champions hang on one sweeping curve. Three dressed, three bare. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Line of Action", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const { line, solid, dot, dotted, ribbon, earc, circ, smooth, WT } = k;
    // the sweeping curve: from top left, bowing out to the right, down to bottom right
    const C = u => [110 + 640 * u + 90 * Math.sin(Math.PI * u), 240 + 720 * u];
    const CURVE = [0, 0.2, 0.4, 0.6, 0.8, 1].map(C);
    s += dotted(smooth(CURVE, 8), 30, 2.6);
    // six champions, each lying along the curve, head out to one side
    for (let i = 0; i < 6; i++) {
      const u = 0.08 + i * 0.16, a = C(u - 0.07), b = C(u + 0.07), mid = C(u);
      const T = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(T[0], T[1]), N = [-T[1] / L, T[0] / L];
      const off = (p, d) => [p[0] + N[0] * d, p[1] + N[1] * d];
      const spine = [off(a, 0), off(mid, 0), off(b, 0)];
      const dressed = i % 2 === 0;
      if (dressed) {
        // dressed: a bold tunic along the curve, a helmet and a spotted cape
        s += line(ribbon(spine, [26, 34, 26]), { w: WT.edge, close: true, fill: "#fff" });
        s += solid(circ(...off(C(u + 0.1), 36), 26), { w: WT.bold });
        s += line(earc(...off(C(u + 0.1), 36), 26, 26, 180, 360, 12), { w: WT.bold, soft: false });
        s += dot(...off(C(u - 0.02), 0), 6, k.INK);
      } else {
        // bare: a dotted outline for the child to dress, and an empty head
        s += dotted(ribbon(spine, [26, 34, 26]).concat([ribbon(spine, [26, 34, 26])[0]]), 22, 3);
        s += dotted(circ(...off(C(u + 0.1), 36), 26), 20, 3);
      }
    }
    return s;
  }
};
