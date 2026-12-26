/* The Thunder Engine (rough). A storm cloud cut open: a bucket wheel lifts drops up and ice comes tumbling down. The child draws the crew and finishes the bolt. */
module.exports = {
  rc: { cat: "K", type: 252, level: 2, title: 'The Thunder Engine', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    // the thunderhead: a tower with a flat anvil
    s += solid(puff([[60, 270], [180, 238], [320, 222], [470, 222], [620, 238], [790, 265], [640, 325], [610, 400], [680, 480], [650, 580], [720, 660], [650, 735], [520, 720], [420, 750], [310, 720], [190, 735], [130, 650], [190, 560], [150, 470], [220, 390], [210, 325]], 0.16, [5, 20]), { w: WT.edge });
    // two wheels and the belt of buckets
    s += line([[318, 380], [308, 640]], { w: WT.bold, soft: false }) + line([[482, 380], [492, 640]], { w: WT.bold, soft: false });
    s += solid(gearPts(400, 375, 82, 12), { w: WT.bold }) + solid(circ(400, 375, 20, 24), { w: WT.part });
    s += solid(gearPts(400, 640, 92, 14), { w: WT.bold }) + solid(circ(400, 640, 22, 24), { w: WT.part });
    const bucket = (x, y) => solid([[x - 26, y], [x + 26, y], [x + 18, y + 34], [x - 18, y + 34]], { w: WT.bold, close: true, soft: false });
    const drop = (x, y) => solid(smooth([[x, y - 22], [x + 12, y], [x, y + 10], [x - 12, y], [x, y - 22]]), { w: WT.part });
    [440, 520].forEach(y => { s += bucket(312, y) + drop(312, y - 8); });
    s += bucket(488, 470) + bucket(488, 550);
    [[560, 420], [590, 505], [555, 590]].forEach(([x, y]) => s += solid(circ(x, y, 17, 6), { w: WT.part, soft: false }) + line([[x, y - 26], [x, y - 44]], { w: WT.small }));
    s += line(smooth([[250, 560], [232, 480], [252, 420]]), { w: WT.part }) + line([[238, 436], [253, 418], [262, 442]], { w: WT.part, soft: false });
    // the bolt: started, then dots to the weathercock
    s += solid([[370, 748], [440, 748], [412, 800], [450, 800], [385, 872], [398, 820], [355, 820]], { w: WT.bold, close: true, soft: false });
    s += dotted([[385, 872], [420, 885], [396, 918]], 14, 2.6);
    s += solid([[330, 1018], [372, 960], [420, 960], [462, 1018]], { w: WT.bold, soft: false }) + line([[396, 960], [396, 925]], { w: WT.bold, soft: false }) + solid(circ(396, 920, 8, 12), { w: WT.part });
    s += line([[52, 1018], [798, 1018]], { w: WT.bold, soft: false });
    return s;
  }
};
