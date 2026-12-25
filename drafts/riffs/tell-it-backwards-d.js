module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Before the Boulder", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const box = (x,y,w,h,a) => {
      const r = a*Math.PI/180;
      return k.solid([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]].map(([u,v]) => [x+u*Math.cos(r)-v*Math.sin(r), y+u*Math.sin(r)+v*Math.cos(r)]), { w: W.edge, soft: false, close: true });
    };
    // two broken tower stumps still standing
    s += k.solid([[65,1000],[65,740],[95,765],[120,715],[150,755],[185,735],[185,1000]], { w: W.edge, soft: false, close: true });
    s += k.solid([[665,1000],[665,790],[695,745],[725,775],[755,730],[790,775],[790,1000]], { w: W.edge, soft: false, close: true });
    [830,915].forEach(y => { s += k.line([[65,y],[185,y]], { w: W.part, soft: false }); s += k.line([[665,y],[790,y]], { w: W.part, soft: false }); });
    // tumbled blocks
    [[230,968,90,60,4],[325,972,90,55,-6],[560,968,95,60,8],[630,955,75,55,-30],[275,915,85,55,-22],[235,850,70,50,35],[610,890,80,52,20]].forEach(q => { s += box(...q); });
    // the boulder
    s += k.solid([[345,930],[340,840],[395,775],[480,770],[545,825],[550,910],[500,985],[405,988]], { w: W.edge, close: true });
    s += k.line([[400,815],[435,840],[425,875],[455,900]], { w: W.part, soft: false });
    s += k.line([[505,830],[520,870]], { w: W.part, soft: false });
    // a fallen flag
    s += k.line([[200,800],[370,745]], { w: W.edge, soft: false });
    s += k.solid([[200,800],[185,735],[215,745],[235,715],[262,780]], { w: W.bold, soft: false, close: true });
    // ground
    s += k.line([[55,1005],[800,1005]], { w: W.bold, soft: false });
    return s;
  }
};
