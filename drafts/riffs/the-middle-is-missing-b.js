// Knight In, Goat Up (riff sketch).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Knight In, Goat Up", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // top: a knight drops a gear onto a ramp
    s += L([[60, 390], [300, 390]], WT.edge, hard);
    s += S(box(105, 290, 70, 80), WT.edge, hard);
    s += L([[122, 370], [118, 390]], WT.edge) + L([[158, 370], [162, 390]], WT.edge);
    s += S(k.circ(140, 255, 36), WT.edge) + L([[118, 250], [166, 250]], WT.bold) + S([[140, 219], [126, 195], [156, 200]], WT.part);
    s += S(k.ribbon([[170, 315], [215, 325], [245, 325]], [13, 11, 10]), WT.part);
    s += S(k.gearPts(270, 320, 36, 8), WT.edge, hard) + S(k.circ(270, 320, 10), WT.part);
    s += S([[285, 370], [430, 440], [420, 462], [275, 392]], WT.edge, hard);
    // bottom: a seesaw flings a goat
    s += S([[520, 965], [570, 890], [620, 965]], WT.edge, hard);
    s += S([[400, 945], [735, 850], [742, 872], [407, 967]], WT.edge, hard);
    const gx = 680, gy = 700;
    s += S(k.ribbon([[gx - 40, gy + 20], [gx - 60, gy + 85]], [13, 9]), WT.part) + S(k.ribbon([[gx + 30, gy + 20], [gx + 60, gy + 80]], [13, 9]), WT.part);
    s += S(k.earc(gx, gy, 70, 42, 0, 360), WT.edge);
    s += S(k.ribbon([[gx + 45, gy - 10], [gx + 75, gy - 60]], [24, 20]), WT.part);
    s += S([[gx + 60, gy - 100], [gx + 105, gy - 80], [gx + 112, gy - 55], [gx + 75, gy - 45], [gx + 55, gy - 70], [gx + 60, gy - 100]], WT.edge, hard);
    s += S(k.ribbon([[gx + 66, gy - 95], [gx + 45, gy - 135], [gx + 15, gy - 140]], [10, 7, 2]), WT.part);
    s += k.dot(gx + 80, gy - 78, 5, k.INK) + S([[gx + 82, gy - 46], [gx + 90, gy - 15], [gx + 70, gy - 42]], WT.small, hard);
    s += L([[615, 790], [630, 760]], WT.part) + L([[650, 815], [662, 778]], WT.part) + L([[700, 810], [705, 778]], WT.part);
    s += L([[60, 968], [790, 968]], WT.edge, hard);
    return s;
  }
};
