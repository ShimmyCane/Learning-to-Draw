// One Horse, Six Knights (riff sketch).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "One Horse, Six Knights", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // one very long horse; one knight is on, the rest of the seats are empty
    const leg = (x, d) => S(k.ribbon([[x, 790], [x + d, 875], [x + d * 0.6, 955]], [24, 16, 13]), WT.edge) + S([[x + d * 0.6 - 20, 950], [x + d * 0.6 + 20, 950], [x + d * 0.6 + 28, 980], [x + d * 0.6 - 26, 980], [x + d * 0.6 - 20, 950]], WT.part, hard);
    [150, 215, 330, 395, 510, 575].forEach((x, i) => s += leg(x, i % 2 ? 22 : -22));
    s += S(k.ribbon([[120, 720], [90, 750], [90, 850]], [18, 28, 4]), WT.edge);
    s += S(k.ribbon([[590, 760], [650, 680], [680, 590]], [55, 40, 30]), WT.edge);
    s += S(k.smooth([[100, 750], [125, 695], [240, 690], [500, 690], [620, 700], [640, 760], [600, 815], [370, 820], [140, 815], [100, 750]]), WT.edge);
    s += S([[660, 540], [700, 535], [790, 640], [745, 680], [660, 610], [660, 540]], WT.edge, hard);
    s += S([[665, 545], [665, 490], [700, 535]], WT.part, hard) + k.dot(697, 580, 7, k.INK) + k.dot(762, 645, 5, k.INK);
    // the first knight
    s += S(box(505, 590, 62, 105), WT.edge, hard);
    s += S(k.ribbon([[525, 690], [560, 730], [550, 790]], [17, 14, 12]), WT.edge);
    s += S(k.circ(536, 556, 34), WT.edge) + L([[520, 552], [570, 552]], WT.bold) + S(k.ribbon([[530, 522], [500, 495], [465, 505]], [8, 15, 3]), WT.part);
    s += S(k.ribbon([[545, 620], [600, 640], [640, 620]], [13, 11, 10]), WT.part);
    // saddles waiting
    [150, 240, 330, 420].forEach(x => s += S([[x, 692], [x + 8, 668], [x + 22, 690], [x + 56, 690], [x + 68, 668], [x + 74, 692], [x, 692]], WT.part, hard));
    return s;
  }
};
