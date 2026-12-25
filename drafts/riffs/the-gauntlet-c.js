module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Lands on the Glove?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    // forearm cuff flaring to the right
    s += k.solid([[520,720],[800,650],[800,940],[520,860]], { w: W.edge, soft: false, close: true });
    [600,680,745].forEach(x => { const t = (x-520)/280; s += k.line([[x,720-70*t],[x+24,790+5*t],[x,860+80*t]], { w: W.part }); });
    // fist
    s += k.solid([[240,700],[300,665],[470,665],[540,715],[540,865],[470,900],[280,900],[240,880]], { w: W.edge, soft: false, close: true });
    // curled fingers, one over the next
    [0,1,2,3].forEach(i => {
      const y = 705 + i*56, x = 170 + i*8;
      s += k.solid([...k.earc(x+30,y+28,30,28,90,270,10), [330,y], [352,y+28], [330,y+56]], { w: W.edge, soft: false, close: true });
      [x+75, x+120].forEach(a => { s += k.line([[a,y+2],[a+13,y+28],[a,y+54]], { w: W.part }); });
    });
    // thumb lying along the top: the perch
    s += k.solid(k.ribbon([[500,715],[370,665],[210,670]], [46,36,28]), { w: W.edge });
    [300,380].forEach(x => { s += k.line([[x,640],[x-12,668],[x,696]], { w: W.part }); });
    // strap and bell
    s += k.line([[420,900],[400,945],[425,975]], { w: W.bold });
    s += k.solid(k.circ(432,990,24), { w: W.bold });
    s += k.line([[412,992],[452,992]], { w: W.part, soft: false });
    // two falling feathers
    [[120,300,1],[700,430,-1]].forEach(([x,y,d]) => {
      s += k.solid([[x,y],[x+45*d,y+12],[x+72*d,y+55],[x+52*d,y+58],[x+86*d,y+105],[x+82*d,y+150],[x+45*d,y+125],[x+48*d,y+105],[x+15*d,y+80],[x-2*d,y+40]].map(q => q), { w: W.bold, soft: false, close: true });
      s += k.line([[x,y],[x+45*d,y+70],[x+98*d,y+185]], { w: W.bold });
    });
    return s;
  }
};
