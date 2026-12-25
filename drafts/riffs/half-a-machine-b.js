/* Riff: Half a Crab Tank */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Half a Crab Tank", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // seen from above: left half of a crab machine, only the fold line on the right
    s += L([[425, 195], [425, 1015]], WT.small, { c: PREV, dash: "12 10", soft: false });
    // legs
    for (const [a, b, c] of [[[250, 620], [110, 570], [80, 660]], [[255, 700], [110, 720], [90, 820]], [[280, 770], [180, 870], [190, 970]]]) {
      s += L([a, b, c], WT.edge, H) + S(C(b[0], b[1], 22), WT.part) + S([[c[0] - 25, c[1] - 5], [c[0] + 25, c[1] - 5], [c[0], c[1] + 45]], WT.part, H);
    }
    // claw arm and pincer
    s += L([[270, 530], [170, 440], [165, 370]], WT.edge, H) + S(C(170, 440, 26), WT.part);
    s += S([[165, 385], [85, 340], [80, 260], [130, 200], [130, 290], [170, 320]]);
    s += S([[165, 385], [250, 340], [255, 260], [205, 205], [205, 290], [170, 320]]);
    // half body
    s += S([[425, 450], [330, 470], [250, 550], [225, 660], [260, 760], [340, 820], [425, 835]], WT.edge);
    s += S([[425, 450], [425, 835]], WT.bold, H);
    // eye on a stalk, half gear, bolts
    s += L([[370, 470], [350, 400]], WT.edge, H) + S(C(345, 375, 34)) + k.dot(345, 375, 13, INK);
    const g = k.gearPts(425, 660, 80, 14).filter(p => p[0] <= 425).sort((a, b) => Math.atan2(a[1] - 660, 425 - a[0]) - Math.atan2(b[1] - 660, 425 - b[0]));
    s += L(g, WT.edge, H) + L(k.earc(425, 660, 30, 30, 90, 270), WT.bold);
    for (const [x, y] of [[300, 560], [275, 660], [300, 750], [380, 790], [380, 510]]) s += S(C(x, y, 13), WT.small);
    return s;
  }
};
