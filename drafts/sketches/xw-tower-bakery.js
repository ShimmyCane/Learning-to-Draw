// The Tower Bakery (rough).
module.exports = {
  rc: { cat: "K", type: 304, level: 2, title: "The Tower Bakery", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // an old fortress tower, cut open and lived in
    s += solid([[190, 990], [206, 330], [180, 330], [180, 262], [240, 262], [240, 292], [300, 292], [300, 262], [366, 262], [366, 292], [426, 292], [426, 262], [494, 262], [494, 292], [552, 292], [552, 262], [612, 262], [612, 330], [586, 330], [602, 990]], { w: WT.edge, soft: false });
    for (const y of [480, 640, 810]) s += solid([[212, y], [580, y], [580, y + 18], [212, y + 18]], { w: WT.bold, soft: false });
    // bottom: the oven, and loaves
    s += solid(smooth([[232, 988], [234, 886], [300, 842], [366, 886], [368, 988]]).concat([[232, 988]]), { w: WT.edge }) + line(smooth([[262, 988], [264, 916], [300, 894], [336, 916], [338, 988]]), { w: WT.bold });
    const loaf = (x, y) => solid(smooth([[x - 34, y], [x - 28, y - 26], [x, y - 34], [x + 28, y - 26], [x + 34, y]]).concat([[x - 34, y]]), { w: WT.bold }) + line([[x - 10, y - 22], [x - 2, y - 12]], { w: WT.small }) + line([[x + 10, y - 22], [x + 18, y - 12]], { w: WT.small });
    s += loaf(420, 988) + loaf(496, 988) + loaf(458, 950);
    // next: a shelf of books begun
    s += line([[236, 750], [470, 750]], { w: WT.bold, soft: false });
    for (const [x, h] of [[248, 70], [272, 56], [296, 82], [320, 64]]) s += solid([[x, 750 - h], [x + 20, 750 - h], [x + 20, 750], [x, 750]], { w: WT.part, soft: false });
    // the top floors are yours
    s += dotted([[260, 636], [260, 570], [380, 570], [380, 636]], 15, 2.2);
    // hoist: a wheel and a basket of bread going up
    s += line([[612, 352], [704, 352]], { w: WT.edge, soft: false }) + line([[612, 420], [690, 356]], { w: WT.bold, soft: false });
    s += solid(gearPts(704, 372, 34, 10), { w: WT.edge, soft: false }) + solid(circ(704, 372, 8), { w: WT.bold });
    s += line([[746, 374], [746, 700]], { w: WT.part, soft: false }) + line([[662, 374], [662, 900]], { w: WT.part, soft: false });
    s += solid(smooth([[710, 730], [718, 792], [746, 800], [776, 792], [784, 730]]).concat([[710, 730]]), { w: WT.edge }) + line(smooth([[712, 730], [746, 696], [782, 730]]), { w: WT.bold }) + loaf(746, 730);
    s += line([[55, 992], [798, 992]], { w: WT.part, soft: false });
    return s;
  }
};
