/* The Wind Has Your Hat (rough). An old-map wind head blows; the child draws what else flies. */
module.exports = {
  rc: { cat: "K", type: 243, level: 1, title: "The Wind Has Your Hat", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    // breath
    const gust = (p, w) => line(smooth(p, 10), { w: w || WT.part });
    s += gust([[292, 370], [420, 330], [560, 300], [690, 320], [735, 368], [700, 404], [668, 382], [680, 356]], WT.bold);
    s += gust([[300, 405], [430, 440], [540, 510], [660, 510], [785, 455]], WT.bold);
    s += gust([[268, 450], [330, 540], [440, 600], [540, 590], [590, 545], [560, 512], [522, 528]], WT.bold);
    s += gust([[320, 388], [450, 385], [600, 405], [785, 370]]);
    s += gust([[500, 660], [620, 650], [700, 610], [785, 610]]);
    // wind head in a cloud
    const cloud = []; [[105, 260, 55], [185, 228, 38], [262, 265, 58], [300, 340, 50], [110, 360, 60], [130, 450, 58], [220, 478, 52], [190, 350, 120]].forEach(([x, y, r]) => s += solid(circ(x, y, r, 40), { w: WT.bold }));
    s += solid(smooth([[105, 300], [190, 262], [270, 300], [300, 372], [318, 420], [270, 455], [190, 470], [112, 420], [90, 360], [105, 300]]), { w: WT.edge });
    s += line(earc(160, 332, 24, 13, 195, 345, 10), { w: WT.bold }) + line(earc(238, 320, 24, 13, 195, 345, 10), { w: WT.bold });
    s += dot(170, 346, 7, INK) + dot(248, 334, 7, INK);
    s += solid(circ(146, 398, 38, 36), { w: WT.part });
    s += solid(circ(270, 380, 30, 30), { w: WT.part });
    s += line(smooth([[216, 348], [204, 376], [228, 380]]), { w: WT.part });
    s += solid(earc(276, 420, 17, 21, 0, 360, 24), { w: WT.bold });
    // the hat in flight
    s += solid(smooth([[560, 250], [636, 225], [712, 252], [640, 272], [560, 250]]), { w: WT.bold });
    s += solid(smooth([[598, 252], [604, 206], [640, 195], [676, 210], [674, 254], [636, 262], [598, 252]]), { w: WT.bold });
    s += line(smooth([[600, 236], [638, 244], [674, 238]]), { w: WT.part });
    // hill
    s += line(smooth([[55, 960], [180, 900], [330, 900], [470, 960], [640, 990], [795, 965]]), { w: WT.edge });
    // llama, leaning into it, scarf streaming
    [[152, 830], [186, 835], [268, 835], [302, 830]].forEach(([x, y]) => s += solid([[x, y], [x + 22, y], [x + 14, 905], [x - 8, 905]], { w: WT.part, soft: false }));
    s += solid(smooth([[130, 790], [180, 755], [250, 765], [320, 760], [345, 815], [310, 858], [220, 848], [150, 862], [130, 790]]), { w: WT.edge });
    s += solid(smooth([[136, 790], [108, 780], [100, 815], [132, 812]]), { w: WT.part });
    s += solid(smooth([[275, 790], [282, 700], [275, 640], [325, 630], [335, 710], [342, 795]]), { w: WT.edge });
    s += solid(smooth([[272, 640], [248, 575], [262, 562], [295, 620]]), { w: WT.bold }) + solid(smooth([[298, 618], [296, 552], [312, 548], [322, 622]]), { w: WT.bold });
    s += solid(smooth([[266, 650], [280, 614], [325, 610], [375, 635], [372, 668], [330, 676], [285, 678], [266, 650]]), { w: WT.edge });
    s += line(earc(312, 640, 11, 7, 15, 165, 8), { w: WT.part }) + line([[350, 658], [370, 652]], { w: WT.part });
    s += solid(ribbon([[300, 708], [380, 690], [450, 725], [520, 695], [580, 712]], [14, 15, 17, 19, 21]), { w: WT.bold });
    s += solid(ribbon([[278, 710], [308, 716], [338, 705]], [15, 15, 15]), { w: WT.bold });
    [590, 601].forEach((x, i) => s += line([[578, 700 + i * 18], [610, 696 + i * 22]], { w: WT.part }));
    // one leaf, then room on the swirls
    s += solid(smooth([[430, 280], [462, 248], [500, 250], [476, 282], [430, 280]]), { w: WT.part }) + line([[420, 288], [490, 255]], { w: WT.small });
    s += dotted(smooth([[640, 750], [690, 700], [740, 750], [690, 800], [640, 750]], 10), 16, 2.4) + dotted(smooth([[690, 800], [670, 850], [695, 890]], 10), 15, 2.4);
    return s;
  }
};
