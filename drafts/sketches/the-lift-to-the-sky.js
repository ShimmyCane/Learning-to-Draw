// The Lift to the Sky (rough). A pulley on a tall frame; the counterweight is a grandmother, low on the left. The child draws what she balances.
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Lift to the Sky", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const faint = { c: k.TRACE, dash: "12 9" };

    // ground
    s += L([[60, 1000], [790, 1000]], WT.bold, hard);

    // the tall frame: two legs and a top bar, the pulley hangs from the top
    s += S([[330, 1000], [350, 330], [372, 330], [352, 1000]], WT.bold, hard);
    s += S([[520, 1000], [500, 330], [478, 330], [498, 1000]], WT.bold, hard);
    s += S([[340, 330], [510, 330], [510, 348], [340, 348]], WT.bold, hard);
    s += L([[345, 700], [505, 560]], WT.part, hard) + L([[505, 700], [345, 560]], WT.part, hard);

    // the pulley wheel at the top, big, with a hub
    s += S(k.circ(425, 300, 46), WT.edge);
    s += k.dot(425, 300, 7, k.INK);
    for (let a = 0; a < 360; a += 60) { const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180); s += L([[425 + 14 * c, 300 + 14 * d], [425 + 36 * c, 300 + 36 * d]], WT.small); }

    // the rope: over the wheel, down to the grandmother on the left, up to the empty basket on the right
    s += L([[379, 300], [262, 764]], WT.bold, hard);
    s += L([[471, 300], [572, 412]], WT.bold, hard);

    // the counterweight: a grandmother, big, hung from the rope on the left
    const gx = 262;
    s += S(k.circ(gx, 830, 40), WT.bold);
    s += S(k.circ(gx, 780, 16), WT.part);
    s += k.dot(gx - 14, 826, 3.5, k.INK) + k.dot(gx + 14, 826, 3.5, k.INK);
    s += L([[gx - 10, 852], [gx, 858], [gx + 10, 852]], WT.small);
    s += S([[gx - 58, 880], [gx - 66, 940], [gx - 50, 990], [gx + 50, 990], [gx + 66, 940], [gx + 58, 880], [gx + 40, 870], [gx - 40, 870]], WT.edge, hard);
    s += L([[gx - 58, 905], [gx - 36, 884]], WT.part) + L([[gx + 58, 905], [gx + 36, 884]], WT.part);
    s += L([[gx - 22, 880], [gx, 960], [gx + 22, 880]], WT.part);
    s += S([[gx - 62, 990], [gx + 62, 990], [gx + 60, 1000], [gx - 60, 1000]], WT.part, hard);

    // the empty basket up in the sky: a dotted guide for the child to fill
    s += L([[560, 412], [705, 412], [690, 470], [575, 470]], WT.part, Object.assign({ close: true }, faint));
    s += L([[560, 412], [705, 412]], WT.bold, hard);
    // clouds, a bird, sky dots
    s += L([[640, 230], [670, 205], [705, 215], [722, 240], [700, 258], [660, 258], [640, 230]], WT.small, faint);
    s += L([[120, 380], [140, 368], [162, 380]], WT.small);
    s += L([[170, 320], [186, 308], [204, 320]], WT.small);
    return s;
  }
};
