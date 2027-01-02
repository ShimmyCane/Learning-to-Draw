// Who Is General Moss? (rough), with an animal inside.
module.exports = {
  rc: { cat: "K", type: 296, level: 1, title: "Who Is General Moss?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // coat
    s += solid(smooth([[60, 1012], [70, 900], [120, 820], [240, 776], [330, 742], [425, 800], [520, 742], [610, 776], [730, 820], [780, 900], [790, 1012]]).concat([[60, 1012]]), { w: WT.edge });
    s += line([[425, 800], [425, 1012]], { w: WT.bold, soft: false });
    s += solid([[330, 730], [425, 800], [372, 872], [290, 764]], { w: WT.edge, soft: false }) + solid([[520, 730], [425, 800], [478, 872], [560, 764]], { w: WT.edge, soft: false });
    for (const y of [890, 940, 990]) s += solid(circ(400, y, 9), { w: WT.part }) + solid(circ(450, y, 9), { w: WT.part });
    // shoulder moss
    for (const [x, d] of [[150, -1], [700, 1]]) {
      for (let i = -3; i <= 3; i++) s += solid(ribbon([[x + i * 20, 842], [x + i * 22 + d * 3, 884], [x + i * 24, 910 - Math.abs(i) * 6]], [11, 10, 5]), { w: WT.part });
      s += solid(smooth([[x - 84, 850], [x - 70, 816], [x, 796], [x + 70, 816], [x + 84, 850], [x, 866], [x - 84, 850]]), { w: WT.edge });
    }
    // one star won, three places to fill
    s += solid(starPts(215, 940, 30, 13), { w: WT.bold, soft: false });
    for (const x of [295, 560, 640]) s += dotted(circ(x, 940, 28), 13, 2);
    // the hat
    s += solid(ribbon([[520, 350], [610, 262], [710, 246], [768, 320]], [14, 30, 32, 3]), { w: WT.bold }) + line(smooth([[530, 340], [612, 266], [706, 250], [758, 306]]), { w: WT.part });
    s += solid(smooth([[300, 400], [306, 300], [360, 232], [450, 220], [530, 262], [556, 340], [552, 400]]).concat([[300, 400]]), { w: WT.edge });
    s += solid(smooth([[150, 392], [200, 330], [270, 372], [425, 396], [580, 372], [650, 330], [702, 392], [620, 440], [425, 458], [230, 440], [150, 392]]), { w: WT.edge });
    s += solid(smooth([[425, 372], [394, 340], [396, 300], [425, 276], [454, 300], [456, 340], [425, 372]]), { w: WT.bold }) + line([[425, 372], [425, 300]], { w: WT.part });
    // where the face may go
    s += dotted(smooth([[292, 462], [270, 560], [310, 680], [360, 740]]), 19, 2.4) + dotted(smooth([[558, 462], [580, 560], [540, 680], [490, 740]]), 19, 2.4);
    // ears to begin from: long, round or pointed
    s += dotted(smooth([[318, 300], [272, 236], [268, 196], [306, 206], [356, 240]]), 12, 2.4) + dotted(smooth([[432, 220], [452, 192], [486, 200], [492, 228]]), 12, 2.4);
    return s;
  }
};
