// The Town That Walks Away (rough). Mirewood stands up and leaves when an army comes. The child gives it legs.
module.exports = {
  rc: { cat: "K", type: 289, level: 1, title: "The Town That Walks Away", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const boot = (x, y, d) => solid(smooth([[x - 22, y - 52], [x - 24, y - 14], [x - 26, y], [x + d * 62, y], [x + d * 64, y - 22], [x + d * 34, y - 32], [x + 22, y - 52]]).concat([[x - 22, y - 52]]), { w: WT.edge }) + line([[x - 24, y - 50], [x + 24, y - 50]], { w: WT.edge });
    const leg = (a, b, c) => solid(ribbon([a, b, c], [30, 19, 15]), { w: WT.edge });
    s += leg([230, 640], [292, 760], [232, 890]) + boot(232, 940, 1) + leg([370, 640], [440, 740], [470, 830]) + boot(478, 880, 1);
    // places for more legs
    for (const [x, b] of [[560, 30], [680, -20]]) s += dotted(smooth([[x - 26, 660], [x - 18 + b * .5, 720], [x - 16 + b, 790]]), 15, 2.3) + dotted(smooth([[x + 26, 660], [x + 20 + b * .5, 720], [x + 16 + b, 790]]), 15, 2.3);
    // the ground it took along
    s += solid(smooth([[92, 572], [200, 590], [330, 566], [470, 588], [600, 566], [744, 574], [764, 604], [712, 650], [600, 676], [470, 664], [350, 690], [230, 664], [130, 646], [80, 606], [92, 572]]), { w: WT.edge });
    for (const p of [[[130, 646], [122, 686], [140, 716]], [[168, 654], [176, 690], [162, 712]]]) s += line(smooth(p), { w: WT.part });
    // houses holding on
    const win = (x, y) => solid(circ(x, y, 12), { w: WT.part }) + line([[x - 12, y], [x + 12, y]], { w: WT.small });
    const shroom = (x, y, q, lean) => { const T = (u, v) => [x + u * q - v * q * lean, y + v * q]; const M = a => a.map(p => T(...p));
      return solid(M(smooth([[-32, 0], [-25, -60], [-24, -100], [24, -100], [25, -60], [32, 0]])).concat([T(-32, 0)]), { w: WT.bold }) + solid(M(smooth([[-78, -92], [-58, -142], [0, -172], [58, -142], [78, -92], [0, -80], [-78, -92]])), { w: WT.edge }) + [[-40, -112], [-14, -112], [12, -112], [38, -112], [-27, -136], [0, -136], [27, -136]].map(([u, v]) => line(M(earc(u, v, 13, 11, 0, 180, 10)), { w: WT.small })).join("") + win(...T(0, -58)); };
    s += shroom(180, 582, 1.15, 0.1) + shroom(330, 574, 1.55, 0.16);
    s += line(smooth([[372, 300], [350, 280], [372, 254], [346, 226]]), { w: WT.part });
    // someone forgot the washing: a line to nothing yet
    s += line([[700, 572], [694, 400]], { w: WT.bold, soft: false }) + line(smooth([[440, 450], [560, 462], [694, 410]]), { w: WT.part });
    s += solid(smooth([[520, 460], [516, 520], [548, 526], [552, 462]]).concat([[520, 460]]), { w: WT.part });
    // wet ground, footprints behind
    s += line(smooth([[55, 950], [180, 962], [330, 940], [480, 900], [640, 912], [798, 890]]), { w: WT.bold });
    for (const [x, y, r] of [[120, 990, 40], [660, 950, 46]]) s += line(earc(x, y, r, r * .3, 20, 330), { w: WT.part });
    return s;
  }
};
