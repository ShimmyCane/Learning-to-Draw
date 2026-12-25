module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Very Long Trunk", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // the trunk is a road winding down the page; who rides on it, and what is it reaching for?
    const path = smooth([[260,330],[450,340],[620,380],[680,480],[590,560],[400,570],[220,600],[140,700],[220,790],[390,800],[540,830],[600,905]]);
    const n = path.length, wid = path.map((p,i) => 52 - 30 * i / (n - 1));
    s += solid(ribbon(path, wid), { w: WT.edge });
    for (let i = Math.round(n*0.08); i < n - 3; i += Math.max(2, Math.round(n/26))) {
      const [x,y] = path[i], [u,v] = path[i+1], d = Math.hypot(u-x, v-y) || 1, nx = -(v-y)/d, ny = (u-x)/d, r = wid[i] * 0.75;
      s += line([[x+nx*r, y+ny*r], [x-nx*r, y-ny*r]], hard(WT.small)); }
    // head at the top left
    s += solid(earc(195, 320, 115, 110, 0, 360, 60), { w: WT.edge });
    s += solid(smooth([[130,230],[60,240],[55,360],[100,430],[170,400],[180,300],[130,230]]), { w: WT.edge });
    s += solid(ribbon([[230,385],[300,440],[370,430]], [16,11,3]), { w: WT.bold });
    s += solid(circ(245, 285, 22, 24), { w: WT.part }) + dot(252, 290, 10, INK);
    s += solid(gearPts(195, 232, 30, 8), { w: WT.bold });
    // a tiny rider sliding on the first bend
    s += solid(ribbon([[640,330],[648,385]], [16,18]), { w: WT.bold }) + solid(circ(635, 298, 30, 30), { w: WT.bold }) + dot(645, 294, 5, INK);
    s += line([[632,345],[595,310]], hard(WT.bold)) + line([[660,345],[700,305]], hard(WT.bold));
    // the trunk tip holds a feather-light tray, empty
    s += solid([[540,920],[730,920],[710,945],[560,945]], hard(WT.edge));
    s += line(earc(635, 860, 80, 55, 0, 360, 36), { w: WT.part, c: PREV, dash: "10 10", close: true });
    return s;
  }
};
