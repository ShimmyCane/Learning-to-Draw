module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Bear at the Barber", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // a giant bear face in a barber's cape; hair started on one side, the other side is bare
    const loops = (cx, cy, r, n) => { const p = []; for (let i = 0; i <= n * 12; i++) { const t = i / 12 * Math.PI * 2; p.push([cx + i * 0.55 * 1 * 0 + r * Math.cos(t), cy + r * Math.sin(t)]); } return p; };
    s += solid([[230,780],[620,780],[780,1018],[70,1018]], hard(WT.edge));
    [200,330,520,650].forEach((x,i) => s += line([[425 + (x-425)*0.55, 800], [x, 1015]], hard(WT.part)));
    s += solid(circ(245, 420, 80, 48), { w: WT.edge }) + solid(circ(245, 420, 42, 36), { w: WT.part });
    s += solid(circ(605, 420, 80, 48), { w: WT.edge }) + solid(circ(605, 420, 42, 36), { w: WT.part });
    s += solid(earc(425, 600, 230, 215, 0, 360, 70), { w: WT.edge });
    s += solid(circ(345, 550, 30, 30), { w: WT.part }) + dot(352, 545, 14, INK) + solid(circ(505, 550, 30, 30), { w: WT.part }) + dot(498, 545, 14, INK);
    s += solid(earc(425, 690, 105, 80, 0, 360, 40), { w: WT.bold });
    s += solid(earc(425, 655, 40, 25, 0, 360, 24), { w: WT.bold }) + dot(425, 655, 16, INK);
    s += line([[425,680],[425,710]], hard(WT.part)) + line(earc(425, 705, 45, 28, 20, 160, 16), { w: WT.bold });
    // curly hair on the left half of the crown: fat loose curls, then tight ones
    const curl = (cx, cy, R) => { const p = []; for (let i = 0; i <= 60; i++) { const a = i / 60 * Math.PI * 5, r = R * (1 - i / 80); p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return line(p, { w: WT.small }); };
    [[410,350,48],[345,335,42],[375,285,40],[310,290,32],[420,265,34],[355,238,28],[300,370,28],[410,210,20]].forEach(c => s += curl(...c));
    s += line(earc(425, 420, 130, 170, 270, 345, 20), { w: WT.part, c: PREV, dash: "10 10" });
    // comb
    s += solid([[650,230],[780,260],[772,292],[642,262]], hard(WT.bold));
    for (let i = 0; i < 8; i++) s += line([[652 + i*16, 265 + i*3.7], [645 + i*16, 310 + i*3.7]], hard(WT.part));
    return s;
  }
};
