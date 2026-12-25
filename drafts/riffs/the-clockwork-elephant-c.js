module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Parade From the Balcony", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // looking straight down on the elephant: decorate the cloth, matching the finished side
    s += solid(ribbon([[425,900],[440,960],[420,1010]], [9,7,5]), { w: WT.bold });
    [[235,500],[615,500],[235,840],[615,840]].forEach(([x,y]) => s += solid(earc(x, y, 55, 65, 0, 360, 30), { w: WT.bold }));
    s += solid(earc(425, 670, 215, 250, 0, 360, 70), { w: WT.edge });
    const ear = d => smooth([[425+d*80,330],[425+d*230,280],[425+d*350,370],[425+d*310,500],[425+d*190,510],[425+d*80,430],[425+d*80,330]]);
    s += solid(ear(-1), { w: WT.edge }) + solid(ear(1), { w: WT.edge });
    s += solid(ribbon([[425,330],[425,270],[450,225],[510,215],[545,250]], [44,32,24,18,13]), { w: WT.edge });
    s += solid(ribbon([[365,310],[335,250],[355,205]], [15,10,3]), { w: WT.bold }) + solid(ribbon([[485,310],[520,285],[575,290]], [15,10,3]), { w: WT.bold });
    s += solid(earc(425, 385, 115, 105, 0, 360, 50), { w: WT.edge });
    s += dot(365, 355, 10, INK) + dot(485, 355, 10, INK);
    // the great cloth
    s += solid([[215,500],[635,500],[660,850],[190,850]], hard(WT.edge));
    s += line([[245,530],[605,530],[627,820],[223,820]], { w: WT.part, close: true, soft: false });
    for (let x = 200; x <= 645; x += 37) s += line([[x,850],[x,885]], hard(WT.part)) + solid(circ(x, 894, 10, 14), { w: WT.small });
    s += line([[425,530],[425,820]], { w: WT.part, c: PREV, dash: "10 10", soft: false });
    // left half decorated
    s += solid(gearPts(330, 675, 65, 10), { w: WT.bold }) + solid(heartPts(330, 675, 22), { w: WT.part });
    [[272,570],[385,570],[272,780],[385,780]].forEach(([x,y]) => s += solid(starPts(x, y, 24, 11), hard(WT.part)));
    s += line([[250,620],[290,605],[330,620],[370,605],[410,620]], hard(WT.part)) + line([[250,735],[290,750],[330,735],[370,750],[410,735]], hard(WT.part));
    return s;
  }
};
