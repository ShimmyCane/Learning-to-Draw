// The War Carousel (riff sketch).
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The War Carousel", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    const horse = (x, y, z) => {
      const P = (a, b) => [x + a * z, y + b * z], Q = pts => pts.map(p => P(p[0], p[1]));
      let o = "";
      o += S(k.ribbon(Q([[35, 15], [80, 45], [55, 85]]), [15 * z, 10 * z, 7 * z]), WT.part);
      o += S(k.ribbon(Q([[-35, 15], [-75, 55], [-45, 80]]), [15 * z, 10 * z, 7 * z]), WT.part);
      o += S(k.ribbon(Q([[-55, -5], [-95, -20], [-105, 40]]), [8 * z, 17 * z, 3 * z]), WT.part);
      o += S(k.ribbon(Q([[35, -5], [65, -55], [75, -80]]), [27 * z, 19 * z, 16 * z]), WT.edge);
      o += S(k.earc(x, y, 68 * z, 34 * z, 0, 360), WT.edge);
      o += S(Q([[62, -105], [88, -105], [125, -55], [100, -38], [62, -70], [62, -105]]), WT.edge, hard);
      o += S(Q([[64, -103], [62, -132], [84, -106]]), WT.part, hard) + k.dot(x + 85 * z, y - 82 * z, 5 * z, k.INK);
      return o;
    };
    // roof
    s += S([[65, 370], [425, 232], [785, 370], [65, 370]], WT.edge, hard);
    [200, 312, 425, 538, 650].forEach(x => s += L([[425, 232], [x, 370]], WT.part, hard));
    for (let i = 0; i < 8; i++) s += S(k.earc(110 + i * 90, 370, 45, 34, 0, 180), WT.part);
    s += S(k.gearPts(425, 232, 30, 8), WT.part, hard);
    // poles, then floor
    [190, 425, 660].forEach(x => s += S(box(x - 7, 404, 14, 500), WT.part, hard));
    s += S(k.earc(425, 915, 360, 50, 0, 360), WT.edge);
    s += S([[65, 915], [65, 955], [200, 990], [425, 1003], [650, 990], [785, 955], [785, 915], [650, 950], [425, 965], [200, 950], [65, 915]], WT.edge);
    // one horse is on; two poles are waiting
    s += horse(228, 650, 1.35);
    return s;
  }
};
