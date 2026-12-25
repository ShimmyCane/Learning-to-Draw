module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Fold a War Fan", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    // the strip to decorate, cut out and pleat
    s += k.rect(65,220,720,470,{ w: W.edge, soft: false });
    for (let i = 1; i < 10; i++) s += k.line([[65+i*72,220],[65+i*72,690]], { w: W.part, soft: false, dash: "12 12" });
    // 1 flat, 2 pleated, 3 pinched and open
    s += k.rect(75,830,170,110,{ w: W.bold, soft: false });
    [109,143,177,211].forEach(x => { s += k.line([[x,830],[x,940]], { w: W.part, soft: false, dash: "8 8" }); });
    const top = [], bot = [];
    for (let i = 0; i <= 6; i++) { top.push([350+i*24, i%2 ? 815 : 845]); bot.push([350+i*24, i%2 ? 925 : 955]); }
    s += k.solid([...top, ...bot.slice().reverse()], { w: W.bold, soft: false, close: true });
    for (let i = 1; i < 6; i++) s += k.line([top[i],bot[i]], { w: W.part, soft: false });
    const pts = [];
    for (let i = 0; i <= 10; i++) { const a = (195+i*15)*Math.PI/180, R = i%2 ? 130 : 112; pts.push([665+R*Math.cos(a), 950+R*Math.sin(a)]); }
    s += k.solid([[665,950], ...pts], { w: W.bold, soft: false, close: true });
    pts.slice(1,-1).forEach(p => { s += k.line([[665,950],p], { w: W.part, soft: false }); });
    s += k.dot(665,950,11,k.INK);
    [[160,"1"],[422,"2"],[665,"3"]].forEach(([x,n]) => { s += k.text(x,1012,n,{ size: 40, anchor: "middle", font: "gear", weight: 700 }); });
    return s;
  }
};
