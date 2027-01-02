// Washing Day (rough).
module.exports = {
  rc: { cat: "K", type: 292, level: 1, title: "Washing Day", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the post on the right, then the pike as a washing line
    s += solid([[742, 420], [766, 420], [770, 980], [738, 980]], { w: WT.edge, soft: false });
    s += solid([[150, 452], [752, 444], [752, 460], [150, 468]], { w: WT.edge, soft: false });
    s += solid([[750, 436], [772, 430], [796, 452], [772, 472], [750, 466]], { w: WT.edge, soft: false });
    const peg = (x, y) => solid([[x - 6, y - 12], [x + 6, y - 12], [x + 5, y + 14], [x - 5, y + 14]], { w: WT.part, soft: false });
    // a shirt, a sock, and room
    s += solid([[318, 466], [396, 465], [428, 506], [402, 528], [388, 512], [390, 606], [326, 607], [326, 512], [310, 530], [286, 506]], { w: WT.edge, soft: false }) + peg(330, 464) + peg(386, 463);
    s += solid(smooth([[450, 466], [486, 466], [486, 540], [522, 560], [512, 584], [466, 578], [450, 548], [450, 466]]), { w: WT.bold }) + peg(468, 462);
    for (const x of [560, 630, 700]) s += peg(x, 458);
    s += dotted([[552, 476], [548, 520], [556, 560]], 14, 2.2);
    // the boar holds the other end
    s += solid(smooth([[66, 985], [62, 800], [90, 660], [160, 620], [240, 660], [276, 800], [280, 985]]).concat([[66, 985]]), { w: WT.edge });
    s += solid(smooth([[100, 590], [80, 520], [104, 470], [140, 512], [150, 570]]), { w: WT.edge });
    s += solid(smooth([[70, 650], [76, 580], [140, 540], [220, 556], [270, 600], [330, 610], [342, 656], [318, 690], [250, 694], [200, 730], [120, 724], [70, 650]]), { w: WT.edge });
    s += solid(smooth([[320, 604], [342, 606], [354, 646], [342, 690], [320, 690], [308, 648], [320, 604]]), { w: WT.bold }) + dot(332, 634, 4, INK) + dot(332, 662, 4, INK);
    s += line(earc(206, 604, 18, 12, 180, 360), { w: WT.bold }) + line(smooth([[236, 680], [262, 696], [292, 688]]), { w: WT.bold });
    s += solid(smooth([[240, 690], [236, 656], [252, 628], [262, 662], [262, 692]]), { w: WT.bold });
    s += solid(ribbon([[120, 780], [96, 640], [150, 480]], [32, 24, 18]), { w: WT.edge, close: false }) + solid(circ(154, 460, 26), { w: WT.edge });
    // a basket, still full
    s += solid(smooth([[420, 880], [436, 978], [500, 986], [590, 980], [612, 880]]).concat([[420, 880]]), { w: WT.edge });
    s += line(smooth([[428, 916], [515, 930], [604, 914]]), { w: WT.part }) + line(smooth([[432, 950], [515, 962], [598, 948]]), { w: WT.part });
    s += solid(smooth([[436, 878], [456, 840], [500, 866], [540, 834], [596, 878]]), { w: WT.bold, close: false });
    s += line([[55, 990], [798, 990]], { w: WT.part, soft: false });
    return s;
  }
};
