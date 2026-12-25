module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Ate the Cake?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    // the empty cave where it went
    s += k.line([[405,520],[420,420],[405,380],[455,330],[450,280],[520,260],[550,205],[625,230],[690,195],[725,250],[790,270],[765,345],[800,400],[780,450],[798,520]], { w: W.edge, soft: false });
    s += k.line([[465,520],[470,390],[525,310],[610,285],[695,315],[735,395],[740,520]], { w: W.edge });
    s += k.line([[405,520],[798,520]], { w: W.edge, soft: false });
    // plate with what is left of the cake
    s += k.solid(k.earc(250,930,190,70,0,360,30), { w: W.edge });
    s += k.line(k.earc(250,925,140,45,0,360,30), { w: W.part });
    s += k.solid([[175,880],[300,850],[300,925],[175,945]], { w: W.edge, soft: false, close: true });
    s += k.line([[175,912],[300,887]], { w: W.part, soft: false });
    s += k.solid([[175,880],[245,835],[300,850]], { w: W.bold, soft: false });
    s += k.solid(k.circ(248,828,15), { w: W.bold });
    // three-toed prints winding up to the cave, with crumbs
    const print = (x,y,a) => {
      const r = a*Math.PI/180, p = (u,v) => [x+u*Math.cos(r)-v*Math.sin(r), y+u*Math.sin(r)+v*Math.cos(r)];
      return k.solid([[0,28],[-18,14],[-36,-20],[-12,-8],[0,-40],[12,-8],[36,-20],[18,14]].map(q => p(q[0],q[1])), { w: W.bold, soft: false, close: true });
    };
    [[430,875,65],[540,880,85],[640,830,35],[665,740,-20],[590,690,-55],[545,610,10],[620,565,45]].forEach(q => { s += print(...q); });
    [[360,960],[480,930],[595,915],[715,790],[620,760],[500,660],[610,630],[330,830]].forEach(([x,y],i) => { s += k.solid([[x,y],[x+14,y-5],[x+18,y+9],[x+4,y+13]], { w: W.part, soft: false, close: true }); });
    return s;
  }
};
