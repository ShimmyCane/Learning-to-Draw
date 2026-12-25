/* Riff: Behind My Shield */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Behind My Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // the champion's own view: the back of the shield, two gloved hands, sky above the rim
    s += S([[60, 1018], ...k.earc(425, 1018, 365, 400, 180, 360, 40), [790, 1018]]);
    s += L(k.earc(425, 1018, 325, 355, 180, 360, 40), WT.part);
    // wooden planks
    for (const x of [235, 330, 520, 615]) { const h = 355 * Math.sqrt(1 - Math.pow((x - 425) / 325, 2)); s += L([[x, 1018 - h], [x, 1018]], WT.small, H); }
    // leather strap and grip bar
    s += S([[170, 800], [680, 800], [680, 860], [170, 860]], WT.edge, H);
    for (const x of [195, 655]) s += S(C(x, 830, 13), WT.part);
    // arms and fists round the grip
    for (const [x, d] of [[290, -1], [560, 1]]) {
      s += S([[x - 42, 870], [x + 42, 870], [x + d * 50 + 62, 1018], [x + d * 50 - 62, 1018]], WT.edge, H);
      s += S([[x - 62, 775], [x - 40, 752], [x + 45, 752], [x + 64, 778], [x + 62, 880], [x - 62, 880]], WT.edge);
      for (const y of [785, 815, 845]) s += L([[x - 62, y], [x + 20, y]], WT.part, H);
    }
    // the top of a helmet's eye slot frames nothing; one arrow already stuck in the rim
    s += L([[640, 700], [745, 560]], WT.bold, H);
    s += S([[735, 548], [790, 540], [760, 590]], WT.part, H) + S([[725, 560], [770, 505], [755, 565]], WT.part, H);
    return s;
  }
};
