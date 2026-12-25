module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Who Made the Monster?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // floor, a huge dragon shadow on the wall, a lantern; the space between is for the tiny culprit
    s += line([[50, 900], [800, 900]], hard(WT.bold));
    const dragon = [[380,880],[420,760],[400,650],[330,600],[300,520],[350,480],[270,440],[170,450],[90,420],[100,370],[190,330],[200,250],[250,320],[300,300],[320,220],[360,310],[420,340],[440,420],[470,460],[520,330],[640,230],[770,200],[730,290],[780,360],[700,370],[720,450],[640,450],[630,540],[560,520],[590,640],[650,740],[640,880]];
    s += line(dragon, { w: WT.edge, close: true, soft: false });
    const inside = (x, y) => { let c = false; for (let i = 0, j = dragon.length - 1; i < dragon.length; j = i++) { const [a,b] = dragon[i], [d,e] = dragon[j]; if ((b > y) !== (e > y) && x < (d - a) * (y - b) / (e - b) + a) c = !c; } return c; };
    // hatching begun on the right half only
    for (let c = 500; c < 1700; c += 22) { let run = null;
      for (let x = 470; x <= 800; x += 3) { const y = c - x, on = y > 200 && y < 880 && inside(x, y);
        if (on && !run) run = [x, y]; if (!on && run) { s += line([run, [x - 3, c - x + 3]], hard(WT.fine)); run = null; } } }
    s += solid(circ(215, 385, 20, 24), { w: WT.part }) + dot(208, 385, 8, INK);
    // lantern on the floor, bottom right, throwing light
    s += solid([[690,930],[770,930],[760,1015],[700,1015]], hard(WT.edge)) + solid([[680,912],[780,912],[770,930],[690,930]], hard(WT.bold));
    s += line(earc(730, 912, 26, 26, 180, 360, 16), { w: WT.bold });
    s += solid([[730,945],[746,975],[730,995],[714,975]], { w: WT.part });
    [[[665,950],[590,930]],[[665,990],[580,1000]]].forEach(p => s += line(p, { w: WT.part, dash: "8 12", soft: false }));
    // dashed spot where the real creature stands
    s += line(earc(240, 960, 110, 40, 0, 360, 40), { w: WT.part, c: PREV, dash: "10 10", close: true });
    return s;
  }
};
