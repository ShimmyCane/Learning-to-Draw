// Tickle the Giant (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 92, level: 1, title: "Tickle the Giant", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a sleeping giant seen from the front; a bare quill comes down to his nose
    s += S([[150, 610], [160, 500], [260, 425], [390, 415], [500, 470], [545, 580], [560, 720], [530, 850], [440, 990], [350, 1015], [250, 990], [160, 860], [130, 720]], WT.edge, { close: true });
    // ears
    s += S(k.earc(122, 690, 34, 55, 0, 360), WT.edge, { close: true }) + S(k.earc(568, 690, 34, 55, 0, 360), WT.edge, { close: true });
    // closed eyes and brows
    for (const x of [235, 455]) { s += L(k.earc(x, 610, 48, 28, 20, 160), WT.edge); s += L(k.earc(x, 600, 58, 40, 220, 320), WT.bold); }
    // huge nose with two nostrils
    s += S(k.earc(345, 720, 82, 72, 0, 360), WT.edge, { close: true });
    s += S(k.earc(312, 752, 18, 11, 0, 360), WT.bold, { close: true }) + S(k.earc(378, 752, 18, 11, 0, 360), WT.bold, { close: true });
    // moustache and snoring mouth
    s += S(k.earc(345, 865, 44, 40, 0, 360), WT.edge, { close: true });
    s += S([[345, 800], [430, 805], [510, 860], [420, 850], [345, 830], [270, 850], [180, 860], [260, 805]], WT.edge, { close: true });
    // the quill, begun: its spine reaches the nostril, one edge started
    s += S(k.ribbon([[382, 750], [470, 570], [600, 370], [740, 215]], [2, 10, 9, 3]), WT.bold);
    s += L([[455, 600], [450, 500], [500, 420]], WT.part, { c: k.PREV });
    s += k.text(80, 470, "z", { size: 44, weight: 700 }) + k.text(115, 385, "z", { size: 62, weight: 700 }) + k.text(170, 290, "Z", { size: 84, weight: 700 });
    return s;
  }
};
