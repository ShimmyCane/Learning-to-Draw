module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Half a Collar", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const ring = (cx,cy,rx,ry,n,b) => { const p=[]; for (let i=0;i<n;i++) { const a=i/n*2*Math.PI, m=(i+0.5)/n*2*Math.PI; p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]); for (const t of [-0.5,0,0.5]) { const q=m+t*Math.PI/n; p.push([cx+(rx+b*(t?0.8:1))*Math.cos(q),cy+(ry+b*(t?0.8:1))*Math.sin(q)]); } } return p; };

    s += S(ring(425,600,330,300,20,42),"edge");
    s += E(425,600,150,135,"edge");
    s += D([[425,240],[425,1000]]);
    for (let i=0;i<5;i++) { const a=(108+i*36)*Math.PI/180, x=425+245*Math.cos(a), y=600+222*Math.sin(a);
      s += C(x,y,30,"part"); for (let j=0;j<6;j++) s += E(x+44*Math.cos(j),y+44*Math.sin(j),12,12,"small");
      s += L([[425+155*Math.cos(a+0.31),600+140*Math.sin(a+0.31)],[425+328*Math.cos(a+0.31),600+298*Math.sin(a+0.31)]],"part"); }
    s += C(425,570,90,"edge") + dot(395,565,8) + dot(455,565,8) + L(k.earc(425,585,32,24,20,160),"bold") + S([[335,545],[355,470],[425,455],[495,470],[515,545],[470,505],[380,505]],"bold");
    return s;
  }
};
