module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Finish the Blade", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    // huge anvil, a blade half made
    s += S([[150,700],[640,700],[790,668],[760,740],[620,775],[560,790],[545,900],[640,940],[640,1000],[190,1000],[190,940],[285,900],[270,790],[160,760]],"edge",H);
    s += L([[150,730],[640,730]],"part",H) + R(330,935,170,30,"part");
    s += R(60,645,110,50,"edge") + L([[80,645],[80,695]],"bold") + L([[105,645],[105,695]],"bold") + S([[170,620],[190,620],[190,700],[170,700]],"bold",H);
    s += S([[190,648],[430,645],[430,698],[190,696]],"edge",H) + L([[190,672],[430,672]],"part",H);
    s += D([[430,645],[640,648],[720,672],[640,698],[430,698]]);
    s += S([[520,210],[700,260],[665,385],[485,335]],"edge",H) + L([[545,240],[520,335]],"part") + S(k.ribbon([[640,330],[720,400],[800,470]],[16,18,20]),"bold");
    for (const [x,y,a] of [[470,590,-100],[520,610,-60],[400,590,-120],[570,640,-25],[350,610,-150]]) s += L([[x,y],[x+55*Math.cos(a*Math.PI/180),y+55*Math.sin(a*Math.PI/180)]],"part");
    return s;
  }
};
