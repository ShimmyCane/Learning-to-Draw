module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Lace Wheel", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const ring = (cx,cy,rx,ry,n,b) => { const p=[]; for (let i=0;i<n;i++) { const a=i/n*2*Math.PI, m=(i+0.5)/n*2*Math.PI; p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]); for (const t of [-0.5,0,0.5]) { const q=m+t*Math.PI/n; p.push([cx+(rx+b*(t?0.8:1))*Math.cos(q),cy+(ry+b*(t?0.8:1))*Math.sin(q)]); } } return p; };

    s += S(ring(425,600,340,340,16,40),"edge") + C(425,600,110,"edge");
    for (let i=0;i<8;i++) { const a=(i*45-90)*Math.PI/180; s += L([[425+112*Math.cos(a),600+112*Math.sin(a)],[425+338*Math.cos(a),600+338*Math.sin(a)]],"part"); }
    s += L(k.earc(425,600,230,230,0,360,80),"small");
    const P=(r,d)=>[425+r*Math.cos((d-90)*Math.PI/180),600+r*Math.sin((d-90)*Math.PI/180)];
    s += S([P(130,22),P(185,10),P(218,22),P(185,34)],"part") + C(...P(175,22),9,"small");
    s += S([P(245,22),P(270,8),P(300,12),P(318,22),P(300,32),P(270,36)],"part") + C(...P(280,22),17,"part");
    for (const d of [6,14,22,30,38]) s += C(...P(330,d),7,"small");
    return s;
  }
};
