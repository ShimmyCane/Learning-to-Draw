module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Triangle That Can't Be", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const step=(x,y,w,h,d,dx) => S([[x,y],[x+w,y],[x+w+d*dx,y-d*0.6],[x+d*dx,y-d*0.6]],"part",H) + S([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],"part",H) + S([[x+w,y],[x+w+d*dx,y-d*0.6],[x+w+d*dx,y-d*0.6+h],[x+w,y+h]],"part",H);
    const walker=(x,y) => E(x,y-52,20,28,"bold") + C(x,y-95,17,"bold") + dot(x+6,y-97,3) + S(k.earc(x,y-102,20,18,180,360),"bold") + R(x-14,y-28,10,28,"part") + R(x+5,y-28,10,28,"part");

    // an impossible triangle: three beams, each in front of the next
    s += S([[375,260],[475,260],[790,810],[740,895],[425,345],[245,660],[195,575]],"edge",H);
    s += S([[195,575],[245,660],[110,895],[60,810],[375,260],[425,345]],"edge",H);
    s += S([[110,895],[160,810],[640,810],[545,645],[645,645],[790,895]].map(p=>p),"edge",H);
    s += L([[110,895],[740,895]],"edge",H) + L([[160,810],[245,660]],"edge",H);
    s += walker(300,810) + D([[540,810],[540,700]]) + D(k.earc(540,690,17,17,0,360,20));
    return s;
  }
};
