module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Jump for the Lettuce", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    s += L([[55,990],[795,990]],"bold");
    for (const [x,y] of [[300,830],[430,700],[545,760],[680,520]]) { s += R(x-18,y,36,990-y) + E(x,y,48,14,"edge") + L([[x-18,y+60],[x+18,y+90]],"small"); }
    s += L([[750,200],[750,330]],"part") + S([[750,325],[795,345],[785,385],[800,420],[750,440],[705,415],[718,380],[708,345]]);
    for (const p of [[[750,330],[748,430]],[[750,360],[720,400]],[[752,370],[785,395]]]) s += L(p,"small");
    // the lion crouched, ready
    s += S([[60,880],[90,815],[170,800],[225,840],[235,910],[200,950],[90,950]]) + C(118,860,26) + dot(122,864,10) + C(185,860,26) + dot(189,864,10) + S([[135,808],[148,765],[178,770],[166,808]],"bold");
    s += S([[88,915],[235,905],[215,945],[110,955]],"bold"); for (let i=0;i<4;i++) s += S([[105+i*30,916],[130+i*30,914],[118+i*30,936]],"small",H);
    for (const x of [105,200]) s += R(x-14,950,28,40);
    s += D([[175,780],[240,690],[300,800]]);
    return s;
  }
};
