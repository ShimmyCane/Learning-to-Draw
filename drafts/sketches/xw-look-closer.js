// Look Closer (rough). Country, land, doorstep: each circle is a small piece of the last. The child fills the biggest.
module.exports = {
  rc: { cat: "K", type: 286, level: 2, title: "Look Closer", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const ring = (x, y, r, w = WT.edge) => solid(circ(x, y, r), { w });
    const cone = (ax, ay, ar, bx, by, br) => { const d = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax), t = Math.acos((ar - br) / d); return [-t, t].map(u => line([[ax + ar * Math.cos(a + u), ay + ar * Math.sin(a + u)], [bx + br * Math.cos(a + u), by + br * Math.sin(a + u)]], { w: WT.part, soft: false })).join(""); };
    // the biggest circle, then the cones, then the smaller ones on top
    s += cone(655, 395, 30, 380, 745, 262) + ring(380, 745, 262);
    s += cone(200, 335, 20, 620, 350, 150) + ring(620, 350, 150) + ring(165, 345, 108);
    // 1: the country and its lands
    for (const p of [[[62, 320], [110, 340], [150, 300], [170, 238]], [[150, 300], [190, 360], [270, 372]], [[190, 360], [160, 400], [170, 452]], [[110, 340], [120, 390], [160, 400]]]) s += line(smooth(p), { w: WT.part });
    s += line(smooth([[215, 262], [200, 280], [228, 296], [252, 286]]), { w: WT.small });
    s += line(circ(200, 335, 20), { w: WT.edge });
    // 2: one land: a river, a road, a bridge, three mushroom houses
    const house = (x, y, q, w) => solid(smooth([[x - 15 * q, y], [x - 12 * q, y - 30 * q], [x + 12 * q, y - 30 * q], [x + 15 * q, y]]).concat([[x - 15 * q, y]]), { w }) + solid(smooth([[x - 38 * q, y - 26 * q], [x - 26 * q, y - 54 * q], [x, y - 66 * q], [x + 26 * q, y - 54 * q], [x + 38 * q, y - 26 * q], [x, y - 20 * q], [x - 38 * q, y - 26 * q]]), { w });
    s += line(smooth([[540, 224], [570, 280], [530, 340], [560, 400], [540, 476]]), { w: WT.bold }) + line(smooth([[566, 212], [596, 276], [558, 340], [588, 400], [566, 489]]), { w: WT.bold });
    s += line(smooth([[590, 372], [650, 418], [700, 410], [762, 398]]), { w: WT.part }) + line(smooth([[590, 388], [648, 434], [704, 426], [757, 414]]), { w: WT.part });
    s += house(655, 402, 0.62, WT.bold) + house(700, 320, 0.8, WT.part) + house(640, 290, 0.7, WT.part);
    s += line(circ(655, 385, 32), { w: WT.edge });
    // 3: the doorstep, very large: one house half in view, the road, a lot of room
    s += line(smooth([[119, 764], [200, 790], [330, 780], [480, 800], [640, 780]]), { w: WT.bold });
    s += line(smooth([[262, 782], [300, 850], [260, 930], [250, 972]]), { w: WT.part }) + line(smooth([[330, 780], [390, 850], [370, 930], [380, 1006]]), { w: WT.part });
    s += line(smooth([[196, 788], [204, 690], [216, 630]]), { w: WT.edge }) + line(smooth([[350, 781], [340, 690], [330, 628]]), { w: WT.edge });
    s += solid(smooth([[140, 636], [160, 570], [210, 520], [280, 500], [350, 524], [402, 580], [418, 636], [350, 654], [270, 660], [190, 652], [140, 636]]), { w: WT.edge });
    for (const [x, y] of [[215, 600], [255, 600], [295, 600], [335, 600], [235, 566], [275, 566], [315, 566], [255, 534], [295, 534]]) s += line(earc(x, y, 20, 17, 0, 180), { w: WT.small });
    s += solid(smooth([[240, 786], [240, 720], [272, 690], [304, 720], [304, 784]]).concat([[240, 786]]), { w: WT.bold }) + dot(294, 742, 3.5, INK);
    s += solid(smooth([[430, 800], [426, 782], [470, 776], [500, 786], [498, 802]]).concat([[430, 800]]), { w: WT.part });
    return s;
  }
};
