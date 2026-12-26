module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Lion Dance", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // four legs first, so the cloth hides their tops
    const leg = (hx, hy, kx, ky, fx, fy, d) => solid(ribbon([[hx, hy], [kx, ky], [fx, fy]], [30, 22, 16]), { w: WT.bold })
      + solid([[fx - 20, fy - 8], [fx + 18, fy - 8], [fx + 22 + 34 * d, fy + 22], [fx + 14 + 34 * d, fy + 36], [fx - 22, fy + 34]], { w: WT.bold });
    s += leg(440, 640, 405, 760, 420, 880, -0.2) + leg(490, 640, 550, 750, 520, 850, 0.8);
    s += leg(650, 620, 625, 750, 650, 890, 0.2) + leg(700, 620, 760, 730, 735, 850, 0.8);
    // the long cloth body, waving
    const top = [[300, 420], [420, 350], [530, 420], [640, 440], [720, 355], [775, 335]];
    const bot = [[775, 480], [730, 640], [640, 690], [520, 650], [410, 690], [300, 660]];
    s += solid(smooth(top).concat([[775, 335]], smooth(bot)), { w: WT.edge, soft: false });
    // scalloped fringe under the body
    for (let i = 0; i < bot.length - 1; i++) { const a = bot[i], b = bot[i + 1]; s += line([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 36], b], { w: WT.part }); }
    // a few scales started
    for (const [x, y] of [[360, 500], [410, 500], [460, 500], [385, 540], [435, 540]]) s += line(earc(x, y, 25, 30, 0, 180, 14), { w: WT.small });
    s += solid(ribbon([[755, 370], [775, 290], [740, 240], [705, 270]], [20, 13, 9, 4]), { w: WT.bold });
    // the great head
    s += solid(smooth([[90, 400], [120, 300], [220, 250], [330, 290], [370, 400], [340, 480], [200, 500], [100, 470], [90, 400]]), { w: WT.edge });
    s += solid(ribbon([[215, 265], [220, 215], [255, 195]], [22, 14, 5]), { w: WT.bold });
    for (const x of [165, 280]) { s += solid(circ(x, 350, 46), { w: WT.edge }) + solid(circ(x - 6, 356, 20), { w: WT.part }) + dot(x - 8, 358, 8, INK); s += line([[x - 58, 312], [x - 20, 285], [x + 20, 287], [x + 54, 312]], { w: WT.bold }); }
    s += solid(earc(218, 418, 48, 28, 0, 360, 30), { w: WT.part });
    // open mouth: lower jaw and teeth
    s += solid(smooth([[105, 468], [220, 490], [345, 466], [320, 570], [220, 610], [125, 565], [105, 468]]), { w: WT.edge });
    for (let x = 140; x <= 290; x += 37) s += solid([[x, 486], [x + 15, 515], [x + 30, 488]], { w: WT.small, soft: false });
    for (const [x, y] of [[140, 580], [180, 602], [225, 612], [270, 602], [310, 574]]) s += line([[x, y], [x - 8, y + 40], [x + 5, y + 72]], { w: WT.part });
    s += line([[50, 935], [330, 928], [560, 940], [800, 930]], { w: WT.part });
    return s;
  }
};
