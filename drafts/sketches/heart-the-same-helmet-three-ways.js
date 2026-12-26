module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Same Helmet, Three Ways", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // front
    const front = (x, y) => {
      let o = "";
      for (const d of [-1, 1]) o += solid(ribbon([[x + d * 80, y - 20], [x + d * 140, y - 40], [x + d * 150, y - 120]], [24, 15, 3]), { w: WT.edge });
      o += solid(smooth([[x - 100, y + 130], [x - 105, y], [x - 70, y - 90], [x, y - 120], [x + 70, y - 90], [x + 105, y], [x + 100, y + 130], [x, y + 160], [x - 100, y + 130]]), { w: WT.edge });
      o += solid(ribbon([[x, y - 118], [x + 5, y - 165], [x + 50, y - 185], [x + 85, y - 150]], [10, 26, 24, 3]), { w: WT.bold });
      o += solid([[x - 85, y + 5], [x + 85, y + 5], [x + 82, y + 30], [x - 82, y + 30]], { w: WT.part, soft: false });
      o += line([[x, y - 118], [x, y + 5]], { w: WT.part }) + line([[x, y + 30], [x, y + 160]], { w: WT.part });
      for (const d of [-1, 1]) for (let i = 0; i < 3; i++) o += solid(circ(x + d * (25 + i * 20), y + 75 + i * 6, 6), { w: WT.small });
      return o;
    };
    s += front(230, 420);
    // side, looking left
    const x = 610, y = 420;
    s += solid(smooth([[x - 95, y + 140], [x - 135, y + 45], [x - 85, y - 80], [x + 5, y - 120], [x + 90, y - 70], [x + 105, y + 40], [x + 135, y + 120], [x + 30, y + 130], [x - 95, y + 140]]), { w: WT.edge });
    s += solid(ribbon([[x, y - 118], [x + 20, y - 165], [x + 90, y - 180], [x + 160, y - 110], [x + 165, y - 40]], [10, 28, 30, 18, 3]), { w: WT.bold });
    s += solid(ribbon([[x + 5, y - 25], [x - 45, y - 55], [x - 60, y - 130]], [24, 15, 3]), { w: WT.edge });
    s += solid([[x - 118, y + 5], [x - 25, y + 5], [x - 25, y + 30], [x - 124, y + 30]], { w: WT.part, soft: false });
    s += solid(circ(x + 8, y + 18, 17), { w: WT.part });
    for (let i = 0; i < 3; i++) s += solid(circ(x - 95 + i * 22, y + 75 + i * 4, 6), { w: WT.small });
    s += line([[50, 615], [800, 615]], { w: WT.fine, c: GUIDE, soft: false });
    // the back: only the outline, big
    const bx = 425, by = 822;
    s += line(smooth([[bx - 145, by + 160], [bx - 155, by], [bx - 100, by - 115], [bx, by - 150], [bx + 100, by - 115], [bx + 155, by], [bx + 145, by + 160], [bx, by + 190], [bx - 145, by + 160]]), { w: WT.bold, c: PREV, dash: "14 12" });
    return s;
  }
};
