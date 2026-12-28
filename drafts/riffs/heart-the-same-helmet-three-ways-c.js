module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Over, Front, Under", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const helm=(x,y,q) => { const P=p=>p.map(([u,v])=>[x+u*q,y+v*q]); return S(P([[-100,80],[-108,-20],[-70,-90],[0,-112],[70,-90],[108,-20],[100,80],[0,96]]),"edge") + S(P([[-80,-12],[80,-12],[76,20],[-76,20]]),"bold",H) + L(P([[0,-112],[0,-12]]),"part") + L(P([[0,20],[0,95]]),"part") + [-1,1].map(d=>S(P([[d*98,-30],[d*150,-55],[d*158,-135],[d*128,-85],[d*92,-70]]),"bold") + [40,58].map(u=>C(x+d*u*q,y+55*q,5*q,"small")).join("")).join("") + S(P([[-12,-112],[-25,-165],[20,-185],[62,-160],[25,-160],[12,-110]]),"bold"); };

    for (const [y,n] of [[200,1],[470,2],[740,3]]) s += R(160,y,530,260,"part") + C(195,y+35,20,"part") + k.text(195,y+43,String(n),{size:22,anchor:"middle",font:"gear",weight:700});
    s += E(425,340,105,95,"edge") + L([[425,245],[425,435]],"part") + S([[410,300],[425,270],[440,300],[436,400],[414,400]],"bold");
    for (const d of [-1,1]) s += S([[425+d*103,320],[425+d*190,300],[425+d*205,250],[425+d*165,280],[425+d*100,290]],"bold");
    s += helm(425,635,0.82);
    s += D(k.earc(425,870,105,95,0,360,50));
    return s;
  }
};
