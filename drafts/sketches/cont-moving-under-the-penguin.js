/* Under the Penguin (rough sketch). Antarctica was once warm and green. A fern leaf and a skull are in the rock under the ice: draw what else is buried there. */
module.exports = {
  rc: { cat: "K", type: 213, level: 2, title: "Under the Penguin", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, circ, earc, dot, dotted, text, WT, INK, PREV } = k;
    let s = "";
    const penguin = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid(ribbon([[x + d * r * .75, y - r * .1], [x + d * r * 1.15, y + r * .45], [x + d * r * 1.25, y + r * .95]], [r * .22, r * .2, r * .04]), { w: WT.bold });
      for (const d of [-1, 1]) g += solid([[x + d * r * .15, y + r * 1.2], [x + d * r * .75, y + r * 1.42], [x + d * r * .5, y + r * 1.32], [x + d * r * .45, y + r * 1.48], [x + d * r * .1, y + r * 1.38]], { w: WT.part });
      g += solid(k.smooth([[x, y - r * 1.25], [x + r * .65, y - r * .9], [x + r * .9, y + r * .5], [x + r * .55, y + r * 1.22], [x - r * .55, y + r * 1.22], [x - r * .9, y + r * .5], [x - r * .65, y - r * .9], [x, y - r * 1.25]]), { w: WT.edge });
      g += line(k.smooth([[x, y - r * .65], [x + r * .4, y - r * .85], [x + r * .48, y - r * .3], [x + r * .66, y + r * .55], [x + r * .35, y + r * 1.05], [x - r * .35, y + r * 1.05], [x - r * .66, y + r * .55], [x - r * .48, y - r * .3], [x - r * .4, y - r * .85], [x, y - r * .65]]), { w: WT.part });
      for (const d of [-1, 1]) g += dot(x + d * r * .25, y - r * .55, r * .09, INK);
      g += solid([[x - r * .2, y - r * .34], [x + r * .2, y - r * .34], [x, y - r * .02]], { w: WT.bold }); return g; };
    const sm = k.smooth;
    s += penguin(400, 325, 92);
    s += solid(sm([[50, 480], [170, 455], [300, 465], [420, 458], [560, 475], [680, 448], [800, 468]]).concat([[800, 1015], [50, 1015]]), { w: WT.edge, soft: false });
    s += line([[50, 545], [200, 560], [380, 535], [560, 562], [800, 540]], { w: WT.bold }) + line([[50, 740], [190, 715], [400, 745], [620, 718], [800, 738]], { w: WT.bold }) + line([[50, 890], [230, 910], [430, 880], [640, 905], [800, 885]], { w: WT.bold });
    for (const x of [90, 190, 330, 500, 640, 740]) s += line([[x, 468], [x + 8, 495], [x + 20, 468]], { w: WT.part });
    // fern leaf, pressed in the stone
    s += line([[95, 715], [150, 665], [230, 625], [300, 605]], { w: WT.bold });
    for (const [x, y, z] of [[125, 688, 1], [163, 658, .95], [202, 639, .85], [242, 622, .7], [278, 610, .5]]) for (const d of [-1, 1]) s += solid(ribbon([[x, y], [x + 8 * z + d * 14 * z, y + d * 34 * z], [x + 24 * z + d * 18 * z, y + d * 52 * z]], [3, 13 * z, 2]), { w: WT.part });
    // the skull of Lystrosaurus: blunt face, beak, two tusks
    s += solid(sm([[505, 800], [560, 770], [640, 775], [695, 810], [700, 850], [660, 858], [600, 850], [545, 862], [505, 840], [505, 800]]), { w: WT.edge });
    s += solid(circ(578, 807, 22), { w: WT.bold }) + dot(578, 807, 6, INK);
    for (const x of [522, 548]) s += solid([[x, 852], [x + 20, 850], [x + 4, 895]], { w: WT.part });
    s += line([[505, 828], [530, 842], [560, 846]], { w: WT.part });
    return s;
  }
};
