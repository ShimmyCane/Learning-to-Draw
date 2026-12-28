module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Which Way Is Down?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const step=(x,y,w,h,d,dx) => S([[x,y],[x+w,y],[x+w+d*dx,y-d*0.6],[x+d*dx,y-d*0.6]],"part",H) + S([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],"part",H) + S([[x+w,y],[x+w+d*dx,y-d*0.6],[x+w+d*dx,y-d*0.6+h],[x+w,y+h]],"part",H);
    const walker=(x,y) => E(x,y-52,20,28,"bold") + C(x,y-95,17,"bold") + dot(x+6,y-97,3) + S(k.earc(x,y-102,20,18,180,360),"bold") + R(x-14,y-28,10,28,"part") + R(x+5,y-28,10,28,"part");

    s += R(50,210,750,790,"edge"); s += R(210,370,430,440,"bold");
    for (const p of [[[50,210],[210,370]],[[800,210],[640,370]],[[50,1000],[210,810]],[[800,1000],[640,810]]]) s += L(p,"bold",H);
    for (let i=0;i<6;i++) s += step(90+i*62,950-i*40,62,40,60,0.7);
    const flip=o=>`<g transform="rotate(180 425 600)">${o}</g>`, side=o=>`<g transform="rotate(90 425 600)">${o}</g>`;
    let up=""; for (let i=0;i<5;i++) up += step(130+i*62,940-i*38,62,38,55,0.7); s += flip(up);
    s += walker(245,910) + flip(walker(260,902));
    s += R(500,690,80,120) + dot(565,752,6) + R(270,370,80,115) + dot(285,428,6);
    return s;
  }
};
