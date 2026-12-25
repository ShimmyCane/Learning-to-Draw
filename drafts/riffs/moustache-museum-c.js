module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Moustache That Grew", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    const panel = (x, y, n) => {
      const cx = x + 180, cy = y + 180;
      let o = R(x, y, x + 360, y + 390, WT.edge);
      o += C(cx, cy, 100, WT.edge);
      for (const d of [-1, 1]) o += C(cx + d * 36, cy - 36, 17) + k.dot(cx + d * 36, cy - 34, 7, k.INK);
      o += E(cx, cy + 4, 18, 22);
      if (n) {
        const g = [0, 0.45, 0.95, 1.7][n];
        for (const d of [-1, 1]) o += S(k.ribbon([[cx, cy + 40], [cx + d * 40 * g, cy + 40 + 16 * g], [cx + d * 82 * g, cy + 40 + 8 * g], [cx + d * 98 * g, cy + 40 - 24 * g]], [7 + 4 * g, 7 + 12 * g, 5 + 8 * g, 3]), WT.bold);
      } else o += L([[cx - 30, cy + 55], [cx, cy + 66], [cx + 30, cy + 55]], WT.part);
      o += k.text(x + 34, y + 50, String(n + 1), { size: 34, anchor: "middle", font: "gear", weight: 700 });
      return o;
    };
    s += panel(55, 215, 1).replace(/>2<\/text>/, ">1</text>");
    s += panel(435, 215, 2).replace(/>3<\/text>/, ">2</text>");
    s += panel(55, 625, 3).replace(/>4<\/text>/, ">3</text>");
    s += R(435, 625, 795, 1015, WT.edge) + k.text(469, 675, "4", { size: 34, anchor: "middle", font: "gear", weight: 700 });

    return s;
  }
};
