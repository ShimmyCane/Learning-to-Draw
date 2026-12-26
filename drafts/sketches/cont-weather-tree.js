/* One Tree, Four Times (rough). One quarter is spring; the child makes the other seasons. */
module.exports = {
  rc: { cat: "K", type: 242, level: 2, title: "One Tree, Four Times", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    const CX = 425, CY = 500;
    // crown in four quarters
    const crown = []; for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2, b = 1 + 0.045 * Math.abs(Math.sin(a * 12)); crown.push([CX + 345 * b * Math.cos(a), CY + 285 * b * Math.sin(a)]); }
    s += line(crown, { w: WT.edge, soft: false });
    s += line([[CX, 208], [CX, 792]], { w: WT.part, dash: "12 10", soft: false }) + line([[72, CY], [778, CY]], { w: WT.part, dash: "12 10", soft: false });
    // trunk and one branch into each quarter
    s += solid(smooth([[330, 930], [378, 880], [392, 760], [388, 640], [425, 610], [462, 640], [458, 760], [472, 880], [520, 930], [425, 915], [330, 930]]), { w: WT.edge });
    const br = (pts, w) => solid(ribbon(pts, w), { w: WT.bold });
    s += br([[408, 660], [350, 560], [260, 430], [185, 372]], [24, 18, 10, 4]) + br([[442, 660], [505, 560], [590, 430], [672, 372]], [24, 18, 10, 4]);
    s += br([[400, 720], [320, 660], [240, 625], [170, 620]], [18, 13, 8, 3]) + br([[450, 720], [530, 660], [610, 625], [682, 620]], [18, 13, 8, 3]);
    s += br([[300, 484], [295, 400], [325, 320]], [9, 6, 3]) + br([[550, 484], [555, 400], [525, 320]], [9, 6, 3]);
    // spring, top left
    const flower = (x, y, r) => { let o = ""; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; o += solid(circ(x + r * Math.cos(a), y + r * Math.sin(a), r * 0.68, 18), { w: WT.part }); } return o + solid(circ(x, y, r * 0.45, 14), { w: WT.part }); };
    s += flower(183, 370, 22) + flower(326, 312, 21) + flower(262, 420, 17) + flower(150, 455, 15) + flower(372, 405, 18) + flower(250, 290, 16);
    // one start in each other quarter
    s += solid(smooth([[672, 372], [690, 330], [725, 322], [712, 358], [672, 372]]), { w: WT.part }) + line([[672, 372], [712, 334]], { w: WT.small });
    s += line([[170, 620], [168, 650]], { w: WT.part }) + solid(circ(168, 672, 22, 24), { w: WT.bold });
    const fl = (x, y, r) => [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r, n = Math.sin(a * Math.PI / 180) * r; return line([[x - c, y - n], [x + c, y + n]], { w: WT.part, soft: false }); }).join("");
    s += fl(668, 580, 18);
    // ground and a fox curled at the foot
    s += line(smooth([[55, 940], [200, 925], [425, 935], [650, 922], [795, 940]]), { w: WT.bold });
    const x = 610, y = 960;
    s += solid(smooth([[x - 80, y], [x - 60, y - 58], [x + 20, y - 76], [x + 96, y - 40], [x + 90, y + 20], [x, y + 36], [x - 80, y]]), { w: WT.bold });
    s += solid(smooth([[x + 94, y - 20], [x + 110, y + 26], [x + 40, y + 52], [x - 50, y + 46], [x - 72, y + 28], [x, y + 22], [x + 60, y + 12], [x + 94, y - 20]]), { w: WT.bold });
    s += line([[x - 30, y + 24], [x - 22, y + 48]], { w: WT.part });
    s += solid([[x - 100, y - 40], [x - 104, y - 84], [x - 66, y - 52]], { w: WT.part, soft: false }) + solid([[x - 46, y - 52], [x - 22, y - 86], [x - 14, y - 36]], { w: WT.part, soft: false });
    s += solid(smooth([[x - 130, y + 8], [x - 104, y - 42], [x - 60, y - 56], [x - 16, y - 40], [x - 26, y], [x - 80, y + 22], [x - 130, y + 8]]), { w: WT.bold });
    s += solid(circ(x - 128, y + 8, 9, 14), { w: WT.part });
    [[x - 90, y - 18], [x - 48, y - 22]].forEach(([a, b]) => s += line(earc(a, b, 11, 7, 15, 165, 8), { w: WT.part }));
    return s;
  }
};
