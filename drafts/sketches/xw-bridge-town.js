// The Town on the Bridge (rough). Riverton builds from both banks at once. The child builds the middle.
module.exports = {
  rc: { cat: "K", type: 288, level: 2, title: "The Town on the Bridge", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // far hills, river
    for (const [x, y, L] of [[330, 940, 90], [470, 965, 110], [390, 900, 70], [300, 985, 60], [560, 920, 60]]) s += line(smooth([[x, y], [x + L * .25, y - 9], [x + L * .5, y], [x + L * .75, y + 9], [x + L, y]]), { w: WT.part });
    // the deck to come
    s += dotted(smooth([[292, 594], [425, 584], [558, 594]]), 18, 2.3) + dotted(smooth([[292, 626], [425, 616], [558, 626]]), 18, 2.3);
    const side = m => { const X = x => m ? 850 - x : x, M = a => a.map(([x, y]) => [X(x), y]); let g = "";
      g += solid(M(smooth([[54, 620], [150, 614], [176, 680], [160, 780], [186, 880], [210, 1012]]).concat([[54, 1012]])), { w: WT.edge, soft: false });
      // pier, half arch and deck, broken off
      g += solid(M([[222, 640], [262, 640], [262, 1000], [222, 1000]]), { w: WT.edge, soft: false });
      g += solid(M([[54, 612], [292, 594], [284, 606], [298, 614], [288, 626]].concat(smooth([[288, 626], [270, 660], [262, 710]]), [[222, 710]], smooth([[222, 710], [206, 664], [172, 650]]), [[54, 660]])), { w: WT.edge, soft: false });
      for (const [x, y] of [[230, 760], [240, 810], [230, 860], [240, 910]]) g += line(M([[x, y], [x + 18, y]]), { w: WT.small });
      return g; };
    s += side(false) + side(true);
    const box = (x, y, w, h, o = WT.bold) => solid([[x, y], [x, y - h], [x + w, y - h], [x + w, y]], { w: o, soft: false });
    const win = (x, y) => solid(smooth([[x - 9, y], [x - 9, y - 18], [x, y - 28], [x + 9, y - 18], [x + 9, y]]).concat([[x - 9, y]]), { w: WT.part });
    // left bank: tall and thin, leaning out a little
    s += box(70, 609, 74, 190) + solid([[58, 419], [107, 336], [156, 419]], { w: WT.edge, soft: false }) + win(92, 470) + win(122, 470) + win(107, 540);
    s += box(150, 604, 64, 120) + solid(smooth([[138, 486], [150, 446], [182, 430], [214, 446], [226, 486], [182, 494], [138, 486]]), { w: WT.edge }) + win(182, 550);
    s += box(222, 598, 52, 180) + solid([[214, 418], [248, 330], [282, 418]], { w: WT.edge, soft: false }) + win(248, 470) + win(248, 530);
    s += line([[248, 330], [248, 284]], { w: WT.bold }) + solid(smooth([[248, 286], [272, 280], [294, 294], [312, 288], [306, 316], [280, 318], [248, 312]]), { w: WT.part });
    // right bank: round and low
    s += box(576, 598, 78, 92) + solid(smooth([[560, 512], [574, 460], [615, 436], [656, 460], [670, 512], [615, 520], [560, 512]]), { w: WT.edge }) + win(615, 568);
    s += box(668, 606, 104, 150) + solid(smooth([[654, 462], [672, 390], [720, 350], [768, 390], [786, 462], [720, 472], [654, 462]]), { w: WT.edge }) + win(698, 530) + win(742, 530);
    // a rope thrown across, with a basket
    s += line(smooth([[248, 400], [340, 446], [425, 458], [520, 440], [590, 444]]), { w: WT.part });
    s += line([[410, 458], [398, 496]], { w: WT.small }) + line([[440, 457], [452, 496]], { w: WT.small }) + solid(smooth([[394, 496], [400, 528], [425, 538], [450, 528], [456, 496]]).concat([[394, 496]]), { w: WT.bold });
    // a small boat below
    s += solid(smooth([[366, 850], [384, 878], [426, 884], [470, 876], [490, 846]]).concat([[366, 850]]), { w: WT.bold }) + line([[424, 848], [424, 770]], { w: WT.bold }) + solid(smooth([[424, 772], [470, 800], [478, 836], [424, 838]]), { w: WT.part });
    return s;
  }
};
