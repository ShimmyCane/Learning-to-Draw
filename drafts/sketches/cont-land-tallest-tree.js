// The Tallest Tree (rough). A jungle tree in floors: eagle on top, panda in the middle.
module.exports = {
  rc: { cat: "K", type: 231, level: 2, title: "The Tallest Tree", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    // floors of the forest, faint
    [380, 600, 820].forEach(y => s += line([[55, y], [795, y]], { w: WT.fine, dash: "3 12", soft: false }));
    // crown, trunk and buttress roots
    const cloud = (cx, cy, rx, ry, n) => { const o = []; for (let i = 0; i <= n * 6; i++) { const t = i / (n * 6) * 2 * Math.PI, b = 1 + 0.13 * Math.abs(Math.sin(t * n / 2)); o.push([cx + rx * b * Math.cos(t), cy + ry * b * Math.sin(t)]); } return solid(o, { w: WT.edge }); };
    s += solid([[370, 1000], [398, 900], [400, 600], [396, 330], [450, 330], [448, 600], [454, 900], [500, 1000], [452, 968], [426, 1000], [404, 965], [370, 1000]], { w: WT.edge });
    s += cloud(420, 358, 230, 84, 13);
    // branches
    s += solid(ribbon([[444, 560], [540, 548], [640, 520], [750, 525]], [20, 16, 12, 6]), { w: WT.bold });
    s += solid(ribbon([[402, 750], [300, 735], [200, 750], [100, 722]], [20, 16, 12, 6]), { w: WT.bold });
    // vines: two drawn, two started
    s += line([[640, 525], [610, 640], [650, 720], [628, 800]], { w: WT.bold }) + line([[180, 745], [215, 850], [180, 930]], { w: WT.bold });
    s += dotted(smooth([[720, 525], [745, 620], [715, 700]]), 15, 2.4) + dotted(smooth([[280, 400], [250, 500], [285, 570]]), 15, 2.4);
    // eagle on the roof
    s += solid(smooth([[395, 270], [330, 250], [250, 196], [268, 240], [240, 236], [272, 270], [256, 274], [320, 296], [395, 300]]), { w: WT.bold });
    s += solid(smooth([[445, 270], [510, 250], [590, 196], [572, 240], [600, 236], [568, 270], [584, 274], [520, 296], [445, 300]]), { w: WT.bold });
    s += solid(earc(420, 282, 36, 48, 0, 360, 30), { w: WT.edge }) + solid(circ(420, 232, 28, 30), { w: WT.edge });
    s += solid([[406, 236], [434, 236], [430, 252], [420, 268], [421, 252], [406, 236]], { w: WT.bold, soft: false }) + dot(408, 226, 4.5, INK) + dot(432, 226, 4.5, INK) + line([[396, 212], [416, 220]], { w: WT.bold }) + line([[444, 212], [424, 220]], { w: WT.bold });
    s += line([[398, 256], [408, 266], [420, 258], [432, 266], [442, 256]], { w: WT.part, soft: false });
    // panda sitting on the right branch
    s += solid(circ(560, 420, 22, 20), { w: WT.bold }) + solid(circ(646, 420, 22, 20), { w: WT.bold });
    s += solid(earc(603, 515, 52, 44, 0, 360, 40), { w: WT.edge });
    s += solid(circ(603, 456, 52, 44), { w: WT.edge });
    [-1, 1].forEach(g => { s += solid(earc(603 + g * 21, 450, 13, 17, 0, 360, 20), { w: WT.part }) + dot(603 + g * 20, 452, 5, INK); });
    s += solid(earc(603, 476, 10, 7, 0, 360, 14), { w: WT.bold }) + line([[590, 488], [603, 496], [616, 488]], { w: WT.part });
    s += solid(earc(568, 548, 20, 30, 0, 360, 24), { w: WT.bold }) + solid(earc(640, 548, 20, 30, 0, 360, 24), { w: WT.bold });
    // a big leaf or two on the floor
    [[[250, 1000], [190, 930], [110, 925], [150, 975], [250, 1000]], [[600, 1000], [650, 915], [745, 900], [715, 970], [600, 1000]]].forEach(p => s += solid(smooth(p), { w: WT.bold }) + line([p[0], p[2]], { w: WT.small }));
    s += line([[55, 1002], [795, 1002]], { w: WT.part, soft: false });
    return s;
  }
};
