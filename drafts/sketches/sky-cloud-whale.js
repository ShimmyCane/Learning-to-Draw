/* The Cloud Whale (rough). A cloud as big as the country is also a whale. The child draws who lives on its back and what else floats by. */
module.exports = {
  rc: { cat: "K", type: 250, level: 1, title: 'The Cloud Whale', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    // tail, then the body: scalloped all round, so it is cloud and whale at once
    s += solid(puff([[660, 450], [700, 380], [665, 300], [730, 322], [782, 268], [778, 350], [748, 398], [722, 480], [670, 520]], 0.22), { w: WT.edge });
    s += solid(puff([[80, 500], [92, 408], [160, 340], [260, 300], [370, 292], [480, 312], [580, 362], [690, 440], [700, 505], [610, 570], [500, 610], [370, 632], [240, 624], [140, 582]], 0.2), { w: WT.edge });
    s += line(smooth([[88, 512], [190, 520], [290, 505], [330, 482]]), { w: WT.bold });
    s += line(earc(262, 440, 26, 17, 15, 165, 12), { w: WT.bold });
    [[150, 560, 260, 545], [185, 590, 330, 575], [290, 608, 420, 592]].forEach(([a, b, c, d]) => s += line(smooth([[a, b], [(a + c) / 2, (b + d) / 2 + 6], [c, d]]), { w: WT.part }));
    s += solid(puff([[400, 505], [470, 490], [540, 545], [495, 580], [430, 560]], 0.2), { w: WT.bold });
    // one house on its back, and a flag
    s += solid([[392, 300], [392, 240], [462, 242], [462, 308]], { w: WT.part, soft: false }) + solid([[382, 244], [427, 200], [472, 246]], { w: WT.part, soft: false, close: true });
    s += line([[415, 301], [415, 265], [437, 265], [437, 303]], { w: WT.part, soft: false });
    s += line([[530, 335], [530, 250]], { w: WT.part, soft: false }) + solid([[530, 250], [576, 264], [530, 280]], { w: WT.part, soft: false });
    // it is raining under the belly
    [[210, 660], [265, 675], [320, 668], [375, 685], [430, 665], [485, 660], [240, 725], [350, 740], [460, 720]].forEach(([x, y]) => s += line([[x, y], [x - 10, y + 34]], { w: WT.part }));
    // the hill, and someone looking up
    s += line(smooth([[52, 960], [200, 900], [370, 880], [520, 915], [650, 965], [798, 975]]), { w: WT.edge });
    s += solid(ribbon([[540, 895], [615, 915], [690, 945]], [30, 27, 17]), { w: WT.edge });
    s += solid(ribbon([[682, 940], [722, 955], [752, 952]], [13, 12, 11]), { w: WT.bold });
    s += solid(circ(505, 878, 40, 40), { w: WT.edge }) + dot(490, 866, 4.5, INK) + dot(516, 863, 4.5, INK) + solid(circ(505, 892, 9, 16), { w: WT.part });
    s += solid(ribbon([[555, 900], [575, 855], [590, 820]], [11, 9, 7]), { w: WT.bold }) + solid(circ(593, 810, 11, 16), { w: WT.bold });
    // a start for the next cloud beast
    s += dotted(smooth([[640, 750], [672, 705], [720, 712], [735, 745], [778, 760], [760, 800], [700, 795], [650, 790], [640, 750]], 10), 15, 2.4);
    return s;
  }
};
