/* The Mountain Machine (rough). A llama turns a gear between two racks; the pushers squeeze the land. The child draws the mountain. */
module.exports = {
  rc: { cat: "K", type: 221, level: 2, title: "The Mountain Machine", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, dotted, dot, WT } = k;
    let s = "";
    // land: three layers just starting to fold
    const wave = y => smooth([[112, y], [210, y], [290, y - 8], [355, y + 6], [425, y - 46], [500, y + 6], [560, y - 8], [640, y], [738, y]], 8);
    [[560, 660]].forEach(() => {});
    s += solid(wave(580).concat([[738, 690], [112, 690]]), { w: WT.edge, soft: false });
    s += line(wave(617), { w: WT.part }) + line(wave(653), { w: WT.part });
    // where the peak might go
    s += dotted(smooth([[300, 540], [368, 470], [425, 390]]), 22, 2.4) + dotted(smooth([[550, 540], [482, 470], [444, 414]]), 22, 2.4);
    // racks
    const rack = (x0, x1, y, dir) => {
      let p = [[x0, y], [x1, y]], o = solid([[x0, y - 14], [x1, y - 14], [x1, y + 14], [x0, y + 14]], { w: WT.bold, soft: false });
      for (let x = 310; x < 550; x += 30) if (x > x0 && x + 20 < x1) o += solid([[x, y + dir * 14], [x + 6, y + dir * 32], [x + 16, y + dir * 32], [x + 22, y + dir * 14]], { w: WT.part, soft: false });
      return o;
    };
    // pushers: left one rides the top rack, right one rides the bottom rack
    s += rack(72, 590, 748, 1);
    s += rack(260, 778, 968, -1);
    s += solid([[62, 560], [112, 560], [112, 762], [62, 762]], { w: WT.edge, soft: false });
    s += solid([[738, 560], [788, 560], [788, 982], [738, 982]], { w: WT.edge, soft: false });
    // big gear
    s += solid(gearPts(440, 858, 76, 12), { w: WT.edge, soft: false });
    s += solid(circ(440, 858, 46, 40), { w: WT.part }) + solid(circ(440, 858, 12, 20), { w: WT.bold });
    // llama, standing, one leg on the crank
    [[118, 900], [148, 900], [196, 900], [224, 900]].forEach(([x, y]) => s += solid([[x, y - 10], [x + 18, y - 10], [x + 18, 938], [x, 938]], { w: WT.part, soft: false }));
    s += solid(smooth([[108, 872], [90, 862], [92, 892], [110, 888], [108, 872]]), { w: WT.part });
    s += solid(smooth([[106, 885], [120, 855], [160, 862], [200, 852], [244, 866], [250, 898], [215, 915], [160, 908], [122, 915], [106, 885]]), { w: WT.bold });
    s += solid(smooth([[212, 868], [222, 830], [224, 800], [252, 800], [250, 840], [248, 872]]), { w: WT.bold });
    s += solid(smooth([[222, 795], [214, 760], [224, 748], [238, 788]]), { w: WT.part }) + solid(smooth([[240, 788], [250, 750], [262, 758], [256, 796]]), { w: WT.part });
    s += solid(smooth([[218, 808], [228, 786], [256, 786], [286, 808], [284, 828], [254, 832], [226, 830], [218, 808]]), { w: WT.bold });
    s += dot(248, 804, 5, k.INK) + line([[264, 820], [280, 816]], { w: WT.small });
    // crank: a rod from the gear's pin to the llama's hoof
    s += solid(ribbon([[264, 884], [340, 884], [404, 838]], [8, 8, 8]), { w: WT.part });
    s += solid(circ(404, 838, 13, 20), { w: WT.bold });
    s += solid(ribbon([[232, 876], [248, 888], [266, 885]], [11, 9, 9]), { w: WT.part }) + solid(circ(266, 884, 10, 16), { w: WT.bold });
    return s;
  }
};
