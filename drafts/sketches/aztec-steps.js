/* ROUGH: Aztec Steps (LD-K-rough). A stepped temple grows from one small square at the top left. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Aztec Steps", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const { line, dot, dotted, WT } = k;
    // the seed: one small square, the unit everything is built from
    s += line([[110, 250], [180, 250], [180, 320], [110, 320], [110, 250]], { w: WT.bold, soft: false });
    s += dotted([[186, 286], [250, 286], [300, 300]], 20, 3);
    // the temple: five steps, each one square narrower on each side, with a shrine on top
    const L = [[80, 890], [80, 740], [150, 740], [150, 590], [220, 590], [220, 440], [290, 440], [290, 290], [330, 290], [330, 210], [520, 210], [520, 290]];
    const R = [[520, 290], [560, 290], [560, 440], [630, 440], [630, 590], [700, 590], [700, 740], [770, 740], [770, 890]];
    s += line(L.concat(R).concat([[80, 890]]), { w: WT.edge, close: true, fill: "#fff", soft: false });
    // the steps' faces, as one inner stepped line
    const IL = [[120, 890], [120, 760], [186, 760], [186, 620], [254, 620], [254, 480], [320, 480], [320, 330], [360, 330], [360, 250], [490, 250], [490, 330]];
    s += line(IL.concat([[490, 330], [490, 330]]).concat([[530, 330], [530, 480], [600, 480], [600, 620], [664, 620], [664, 760], [730, 760], [730, 890]]), { w: WT.part, soft: false });
    // a square door on each step, left empty for the child to fill
    s += dotted([[400, 874], [440, 874], [440, 840], [400, 840], [400, 874]], 16, 3);
    s += line([[360, 330], [360, 250], [490, 250], [490, 330]], { w: WT.part, soft: false });
    // the ground
    s += line([[50, 892], [800, 892]], { w: WT.bold, soft: false });
    return s;
  }
};
