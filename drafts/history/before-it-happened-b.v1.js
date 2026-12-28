/* What Stood Here? (rough B). One picture, so no order to get wrong: two giant feet still on the plinth,
   the rest broken on the ground. The child draws the statue as it was. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "What Stood Here?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o), PV = { c: k.PREV };
    // the old court: a broken wall with an arch, far off
    for (const [x, w, top] of [[50, 120, 640], [170, 70, 700], [650, 80, 690], [730, 70, 600]]) {
      s += L([[x, 985], [x, top], [x + w * 0.4, top + 18], [x + w * 0.6, top - 8], [x + w, top + 10], [x + w, 985]], WT.fine, PV);
      for (let y = top + 45, r = 0; y < 975; y += 38, r++) { s += F([[x, y], [x + w, y]], PV); for (let u = x + (r % 2 ? 18 : 40); u < x + w; u += 44) s += F([[u, y], [u, y + 38]], PV); }
    }
    const H = { soft: false };
    s += L([[55, 985], [795, 985]], WT.edge, H);
    // plinth
    s += S([[255, 750], [595, 750], [595, 955], [255, 955]], WT.edge, H);
    s += S([[230, 715], [620, 715], [620, 750], [230, 750]], WT.edge, H) + S([[230, 955], [620, 955], [620, 985], [230, 985]], WT.edge, H);
    s += S([[335, 795], [515, 795], [515, 905], [335, 905]], WT.bold, H);
    // two armoured feet, snapped at the shin
    for (const d of [-1, 1]) {
      const x = 425 + d * 75, X = u => x + d * u;
      s += S([[X(-32), 715], [X(-30), 600], [X(-14), 618], [X(0), 585], [X(14), 612], [X(32), 592], [X(30), 660], [X(75), 675], [X(95), 715]], WT.edge, H);
      s += L([[X(-31), 660], [X(30), 660]], WT.bold, H) + L([[X(48), 668], [X(40), 715]], WT.part, H);
    }
    // the dotted starts of the legs, going up into the empty sky
    for (const x of [318, 382, 468, 532]) s += k.dotted([[x, 575], [x, 490]], 17, 2.4);
    // the head, on its side
    s += S(k.circ(128, 905, 70));
    s += S([[70, 866], [54, 800], [88, 827], [105, 778], [126, 830], [165, 800], [158, 846]], WT.edge, H);
    for (const [x, y] of [[112, 897], [160, 905]]) s += S(k.circ(x, y, 13), WT.bold) + k.dot(x, y, 5, INK);
    s += S([[133, 915], [148, 938], [128, 938]], WT.bold, H);
    s += L([[100, 955], [128, 945], [158, 956]], WT.bold);
    // the hand, still gripping a broken sword
    s += S([[650, 918], [650, 882], [790, 868], [793, 884], [770, 892], [790, 902], [775, 912]], WT.edge, H);
    s += S([[642, 850], [658, 848], [668, 950], [652, 952]], WT.edge, H);
    s += S([[668, 870], [722, 866], [736, 886], [736, 920], [718, 936], [672, 936]]);
    for (const y of [886, 902, 918]) s += L([[668, y], [704, y - 2]], WT.bold);
    s += S(k.circ(734, 955, 17), WT.bold);
    // stone cracks, rivets and ivy on the plinth
    for (const p of [[[262, 760], [285, 800], [276, 825], [300, 862]], [[590, 900], [560, 915], [566, 940], [545, 955]], [[300, 955], [315, 930], [308, 915]]]) s += F(p);
    for (const x of [350, 500]) for (const y of [810, 890]) s += S(k.circ(x, y, 5), WT.small);
    s += F(k.heartPts(425, 850, 30), { close: true }) + F([[380, 852], [470, 848]]);
    const ivy = [[596, 985], [606, 930], [586, 880], [604, 830], [590, 780], [610, 752]];
    s += L(k.smooth(ivy), WT.small);
    for (const [u, v] of ivy) for (const d of [-1, 1]) s += S([[u, v], [u + d * 13, v - 11], [u + d * 26, v - 2], [u + d * 13, v + 7]], WT.small);
    // a witness: the bird that saw it all
    s += S([[575, 715], [566, 690], [580, 668], [604, 668], [614, 682], [634, 690], [610, 694], [604, 715]], WT.part) + k.dot(598, 678, 3.5, INK) + F([[576, 694], [592, 702], [604, 696]]) + L([[584, 715], [584, 705]], WT.small) + L([[598, 715], [598, 705]], WT.small);
    // rubble and grass
    for (const [x, y, r] of [[225, 972, 13], [210, 978, 8], [628, 975, 10], [775, 970, 12], [62, 975, 9]]) s += S([[x - r, y + r], [x - r * 0.7, y - r * 0.3], [x, y - r], [x + r, y - r * 0.2], [x + r * 0.8, y + r]], WT.small, H);
    for (const x of [200, 640, 760]) for (const d of [-9, 0, 9]) s += F([[x, 1012], [x + d, 993]]);
    return s;
  }
};
