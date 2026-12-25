/* The Hat Tower (rough). One small soldier wears nine hats; three are drawn, the rest wait above.
   Layout (page coordinates): soldier head (425,720) r 58; hats stacked on the head, the top three drawn;
   dotted middle line through the soldier for balance; open space above y 380 for the child. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Hat Tower", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { solid, line, dotted, earc, circ, dot, INK, WT } = k;
    let s = "";
    // balance line, drawn first so the figure sits on it
    s += dotted([[425, 230], [425, 1000]], 26, 3.2);
    // ground
    s += line([[150, 1012], [700, 1012]], { w: WT.bold, soft: false });
    // legs (straight shapes: soft false)
    s += solid([[365, 955], [412, 955], [405, 1010], [355, 1010]], { w: WT.bold, soft: false });
    s += solid([[438, 955], [485, 955], [495, 1010], [445, 1010]], { w: WT.bold, soft: false });
    // body
    s += solid([[358, 790], [492, 790], [522, 960], [328, 960]], { w: WT.edge, soft: false });
    // arms, held out to the sides to steady the stack
    s += solid([[358, 812], [300, 842], [262, 892], [280, 904], [322, 868], [368, 848]], { w: WT.bold, soft: false });
    s += solid([[492, 812], [550, 842], [588, 892], [570, 904], [528, 868], [482, 848]], { w: WT.bold, soft: false });
    // head and face
    s += solid(circ(425, 720, 58), { w: WT.edge });
    s += dot(404, 712, 6, INK) + dot(446, 712, 6, INK);
    s += line(earc(425, 728, 22, 16, 20, 160), { w: WT.part });
    // three hats, the bottom one on the head; each brim is a flat ellipse with a crown above
    s += solid(earc(425, 662, 100, 16, -90, 270), { w: WT.edge });
    s += solid([[378, 664], [378, 562], [472, 562], [472, 664]], { w: WT.edge, soft: false });
    s += solid(earc(425, 556, 80, 13, -90, 270), { w: WT.edge });
    s += solid([[392, 558], [392, 472], [458, 472], [458, 558]], { w: WT.edge, soft: false });
    s += solid(earc(425, 466, 56, 10, -90, 270), { w: WT.edge });
    s += solid([[408, 468], [408, 402], [442, 402], [442, 468]], { w: WT.edge, soft: false });
    return s;
  }
};
