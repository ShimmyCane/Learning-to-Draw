module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Who Is Under the Lion?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    s += L([[55,940],[795,940]],"bold");
    // the lifted cloth: a high scalloped roof, empty underneath
    s += S([[215,330],[330,270],[470,330],[600,280],[720,330],[765,470],[730,455],[690,500],[640,455],[590,500],[540,455],[490,500],[440,455],[390,500],[340,455],[290,500],[245,450]],"edge");
    for (const x of [380,500,620]) s += L(k.earc(x,370,40,35,0,180),"part");
    s += S([[720,330],[770,250],[752,215],[790,240],[792,300],[765,345]],"bold");
    // the head
    s += S([[60,330],[95,250],[180,225],[260,265],[285,350],[260,430],[190,455],[100,440],[62,400]]);
    for (const x of [130,215]) s += C(x,315,34) + C(x,320,15,"part") + dot(x-3,320,7);
    s += S([[150,235],[165,185],[200,190],[185,240]],"bold") + S([[75,410],[285,400],[255,465],[110,480]],"bold");
    for (let i=0;i<6;i++) s += S([[95+i*28,408],[123+i*28,407],[109+i*28,432]],"small",H);
    // two pairs of feet, nothing between them and the cloth
    for (const x of [250,330,590,670]) s += S([[x-22,850],[x+22,850],[x+26,915],[x+52,925],[x+50,940],[x-24,940]],"edge");
    s += D([[272,850],[290,760]]) + D([[612,850],[600,760]]);
    return s;
  }
};
