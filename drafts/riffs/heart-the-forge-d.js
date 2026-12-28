module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "What Are the Sparks?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    s += S([[250,840],[560,840],[680,815],[650,880],[520,900],[510,950],[580,975],[580,1005],[270,1005],[270,975],[340,950],[330,900],[255,878]],"edge",H);
    s += S([[300,800],[470,805],[470,838],[300,836]],"bold",H) + R(470,795,120,52,"bold");
    s += S([[80,700],[200,745],[165,830],[50,782]],"edge",H) + S(k.ribbon([[130,790],[95,880],[70,990]],[15,17,19]),"bold");
    for (const [x,y] of [[130,330],[250,240],[430,215],[600,260],[730,380],[180,520],[680,570]]) s += D(k.smooth([[405,800],[(405+x)/2+(x<405?-40:40),(800+y)/2-30],[x,y]])) + L(k.starPts(x,y,16,6),"part",{close:true});
    // one spark has become a firebird
    s += S([[600,260],[560,225],[520,235],[545,265],[505,290],[570,300],[590,335],[620,295],[672,300],[640,268],[655,232],[625,240]],"bold") + dot(627,256,5) + S([[648,250],[678,256],[650,266]],"part",H);
    return s;
  }
};
