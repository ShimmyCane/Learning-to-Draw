module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Bounce", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // the way down: tower, drum, bed, see-saw, pond
    s += dotted(smooth([[175, 300], [300, 250], [390, 470], [470, 330], [610, 610], [520, 470], [330, 735], [420, 640], [560, 860], [640, 720], [690, 940]], 14), 24, 2.4);
    // the tower it starts from
    s += solid([[60, 420], [200, 420], [215, 1000], [50, 1000]], { w: WT.edge, soft: false });
    for (const x of [60, 115, 170]) s += solid([[x, 420], [x, 385], [x + 30, 385], [x + 30, 420]], { w: WT.bold, soft: false });
    s += solid([[105, 620], [105, 575], [130, 550], [155, 575], [155, 620]], { w: WT.part });
    const golem = (cx, cy, rx, ry, tilt) => {
      const rot = p => p.map(([x, y]) => { const a = tilt * Math.PI / 180; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; });
      let o = solid(rot(earc(0, 0, rx, ry, 0, 360, 48)), { w: WT.edge });
      for (const d of [-1, 1]) o += solid(ribbon(rot([[d * rx * 0.85, 0], [d * (rx + 30), ry * 0.15]]), [14, 18]), { w: WT.bold });
      for (const d of [-1, 1]) { const [p] = rot([[d * rx * 0.3, -ry * 0.2]]); o += dot(p[0], p[1], 7, INK); }
      return o + line(rot([[-rx * 0.25, ry * 0.2], [0, ry * 0.36], [rx * 0.25, ry * 0.2]]), { w: WT.part });
    };
    s += golem(145, 335, 58, 52, 0);
    // drum with the first landing: very flat
    s += solid([[320, 505], [325, 590], [390, 615], [455, 590], [460, 505]], { w: WT.edge });
    s += solid(earc(390, 505, 70, 22, 0, 360, 36), { w: WT.bold });
    s += line([[325, 520], [350, 595], [380, 530], [410, 610], [435, 525], [455, 580]], { w: WT.small, soft: false });
    s += golem(390, 470, 88, 40, 0);
    // stretched, leaving the drum
    s += golem(490, 340, 40, 72, 30);
    // bed
    s += solid([[540, 630], [760, 630], [760, 685], [540, 685]], { w: WT.edge, soft: false });
    s += line([[540, 640], [540, 570]], { w: WT.edge, soft: false }) + line([[760, 640], [760, 590]], { w: WT.edge, soft: false });
    s += line([[555, 685], [555, 720]], { w: WT.bold, soft: false }) + line([[745, 685], [745, 720]], { w: WT.bold, soft: false });
    // see-saw
    s += solid([[255, 760], [420, 810], [415, 828], [250, 778]], { w: WT.bold, soft: false });
    s += solid([[335, 794], [300, 850], [370, 850]], { w: WT.bold, soft: false });
    // pond
    s += line(earc(670, 960, 120, 36, 0, 360, 40), { w: WT.bold }) + line(earc(670, 962, 70, 18, 20, 160, 16), { w: WT.small });
    s += line([[215, 1000], [380, 992], [545, 990]], { w: WT.part });
    return s;
  }
};
