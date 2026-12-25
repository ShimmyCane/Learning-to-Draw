// Finger Champions (rough). Six wrap-round puppets: three finished on the left, three plain on the right, ready to fight.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Finger Champions", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const faint = { c: k.TRACE, dash: "12 9" };

    // one finger puppet: a tube with a round head on top, a rounded bottom and a ring for the finger
    const puppet = (x, top, bot, done) => {
      const w = 50, r = 30, hy = top - r + 8;
      let o = S([[x - w, top], [x - w, bot - w], ...k.earc(x, bot - w, w, w, 180, 0, 20).slice(1, -1), [x + w, top]], WT.edge, hard);
      o += S(k.circ(x, hy, r), WT.bold);
      if (done) {
        // a wrap line that follows the tube, and a face and a hat
        o += L(k.earc(x, top + 60, w, 16, 0, 180, 24), WT.part);
        o += L(k.earc(x, top + 110, w, 16, 0, 180, 24), WT.part);
        o += k.dot(x - 11, hy - 2, 3.5, k.INK) + k.dot(x + 11, hy - 2, 3.5, k.INK);
        o += L([[x - 9, hy + 12], [x, hy + 16], [x + 9, hy + 12]], WT.small);
        o += S([[x - r - 4, hy - r + 8], [x, hy - r - 26], [x + r + 4, hy - r + 8]], WT.part, hard);
      } else {
        // plain: only a dotted guide for the head and the wrap
        o += L(k.circ(x, hy, r), WT.small, Object.assign({ close: true }, faint));
        o += L(k.earc(x, top + 80, w, 16, 0, 180, 24), WT.small, faint);
      }
      return o;
    };

    // the arena: a dotted line down the middle, and the ground
    s += L([[425, 230], [425, 1000]], WT.part, { c: k.TRACE, dash: "10 10" });
    s += L([[60, 1000], [790, 1000]], WT.bold, hard);

    // the finished three, the left side (back first)
    s += puppet(230, 480, 1000, true);
    s += puppet(120, 560, 1000, true);
    s += puppet(340, 640, 1000, true);
    // the plain three, the right side (back first)
    s += puppet(600, 480, 1000, false);
    s += puppet(490, 560, 1000, false);
    s += puppet(710, 640, 1000, false);
    return s;
  }
};
