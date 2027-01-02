// Take Care of the Land (rough).
module.exports = {
  rc: { cat: "K", type: 305, level: 1, title: "Take Care of the Land", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the land itself, resting its chin
    s += solid(smooth([[60, 990], [80, 820], [150, 670], [280, 580], [430, 550], [590, 586], [710, 690], [770, 840], [790, 990]]).concat([[60, 990]]), { w: WT.edge });
    s += line(earc(300, 760, 58, 30, 10, 170), { w: WT.edge }) + line(earc(560, 760, 58, 30, 10, 170), { w: WT.edge });
    for (const x of [300, 560]) for (const d of [-34, 0, 34]) s += line([[x + d, 788 - Math.abs(d) * .2], [x + d * 1.15, 806 - Math.abs(d) * .2]], { w: WT.part });
    s += line(smooth([[400, 790], [386, 850], [430, 872], [474, 850], [460, 790]]), { w: WT.edge });
    s += line(smooth([[340, 920], [430, 944], [520, 920]]), { w: WT.edge });
    // its hair: a few things planted
    const flower = (x, y) => { let g = line([[x, y], [x, y - 44]], { w: WT.bold }); for (let i = 0; i < 5; i++) { const a = i * 72 * Math.PI / 180; g += solid(circ(x + 15 * Math.cos(a), y - 54 + 15 * Math.sin(a), 10), { w: WT.part }); } return g + solid(circ(x, y - 54, 8), { w: WT.bold }); };
    s += flower(210, 618) + flower(262, 590);
    s += line([[356, 564], [356, 540]], { w: WT.bold }) + solid(circ(356, 510, 34), { w: WT.bold });
    for (const [x, y] of [[450, 550], [520, 560], [600, 592], [660, 640]]) s += dotted([[x, y - 4], [x, y - 44]], 12, 2.2);
    // a rabbit with a watering can
    s += solid(smooth([[100, 500], [86, 440], [110, 400], [160, 410], [176, 500]]).concat([[100, 500]]), { w: WT.edge }) + solid(circ(132, 366, 40), { w: WT.edge });
    s += solid(ribbon([[118, 340], [96, 280], [104, 236]], [15, 15, 6]), { w: WT.bold }) + solid(ribbon([[150, 338], [170, 280], [196, 246]], [15, 15, 6]), { w: WT.bold }) + dot(146, 360, 5, INK) + dot(170, 380, 4, INK);
    s += solid([[190, 420], [262, 420], [252, 492], [200, 492]], { w: WT.edge, soft: false }) + line(smooth([[196, 420], [226, 384], [256, 420]]), { w: WT.bold }) + solid([[258, 440], [320, 400], [332, 416], [254, 466]], { w: WT.bold, soft: false });
    for (const [x, y] of [[334, 432], [350, 458], [326, 470], [362, 486]]) s += line([[x, y], [x + 6, y + 16]], { w: WT.bold });
    s += solid(ribbon([[150, 440], [180, 452], [206, 440]], [15, 13, 10]), { w: WT.bold });
    s += line([[55, 990], [798, 990]], { w: WT.part, soft: false });
    return s;
  }
};
