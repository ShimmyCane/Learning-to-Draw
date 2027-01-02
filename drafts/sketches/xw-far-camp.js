// The Camp Past the Fields (rough).
module.exports = {
  rc: { cat: "K", type: 306, level: 1, title: "The Camp Past the Fields", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // a moon and the far towns' lights
    s += solid(circ(680, 290, 50), { w: WT.bold });
    s += line(smooth([[55, 520], [170, 470], [300, 512], [460, 460], [620, 506], [798, 470]]), { w: WT.bold });
    for (const [x, y] of [[170, 466], [460, 456]]) s += solid([[x - 20, y], [x - 20, y - 24], [x, y - 44], [x + 20, y - 24], [x + 20, y]], { w: WT.part, soft: false });
    // a patched tent
    s += solid([[80, 880], [236, 560], [392, 880]], { w: WT.edge, soft: false }) + line([[236, 560], [236, 524]], { w: WT.bold });
    s += solid([[190, 880], [236, 690], [282, 880]], { w: WT.bold, soft: false });
    for (const [x, y] of [[148, 800], [300, 760], [216, 636]]) s += solid([[x - 20, y - 18], [x + 22, y - 14], [x + 18, y + 22], [x - 22, y + 16]], { w: WT.part, soft: false }) + line([[x - 24, y], [x - 12, y]], { w: WT.small }) + line([[x + 14, y + 2], [x + 28, y + 2]], { w: WT.small });
    // a small fire and an empty pot
    for (const [dx, h] of [[-26, 56], [0, 88], [26, 48]]) s += solid(smooth([[456 + dx - 18, 900], [456 + dx - 10, 900 - h * .6], [456 + dx + 4, 900 - h], [456 + dx + 6, 900 - h * .5], [456 + dx + 18, 900], [456 + dx - 18, 900]]), { w: WT.bold });
    s += line([[410, 924], [500, 902]], { w: WT.edge }) + line([[412, 902], [502, 924]], { w: WT.edge });
    // a goose in a blanket
    s += solid(smooth([[570, 900], [560, 800], [610, 756], [690, 772], [726, 900]]).concat([[570, 900]]), { w: WT.edge });
    s += solid(ribbon([[628, 766], [612, 700], [622, 650]], [22, 15, 17]), { w: WT.edge, close: false }) + solid(circ(618, 636, 30), { w: WT.edge }) + solid([[592, 628], [548, 646], [592, 654]], { w: WT.bold, soft: false }) + dot(612, 628, 4.5, INK);
    s += line(smooth([[566, 830], [640, 806], [716, 836]]), { w: WT.part }) + solid([[640, 838], [680, 846], [672, 884], [634, 876]], { w: WT.part, soft: false });
    s += solid(smooth([[516, 900], [524, 940], [552, 950], [580, 940], [588, 900]]).concat([[516, 900]]), { w: WT.bold }) + line(earc(552, 900, 36, 9, 0, 360, 30), { w: WT.part });
    // room by the fire
    s += dotted(smooth([[300, 990], [296, 940], [336, 912], [376, 940], [374, 990]]), 14, 2.2) + dotted(smooth([[640, 1000], [640, 960], [680, 936], [720, 960], [718, 1000]]), 14, 2.2);
    return s;
  }
};
