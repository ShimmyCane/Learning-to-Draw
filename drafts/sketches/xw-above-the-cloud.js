// What Is in the Cloud of War? (rough). Only the tops stick out. The child draws everything hidden below.
module.exports = {
  rc: { cat: "K", type: 287, level: 1, title: "What Is in the Cloud of War?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // tops first; the cloud covers their feet
    s += solid(smooth([[470, 560], [476, 470], [446, 400], [458, 330], [500, 400], [520, 470], [540, 560]]), { w: WT.edge }) + line(smooth([[494, 520], [490, 450], [470, 380]]), { w: WT.part });
    s += solid(smooth([[560, 560], [570, 470], [612, 410], [626, 340], [584, 380], [548, 440], [530, 520]]).concat([[560, 560]]), { w: WT.edge }) + line(smooth([[556, 510], [566, 450], [604, 390]]), { w: WT.part });
    s += line([[355, 560], [355, 360]], { w: WT.edge, soft: false }) + solid(smooth([[355, 364], [390, 352], [420, 372], [440, 362], [436, 408], [410, 416], [386, 400], [355, 412]]), { w: WT.bold });
    for (const [x, h] of [[650, 50], [692, 74], [736, 58], [774, 36]]) s += solid(smooth([[x - 26, 560], [x - 12, 530 - h], [x + 6, 498 - h], [x + 16, 530 - h], [x + 24, 560]]), { w: WT.bold });
    // the watchtower
    s += solid([[108, 640], [116, 400], [224, 400], [232, 640]], { w: WT.edge, soft: false });
    s += solid([[92, 400], [92, 352], [116, 352], [116, 368], [142, 368], [142, 352], [198, 352], [198, 368], [224, 368], [224, 352], [248, 352], [248, 400]], { w: WT.edge, soft: false });
    for (const [x, y] of [[130, 440], [180, 470], [138, 500]]) s += line([[x, y], [x + 36, y], [x + 36, y + 16], [x, y + 16]], { w: WT.small, close: true, soft: false });
    // the fox on watch, with a spyglass
    s += solid([[134, 262], [130, 208], [166, 240]], { w: WT.edge, soft: false }) + solid([[178, 240], [212, 208], [210, 262]], { w: WT.edge, soft: false });
    s += solid(smooth([[122, 352], [126, 330], [170, 318], [216, 330], [220, 352]]).concat([[122, 352]]), { w: WT.bold });
    s += solid(smooth([[122, 272], [140, 242], [172, 234], [204, 242], [222, 272], [204, 304], [172, 330], [140, 304], [122, 272]]), { w: WT.edge });
    s += line(smooth([[122, 274], [148, 280], [166, 306], [172, 328]]), { w: WT.part }) + line(smooth([[222, 274], [196, 280], [178, 306], [172, 328]]), { w: WT.part }) + dot(172, 322, 6, INK) + line(earc(148, 270, 9, 6, 180, 360), { w: WT.bold });
    s += solid([[190, 264], [256, 250], [260, 274], [194, 282]], { w: WT.bold, soft: false }) + solid([[254, 242], [316, 230], [322, 266], [260, 280]], { w: WT.bold, soft: false });
    s += solid(smooth([[214, 290], [222, 274], [240, 276], [242, 294], [226, 302], [214, 290]]), { w: WT.bold });
    // the cloud, wide and empty
    const top = [[54, 600], [70, 556], [116, 546], [150, 572], [184, 530], [244, 526], [282, 560], [322, 520], [384, 522], [412, 556], [452, 510], [520, 506], [552, 546], [596, 512], [660, 516], [690, 552], [738, 530], [784, 552], [796, 600]];
    s += solid(smooth(top, 4).concat(smooth([[796, 600], [780, 640], [798, 700], [776, 760]], 4), smooth([[776, 760], [794, 830], [770, 900], [740, 960], [680, 990], [610, 975], [550, 1004], [480, 985], [410, 1008], [340, 984], [270, 1004], [200, 978], [130, 984], [80, 940], [60, 870], [76, 790], [54, 720], [72, 660], [54, 600]], 4)), { w: WT.edge });
    // three things to begin from
    s += dotted(smooth([[482, 640], [466, 700], [500, 750], [552, 740], [570, 690], [556, 640]]), 16, 2.2);
    s += dotted([[355, 590], [355, 760]], 16, 2.2) + dotted(smooth([[650, 640], [620, 740], [660, 840], [740, 860]]), 16, 2.2);
    return s;
  }
};
