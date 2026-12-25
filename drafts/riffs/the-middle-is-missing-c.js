// Tracks to the Crime (riff sketch).
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Tracks to the Crime", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // seen from above: boots walk in, something happens, hooves walk out
    const boot = (x, y, a) => S(k.earc(x, y, 17, 30, 0, 360).map(([px, py]) => { const c = Math.cos(a), n = Math.sin(a); return [x + (px - x) * c - (py - y) * n, y + (px - x) * n + (py - y) * c]; }), WT.part);
    const hoof = (x, y) => S(k.earc(x - 10, y, 7, 17, 0, 360), WT.part) + S(k.earc(x + 10, y, 7, 17, 0, 360), WT.part);
    // knight from above at the bottom left, carrying a whole cake
    s += S(k.earc(170, 930, 90, 48, 0, 360), WT.edge);
    s += S(k.circ(170, 925, 42), WT.edge) + L([[170, 883], [170, 967]], WT.bold);
    s += S(k.ribbon([[95, 915], [100, 850], [120, 825]], [17, 13, 12]), WT.part) + S(k.ribbon([[245, 915], [240, 850], [220, 825]], [17, 13, 12]), WT.part);
    s += S(k.circ(170, 815, 62), WT.edge) + S(k.circ(170, 815, 44), WT.part);
    [[145, 800], [195, 800], [170, 838]].forEach(([x, y]) => s += S(box(x - 6, y - 36, 12, 36), WT.part, hard) + S([[x, y - 58], [x + 8, y - 44], [x, y - 38], [x - 8, y - 44], [x, y - 58]], WT.small));
    s += boot(275, 875, 1.0) + boot(330, 870, 1.0) + boot(330, 790, 0.6) + boot(380, 765, 0.6);
    // the empty middle
    s += k.dotted(k.circ(420, 570, 180), 22, 3.5);
    // hooves and crumbs walk out
    s += hoof(530, 390) + hoof(575, 395) + hoof(560, 330) + hoof(610, 335);
    [[470, 375], [500, 320], [620, 420], [540, 270]].forEach(([x, y]) => s += S([[x, y], [x + 16, y + 4], [x + 6, y + 15], [x, y]], WT.small, hard));
    // goat from above, wearing the knight's helmet
    s += S([[650, 385], [665, 420], [680, 385], [650, 385]], WT.part);
    s += S(k.earc(665, 325, 52, 70, 0, 360), WT.edge);
    s += S(k.ribbon([[635, 225], [590, 225], [570, 245]], [15, 12, 3]), WT.part) + S(k.ribbon([[715, 225], [760, 225], [780, 245]], [15, 12, 3]), WT.part);
    s += S([[640, 250], [710, 250], [695, 205], [655, 205], [640, 250]], WT.edge);
    s += k.dot(662, 213, 4, k.INK) + k.dot(688, 213, 4, k.INK);
    s += S(k.circ(675, 262, 36), WT.edge) + L([[675, 226], [675, 298]], WT.bold);
    return s;
  }
};
