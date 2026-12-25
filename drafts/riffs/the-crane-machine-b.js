// The Crane Lifts What? (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Crane Lifts What?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a crane bird working as a building crane: the load under its beak is the child's
    s += L([[60, 1000], [800, 1000]], WT.bold, hard);
    s += L([[170, 640], [185, 820], [150, 990]], WT.edge);
    s += L([[240, 650], [280, 820], [260, 990]], WT.edge);
    s += L([[120, 990], [190, 990]], WT.bold, hard); s += L([[230, 990], [310, 990]], WT.bold, hard);
    s += S([[120, 540], [60, 500], [68, 590], [130, 610]], WT.edge, hard);
    s += S(k.ribbon([[240, 560], [300, 420], [330, 300], [400, 260]], [46, 30, 22, 24]), WT.edge);
    s += S(k.circ(200, 590, 105), WT.edge);
    s += S(k.gearPts(215, 600, 56, 10), WT.part, hard); s += S(k.circ(215, 600, 16));
    for (const x of [120, 155]) s += L(k.earc(x, 640, 20, 18, 0, 180));
    // head with a very long beak, the jib
    s += S([[412, 252], [740, 268], [414, 300]], WT.edge, hard);
    s += S(k.circ(400, 262, 46), WT.edge); s += k.dot(408, 250, 8, k.INK);
    // hard hat
    s += S(k.earc(396, 228, 46, 38, 180, 360), WT.bold, { close: true });
    s += L([[338, 228], [458, 228]], WT.bold, hard);
    // rope and hook
    s += L([[640, 270], [640, 540]], WT.bold, hard);
    s += L([[640, 540], [640, 575], [668, 596], [654, 624], [622, 610]], WT.edge);
    // a half-built tower waiting
    s += S([[560, 1000], [560, 880], [590, 880], [590, 906], [625, 906], [625, 880], [660, 880], [660, 906], [695, 906], [695, 880], [730, 880], [730, 1000]], WT.edge, hard);
    s += S([[622, 1000], [622, 955], [645, 935], [668, 955], [668, 1000]], WT.part, hard);
    return s;
  }
};
