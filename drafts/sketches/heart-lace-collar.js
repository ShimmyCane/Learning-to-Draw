module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Lace Collar", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    const cx = 425, cy = 720, N = 12, P = (a, r, q = 1) => { const t = a * Math.PI / 180; return [cx + r * Math.cos(t) * q, cy + r * 0.78 * Math.sin(t) * q]; };
    // the figure behind: shoulders
    s += solid(smooth([[90, 1015], [160, 900], [300, 860], [425, 870], [550, 860], [690, 900], [760, 1015]]), { w: WT.bold });
    // ruff: scalloped edge, folds to the neck
    let edge = [];
    for (let i = 0; i < N; i++) { const a = i * 360 / N - 90 - 15, d = 360 / N; edge = edge.concat(smooth([P(a, 300), P(a + d * 0.2, 340), P(a + d * 0.5, 355), P(a + d * 0.8, 340), P(a + d, 300)], 5)); }
    s += solid(edge, { w: WT.edge, soft: false });
    for (let i = 0; i < N; i++) { const a = i * 30 - 105; s += line([P(a, 115), P(a, 300)], { w: WT.part, soft: false }); }
    // three sections already cut
    const at = i => i * 30 - 90;
    for (const [r, q] of [[305, 17], [250, 14], [195, 11], [150, 7]]) s += solid(circ(...P(at(0), r), q), { w: WT.small });
    s += line([150, 180, 210, 240, 270, 300].map((r, i) => P(at(1) + (i % 2 ? 9 : -9), r)), { w: WT.small, soft: false });
    s += solid(circ(...P(at(1), 325), 10), { w: WT.small });
    for (const r of [170, 225, 285]) { const [x, y] = P(at(2), r), q = r / 14; for (let j = 0; j < 4; j++) s += solid(circ(x + q * 0.6 * Math.cos(j * Math.PI / 2), y + q * 0.6 * Math.sin(j * Math.PI / 2), q * 0.5), { w: WT.small }); }
    // neck opening, neck and head sitting in the collar
    s += solid(earc(cx, cy, 120, 90, 0, 360, 48), { w: WT.bold });
    s += solid([[370, 600], [480, 600], [488, 735], [425, 755], [362, 735]], { w: WT.bold });
    s += solid(smooth([[425, 675], [345, 630], [310, 510], [315, 380], [355, 300], [425, 275], [495, 300], [535, 380], [540, 510], [505, 630], [425, 675]]), { w: WT.edge });
    for (const d of [-1, 1]) s += solid(smooth([[425 + d * 110, 455], [425 + d * 140, 440], [425 + d * 138, 500], [425 + d * 112, 525]]), { w: WT.bold });
    s += solid(smooth([[305, 420], [300, 310], [370, 225], [470, 222], [545, 300], [545, 420], [505, 340], [420, 335], [350, 365], [305, 420]]), { w: WT.edge });
    return s;
  }
};
