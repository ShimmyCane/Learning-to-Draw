// The Wall That Walks (rough).
module.exports = {
  rc: { cat: "K", type: 299, level: 2, title: "The Wall That Walks", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // shell
    s += solid(smooth([[110, 770], [130, 620], [220, 500], [350, 446], [480, 466], [580, 560], [630, 700], [636, 770]]).concat([[110, 770]]), { w: WT.edge });
    for (const p of [[[200, 760], [214, 660], [300, 610], [390, 650], [400, 760]], [[300, 610], [318, 520], [420, 500], [480, 560], [390, 650]], [[480, 560], [560, 640], [560, 760]]]) s += line(p, { w: WT.bold, soft: false });
    // rim
    s += solid([[84, 766], [660, 766], [640, 830], [110, 830]], { w: WT.edge, soft: false });
    for (let x = 130; x <= 600; x += 52) s += line([[x, 768], [x - 4, 828]], { w: WT.part, soft: false });
    // head and legs
    s += solid(smooth([[636, 770], [660, 690], [700, 640], [766, 634], [794, 680], [778, 732], [724, 748], [700, 800], [640, 824]]), { w: WT.edge });
    s += line(earc(740, 682, 15, 10, 10, 170), { w: WT.bold }) + line(smooth([[730, 720], [758, 726], [784, 712]]), { w: WT.bold });
    for (const x of [170, 300, 470, 590]) s += solid([[x - 36, 830], [x + 36, 830], [x + 44, 940], [x - 44, 940]], { w: WT.edge, soft: false }) + line([[x - 16, 940], [x - 14, 918]], { w: WT.part, soft: false }) + line([[x + 12, 940], [x + 12, 918]], { w: WT.part, soft: false });
    s += solid(smooth([[112, 800], [74, 826], [66, 862], [108, 836]]), { w: WT.bold });
    // one tower on top, places for more
    s += solid([[318, 452], [318, 340], [306, 340], [306, 312], [330, 312], [330, 326], [350, 326], [350, 312], [378, 312], [378, 326], [398, 326], [398, 312], [422, 312], [422, 340], [410, 340], [410, 456]], { w: WT.edge, soft: false });
    s += solid(smooth([[348, 400], [348, 376], [364, 362], [380, 376], [380, 400]]).concat([[348, 400]]), { w: WT.part });
    s += dotted([[200, 512], [200, 400], [270, 400], [270, 476]], 15, 2.2) + dotted([[470, 470], [470, 380], [540, 380], [540, 526]], 15, 2.2);
    s += line([[55, 944], [798, 944]], { w: WT.part, soft: false });
    return s;
  }
};
