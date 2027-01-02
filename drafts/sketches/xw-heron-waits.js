// The Heron Who Waits (rough).
module.exports = {
  rc: { cat: "K", type: 300, level: 1, title: "The Heron Who Waits", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // water
    for (const [x, y] of [[70, 930], [170, 975], [560, 905], [640, 970], [300, 1000], [430, 940]]) s += line(smooth([[x, y], [x + 30, y - 10], [x + 60, y], [x + 90, y + 10], [x + 120, y]]), { w: WT.part });
    // legs: one standing, one tucked
    s += solid([[398, 690], [414, 690], [416, 920], [400, 920]], { w: WT.bold, soft: false }) + line([[372, 940], [406, 916], [446, 938]], { w: WT.edge, soft: false });
    s += solid(ribbon([[446, 690], [500, 780], [428, 800]], [8, 7, 6]), { w: WT.bold });
    // body, tail, neck, head
    s += solid(smooth([[270, 600], [330, 540], [440, 550], [540, 620], [640, 700], [530, 704], [430, 712], [320, 690], [270, 600]]), { w: WT.edge });
    s += line(smooth([[360, 600], [450, 620], [560, 676]]), { w: WT.bold }) + line(smooth([[340, 640], [430, 660], [520, 690]]), { w: WT.part });
    s += solid(ribbon([[310, 600], [276, 500], [338, 430], [306, 352]], [36, 22, 19, 22]), { w: WT.edge });
    s += solid(circ(300, 340, 40), { w: WT.edge });
    s += solid([[268, 322], [96, 362], [268, 362]], { w: WT.edge, soft: false }) + line([[266, 342], [130, 358]], { w: WT.part, soft: false });
    s += line([[282, 330], [314, 330]], { w: WT.bold, soft: false }) + line(smooth([[320, 304], [380, 270], [430, 278]]), { w: WT.bold });
    // what has happened while waiting
    s += solid(circ(458, 924, 18), { w: WT.part }) + line(circ(458, 924, 8), { w: WT.small }) + solid(smooth([[444, 942], [490, 942], [496, 920], [484, 930]]), { w: WT.part });
    for (let i = 0; i < 4; i++) s += line(earc(466, 556, 44 + i * 6, 16 + i * 2, 190, 350), { w: WT.part });
    s += dotted(circ(466, 528, 17), 11, 2) + dotted(smooth([[330, 310], [348, 268], [376, 306]]), 11, 2);
    // reeds
    for (const [x, h] of [[70, 260], [110, 200], [720, 320], [760, 230]]) s += line(smooth([[x, 940], [x + 8, 940 - h / 2], [x - 4, 940 - h]]), { w: WT.bold }) + solid(smooth([[x - 12, 940 - h], [x - 6, 900 - h], [x + 6, 920 - h], [x + 4, 950 - h], [x - 12, 940 - h]]), { w: WT.bold });
    return s;
  }
};
