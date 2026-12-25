module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Persian Garden From All Sides", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, circ, earc, WT } = k;
    let s = "";
    const L = 120, Rr = 730, T = 640, B = 1000;
    // trees from the side, standing on the back edge of the garden
    const round = (x) => solid([[x - 5, T], [x - 5, 560], [x + 5, 560], [x + 5, T]], { w: WT.part, soft: false }) + line(circ(x, 500, 58), { w: WT.edge, close: true, fill: "#fff" });
    const cypress = (x) => solid([[x - 5, T], [x - 5, 600], [x + 5, 600], [x + 5, T]], { w: WT.part, soft: false }) + line(earc(x, 470, 36, 130, 0, 360, 60), { w: WT.edge, close: true, fill: "#fff" });
    s += round(190) + cypress(300) + round(425) + cypress(560) + round(670);
    // the garden from above: a walled rectangle, cross paths, and a pool in the middle
    s += line([[L, T], [Rr, T], [Rr, B], [L, B]], { w: WT.edge, close: true, soft: false });
    s += line([[L, 820], [Rr, 820]], { w: WT.part, soft: false });
    s += line([[425, T], [425, B]], { w: WT.part, soft: false });
    s += solid([[365, 775], [485, 775], [485, 865], [365, 865]], { w: WT.part, soft: false });
    s += line([[381, 791], [469, 791], [469, 849], [381, 849]], { w: WT.fine, close: true, soft: false });
    return s;
  }
};
