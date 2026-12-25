module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Long Evening", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // a whole landscape: a low sun, a knight with its long shadow done, a tower and a tree still waiting
    s += line([[50, 500], [240, 470], [430, 500], [620, 470], [800, 495]], { w: WT.part });
    s += solid(circ(175, 320, 70, 48), { w: WT.edge });
    for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9; s += line([[175 + 90 * Math.cos(a), 320 + 90 * Math.sin(a)], [175 + 115 * Math.cos(a), 320 + 115 * Math.sin(a)]], hard(WT.part)); }
    // tower
    s += solid([[330,590],[330,330],[300,330],[300,260],[340,260],[340,290],[375,290],[375,260],[415,260],[415,290],[450,290],[450,260],[490,260],[490,330],[460,330],[460,590]], hard(WT.edge));
    s += solid([[370,590],[370,530],[395,505],[420,530],[420,590]], hard(WT.bold)) + solid([[380,390],[410,390],[410,440],[380,440]], hard(WT.part));
    // tree
    s += solid([[645,640],[655,520],[690,520],[700,640]], hard(WT.bold));
    s += solid(smooth([[672,300],[760,350],[780,450],[720,540],[630,540],[570,460],[590,360],[672,300]]), { w: WT.edge });
    // knight shadow (toned), lying away from the sun
    const sh = [[190,790],[260,790],[520,890],[640,900],[670,950],[610,985],[520,955],[200,815]];
    s += line(sh, { w: WT.part, close: true, soft: false });
    for (let y = 800; y < 990; y += 17) for (let x = 200 + (y % 2) * 8; x < 670; x += 17) {
      let c = false; for (let i = 0, j = sh.length - 1; i < sh.length; j = i++) { const [a,b] = sh[i], [d,e] = sh[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; }
      if (c) s += dot(x, y, 3.5, INK); }
    // knight
    s += solid([[170,720],[180,800],[205,800],[215,740],[225,800],[250,800],[260,720]], hard(WT.bold));
    s += solid([[170,630],[260,630],[265,725],[165,725]], hard(WT.edge));
    s += solid(circ(215, 590, 45, 40), { w: WT.edge }) + line([[185,582],[245,582]], hard(WT.bold)) + line([[215,582],[215,615]], hard(WT.bold));
    s += solid(smooth([[215,545],[240,500],[290,495],[265,525],[215,545]]), { w: WT.part });
    s += line([[285,800],[285,540]], hard(WT.bold)) + solid([[285,500],[300,540],[270,540]], hard(WT.bold));
    s += solid([[140,650],[200,650],[195,720],[170,745],[145,720]], hard(WT.bold));
    // start marks where the other shadows begin
    s += line([[460,590],[580,640]], { w: WT.part, c: PREV, dash: "10 10", soft: false });
    s += line([[700,640],[760,665]], { w: WT.part, c: PREV, dash: "10 10", soft: false });
    return s;
  }
};
