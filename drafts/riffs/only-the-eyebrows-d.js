// What Did They See? (riff sketch).
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "What Did They See?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
    // the brows are done; the child draws what caused them
    const face = (x, y, kind) => {
      let o = S(k.circ(x, y, 135), WT.edge);
      o += S(k.earc(x, y - 75, 140, 90, 180, 360).concat([[x - 140, y - 75]]), WT.edge);
      o += S(box(x - 150, y - 82, 300, 28), WT.part, hard);
      o += S(k.circ(x - 48, y + 15, 25), WT.part) + S(k.circ(x + 48, y + 15, 25), WT.part) + k.dot(x - 40, y + 17, 10, k.INK) + k.dot(x + 56, y + 17, 10, k.INK);
      const brow = d => kind ? [[x + d * 88, y - 45], [x + d * 50, y - 52], [x + d * 16, y - 32]] : [[x + d * 85, y - 12], [x + d * 50, y - 20], [x + d * 14, y - 4]];
      if (kind) o += L(brow(-1), WT.bold) + L(brow(1), WT.bold);
      else [-1, 1].forEach(d => o += S([[x + d * 92, y - 40], [x + d * 14, y - 16], [x + d * 18, y + 2], [x + d * 90, y - 22], [x + d * 92, y - 40]], WT.edge, hard));
      o += kind ? S(k.earc(x, y + 85, 24, 32, 0, 360), WT.part) : L([[x - 45, y + 92], [x, y + 72], [x + 45, y + 92]], WT.bold);
      return o;
    };
    s += face(210, 410, 1) + face(210, 810, 0);
    // big empty windows, one for each
    s += L(box(420, 235, 370, 350), WT.bold, hard) + L(box(420, 650, 370, 350), WT.bold, hard);
    return s;
  }
};
