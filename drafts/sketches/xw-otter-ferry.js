// Load the Ferry (rough).
module.exports = {
  rc: { cat: "K", type: 302, level: 1, title: "Load the Ferry", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the river
    for (const [x, y] of [[60, 880], [200, 960], [520, 985], [660, 900], [80, 990], [360, 940], [640, 1004]]) s += line(smooth([[x, y], [x + 30, y - 10], [x + 60, y], [x + 90, y + 10], [x + 120, y]]), { w: WT.part });
    // the raft, wide and mostly empty
    s += solid([[120, 760], [720, 760], [786, 840], [70, 840]], { w: WT.edge, soft: false });
    for (let x = 180; x < 720; x += 90) s += line([[x, 762], [x - 14, 838]], { w: WT.part, soft: false });
    s += solid([[70, 840], [786, 840], [760, 884], [96, 884]], { w: WT.edge, soft: false });
    // one crate and one sack already
    s += solid([[260, 664], [360, 664], [360, 786], [260, 786]], { w: WT.edge, soft: false }) + line([[260, 664], [360, 786]], { w: WT.part, soft: false }) + line([[360, 664], [260, 786]], { w: WT.part, soft: false });
    s += solid(smooth([[380, 790], [388, 726], [416, 700], [406, 676], [448, 676], [436, 700], [468, 730], [474, 790], [380, 790]]), { w: WT.edge });
    s += dotted([[500, 786], [500, 640], [620, 640], [620, 786]], 15, 2.2);
    // the otter and the pole
    s += line([[640, 300], [722, 960]], { w: WT.edge, soft: false });
    s += solid(smooth([[640, 770], [622, 640], [642, 540], [690, 520], [730, 570], [726, 770]]).concat([[640, 770]]), { w: WT.edge });
    s += solid(smooth([[720, 740], [776, 720], [792, 660], [776, 652], [756, 700], [722, 704]]), { w: WT.bold });
    s += solid(circ(670, 480, 54), { w: WT.edge }) + solid(circ(632, 440, 14), { w: WT.bold }) + solid(circ(708, 440, 14), { w: WT.bold });
    s += solid(smooth([[636, 494], [668, 478], [700, 494], [690, 520], [646, 520], [636, 494]]), { w: WT.bold }) + dot(668, 488, 7, INK) + dot(648, 466, 5, INK) + dot(690, 466, 5, INK);
    for (const i of [-1, 1]) for (const d of [0, 12]) s += line([[668 + i * 26, 500 + d], [668 + i * 66, 494 + d * 1.6]], { w: WT.small });
    s += solid(ribbon([[724, 576], [716, 636], [680, 616]], [18, 15, 11]), { w: WT.bold }) + solid(circ(678, 610, 17), { w: WT.bold });
    return s;
  }
};
