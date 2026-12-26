/* Will It Stand? (rough). A lion cranks a shake table. One triangle tower is done; the child builds beside it. */
module.exports = {
  rc: { cat: "K", type: 224, level: 2, title: "Will It Stand?", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, dotted, dot, INK, WT } = k;
    let s = "";
    const beam = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), u = -dy / L * 6, v = dx / L * 6;
      return solid([[a[0] + u, a[1] + v], [b[0] + u, b[1] + v], [b[0] - u, b[1] - v], [a[0] - u, a[1] - v]], { w: WT.part, soft: false }); };
    const knob = p => solid(circ(p[0], p[1], 13, 18), { w: WT.bold });
    // table on rollers
    s += solid([[58, 830], [540, 830], [540, 862], [58, 862]], { w: WT.edge, soft: false });
    [110, 290, 470].forEach(x => s += solid(circ(x, 888, 26, 30), { w: WT.bold }) + solid(circ(x, 888, 6, 10), { w: WT.small }));
    s += line([[56, 916], [545, 916]], { w: WT.bold, soft: false });
    // the finished tower: triangles
    const a = [80, 824], b = [180, 824], c = [280, 824], d = [130, 700], e = [230, 700], f = [180, 576];
    [[a, c], [a, d], [d, b], [b, e], [e, c], [d, e], [d, f], [f, e]].forEach(([p, q]) => s += beam(p, q));
    [a, b, c, d, e, f].forEach(p => s += knob(p));
    s += line([[180, 564], [180, 500]], { w: WT.part, soft: false }) + solid([[180, 500], [232, 516], [180, 534]], { w: WT.part, soft: false });
    // the start of the next one
    [[350, 824], [430, 824], [510, 824]].forEach(p => s += knob(p));
    s += beam([350, 824], [430, 824]) + dotted([[350, 812], [390, 712], [424, 808]], 18, 2.4);
    // shake marks
    s += line([[52, 778], [66, 790]], { w: WT.part }) + line([[546, 790], [562, 776]], { w: WT.part }) + line([[545, 812], [566, 808]], { w: WT.part });
    // gear and rod to the table
    s += solid(gearPts(620, 930, 52, 10), { w: WT.bold, soft: false }) + solid(circ(620, 930, 10, 14), { w: WT.part });
    s += solid(ribbon([[536, 847], [590, 890], [642, 908]], [9, 9, 9]), { w: WT.part }) + knob([536, 847]) + knob([642, 908]);
    // lion
    s += solid(ribbon([[756, 930], [782, 860], [770, 800]], [9, 8, 7]), { w: WT.part }) + solid(ribbon([[770, 808], [766, 780], [776, 760]], [8, 17, 2]), { w: WT.part });
    s += solid(smooth([[680, 1000], [668, 860], [700, 800], [750, 820], [776, 920], [766, 1000], [680, 1000]]), { w: WT.edge });
    s += solid(earc(695, 1002, 32, 16, 0, 360, 24), { w: WT.bold }) + solid(earc(760, 1002, 30, 16, 0, 360, 24), { w: WT.bold });
    const mane = []; for (let i = 0; i < 14; i++) for (let j = 0; j < 8; j++) { const t = (i + j / 8) / 14 * Math.PI * 2, r = 88 + 16 * Math.sin(j / 8 * Math.PI); mane.push([695 + r * Math.cos(t), 725 + r * Math.sin(t)]); }
    s += solid(mane, { w: WT.bold, soft: false });
    s += solid(circ(650, 670, 20, 20), { w: WT.bold }) + solid(circ(740, 670, 20, 20), { w: WT.bold });
    s += solid(earc(695, 730, 64, 68, 0, 360, 40), { w: WT.edge });
    s += dot(672, 710, 6, INK) + dot(718, 710, 6, INK);
    s += solid([[680, 738], [710, 738], [695, 754]], { w: WT.bold, soft: false });
    s += line([[695, 754], [695, 768]], { w: WT.part, soft: false }) + line([[672, 764], [683, 776], [695, 768], [707, 776], [718, 764]], { w: WT.part });
    s += solid(ribbon([[690, 850], [662, 890], [642, 906]], [20, 14, 14]), { w: WT.bold }) + knob([642, 908]);
    // three ideas: a leaning square, a braced square, a wide base
    const sq = (p) => line(p, { w: WT.bold, close: true, soft: false }) + p.map(q => solid(circ(q[0], q[1], 7, 10), { w: WT.part })).join("");
    s += sq([[360, 320], [430, 320], [405, 250], [335, 250]]);
    s += sq([[510, 320], [580, 320], [580, 250], [510, 250]]) + line([[510, 320], [580, 250]], { w: WT.bold, soft: false });
    s += sq([[650, 320], [780, 320], [715, 222]]) + line([[682, 271], [748, 271], [715, 320], [682, 271]], { w: WT.part, soft: false });
    return s;
  }
};
