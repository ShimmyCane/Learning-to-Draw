/* Riff: Wake Up, Knight! */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Wake Up, Knight!", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // a four-part comic: gear, boot, (child's turn), jam on the knight
    const box = (x, y) => L([[x, y], [x + 355, y], [x + 355, y + 395], [x, y + 395], [x, y]], WT.bold, H);
    s += box(60, 200) + box(435, 200) + box(60, 615) + box(435, 615);
    [[1, 85, 245], [2, 460, 245], [3, 85, 660], [4, 460, 660]].forEach(([n, x, y]) => s += k.text(x, y, String(n), { size: 38, font: "gear", weight: 700 }));
    // 1 heart gear turning
    s += S(k.gearPts(237, 410, 100, 14), WT.edge, H) + S(k.heartPts(237, 410, 68), WT.part) + k.dot(237, 410, 7, INK);
    s += L(k.earc(237, 410, 148, 148, 300, 350), WT.bold) + L([[345, 370], [378, 382], [385, 345]], WT.bold, H);
    // 2 a boot kicks a ball
    s += L([[560, 205], [590, 330]], WT.bold, H);
    s += S([[550, 320], [630, 315], [640, 410], [700, 440], [700, 490], [555, 490]], WT.edge, H);
    s += S(C(740, 460, 35));
    for (const y of [440, 465, 490]) s += L([[500, y], [538, y]], WT.part, H);
    // 4 the sleeping knight, toast on his nose
    s += S([[475, 990], [490, 915], [735, 915], [750, 990]], WT.edge);
    s += S([[540, 915], [540, 800], ...k.earc(612, 800, 72, 80, 180, 360), [684, 800], [684, 915]]);
    s += S([[600, 722], [640, 660], [665, 700], [630, 728]], WT.part);
    for (const x of [580, 645]) s += L(k.earc(x, 810, 17, 11, 0, 180), WT.part);
    s += S([[580, 885], [580, 850], ...k.earc(612, 850, 32, 26, 180, 360), [644, 850], [644, 885]], WT.part);
    s += k.text(700, 770, "z", { size: 40, font: "gear", weight: 700 }) + k.text(735, 725, "Z", { size: 54, font: "gear", weight: 700 });
    return s;
  }
};
