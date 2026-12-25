module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Only the Eyes Show", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    // helmet with horns; the blank face sits between brim and fan
    s += k.solid([[320,340],[240,300],[195,200],[270,250],[350,285]], { w: W.edge, close: true });
    s += k.solid([[530,340],[610,300],[655,200],[580,250],[500,285]], { w: W.edge, close: true });
    s += k.solid([[245,390],[270,305],[345,255],[425,240],[505,255],[580,305],[605,390]], { w: W.edge });
    s += k.line([[265,390],[265,640]], { w: W.edge, soft: false });
    s += k.line([[585,390],[585,640]], { w: W.edge, soft: false });
    s += k.solid([[225,385],[625,385],[645,420],[205,420]], { w: W.edge, soft: false, close: true });
    s += k.solid(k.circ(425,320,30), { w: W.bold });
    // shoulders
    s += k.solid([[265,640],[150,690],[130,830],[250,830],[300,960],[550,960],[600,830],[720,830],[700,690],[585,640]], { w: W.edge, soft: false, close: true });
    // the fan
    const cx = 425, cy = 910;
    const at = (a,R) => [cx+R*Math.cos(a*Math.PI/180), cy+R*Math.sin(a*Math.PI/180)];
    s += k.solid([[cx,cy], ...k.earc(cx,cy,345,345,200,340,24)], { w: W.edge, soft: false, close: true });
    s += k.line(k.earc(cx,cy,150,150,200,340,18), { w: W.bold });
    for (let i = 1; i < 8; i++) s += k.line([[cx,cy], at(200+i*17.5,150)], { w: W.part, soft: false });
    // the hand on the handle
    s += k.solid([[375,890],[470,885],[490,940],[470,990],[385,990],[365,945]], { w: W.edge, close: true });
    [915,940,965].forEach(y => { s += k.line([[372,y],[430,y+4]], { w: W.part, soft: false }); });
    return s;
  }
};
