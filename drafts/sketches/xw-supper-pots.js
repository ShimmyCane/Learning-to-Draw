// Supper on the Road (rough).
module.exports = {
  rc: { cat: "K", type: 297, level: 1, title: "Supper on the Road", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const pot = (x, y, w, h) => solid(smooth([[x - w * .7, y - h], [x - w, y - h * .45], [x - w * .6, y], [x + w * .6, y], [x + w, y - h * .45], [x + w * .7, y - h]]).concat([[x - w * .7, y - h]]), { w: WT.edge }) + solid(smooth([[x - w * .85, y - h], [x - w * .5, y - h - 22], [x + w * .5, y - h - 22], [x + w * .85, y - h], [x - w * .85, y - h]]), { w: WT.bold }) + solid(circ(x, y - h - 30, 10), { w: WT.bold });
    // the road, up to a far big bowl
    s += dotted(smooth([[260, 930], [520, 880], [640, 760], [380, 660], [210, 560], [330, 450], [560, 400], [600, 300]]), 22, 2.6);
    s += solid(smooth([[520, 258], [540, 310], [600, 326], [670, 310], [690, 258]]).concat([[520, 258]]), { w: WT.bold }) + line(earc(605, 258, 85, 16, 0, 360, 40), { w: WT.bold });
    // pots waiting, plain, to decorate
    s += pot(620, 990, 120, 150) + pot(610, 620, 74, 96) + pot(190, 430, 58, 74);
    // Dot, with a pot on her back
    s += solid(smooth([[110, 860], [130, 790], [200, 764], [280, 786], [310, 850], [282, 912], [200, 930], [130, 910], [110, 860]]), { w: WT.edge });
    s += solid(smooth([[110, 858], [72, 830], [70, 868], [112, 890]]), { w: WT.bold });
    s += solid(circ(292, 752, 48), { w: WT.edge }) + solid([[336, 744], [372, 756], [336, 770]], { w: WT.bold, soft: false }) + dot(304, 742, 7, INK);
    s += line(smooth([[290, 704], [296, 664], [322, 650], [340, 666]]), { w: WT.bold }) + solid(circ(344, 674, 13), { w: WT.bold });
    s += line(smooth([[140, 850], [190, 830], [240, 852], [250, 880]]), { w: WT.part });
    s += pot(190, 764, 42, 52);
    for (const x of [170, 230]) s += line([[x, 928], [x - 4, 972], [x + 22, 974]], { w: WT.bold, soft: false });
    // a chick behind
    s += solid(circ(100, 976, 28), { w: WT.bold }) + solid(circ(122, 944, 19), { w: WT.bold }) + dot(128, 940, 3.5, INK) + solid([[139, 942], [154, 948], [138, 954]], { w: WT.part, soft: false });
    return s;
  }
};
