module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Smith's Wall", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
    s += R(50,200,750,800,"edge"); for (const y of [340,480,620,760,880]) s += L([[50,y],[800,y]],"fine",H);
    s += R(80,250,690,30,"edge");
    for (const x of [150,330,520,700]) s += C(x,300,9,"part");
    // hammer
    s += R(105,320,95,55,"edge") + S([[137,375],[165,375],[170,580],[132,580]],"bold",H);
    // tongs
    s += S(k.ribbon([[322,305],[300,400],[345,480],[355,580]],[8,10,10,12]),"bold") + S(k.ribbon([[340,305],[365,400],[318,480],[305,580]],[8,10,10,12]),"bold") + C(332,440,10,"part");
    // two empty hooks with a faint outline
    s += D([[470,320],[575,320],[560,420],[535,420],[540,580],[505,580],[510,420],[485,420],[470,320]]);
    s += D(k.earc(700,400,62,75,-60,240));
    // horseshoe on the bench
    s += R(60,780,730,45,"edge") + R(110,825,40,170) + R(700,825,40,170);
    s += S([[170,780],[160,720],[190,680],[235,680],[262,720],[254,780],[232,780],[236,728],[222,708],[200,708],[188,728],[192,780]],"edge");
    return s;
  }
};
