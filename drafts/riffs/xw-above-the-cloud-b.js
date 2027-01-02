// When the Fog Lifts (rough).
module.exports = {
  rc: { cat: "K", type: 294, level: 1, title: "When the Fog Lifts", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the fog, rolled up like a blanket
    const roll = smooth([[70, 420], [180, 372], [330, 392], [480, 366], [640, 396], [752, 420], [780, 490], [748, 552], [620, 562], [470, 540], [330, 566], [180, 548], [76, 552], [56, 486], [70, 420]]);
    // what shows above it: two far hills and a tree
    s += line(smooth([[60, 390], [150, 270], [240, 300], [300, 380]]), { w: WT.bold }) + line(smooth([[420, 370], [520, 250], [650, 270], [740, 390]]), { w: WT.bold });
    s += solid(roll, { w: WT.edge });
    for (const [x, y] of [[700, 486], [140, 476]]) s += line(smooth([[x, y], [x + 34, y - 24], [x + 44, y + 14], [x + 14, y + 30], [x - 4, y + 6], [x + 18, y - 4]]), { w: WT.bold });
    // a bear and a duckling roll it away
    s += solid(smooth([[300, 760], [282, 660], [320, 586], [392, 580], [436, 650], [430, 762]]).concat([[300, 760]]), { w: WT.edge });
    for (const x of [318, 408]) s += solid(circ(x, 580, 22), { w: WT.bold });
    s += solid(circ(363, 624, 58), { w: WT.edge }) + solid(smooth([[340, 640], [363, 628], [386, 640], [378, 666], [348, 666], [340, 640]]), { w: WT.bold }) + dot(363, 642, 7, INK) + dot(342, 608, 5, INK) + dot(386, 608, 5, INK);
    s += solid(ribbon([[312, 680], [282, 620], [300, 552]], [24, 20, 17]), { w: WT.edge, close: false }) + solid(circ(303, 542, 22), { w: WT.edge });
    s += solid(ribbon([[418, 680], [448, 620], [436, 548]], [24, 20, 17]), { w: WT.edge, close: false }) + solid(circ(434, 538, 22), { w: WT.edge });
    s += solid(smooth([[560, 700], [548, 652], [592, 636], [640, 660], [630, 710], [560, 700]]), { w: WT.edge });
    s += solid(circ(578, 622, 30), { w: WT.edge }) + solid(smooth([[552, 620], [528, 630], [552, 640]]), { w: WT.bold }) + dot(572, 614, 4, INK);
    s += line(ribbon([[590, 660], [598, 600], [612, 562]], [10, 8, 6]), { w: WT.bold, close: true, fill: "#fff" });
    for (const x of [322, 396]) s += solid(smooth([[x - 30, 790], [x - 26, 760], [x + 20, 756], [x + 38, 790]]).concat([[x - 30, 790]]), { w: WT.bold });
    for (const x of [574, 616]) s += line([[x, 706], [x - 4, 744], [x + 18, 746]], { w: WT.bold, soft: false });
    s += line(smooth([[520, 750], [590, 744], [670, 752]]), { w: WT.part });
    // the ground that comes back: a path, and places to begin
    s += line(smooth([[360, 764], [330, 840], [420, 900], [390, 1004]]), { w: WT.bold }) + line(smooth([[420, 764], [400, 830], [500, 900], [490, 1004]]), { w: WT.bold });
    s += dotted(smooth([[110, 890], [110, 800], [170, 760], [230, 800], [230, 890]]), 16, 2.2) + dotted(smooth([[610, 930], [610, 850], [660, 820], [710, 850], [710, 930]]), 16, 2.2);
    for (const [x, y] of [[90, 960], [270, 990], [640, 990], [740, 780], [180, 680]]) s += line([[x - 16, y], [x - 8, y - 22], [x, y - 2], [x + 6, y - 28], [x + 16, y]], { w: WT.part, soft: false });
    return s;
  }
};
