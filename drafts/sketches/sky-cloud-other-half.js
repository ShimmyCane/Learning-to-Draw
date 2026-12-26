/* The Other Half (rough). From high in a balloon a rainbow is a whole circle. The top is drawn; the child sweeps it round and fills the sky inside. */
module.exports = {
  rc: { cat: "K", type: 254, level: 1, title: 'The Other Half', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    const cx = 425, cy = 575;
    [355, 322, 289, 256, 223].forEach((r, i) => {
      s += line(earc(cx, cy, r, r, 180, 360, 80), { w: i === 0 || i === 4 ? WT.edge : WT.bold });
      s += dotted(earc(cx, cy, r, r, 0, 38, 30), 16, 2.3) + dotted(earc(cx, cy, r, r, 142, 180, 30), 16, 2.3);
    });
    // the balloon in the middle of the ring
    s += solid(smooth([[425, 405], [505, 440], [515, 515], [465, 590], [440, 612], [410, 612], [385, 590], [335, 515], [345, 440], [425, 405]]), { w: WT.edge });
    s += line(smooth([[425, 407], [385, 500], [415, 610]]), { w: WT.part }) + line(smooth([[425, 407], [465, 500], [435, 610]]), { w: WT.part });
    s += line([[412, 614], [398, 668]], { w: WT.part, soft: false }) + line([[438, 614], [452, 668]], { w: WT.part, soft: false });
    s += solid(circ(425, 660, 24, 30), { w: WT.bold }) + dot(416, 655, 3.5, INK) + dot(434, 655, 3.5, INK) + line(earc(425, 665, 9, 7, 20, 160, 8), { w: WT.part });
    s += solid([[385, 675], [465, 675], [455, 735], [395, 735]], { w: WT.edge, close: true, soft: false }) + line([[390, 705], [460, 705]], { w: WT.part, soft: false });
    // cloud tops far below
    s += line(smooth([[52, 1018], [90, 985], [140, 1000], [185, 975], [230, 1018]]), { w: WT.part });
    s += line(smooth([[610, 1018], [660, 980], [700, 995], [745, 965], [798, 1000]]), { w: WT.part });
    return s;
  }
};
