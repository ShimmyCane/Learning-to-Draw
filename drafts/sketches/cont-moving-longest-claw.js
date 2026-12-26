/* The Claw That Never Stopped (rough sketch). The lands part as slowly as a claw grows. The lion never trimmed his: curl it on, all the way to the llama. */
module.exports = {
  rc: { cat: "K", type: 215, level: 1, title: "The Claw That Never Stopped", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, circ, earc, dot, dotted, text, WT, INK, PREV } = k;
    let s = "";
    const lion = (x, y, r) => { let g = ""; const m = [];
      for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, q = i % 2 ? 1.32 : 1.06; m.push([x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]); }
      g += solid(m, { w: WT.bold });
      for (const d of [-1, 1]) g += solid(circ(x + d * r * .62, y - r * .62, r * .25), { w: WT.part });
      g += solid(earc(x, y + r * .06, r * .74, r * .8, 0, 360, 30), { w: WT.bold });
      for (const d of [-1, 1]) g += dot(x + d * r * .3, y - r * .18, r * .09, INK);
      g += solid([[x - r * .17, y + r * .12], [x + r * .17, y + r * .12], [x, y + r * .32]], { w: WT.part });
      g += line([[x - r * .32, y + r * .5], [x - r * .14, y + r * .58], [x, y + r * .32], [x + r * .14, y + r * .58], [x + r * .32, y + r * .5]], { w: WT.part });
      return g; };
    const llama = (x, y, r) => { let g = "";
      g += solid(ribbon([[x, y + r * 2.1], [x - r * .15, y + r * 1.1], [x, y]], [r * .72, r * .52, r * .48]), { w: WT.bold });
      for (const d of [-1, 1]) g += solid(ribbon([[x + d * r * .4, y - r * .4], [x + d * r * .66, y - r * 1.05], [x + d * r * .5, y - r * 1.55]], [r * .2, r * .17, r * .03]), { w: WT.bold });
      g += solid(earc(x, y, r * .66, r * .74, 0, 360, 30), { w: WT.bold });
      g += solid(earc(x, y + r * .4, r * .42, r * .32, 0, 360, 24), { w: WT.part });
      for (const d of [-1, 1]) g += line(earc(x + d * r * .27, y - r * .15, r * .16, r * .11, 180, 360, 10), { w: WT.bold });
      g += line([[x - r * .14, y + r * .28], [x, y + r * .38], [x + r * .14, y + r * .28]], { w: WT.part }) + line([[x, y + r * .38], [x, y + r * .52]], { w: WT.part });
      return g; };
    const sm = k.smooth;
    s += solid(sm([[800, 190 + 200], [690, 405], [640, 470], [690, 540], [650, 610], [700, 700], [800, 720]]), { w: WT.edge });
    s += solid(sm([[50, 560], [170, 575], [245, 640], [200, 720], [270, 800], [210, 900], [50, 925]]), { w: WT.edge });
    // lion on the left shore
    s += solid(k.smooth([[95, 780], [100, 580], [180, 540], [245, 620], [235, 780], [95, 780]]), { w: WT.bold });
    s += lion(180, 470, 88);
    s += solid(ribbon([[185, 610], [240, 670], [295, 660]], [34, 30, 30]), { w: WT.edge });
    s += solid(earc(312, 658, 44, 36, 0, 360, 30), { w: WT.edge });
    for (const d of [-16, 6]) s += line([[328, 658 + d], [354, 660 + d]], { w: WT.part });
    // the claw: it sets off, loops once, and stops
    s += solid(ribbon([[345, 645], [410, 590], [470, 610], [475, 685], [420, 710], [385, 660], [420, 590], [485, 550], [540, 555]], [15, 14, 13, 12, 11, 10, 9, 8, 5]), { w: WT.edge });
    s += dotted([[556, 558], [590, 575], [610, 600]], 22, 2.8);
    s += llama(715, 440, 55);
    for (const [x, y] of [[380, 300], [520, 380], [360, 830], [520, 920], [690, 860], [420, 980]]) s += line([[x - 40, y], [x - 20, y - 12], [x, y], [x + 20, y - 12], [x + 40, y]], { w: WT.part });
    return s;
  }
};
