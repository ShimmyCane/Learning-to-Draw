module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Bear Mountain", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // a whole land: a sleeping bear is the mountain, with a castle on its back; grow the forest on it
    s += line([[50, 900], [800, 900]], hard(WT.bold));
    s += solid(smooth([[230,898],[250,700],[340,540],[500,470],[650,520],[750,660],[785,800],[780,898]]), { w: WT.edge });
    // castle on top
    s += solid([[440,480],[440,350],[425,350],[425,310],[450,310],[450,330],[475,330],[475,310],[500,310],[500,400],[560,400],[560,300],[585,300],[585,320],[610,320],[610,300],[635,300],[635,340],[620,340],[620,500],[520,478]], hard(WT.bold));
    s += solid([[515,478],[515,445],[530,430],[545,445],[545,480]], hard(WT.part));
    s += line([[462,310],[462,240]], hard(WT.part)) + solid([[462,240],[515,255],[462,272]], hard(WT.part));
    // the head resting on the ground, asleep
    s += solid(circ(120, 690, 45, 30), { w: WT.edge }) + solid(circ(330, 690, 45, 30), { w: WT.edge });
    s += solid(earc(225, 785, 150, 120, 0, 360, 60), { w: WT.edge });
    s += line(earc(165, 755, 28, 18, 10, 170, 14), { w: WT.bold }) + line(earc(285, 755, 28, 18, 10, 170, 14), { w: WT.bold });
    s += solid(earc(225, 840, 75, 52, 0, 360, 40), { w: WT.bold }) + solid(earc(225, 815, 30, 18, 0, 360, 24), { w: WT.part }) + dot(225, 815, 12, INK);
    // front paw
    s += solid(earc(420, 865, 85, 34, 0, 360, 40), { w: WT.edge });
    [455,478].forEach(x => s += line([[x,845],[x+8,880]], hard(WT.part)));
    // forest begun on the rump: loopy trees
    const tree = (x, y, r) => { const p = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * Math.PI * 2, b = a * 9; p.push([x + r * Math.cos(a) + r * 0.3 * Math.cos(b), y + r * Math.sin(a) + r * 0.3 * Math.sin(b)]); } return line([[x, y + r], [x, y + r * 1.9]], hard(WT.part)) + line(p, { w: WT.small }); };
    s += tree(690, 660, 30) + tree(725, 745, 36) + tree(655, 750, 26);
    // snores
    [[110,560,22],[150,490,30],[110,400,40]].forEach(([x,y,r]) => s += line([[x-r,y-r],[x+r,y-r],[x-r,y+r],[x+r,y+r]], hard(WT.bold)));
    // a little bridge and river in front
    s += line([[50,950],[200,935],[350,965],[520,940],[800,970]], { w: WT.part }) + line([[50,1000],[220,985],[380,1015],[560,990],[800,1015]], { w: WT.part });
    return s;
  }
};
