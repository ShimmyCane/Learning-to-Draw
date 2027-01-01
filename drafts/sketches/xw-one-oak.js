// One Oak, One Town (rough). All of Oakfield lives in one tree. One room is furnished; the rest are waiting.
module.exports = {
  rc: { cat: "K", type: 290, level: 1, title: "One Oak, One Town", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // crown
    s += solid(smooth([[300, 660], [210, 690], [130, 660], [110, 600], [66, 540], [84, 460], [70, 390], [130, 330], [170, 270], [260, 256], [320, 212], [410, 230], [490, 200], [570, 240], [660, 250], [710, 320], [772, 380], [764, 460], [790, 540], [740, 610], [710, 670], [620, 690], [550, 660]], 4), { w: WT.edge, close: false });
    // trunk and roots over it
    s += solid(smooth([[300, 560], [318, 680], [310, 800], [270, 900], [180, 960], [110, 985]]).concat(smooth([[110, 985], [250, 972], [330, 990], [425, 970], [520, 990], [610, 970], [740, 985]]), smooth([[740, 985], [650, 950], [580, 890], [545, 800], [535, 680], [550, 560]])), { w: WT.edge, close: false });
    s += line(smooth([[330, 620], [350, 700], [342, 800]]), { w: WT.small }) + line(smooth([[520, 640], [505, 740], [516, 830]]), { w: WT.small });
    // branches to the rooms
    s += line(smooth([[300, 560], [260, 520], [220, 510]]), { w: WT.bold }) + line(smooth([[550, 560], [600, 530], [630, 520]]), { w: WT.bold });
    const rooms = [[205, 450, 84], [410, 345, 88], [625, 445, 92], [425, 575, 88], [425, 745, 62]];
    rooms.forEach(([x, y, r]) => s += solid(circ(x, y, r + 11), { w: WT.part }) + solid(circ(x, y, r), { w: WT.edge }));
    // ladders join them
    const ladder = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1]) / d * 11, (b[0] - a[0]) / d * 11]; let g = [1, -1].map(i => line([[a[0] + n[0] * i, a[1] + n[1] * i], [b[0] + n[0] * i, b[1] + n[1] * i]], { w: WT.part, soft: false })).join(""); for (let t = 10; t < d; t += 15) { const p = [a[0] + (b[0] - a[0]) * t / d, a[1] + (b[1] - a[1]) * t / d]; g += line([[p[0] + n[0], p[1] + n[1]], [p[0] - n[0], p[1] - n[1]]], { w: WT.part, soft: false }); } return g; };
    s += ladder([286, 400], [326, 376]) + ladder([498, 375], [534, 400]) + ladder([417, 444], [420, 476]) + ladder([560, 520], [510, 545]);
    // the one furnished room: a hammock, a lamp, a sleeper
    s += line([[205, 366], [205, 396]], { w: WT.part }) + solid(smooth([[187, 418], [192, 398], [218, 398], [223, 418]]).concat([[187, 418]]), { w: WT.part });
    s += solid(smooth([[146, 462], [170, 446], [204, 452], [240, 462], [262, 458], [236, 500], [200, 508], [166, 494], [146, 462]]), { w: WT.bold });
    s += line([[146, 462], [124, 444]], { w: WT.bold }) + line([[262, 458], [286, 444]], { w: WT.bold });
    s += solid(smooth([[158, 440], [150, 408], [170, 432]]), { w: WT.part }) + solid(smooth([[174, 434], [182, 404], [190, 442]]), { w: WT.part });
    s += solid(smooth([[152, 462], [156, 434], [182, 432], [190, 456]]), { w: WT.bold, close: false }) + line(earc(172, 448, 6, 4, 10, 170), { w: WT.part });
    s += line(smooth([[134, 496], [205, 506], [276, 496]]), { w: WT.small });
    // the front door
    s += solid(smooth([[382, 974], [382, 880], [425, 842], [468, 880], [468, 974]]).concat([[382, 974]]), { w: WT.edge }) + dot(454, 920, 5, INK);
    s += line([[55, 992], [798, 992]], { w: WT.part, soft: false });
    return s;
  }
};
