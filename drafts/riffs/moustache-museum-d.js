module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Moustache Barber", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    // a face with a wild, bushy moustache waiting to be trimmed
    s += S(k.circ(425, 450, 230), WT.edge);
    for (const d of [-1, 1]) {
      s += C(425 + d * 80, 370, 36) + k.dot(425 + d * 80, 377, 14, k.INK);
      s += L([[425 + d * 35, 310], [425 + d * 85, 285], [425 + d * 135, 310]], WT.bold);
    }
    // wide and wild, with the mouth and chin showing below it
    const base = [[425, 515], [500, 480], [560, 525], [650, 470], [670, 540], [790, 480], [735, 575], [800, 640], [705, 640], [730, 745], [620, 665], [580, 740], [515, 660], [425, 690]];
    s += S(base.concat(base.slice(1, -1).reverse().map(q => [850 - q[0], q[1]])), WT.edge, hard);
    for (const d of [-1, 1]) for (const pts of [[[40, 555], [150, 585], [270, 555]], [[40, 605], [130, 635], [240, 625]]]) s += L(pts.map(q => [425 + d * q[0], q[1]]), WT.part);
    s += E(425, 480, 52, 62, WT.edge);
    s += L([[375, 735], [425, 755], [475, 735]], WT.bold);
    // scissors
    for (const d of [-1, 1]) {
      s += S(k.ribbon([[655 - d * 55, 965], [655 + d * 85, 900]], [13, 3]), WT.bold, hard);
      s += C(655 - d * 80, 978, 32, WT.bold) + C(655 - d * 80, 978, 16);
    }
    s += k.dot(655, 938, 6, k.INK);

    return s;
  }
};
