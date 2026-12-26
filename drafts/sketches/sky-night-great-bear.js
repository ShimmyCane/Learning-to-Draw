/* The Great Bear (rough sketch). The Big Dipper is the back and tail of a huge bear; the child joins the stars and fills its night. */
/* Star positions: Generate Clouds js/skyview/catalog.js (from d3-celestial, BSD-3, Olaf Frohn). */
module.exports = {
  rc: { cat: "K", type: 260, level: 2, title: "The Great Bear", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, starPts, dot, dotted, ribbon, smooth, WT, INK } = k;
    let s = "";
    // handle end to the pointers: [RA, Dec]
    const D = [[206.89, 49.31], [200.98, 54.93], [193.51, 55.96], [183.86, 57.03], [178.46, 53.69], [165.46, 56.38], [165.93, 61.75]];
    const raw = D.map(([ra, dec]) => { const r = 90 - dec, a = (93 - ra) * Math.PI / 180; return [r * Math.cos(a), -r * Math.sin(a)]; });
    const mx = raw[0][0], my = raw[3][1];
    const P = raw.map(([x, y]) => [170 + (x - mx) * 17.5, 455 + (y - my) * 17.5]);

    // the bear: one outline, tail along the handle, head past the pointers
    const body = [[100, 520], [135, 470], [210, 425], [300, 395], [390, 390], [470, 375], [545, 385], [600, 360], [615, 312], [650, 335], [685, 340], [712, 310], [735, 358], [775, 400], [796, 448], [772, 478], [715, 488], [672, 530], [660, 590], [668, 680], [690, 830], [700, 862], [640, 868], [590, 852], [575, 760], [545, 690], [485, 700], [470, 780], [478, 850], [485, 866], [420, 866], [400, 848], [385, 760], [355, 710], [320, 760], [315, 850], [318, 868], [255, 866], [245, 840], [250, 740], [222, 650], [220, 560], [180, 525], [125, 535], [100, 520]];
    s += solid(body, { w: WT.edge });
    s += dot(705, 405, 8, INK) + solid(earc(782, 447, 14, 11, 0, 360, 16), { w: WT.bold }) + line([[730, 466], [755, 472], [778, 466]], { w: WT.part });
    for (const x of [640, 425, 262]) for (let i = 0; i < 3; i++) s += line([[x + i * 17, 866], [x + 4 + i * 17, 884]], { w: WT.bold });

    // the seven stars, with a dotted way for the first joins
    s += dotted([P[0], P[1], P[2], P[3]], 16, 2.2);
    P.forEach(([x, y], i) => { s += solid(starPts(x, y, i === 4 || i === 3 ? 17 : 22, 9), { w: WT.bold, soft: false }); });

    // hills under its feet, and a few little stars to start more
    s += line([[50, 935], [190, 890], [330, 905], [470, 945], [620, 900], [800, 930]], { w: WT.bold });
    s += line([[50, 1000], [240, 965], [430, 990], [650, 960], [800, 985]], { w: WT.part });
    for (const [x, y, r] of [[95, 250, 13], [190, 215, 8], [275, 300, 10], [420, 225, 12], [505, 285, 7], [745, 225, 14], [670, 250, 8], [90, 655, 11], [150, 760, 8], [755, 640, 12], [735, 770, 8]]) s += solid(starPts(x, y, r, r * .45), { w: WT.part, soft: false });
    return s;
  }
};
