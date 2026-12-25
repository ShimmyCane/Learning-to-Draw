// Eyebrows on Everything (riff sketch).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Eyebrows on Everything", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    const eyes = (x, y, d = 36) => S(k.circ(x - d, y, 20), WT.part) + S(k.circ(x + d, y, 20), WT.part) + k.dot(x - d, y + 3, 8, k.INK) + k.dot(x + d, y + 3, 8, k.INK);
    // a teapot
    s += S(k.ribbon([[300, 370], [360, 340], [385, 270]], [30, 18, 12]), WT.edge);
    s += S(k.ribbon([[125, 315], [75, 340], [90, 400], [135, 410]], [14, 14, 14, 14]), WT.edge);
    s += S(k.earc(215, 360, 115, 100, 0, 360), WT.edge) + S(k.earc(215, 262, 55, 18, 0, 360), WT.part) + S(k.circ(215, 232, 16), WT.part);
    s += eyes(215, 350) + L([[190, 405], [215, 415], [240, 405]], WT.part);
    // a castle tower
    s += S([[500, 540], [500, 250], [540, 250], [540, 285], [585, 285], [585, 250], [650, 250], [650, 285], [695, 285], [695, 250], [735, 250], [735, 540], [500, 540]], WT.edge, hard);
    s += eyes(618, 370) + S([[585, 540], [585, 470], [618, 445], [650, 470], [650, 540]], WT.part, hard);
    // a boot
    s += S([[100, 650], [230, 650], [230, 850], [350, 885], [360, 960], [100, 960], [100, 650]], WT.edge, hard);
    s += L([[100, 925], [358, 925]], WT.part) + L([[100, 680], [230, 680]], WT.part);
    s += eyes(167, 770, 32) + L([[145, 830], [167, 822], [190, 830]], WT.part);
    // a gear
    s += S(k.gearPts(595, 815, 158, 10), WT.edge, hard);
    s += eyes(590, 800, 42) + S(k.earc(590, 865, 22, 26, 0, 360), WT.part);
    return s;
  }
};
