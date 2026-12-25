// What Woke the Dragon? (riff sketch).
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "What Woke the Dragon?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    const head = (x, y, awake) => {
      let o = "";
      o += S([[x - 70, y - 40], [x - 105, y - 105], [x - 35, y - 58]], WT.edge, hard) + S([[x - 25, y - 58], [x - 30, y - 120], [x + 15, y - 50]], WT.edge, hard);
      if (awake) {
        o += S([[x - 90, y + 25], [x + 150, y + 70], [x + 140, y + 105], [x - 80, y + 80], [x - 90, y + 25]], WT.edge, hard);
        o += S([[x - 100, y - 45], [x + 20, y - 60], [x + 175, y - 45], [x + 175, y - 5], [x - 20, y + 25], [x - 100, y + 30], [x - 100, y - 45]], WT.edge, hard);
        for (let i = 0; i < 5; i++) { const tx = x + 15 + i * 30, ty = y + 19 - i * 5; o += S([[tx, ty], [tx + 11, ty + 24], [tx + 24, ty - 4]], WT.part, hard); }
        o += S(k.circ(x - 30, y - 25, 24), WT.part) + k.dot(x - 26, y - 23, 8, k.INK);
      } else {
        o += S(k.smooth([[x - 100, y - 30], [x - 40, y - 60], [x + 40, y - 30], [x + 150, y - 25], [x + 180, y + 15], [x + 140, y + 45], [x - 40, y + 55], [x - 100, y + 30], [x - 100, y - 30]]), WT.edge);
        o += L([[x - 55, y - 20], [x - 30, y - 6], [x - 5, y - 20]], WT.bold) + L([[x - 20, y + 25], [x + 80, y + 20], [x + 165, y + 18]], WT.part);
      }
      o += S(k.circ(x + 150, y - (awake ? 35 : 10), 10), WT.part);
      return o;
    };
    // before: asleep
    s += L(box(60, 200, 340, 210), WT.bold, hard) + head(185, 325, false);
    s += k.text(285, 265, "z", { size: 34, anchor: "middle", font: "gear", weight: 700 }) + k.text(330, 240, "Z", { size: 44, anchor: "middle", font: "gear", weight: 700 });
    // the loud moment: a huge empty burst
    const b = [];
    for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 0.82 : 1; b.push([425 + 370 * r * Math.cos(a), 610 + 180 * r * Math.sin(a)]); }
    s += L(b, WT.edge, hard);
    // after: awake and roaring, with a sock on his nose
    s += L(box(430, 800, 360, 215), WT.bold, hard) + head(560, 910, true);
    s += S([[690, 835], [735, 830], [740, 900], [775, 915], [765, 945], [710, 930], [695, 900], [690, 835]], WT.edge, hard) + L([[692, 852], [736, 848]], WT.part);
    return s;
  }
};
