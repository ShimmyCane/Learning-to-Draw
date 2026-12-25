module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Works the Armour?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // a giant suit cut open: empty rooms inside
    for (const d of [-1, 1]) {
      s += S(k.ribbon([[425 + d * 180, 500], [425 + d * 300, 590], [425 + d * 320, 720]], [42, 38, 34]), WT.edge);
      s += C(425 + d * 322, 760, 48, WT.edge);
      s += R(425 + d * 40, 750, 425 + d * 180, 960, WT.edge);
      s += S([[425 + d * 30, 955], [425 + d * 185, 955], [425 + d * 250, 1015], [425 + d * 30, 1015]], WT.edge, hard);
    }
    s += S([[235, 450], [615, 450], [585, 600], [590, 760], [260, 760], [265, 600]], WT.edge, hard);
    s += C(225, 480, 70, WT.edge) + C(625, 480, 70, WT.edge);
    s += S([[305, 450], [300, 320], [345, 245], [425, 220], [505, 245], [550, 320], [545, 450]], WT.edge);
    // windows cut into the suit
    s += R(340, 310, 510, 400, WT.bold);
    s += S([[300, 500], [550, 500], [540, 710], [310, 710]], WT.bold, hard);
    for (const d of [-1, 1]) s += R(425 + d * 70, 790, 425 + d * 150, 930, WT.bold);
    // one gear to start the works
    s += S(k.gearPts(375, 645, 44, 9), WT.part, hard) + C(375, 645, 13);
    for (const [x, y] of [[265, 450], [585, 450], [280, 735], [570, 735], [425, 255]]) s += k.dot(x, y, 6, k.INK);

    return s;
  }
};
