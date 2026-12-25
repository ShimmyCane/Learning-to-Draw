/* Riff: The Porridge Catapult */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Porridge Catapult", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // catapult on the left, a giant's open mouth on the right, the sky between is the child's
    s += L([[55, 1010], [795, 1010]], WT.bold, H);
    // giant face
    s += S([[800, 1008], [610, 1008], [545, 900], [560, 800], [530, 740], [575, 700], [600, 570], [690, 510], [800, 500]], WT.edge);
    s += S(k.earc(680, 850, 90, 105, 0, 360, 40), WT.edge);
    s += L([[610, 795], [640, 825], [665, 785], [695, 815], [720, 785], [748, 810]], WT.part, H);
    s += L(k.earc(680, 920, 55, 30, 180, 360), WT.part);
    for (const x of [640, 735]) s += S(C(x, 660, 36), WT.part) + k.dot(x - 12, 650, 15, INK);
    // catapult: frame, arm, spoon full of porridge
    s += S([[70, 940], [360, 940], [360, 975], [70, 975]], WT.edge, H);
    s += S([[150, 940], [215, 790], [280, 940]], WT.edge, H);
    s += S([[320, 912], [345, 940], [110, 710], [132, 685]], WT.edge, H);
    s += S(k.earc(108, 670, 52, 34, 0, 360), WT.edge);
    s += S([[65, 660], [70, 620], [100, 628], [112, 595], [140, 625], [158, 660], [110, 668]], WT.part);
    s += S(C(215, 795, 16), WT.part);
    // wheels: one plain, one a heart gear
    s += S(C(105, 975, 34), WT.edge) + k.dot(105, 975, 7, INK);
    s += S(k.gearPts(330, 955, 40, 10), WT.edge, H) + S(k.heartPts(330, 955, 26), WT.part);
    return s;
  }
};
