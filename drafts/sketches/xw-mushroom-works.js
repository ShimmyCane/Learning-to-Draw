// Inside the Mushroom Works (rough). A mushroom cut open: wheels turn and helpers walk out. The child finishes the machine and the parade.
module.exports = {
  rc: { cat: "K", type: 291, level: 2, title: "Inside the Mushroom Works", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // stalk, then the cut cap
    s += solid(smooth([[250, 560], [262, 700], [240, 860], [206, 965]]).concat(smooth([[590, 965], [556, 860], [536, 700], [548, 560]])), { w: WT.edge, close: false });
    s += line(smooth([[276, 575], [286, 700], [266, 860], [238, 965]]), { w: WT.part }) + line(smooth([[522, 575], [512, 700], [530, 860], [556, 965]]), { w: WT.part });
    s += solid(smooth([[62, 560], [76, 430], [160, 300], [290, 226], [400, 210], [520, 226], [650, 300], [724, 430], [740, 560], [640, 592], [520, 580], [400, 576], [280, 580], [160, 592], [62, 560]]), { w: WT.edge });
    s += line(smooth([[96, 545], [112, 436], [186, 326], [300, 256], [400, 242], [506, 256], [616, 326], [690, 436], [706, 545]]), { w: WT.part }) + line(smooth([[96, 545], [180, 556], [290, 546]]), { w: WT.part }) + line(smooth([[510, 546], [620, 556], [706, 545]]), { w: WT.part });
    // two wheels that mesh: same size of tooth, centres one pitch apart; a third to draw
    const wheel = (x, y, r, n, turn) => { const c = Math.cos(turn * Math.PI / 180), t = Math.sin(turn * Math.PI / 180); return solid(gearPts(0, 0, r, n).map(([u, v]) => [x + u * c - v * t, y + u * t + v * c]), { w: WT.edge, soft: false }) + line(circ(x, y, r * .72), { w: WT.part }) + solid(circ(x, y, 12), { w: WT.bold }) + [0, 60, 120, 180, 240, 300].map(a => line([[x + 12 * Math.cos(a * Math.PI / 180), y + 12 * Math.sin(a * Math.PI / 180)], [x + r * .72 * Math.cos(a * Math.PI / 180), y + r * .72 * Math.sin(a * Math.PI / 180)]], { w: WT.part })).join(""); };
    s += wheel(220, 445, 72, 16, 0) + wheel(358, 445, 49, 11, 180 + 360 / 11 * 0.5);
    s += dotted(circ(520, 420, 86), 17, 2.3) + solid(circ(520, 420, 12), { w: WT.bold });
    // a chute falls from the small wheel to the door
    s += line(smooth([[330, 520], [346, 610], [420, 690], [430, 770]]), { w: WT.bold }) + line(smooth([[386, 520], [402, 590], [472, 670], [484, 770]]), { w: WT.bold });
    // the door and the road
    s += solid(smooth([[352, 968], [352, 850], [400, 790], [450, 776], [500, 800], [532, 860], [540, 968]]).concat([[352, 968]]), { w: WT.edge });
    s += line([[55, 968], [352, 968]], { w: WT.part }) + line(smooth([[568, 968], [640, 956], [798, 950]]), { w: WT.part });
    const duck = (x, y, q, put) => { const M = a => a.map(([u, v]) => [x + u * q, y + v * q]);   // a duckling in a helmet, walking right
      return put(M(smooth([[-34, -38], [-20, -20], [6, -12], [26, -24], [28, -44], [10, -52], [-8, -48], [-34, -38]]))) + put(M(smooth([[2, -62], [8, -80], [26, -84], [40, -72], [38, -54], [22, -46], [6, -50], [2, -62]])))
        + put(M(smooth([[38, -68], [56, -62], [38, -56]]))) + put(M(smooth([[-4, -70], [4, -92], [24, -100], [42, -90], [46, -72]]).concat([[46 * 1, -72], [-4, -70]]))); };
    const feet = (x, y, q) => line([[x - 4 * q, y - 14 * q], [x - 6 * q, y], [x + 6 * q, y]], { w: WT.bold, soft: false }) + line([[x + 12 * q, y - 16 * q], [x + 16 * q, y - 1 * q], [x + 28 * q, y - 1 * q]], { w: WT.bold, soft: false });
    for (const [x, y, q] of [[436, 964, 1.1], [590, 996, 1.2]]) s += feet(x, y, q) + duck(x, y, q, p => solid(p, { w: WT.bold })) + dot(x + 26 * q, y - 66 * q, 3, INK);
    s += duck(724, 1006, 1.3, p => dotted(p, 12, 1.9));
    return s;
  }
};
