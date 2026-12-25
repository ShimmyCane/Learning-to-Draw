// Under the Charge (riff sketch).
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Under the Charge", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // a mouse's view: giant legs come down from above, more legs to add
    const leg = (x, d, z) => {
      const y = 940 - (1 - z) * 160;
      let o = S(k.ribbon([[x, 200 + 46 * z], [x + d, 480], [x + d * 0.3, 620], [x + d * 1.2, y - 70]], [46 * z, 26 * z, 30 * z, 24 * z]), WT.edge);
      const hx = x + d * 1.2;
      o += S([[hx - 32 * z, y - 80], [hx + 32 * z, y - 80], [hx + 58 * z, y], [hx - 58 * z, y], [hx - 32 * z, y - 80]], WT.edge, hard);
      return o;
    };
    s += leg(330, 30, 0.6) + leg(690, -30, 0.6);
    s += leg(130, 40, 1.1) + leg(640, 45, 1.2);
    s += L([[55, 940], [800, 940]], WT.edge, hard);
    // the mouse, under a helmet far too big for it
    s += L([[480, 915], [540, 925], [565, 885], [530, 870]], WT.bold);
    s += S(k.earc(420, 885, 70, 52, 0, 360), WT.edge);
    s += S([[380, 850], [380, 935], [260, 915], [330, 860], [380, 850]], WT.edge);
    s += k.dot(330, 888, 8, k.INK) + k.dot(260, 915, 10, k.INK);
    s += L([[285, 905], [240, 885]], WT.small) + L([[285, 920], [235, 935]], WT.small);
    s += S(k.circ(400, 838, 30), WT.part);
    s += S(k.earc(360, 840, 58, 52, 180, 360).concat([[302, 840]]), WT.edge) + L([[298, 840], [422, 840]], WT.bold) + L([[360, 788], [360, 765]], WT.edge);
    return s;
  }
};
