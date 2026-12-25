module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Moustache Museum", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, dotted, earc, ribbon, WT } = k;
    let s = "";
    const frame = (cx, top) => {
      const L = cx - 110, R = cx + 110, B = top + 260;
      let o = line([[L, top], [R, top], [R, B], [L, B]], { w: WT.edge, close: true, soft: false });
      o += line([[L + 16, top + 16], [R - 16, top + 16], [R - 16, B - 16], [L + 16, B - 16]], { w: WT.part, close: true, soft: false });
      // the face is missing: a dotted oval shows where it would be
      o += dotted(earc(cx, top + 120, 74, 96, 0, 360, 60), 22, 3.4);
      // the moustache: one ribbon, curled up at both ends
      const keys = [[-86, -22], [-62, 4], [-30, 10], [-4, 0], [4, 0], [30, 10], [62, 4], [86, -22]];
      o += solid(ribbon(keys.map(p => [cx + p[0], top + 120 + p[1]]), [5, 14, 16, 9, 9, 16, 14, 5]), { w: WT.part, soft: true });
      // the brass label under the frame
      o += solid([[cx - 60, B + 22], [cx + 60, B + 22], [cx + 60, B + 46], [cx - 60, B + 46]], { w: WT.fine, soft: false });
      return o;
    };
    s += frame(170, 240) + frame(425, 240) + frame(680, 240);
    s += frame(290, 620) + frame(560, 620);
    return s;
  }
};
