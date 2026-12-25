// Looking Up (rough). We lie on the grass; a giant looks down. The boots are huge and close, the head is tiny and far.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Looking Up", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const faint = { c: k.TRACE, dash: "12 9" };

    // grass in the foreground, close to us: a few big blades
    s += L([[60, 1000], [790, 1000]], WT.bold, hard);
    for (const [x, h] of [[90, 120], [150, 90], [700, 110], [760, 80]]) s += L([[x - 14, 1000], [x - 4, 1000 - h], [x + 4, 1000]], WT.part, hard);

    // legs: they get thinner as they go up, away from us
    const leg = (x0, x1) => S([[x0, 560], [x1, 560], [x1 - 6, 380], [x0 + 6, 380]], WT.edge, hard);
    s += leg(170, 370) + leg(480, 680);

    // the boots: huge, closest to us, with thick soles
    s += S([[60, 900], [60, 620], [180, 560], [372, 560], [372, 780], [360, 840], [360, 900], [60, 900]], WT.edge, { soft: false });
    s += S([[60, 900], [360, 900], [372, 960], [50, 972]], WT.bold, hard);
    s += S([[470, 900], [470, 780], [480, 560], [680, 560], [800, 620], [800, 900], [470, 900]], WT.edge, hard);
    s += S([[470, 900], [800, 900], [798, 960], [458, 972]], WT.bold, hard);
    // laces and seams on the boots
    for (const y of [700, 752]) s += L([[110, y], [260, y - 14]], WT.part, hard) + L([[520, y - 14], [700, y]], WT.part, hard);
    s += L([[200, 640], [200, 700]], WT.small) + L([[600, 640], [600, 700]], WT.small);

    // far away: the body, a plain tube, and the head small at the top
    s += S(k.circ(425, 250, 26), WT.part);
    s += k.dot(416, 246, 2.2, k.INK) + k.dot(434, 246, 2.2, k.INK);
    s += L([[418, 262], [425, 266], [432, 262]], WT.fine);

    // the sky: faint guide lines of where the eye goes, and a tiny bird
    s += L([[425, 230], [425, 205]], WT.fine, faint);
    s += L([[250, 430], [268, 418], [286, 430]], WT.small);
    return s;
  }
};
