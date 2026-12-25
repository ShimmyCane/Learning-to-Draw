module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Peacock's Tail", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const cx = 425, cy = 800;
    const at = (a,R) => [cx+R*Math.cos(a*Math.PI/180), cy+R*Math.sin(a*Math.PI/180)];
    const edge = [];
    for (let i = 0; i < 9; i++) { const a = 170 + i*200/9; edge.push(at(a,332), at(a+5,358), at(a+11.1,366), at(a+17,358)); }
    edge.push(at(370,332));
    s += k.solid([[cx,cy], ...edge], { w: W.edge, soft: false, close: true });
    for (let i = 1; i < 9; i++) s += k.line([[cx,cy], at(170+i*200/9,332)], { w: W.part, soft: false });
    const [ex,ey] = at(181,305);
    const [tx,ty] = at(270+0,305);
    [at(181.1,300)].forEach(([x,y]) => { [34,21,9].forEach(r => { s += k.solid(k.circ(x+4,y-8,r), { w: W.part }); }); });
    // legs, body, neck, head
    [-35,35].forEach(d => { s += k.line([[cx+d,900],[cx+d,985],[cx+d-28,1005]], { w: W.edge, soft: false }); s += k.line([[cx+d,985],[cx+d+28,1005]], { w: W.edge, soft: false }); });
    s += k.solid(k.earc(cx,845,90,75,0,360,24), { w: W.edge });
    s += k.solid([[cx-35,810],[cx-25,700],[cx-30,650],[cx+30,650],[cx+25,700],[cx+35,810]], { w: W.edge });
    s += k.solid(k.circ(cx,635,52), { w: W.edge });
    [-19,19].forEach(d => { s += k.dot(cx+d,622,8,k.INK); });
    s += k.solid([[cx-18,645],[cx+18,645],[cx,685]], { w: W.bold, soft: false, close: true });
    [-34,0,34].forEach(d => { s += k.line([[cx+d*.4,584],[cx+d,535]], { w: W.bold, soft: false }); s += k.solid(k.circ(cx+d,526,12), { w: W.bold }); });
    [-1,1].forEach(d => { s += k.line([[cx+d*60,820],[cx+d*68,865],[cx+d*30,895]], { w: W.part }); });
    return s;
  }
};
