module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "A Collar for a Grand Cat", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const ring = (cx,cy,rx,ry,n,b) => { const p=[]; for (let i=0;i<n;i++) { const a=i/n*2*Math.PI, m=(i+0.5)/n*2*Math.PI; p.push([cx+rx*Math.cos(a),cy+ry*Math.sin(a)]); for (const t of [-0.5,0,0.5]) { const q=m+t*Math.PI/n; p.push([cx+(rx+b*(t?0.8:1))*Math.cos(q),cy+(ry+b*(t?0.8:1))*Math.sin(q)]); } } return p; };

    s += S(ring(425,730,330,210,18,44),"edge") + L(k.earc(425,725,270,160,0,360,60),"part");
    s += S([[255,480],[240,300],[340,370],[425,355],[510,370],[610,300],[595,480],[560,580],[425,630],[290,580]],"edge");
    s += L([[262,345],[300,385]],"part") + L([[588,345],[550,385]],"part");
    for (const x of [355,495]) s += E(x,460,38,28) + E(x,462,9,24,"part");
    s += S([[405,515],[445,515],[425,535]],"part",H) + L([[425,535],[425,552]],"part") + L(k.smooth([[390,550],[408,565],[425,552],[442,565],[460,550]]),"part");
    for (const d of [-1,1]) for (const j of [0,1,2]) s += L([[425+d*60,530+j*14],[425+d*200,505+j*32]],"small");
    s += C(425,850,26,"bold") + L([[425,826],[425,780]],"part") + D(k.earc(230,780,40,40,0,360,30)) + D(k.earc(620,780,40,40,0,360,30));
    return s;
  }
};
