module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Paint the Lion's Face", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    s += S([[150,420],[200,300],[330,235],[425,225],[520,235],[650,300],[700,420],[745,560],[710,700],[640,760],[210,760],[140,700],[105,560]]);
    s += S([[385,235],[400,195],[455,192],[440,238]],"bold") + C(428,205,13,"part");
    for (const d of [-1,1]) { const x=425+d*155; s += C(x,455,98,"edge") + C(x,470,48) + dot(x,475,22) + L(k.earc(x,440,120,105,210,330),"bold") + S([[x+d*135,340],[x+d*215,300],[x+d*190,420]],"bold"); }
    s += E(425,610,75,45,"edge") + dot(395,610,9) + dot(455,610,9);
    s += S([[195,745],[655,745],[610,860],[520,915],[330,915],[240,860]]);
    for (let i=0;i<9;i++) s += S([[220+i*46,748],[262+i*46,748],[241+i*46,795]],"part",H);
    for (let i=0;i<12;i++) s += L([[255+i*31,895+Math.sin(i)*8],[245+i*31,950],[260+i*31,1005]],"part");
    // two patterns to borrow
    s += L(k.earc(95,240,28,24,0,180),"part") + L(k.earc(95,262,28,24,0,180),"part") + L(k.smooth([[700,260],[730,225],[755,250],[735,268],[722,250],[736,244]]),"part");
    return s;
  }
};
