module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Forge", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // the glowing blade: rays leave it
    for (let a = 0; a < 360; a += 24) { const r = a * Math.PI / 180, p = q => [545 + q * 1.6 * Math.cos(r), 690 + q * 0.75 * Math.sin(r)]; s += line([p(105), p(a % 48 ? 135 : 155)], { w: WT.small, c: PREV, soft: false }); }
    // smith: a big bent back, apron, head
    s += solid(smooth([[120, 990], [95, 780], [130, 540], [240, 430], [360, 460], [390, 570], [330, 680], [350, 990], [120, 990]]), { w: WT.edge });
    s += line([[260, 620], [235, 720], [230, 985]], { w: WT.part });
    s += solid(circ(350, 390, 80), { w: WT.edge });
    s += solid(smooth([[290, 420], [320, 500], [390, 530], [430, 470], [425, 410], [370, 440], [290, 420]]), { w: WT.bold });
    s += line([[272, 370], [350, 345], [428, 368]], { w: WT.bold }) + dot(388, 385, 7, INK) + line([[372, 366], [410, 372]], { w: WT.part });
    // hammer arm raised
    s += solid(ribbon([[250, 510], [180, 400], [215, 290]], [48, 34, 22]), { w: WT.edge });
    s += line([[205, 320], [265, 215]], { w: WT.edge, soft: false });
    s += solid([[220, 205], [250, 192], [325, 245], [300, 285], [220, 232]], { w: WT.edge, soft: false });
    s += solid(circ(214, 297, 28), { w: WT.bold });
    // anvil
    s += solid([[420, 740], [700, 740], [780, 752], [690, 795], [610, 800], [590, 880], [660, 940], [660, 975], [450, 975], [450, 940], [515, 880], [500, 800], [420, 785]], { w: WT.edge, soft: false });
    // blade and tongs
    s += solid([[420, 705], [690, 690], [760, 708], [695, 732], [420, 738]], { w: WT.edge, soft: false });
    s += solid(ribbon([[300, 580], [360, 690], [435, 718]], [38, 26, 18]), { w: WT.edge });
    s += solid(circ(435, 720, 25), { w: WT.bold });
    // shading started, farthest from the glow
    for (let y = 700; y <= 970; y += 22) s += line([[118, y + 26], [180, y]], { w: WT.fine, soft: false });
    for (let y = 708; y <= 960; y += 44) s += line([[122, y], [175, y + 24]], { w: WT.fine, soft: false });
    return s;
  }
};
