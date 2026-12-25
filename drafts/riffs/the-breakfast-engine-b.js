/* Riff: Inside the Toaster */
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Inside the Toaster", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // a giant toaster cut open: heart gear at the bottom, toast lift at the top, a gap between
    // toast in the slots
    for (const x of [170, 450]) s += S([[x, 420], [x, 290], ...k.earc(x + 100, 290, 100, 75, 180, 360), [x + 200, 290], [x + 200, 420]]);
    s += S([[80, 420], [120, 370], [730, 370], [770, 420], [770, 960], [80, 960]], WT.edge, H);
    s += L([[125, 420], [725, 420], [725, 920], [125, 920], [125, 420]], WT.part, H);
    for (const x of [140, 640]) s += S([[x, 960], [x + 70, 960], [x + 60, 1005], [x + 10, 1005]], WT.edge, H);
    // lift plate and rod
    s += S([[180, 450], [670, 450], [670, 480], [180, 480]], WT.bold, H);
    s += S([[560, 480], [590, 480], [590, 560], [560, 560]], WT.part, H);
    // top gear under the rod
    s += S(k.gearPts(575, 605, 52, 10), WT.edge, H) + k.dot(575, 605, 9, INK);
    // heart gear bottom left
    s += S(k.gearPts(270, 790, 90, 14), WT.edge, H) + S(k.heartPts(270, 790, 58), WT.part) + k.dot(270, 790, 7, INK);
    // empty pegs for the child's gears
    for (const [x, y] of [[405, 705], [500, 645]]) s += S(C(x, y, 13), WT.part) + k.dot(x, y, 4, INK);
    // the crank outside
    s += L([[770, 790], [795, 790], [795, 700]], WT.bold, H) + S(C(778, 690, 20), WT.part);
    return s;
  }
};
