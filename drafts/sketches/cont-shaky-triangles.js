/* Triangle Towers (rough). Two players join dots; whoever closes a triangle colours it. 25 triangles, so no tie. */
module.exports = {
  rc: { cat: "K", type: 225, level: 2, title: "Triangle Towers", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, text, INK, WT } = k;
    let s = "";
    s += text(425, 222, "Take turns: draw one line. Close a triangle, colour it.", { size: 27, anchor: "middle" });
    s += text(425, 256, "Most triangles wins.", { size: 27, anchor: "middle" });
    for (let r = 0; r <= 5; r++) for (let i = 0; i <= r; i++) s += dot(425 + (i - r / 2) * 134, 296 + r * 100, 7, INK);
    // kangaroo, left player
    s += solid(ribbon([[115, 935], [92, 880], [75, 852]], [17, 20, 6]), { w: WT.bold }) + solid(ribbon([[170, 935], [180, 878], [188, 848]], [17, 20, 6]), { w: WT.bold });
    s += solid(smooth([[95, 1008], [105, 940], [145, 915], [185, 940], [215, 975], [235, 988], [220, 1010], [175, 1010], [95, 1008]]), { w: WT.edge });
    s += dot(128, 950, 6, INK) + dot(165, 950, 6, INK) + solid(earc(218, 982, 13, 10, 0, 360, 16), { w: WT.bold }) + line([[180, 993], [200, 1000], [218, 996]], { w: WT.part });
    // eagle, right player
    s += solid(smooth([[765, 1010], [770, 945], [735, 905], [690, 905], [655, 935], [665, 975], [690, 1010], [765, 1010]]), { w: WT.edge });
    s += solid(smooth([[668, 932], [630, 938], [605, 965], [614, 998], [632, 976], [668, 972]]), { w: WT.bold });
    s += line([[668, 955], [640, 958], [616, 978]], { w: WT.part });
    s += solid(circ(700, 942, 11, 16), { w: WT.part }) + dot(697, 943, 5, INK) + line([[682, 920], [722, 930]], { w: WT.bold, soft: false });
    s += line([[690, 1010], [700, 985], [718, 1002], [730, 978], [748, 996], [766, 970]], { w: WT.part, soft: false });
    // each player's mark to copy inside a triangle
    s += line(smooth([[265, 985], [285, 950], [325, 930], [318, 965], [280, 990], [265, 985]]), { w: WT.part }) + line([[258, 998], [318, 938]], { w: WT.small, soft: false });
    s += solid(earc(550, 975, 22, 26, 0, 360, 24), { w: WT.part }) + [[524, 942], [545, 930], [568, 932], [584, 948]].map(([x, y]) => solid(circ(x, y, 8, 12), { w: WT.small })).join("");
    return s;
  }
};
