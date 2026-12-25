module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Inside the Elephant", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // a huge cutaway elephant: one gear and a pedalling champion, the rest of the belly is the child's machine
    s += line([[50, 1000], [800, 1000]], hard(WT.bold));
    [[280,790],[380,800],[600,800],[690,790]].forEach(([x,y]) => s += solid([[x-40,y],[x+40,y],[x+44,998],[x-44,998]], hard(WT.edge)));
    s += solid(ribbon([[750,520],[790,620],[775,730]], [10,8,5]), { w: WT.bold });
    s += solid(earc(480, 575, 295, 255, 0, 360, 80), { w: WT.edge });
    s += line(earc(480, 575, 262, 222, 0, 360, 80), { w: WT.part, close: true });
    // head, ear, trunk, tusk, eye
    s += solid(earc(195, 440, 125, 130, 0, 360, 60), { w: WT.edge });
    s += solid(ribbon([[125,480],[90,600],[95,730],[130,800],[185,780]], [38,30,24,19,14]), { w: WT.edge });
    s += solid(ribbon([[165,535],[190,610],[250,630]], [16,11,3]), { w: WT.bold });
    s += solid(smooth([[240,320],[330,350],[345,460],[300,550],[240,530],[225,420],[240,320]]), { w: WT.edge });
    s += solid(circ(150, 420, 20, 24), { w: WT.part }) + dot(146, 423, 9, INK);
    // one gear, turned by a champion on a pedal wheel
    s += solid(gearPts(640, 650, 68, 10), { w: WT.bold }) + solid(circ(640, 650, 18, 24), { w: WT.part });
    s += solid(circ(470, 710, 48, 40), { w: WT.bold }) + solid(circ(470, 710, 10, 16), { w: WT.part });
    s += line([[470,662],[640,582]], hard(WT.part)) + line([[470,758],[640,718]], hard(WT.part));
    s += solid(ribbon([[440,620],[500,650],[485,700]], [14,11,9]), { w: WT.part });
    s += solid(ribbon([[420,540],[440,625]], [26,28]), { w: WT.bold });
    s += solid(ribbon([[430,560],[480,590],[525,575]], [10,9,8]), { w: WT.part });
    s += solid(circ(420, 498, 34, 36), { w: WT.bold }) + dot(432, 494, 5, INK) + line(earc(428, 510, 12, 8, 10, 160, 10), { w: WT.small });
    s += solid([[388,478],[420,440],[454,478]], hard(WT.part));
    return s;
  }
};
