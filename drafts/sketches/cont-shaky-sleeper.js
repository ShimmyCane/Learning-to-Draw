/* The Sleeping Mountain (rough). A giant panda dozes; her back is a quiet volcano. The child draws what puffs out. */
module.exports = {
  rc: { cat: "K", type: 220, level: 2, title: "The Sleeping Mountain", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    // the mountain is her back
    s += solid([[70, 920], [120, 780], [230, 660], [320, 520], [355, 455], [430, 470], [505, 450], [560, 540], [650, 650], [745, 770], [780, 900], [700, 950], [200, 950]], { w: WT.edge });
    s += solid(earc(430, 462, 76, 20, 0, 360, 40), { w: WT.bold });
    // gullies and fur
    [[[380, 484], [360, 540], [378, 580], [350, 630]], [[480, 482], [505, 540], [488, 590]], [[640, 700], [680, 730], [690, 770]]].forEach(p => s += line(p, { w: WT.small }));
    // the first puffs, then a start for the child
    s += solid(smooth([[420, 455], [396, 428], [412, 402], [405, 372], [438, 362], [460, 338], [492, 352], [504, 382], [478, 398], [466, 424], [446, 455]]), { w: WT.part });
    s += dotted(circ(440, 272, 52, 40), 18, 2.4);
    // haunch and hind paw, tail end
    s += line([[575, 905], [552, 850], [566, 790], [610, 752], [668, 746], [722, 776], [756, 840]], { w: WT.bold });
    s += solid(earc(668, 920, 76, 36, 0, 360, 36), { w: WT.bold });
    [636, 670, 704].forEach(x => s += solid(circ(x, 905, 9, 14), { w: WT.small }));
    // head resting on the paws
    s += solid(circ(150, 728, 36, 30), { w: WT.bold }) + solid(circ(330, 728, 36, 30), { w: WT.bold });
    s += solid(circ(150, 732, 18, 20), { w: WT.small }) + solid(circ(330, 732, 18, 20), { w: WT.small });
    s += solid(earc(240, 820, 128, 108, 0, 360, 60), { w: WT.edge });
    [-1, 1].forEach(sg => {
      s += line(smooth([[240 + sg * 28, 798], [240 + sg * 66, 780], [240 + sg * 92, 815], [240 + sg * 66, 848], [240 + sg * 34, 832], [240 + sg * 28, 798]]), { w: WT.part });
      s += line(earc(240 + sg * 58, 808, 17, 11, 15, 165, 10), { w: WT.bold });
    });
    s += solid(earc(240, 864, 44, 34, 0, 360, 30), { w: WT.small });
    s += solid(earc(240, 850, 18, 11, 0, 360, 20), { w: WT.bold });
    s += line([[220, 872], [230, 882], [240, 870], [250, 882], [260, 872]], { w: WT.part });
    s += solid(earc(160, 930, 68, 34, 0, 360, 30), { w: WT.bold }) + solid(earc(314, 930, 68, 34, 0, 360, 30), { w: WT.bold });
    // little village at her feet, one house only dotted
    const house = (x, y, w) => solid([[x, y], [x, y - w * 0.8], [x + w / 2, y - w * 1.35], [x + w, y - w * 0.8], [x + w, y]], { w: WT.part, soft: false }) +
      line([[x + w * 0.38, y], [x + w * 0.38, y - w * 0.4], [x + w * 0.62, y - w * 0.4], [x + w * 0.62, y]], { w: WT.small, soft: false });
    s += house(408, 1000, 52) + house(476, 1000, 40);
    s += dotted([[532, 1000], [532, 962], [556, 938], [580, 962], [580, 1000]], 13, 2.2);
    s += line([[60, 1004], [790, 1004]], { w: WT.part, soft: false });
    return s;
  }
};
