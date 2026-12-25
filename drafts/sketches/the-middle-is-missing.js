// The Middle Is Missing (rough sketch). Six panels: first and last drawn, four dotted and empty between.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Middle Is Missing", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    const knight = (x, y, s0) => {
      const P = (px, py) => [x + px * s0, y + py * s0];
      let o = "";
      o += S(k.circ(P(0, -78)[0], P(0, -78)[1], 22 * s0), WT.part);
      o += L([P(-14, -80), P(14, -80)], WT.small);
      o += S([P(-28, -56), P(28, -56), P(30, 10), P(-30, 10)], WT.edge, hard);
      o += L([P(-14, 10), P(-16, 70)], WT.edge) + L([P(14, 10), P(16, 70)], WT.edge);
      o += S(k.circ(P(-42, -14)[0], P(-42, -14)[1], 20 * s0), WT.part);
      o += L([P(30, -30), P(56, -90)], WT.part);
      return o;
    };
    const goat = (x, y) => {
      let o = "";
      o += S(k.earc(x, y - 30, 42, 24, -90, 270), WT.edge);
      o += S(k.circ(x + 50, y - 60, 15), WT.part);
      o += L([[x + 40, y - 74], [x + 46, y - 92]], WT.part) + L([[x + 56, y - 74], [x + 60, y - 92]], WT.part);
      o += L([[x - 26, y - 6], [x - 28, y + 40]], WT.edge) + L([[x + 26, y - 6], [x + 28, y + 40]], WT.edge);
      o += L([[x - 2, y - 6], [x - 2, y + 40]], WT.edge);
      return o;
    };
    // panel frames: 2 across, 3 down. Panels 1 and 6 are drawn; 2 to 5 are dotted and empty.
    const P = [[70, 220], [440, 220], [70, 490], [440, 490], [70, 760], [440, 760]];
    P.forEach(([x, y], i) => {
      const pts = box(x, y, 340, 250);
      if (i === 0 || i === 5) s += L(pts, WT.bold, hard);
      else s += k.dotted(pts, 22, 3);
    });
    // panel 1: a knight and a cake
    s += knight(160, 370, 1.1);
    s += S([[290, 370], [360, 370], [360, 340], [290, 340]], WT.part, hard);
    s += S([[302, 340], [350, 340], [350, 314], [302, 314]], WT.part, hard);
    s += L([[326, 314], [326, 290]], WT.part) + k.dot(326, 284, 4, k.INK);
    s += k.text(90, 258, "1", { size: 40, anchor: "middle", font: "gear", weight: 700 });
    // panel 6: a house with no roof, a knight, a goat
    s += L([[500, 950], [500, 800], [740, 800], [740, 950]], WT.edge, hard);
    s += L([[500, 950], [740, 950]], WT.part);
    s += L(box(580, 850, 40, 40), WT.part, hard);
    s += L([[690, 950], [690, 900], [715, 900], [715, 950]], WT.part, hard);
    s += knight(540, 950, 0.9);
    s += goat(680, 950);
    s += k.text(90, 790, "6", { size: 40, anchor: "middle", font: "gear", weight: 700 });
    return s;
  }
};
