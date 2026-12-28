module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "One Helmet, Three Heads", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const helm=(x,y,q) => { const P=p=>p.map(([u,v])=>[x+u*q,y+v*q]); return S(P([[-100,80],[-108,-20],[-70,-90],[0,-112],[70,-90],[108,-20],[100,80],[0,96]]),"edge") + S(P([[-80,-12],[80,-12],[76,20],[-76,20]]),"bold",H) + L(P([[0,-112],[0,-12]]),"part") + L(P([[0,20],[0,95]]),"part") + [-1,1].map(d=>S(P([[d*98,-30],[d*150,-55],[d*158,-135],[d*128,-85],[d*92,-70]]),"bold") + [40,58].map(u=>C(x+d*u*q,y+55*q,5*q,"small")).join("")).join("") + S(P([[-12,-112],[-25,-165],[20,-185],[62,-160],[25,-160],[12,-110]]),"bold"); };

    // a round knight wears it; the dragon and the giraffe are waiting
    s += E(200,620,110,120,"edge") + helm(200,560,0.9) + C(178,562,8,"part") + C(225,562,8,"part") + L(k.earc(200,665,35,22,20,160),"bold");
    s += S([[350,900],[370,740],[420,660],[520,650],[620,690],[640,740],[540,750],[480,770],[470,900]],"edge") + C(470,700,16) + dot(474,702,7) + C(605,712,7,"part") + L([[545,748],[630,735]],"part");
    s += S([[640,990],[665,600],[650,520],[690,470],[760,480],[790,540],[750,560],[715,555],[730,990]],"edge") + dot(712,515,8) + E(645,500,26,12) + C(770,528,5,"small");
    s += D(k.earc(500,600,85,75,180,360)) + D(k.earc(710,430,70,60,180,360));
    s += L([[55,990],[795,990]],"bold");
    return s;
  }
};
