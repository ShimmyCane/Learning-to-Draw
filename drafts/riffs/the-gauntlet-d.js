module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Inside the Iron Hand", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    s += k.solid([[265,1010],[265,900],[225,830],[215,730],[100,630],[75,540],[130,520],[170,600],[225,640],
      [225,320],[240,270],[280,255],[320,270],[330,320],[332,520],[345,260],[360,210],[400,195],[440,210],[450,260],[455,520],
      [468,270],[485,225],[525,212],[562,225],[575,270],[578,520],[592,340],[608,300],[645,288],[678,300],[690,340],
      [680,780],[640,860],[600,900],[600,1010]], { w: W.edge, soft: false, close: true });
    s += k.line([[265,940],[600,940]], { w: W.bold, soft: false });
    // one finger already wired: string, rings, down to the big gear
    s += k.line([[280,285],[278,700],[350,765]], { w: W.bold, soft: false });
    [340,430,520].forEach(y => { s += k.solid(k.circ(279,y,13), { w: W.bold }); });
    s += k.dot(280,285,9,k.INK);
    s += k.solid(k.gearPts(400,810,80,12), { w: W.edge, soft: false, close: true });
    s += k.solid(k.circ(400,810,20), { w: W.bold });
    s += k.solid(k.gearPts(528,826,45,8), { w: W.bold, soft: false, close: true });
    s += k.solid(k.circ(528,826,12), { w: W.bold });
    // crank handle outside
    s += k.line([[528,826],[745,826],[745,752]], { w: W.edge, soft: false });
    s += k.solid([[725,690],[765,690],[765,752],[725,752]], { w: W.edge, soft: false, close: true });
    return s;
  }
};
