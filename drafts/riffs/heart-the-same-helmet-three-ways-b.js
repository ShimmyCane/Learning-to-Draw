module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Turn the Helmet", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const helm=(x,y,q) => { const P=p=>p.map(([u,v])=>[x+u*q,y+v*q]); return S(P([[-100,80],[-108,-20],[-70,-90],[0,-112],[70,-90],[108,-20],[100,80],[0,96]]),"edge") + S(P([[-80,-12],[80,-12],[76,20],[-76,20]]),"bold",H) + L(P([[0,-112],[0,-12]]),"part") + L(P([[0,20],[0,95]]),"part") + [-1,1].map(d=>S(P([[d*98,-30],[d*150,-55],[d*158,-135],[d*128,-85],[d*92,-70]]),"bold") + [40,58].map(u=>C(x+d*u*q,y+55*q,5*q,"small")).join("")).join("") + S(P([[-12,-112],[-25,-165],[20,-185],[62,-160],[25,-160],[12,-110]]),"bold"); };

    s += helm(425,370,1.15);
    for (const [x,y] of [[220,760],[630,760]]) { s += E(x,y+125,150,36,"edge") + R(x-18,y+161,36,70) + E(x,y+232,90,18,"bold"); }
    s += E(425,540,190,36,"edge");
    s += D(k.earc(220,780,90,105,180,360)) + D(k.earc(630,780,90,105,180,360));
    s += L(k.smooth([[660,420],[720,490],[700,580]]),"bold") + L([[682,560],[698,586],[722,566]],"bold",H) + L(k.smooth([[190,420],[130,490],[150,580]]),"bold") + L([[128,566],[152,586],[168,560]],"bold",H);
    return s;
  }
};
