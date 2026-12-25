/* Riff: Who Is Hiding? */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Is Hiding?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r) => k.circ(x, y, r, 40);
    // a huge blank shield with bits of a creature poking out all round
    // tail
    s += S([[560, 830], [670, 880], [720, 820], [710, 750], [740, 760], [755, 840], [700, 940], [590, 920]]);
    s += S([[680, 765], [712, 685], [770, 745]], WT.edge, H);
    // horns and two eyes on stalks
    s += S([[230, 420], [150, 330], [160, 215], [215, 300], [300, 370]]);
    s += S([[620, 420], [700, 330], [690, 215], [635, 300], [550, 370]]);
    for (const x of [360, 490]) s += S([[x - 25, 420], [x - 20, 320], [x + 20, 320], [x + 25, 420]], WT.edge, H) + S(C(x, 305, 46)) + k.dot(x + 6, 312, 17, INK);
    // clawed feet
    for (const x of [280, 500]) {
      s += S([[x - 55, 870], [x + 55, 870], [x + 75, 950], [x - 75, 950]], WT.edge, H);
      for (const d of [-50, 0, 50]) s += S([[x + d - 22, 950], [x + d, 1005], [x + d + 22, 950]], WT.part, H);
    }
    // the shield, empty
    const sh = [[180, 390], [670, 390], [665, 600], [600, 770], [425, 910], [250, 770], [185, 600]];
    s += S(sh, WT.edge, H);
    s += L(sh.map(([x, y]) => [425 + (x - 425) * 0.87, 620 + (y - 620) * 0.87]), WT.part, { soft: false, close: true });
    // claws gripping the sides
    for (const [x, d] of [[180, 1], [670, -1]]) for (const y of [520, 565, 610]) s += S([[x - 30 * d, y - 20], [x + 30 * d, y - 16], [x + 48 * d, y], [x + 30 * d, y + 16], [x - 30 * d, y + 20]], WT.part);
    return s;
  }
};
