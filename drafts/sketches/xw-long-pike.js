// A Very Long Pike (rough). A boar's pike crosses the whole page. The child hangs things on it.
module.exports = {
  rc: { cat: "K", type: 281, level: 1, title: "A Very Long Pike", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const at = (t, off = 0) => [150 + 590 * t + off * 0.76, 1000 - 690 * t + off * 0.65];
    // the cloud it has poked
    s += solid(smooth([[590, 372], [556, 340], [580, 302], [622, 306], [640, 262], [700, 254], [728, 292], [776, 300], [784, 346], [750, 374], [670, 380], [590, 372]]), { w: WT.bold });
    // the boar: body, then far tusk side
    s += solid(smooth([[70, 985], [72, 850], [110, 740], [190, 690], [280, 720], [330, 820], [340, 985]]).concat([[70, 985]]), { w: WT.edge });
    s += line(smooth([[86, 812], [180, 850], [330, 826]]), { w: WT.bold }) + line(smooth([[76, 866], [180, 900], [336, 874]]), { w: WT.bold });
    // head with bristles
    s += solid([[92, 640], [66, 620], [90, 602], [66, 572], [100, 564], [86, 528], [122, 530], [122, 492], [152, 510], [170, 560], [120, 680]], { w: WT.bold, soft: false });
    s += solid(smooth([[146, 556], [130, 500], [150, 462], [184, 490], [202, 540]]), { w: WT.edge });
    s += solid(smooth([[110, 720], [100, 640], [130, 560], [200, 528], [270, 550], [320, 600], [384, 626], [392, 674], [372, 706], [310, 716], [270, 750], [190, 764], [110, 720]]), { w: WT.edge });
    s += solid(smooth([[372, 618], [394, 620], [408, 660], [396, 704], [372, 706], [360, 662], [372, 618]]), { w: WT.bold });
    s += dot(386, 648, 4, INK) + dot(385, 676, 4, INK);
    s += solid(circ(262, 604, 15), { w: WT.bold }) + dot(267, 604, 6, INK) + line([[240, 578], [262, 576], [284, 590]], { w: WT.edge });
    s += line(smooth([[352, 708], [318, 706], [290, 690], [276, 664]]), { w: WT.bold });
    s += solid(smooth([[316, 706], [312, 672], [326, 640], [336, 672], [338, 708]]), { w: WT.bold });
    // the pike, in front of the body
    s += solid([at(0, -7), at(0.94, -7), at(0.94, 7), at(0, 7)], { w: WT.edge, soft: false });
    s += solid([at(0.92, -16), at(0.96, -19), at(1), at(0.96, 19), at(0.92, 16)], { w: WT.edge, soft: false });
    // arms and hands on it
    s += solid(ribbon([[130, 800], [150, 880], [206, 920]], [34, 30, 22]), { w: WT.edge, close: false });
    s += solid(smooth([[192, 908], [210, 890], [240, 900], [246, 926], [226, 946], [200, 940], [192, 908]]), { w: WT.edge });
    s += solid(ribbon([[270, 800], [320, 836], [330, 800]], [30, 28, 20]), { w: WT.edge, close: false });
    s += solid(smooth([[304, 800], [310, 774], [338, 768], [358, 786], [350, 812], [324, 820], [304, 800]]), { w: WT.edge });
    // hung on it: one sock, one lantern, empty strings
    const P = t => at(t, 7);
    let p = P(0.52); s += line([p, [p[0], p[1] + 34]], { w: WT.part }) + solid(smooth([[p[0] - 14, p[1] + 34], [p[0] + 16, p[1] + 34], [p[0] + 15, p[1] + 82], [p[0] + 50, p[1] + 100], [p[0] + 42, p[1] + 124], [p[0] - 4, p[1] + 118], [p[0] - 16, p[1] + 90], [p[0] - 14, p[1] + 34]]), { w: WT.bold });
    for (const [t, L] of [[0.64, 150], [0.75, 230], [0.86, 130]]) { p = P(t); s += line([p, [p[0], p[1] + L]], { w: WT.part }) + line(earc(p[0] - 9, p[1] + L, 9, 10, 0, 170), { w: WT.part }); }
    // a bird on top
    const b = at(0.7, -7); s += solid(smooth([[b[0] - 50, b[1] - 8], [b[0] - 26, b[1] - 34], [b[0] + 2, b[1] - 52], [b[0] + 24, b[1] - 40], [b[0] + 18, b[1] - 14], [b[0] - 8, b[1] - 2], [b[0] - 50, b[1] - 8]]), { w: WT.bold }) + solid([[b[0] + 22, b[1] - 42], [b[0] + 40, b[1] - 34], [b[0] + 22, b[1] - 30]], { w: WT.part, soft: false }) + dot(b[0] + 9, b[1] - 38, 3, INK);
    s += line([[55, 986], [300, 990], [560, 984], [798, 990]], { w: WT.part });
    return s;
  }
};
