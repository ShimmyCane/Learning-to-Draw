// Carry It Together (rough).
module.exports = {
  rc: { cat: "K", type: 303, level: 2, title: "Carry It Together", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    s += text(425, 214, "Take turns. Join two dots to make one piece of road.", { size: 22, anchor: "middle" });
    s += text(425, 244, "Link both homes to the big bowl. You win together!", { size: 22, anchor: "middle" });
    const pond = (x, y) => solid(smooth([[x - 58, y], [x - 30, y - 34], [x + 34, y - 30], [x + 60, y + 4], [x + 24, y + 34], [x - 36, y + 30], [x - 58, y]]), { w: WT.bold }) + line(smooth([[x - 26, y], [x - 8, y - 8], [x + 8, y], [x + 26, y - 6]]), { w: WT.small });
    for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) s += dot(105 + i * 80, 400 + j * 80, 5, INK);
    s += pond(305, 520) + pond(545, 680) + pond(225, 760);
    // the big bowl
    s += solid(smooth([[325, 300], [345, 362], [425, 380], [505, 362], [525, 300]]).concat([[325, 300]]), { w: WT.edge }) + line(earc(425, 300, 100, 20, 0, 360, 44), { w: WT.edge });
    // two homes: a boar's and a rabbit's
    const home = (x, snout) => { let g = solid([[x - 66, 1012], [x - 66, 950], [x, 904], [x + 66, 950], [x + 66, 1012]], { w: WT.edge, soft: false });
      if (snout) g += solid(circ(x, 972, 26), { w: WT.bold }) + solid(earc(x, 980, 13, 10, 0, 360, 20), { w: WT.part }) + dot(x - 5, 980, 2.5, INK) + dot(x + 5, 980, 2.5, INK) + dot(x - 10, 964, 3, INK) + dot(x + 10, 964, 3, INK);
      else g += solid(ribbon([[x - 12, 968], [x - 20, 936]], [9, 6]), { w: WT.bold }) + solid(ribbon([[x + 12, 968], [x + 20, 936]], [9, 6]), { w: WT.bold }) + solid(circ(x, 982, 23), { w: WT.bold }) + dot(x - 8, 978, 3, INK) + dot(x + 8, 978, 3, INK) + dot(x, 990, 3, INK);
      return g; };
    s += home(122, true) + home(728, false);
    return s;
  }
};
