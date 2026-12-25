module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "How Did He Get Up There?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    [60,320,580].forEach((x,i) => {
      s += k.rect(x,200,220,250,{ w: W.bold, soft: false });
      s += k.text(x+20,245,String(i+1),{ size: 40, font: "gear", weight: 700 });
    });
    s += k.rect(60,480,740,530,{ w: W.bold, soft: false });
    s += k.text(85,540,"4",{ size: 46, font: "gear", weight: 700 });
    // tree
    s += k.solid([[385,1010],[405,900],[400,760],[465,760],[460,900],[490,1010]], { w: W.edge, soft: false });
    [[270,790,70],[330,725,75],[590,790,70],[530,725,75],[430,705,90],[350,815,65],[510,815,65]].forEach(([x,y,r]) => { s += k.solid(k.circ(x,y,r), { w: W.edge }); });
    // knight sitting on the treetop
    [[395,455],[465,505]].forEach(([x0,x1],i) => {
      const d = i ? 1 : -1;
      s += k.solid(k.ribbon([[430+20*d,700],[430+70*d,720],[430+75*d,780]], [22,19,17]), { w: W.edge });
      s += k.solid(k.earc(430+90*d,790,30,18,0,360,16), { w: W.bold });
    });
    s += k.solid([[388,610],[472,610],[482,710],[378,710]], { w: W.edge, soft: false, close: true });
    s += k.solid([[388,610],[388,565],[405,540],[430,533],[455,540],[472,565],[472,610]], { w: W.edge, soft: false, close: true });
    s += k.line([[402,570],[458,570]], { w: W.edge, soft: false });
    s += k.line([[430,570],[430,600]], { w: W.part, soft: false });
    s += k.solid([[430,533],[440,500],[495,490],[480,520],[450,515]], { w: W.bold, close: true });
    s += k.solid(k.ribbon([[393,632],[345,655],[325,605]], [17,15,14]), { w: W.bold });
    s += k.solid(k.ribbon([[467,632],[515,660],[522,710]], [17,15,14]), { w: W.bold });
    return s;
  }
};
