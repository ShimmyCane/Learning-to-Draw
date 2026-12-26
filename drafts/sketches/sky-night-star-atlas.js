/* The Star Atlas (rough sketch). One finished, invented constellation creature (a whale) and nameless star patches for the child's own. */
/* Unnamed star patch: Generate Clouds js/skyview/catalog.js (from d3-celestial, BSD-3, Olaf Frohn); the sickle of Leo. */
module.exports = {
  rc: { cat: "K", type: 267, level: 2, title: "The Star Atlas", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, starPts, dot, dotted, WT, INK } = k;
    let s = "";
    const star = (x, y, q = 15) => solid(starPts(x, y, q, q * .42), { w: WT.bold, soft: false });
    s += line([[55, 195], [795, 195], [795, 1015], [55, 1015]], { w: WT.edge, close: true, soft: false });
    s += line([[67, 207], [783, 207], [783, 1003], [67, 1003]], { w: WT.small, close: true, soft: false });
    s += line([[67, 500], [200, 520], [425, 488], [640, 515], [783, 500]], { w: WT.part });
    s += line([[425, 488], [405, 650], [440, 830], [425, 1003]], { w: WT.part });

    // the finished one: a gentle whale-monster drawn round its stars
    s += solid([[115, 350], [150, 290], [250, 260], [370, 275], [480, 320], [580, 360], [650, 335], [665, 290], [635, 250], [690, 270], [730, 235], [745, 295], [705, 330], [700, 390], [640, 430], [520, 440], [380, 450], [240, 450], [145, 420], [115, 350]], { w: WT.edge });
    s += line([[118, 375], [180, 385], [250, 368]], { w: WT.bold }) + dot(195, 325, 9, INK) + line(earc(195, 325, 22, 18, 200, 340, 12), { w: WT.part });
    s += solid([[330, 410], [345, 470], [395, 482], [388, 430]], { w: WT.bold });
    for (const x of [270, 320, 370, 420, 470]) s += line(earc(x, 455, 38, 40, 235, 300, 10), { w: WT.small });
    s += line([[215, 262], [200, 230], [172, 222]], { w: WT.part }) + line([[218, 262], [235, 228], [265, 222]], { w: WT.part });
    const w = [[160, 345], [255, 300], [345, 350], [450, 370], [560, 395], [660, 370], [705, 265]];
    s += line(w, { w: WT.part, soft: false }) + w.map(p => star(...p)).join("");

    // nameless patches, one with a first line begun
    const sickle = [[152.09, 11.97], [151.83, 16.76], [154.99, 19.84], [154.17, 23.42], [148.19, 26.01], [146.46, 23.77]].map(([ra, dec]) => [110 + (156 - ra) * 27, 930 - (dec - 11) * 23]);
    s += dotted([sickle[0], sickle[1], sickle[2]], 16, 2.2) + sickle.map(p => star(...p)).join("");
    for (const p of [[495, 600], [600, 570], [725, 650], [680, 770], [545, 745], [745, 915], [520, 940]]) s += star(...p);

    // empty name ribbons
    const tag = (x, y) => solid([[x - 85, y - 18], [x + 85, y - 18], [x + 68, y], [x + 85, y + 18], [x - 85, y + 18], [x - 68, y]], { w: WT.part, soft: false });
    s += tag(640, 468) + tag(235, 973) + tag(635, 973);
    return s;
  }
};
