// Make a Land (rough).
module.exports = {
  rc: { cat: "K", type: 307, level: 2, title: "Make a Land", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    s += solid(smooth([[100, 300], [250, 232], [420, 270], [600, 226], [740, 320], [722, 470], [780, 620], [690, 760], [520, 740], [380, 810], [200, 766], [90, 650], [128, 500], [76, 390], [100, 300]]), { w: WT.edge });
    // a lake, a wood, two mountains
    s += solid(smooth([[200, 600], [250, 560], [330, 576], [350, 636], [290, 672], [214, 656], [200, 600]]), { w: WT.bold });
    for (const [x, y] of [[250, 612], [282, 640]]) s += line(smooth([[x - 22, y], [x - 8, y - 8], [x + 8, y], [x + 22, y - 6]]), { w: WT.small });
    const tree = (x, y) => line([[x, y], [x, y - 20]], { w: WT.bold }) + solid([[x - 24, y - 18], [x, y - 66], [x + 24, y - 18]], { w: WT.bold, soft: false });
    s += tree(560, 380) + tree(610, 402) + tree(648, 366);
    s += solid([[230, 400], [296, 300], [362, 400]], { w: WT.edge, soft: false }) + solid([[320, 400], [376, 322], [434, 400]], { w: WT.bold, soft: false });
    s += line([[274, 334], [290, 346], [298, 332], [310, 348], [318, 334]], { w: WT.part, soft: false });
    // room for homes
    for (const [x, y] of [[470, 560], [610, 640], [420, 720]]) s += dotted(circ(x, y, 44), 15, 2.2);
    // a blank flag, and what they believe
    s += line([[110, 1010], [110, 830]], { w: WT.edge }) + solid([[110, 832], [262, 838], [236, 878], [262, 920], [110, 924]], { w: WT.edge, soft: false });
    s += solid([[310, 840], [780, 840], [780, 1012], [310, 1012]], { w: WT.bold, soft: false });
    s += text(332, 876, "Here we believe", { size: 24 });
    for (const y of [932, 980]) s += line([[332, y], [758, y]], { w: WT.part, soft: false });
    return s;
  }
};
