// The Wolf's Song (draft).
module.exports = {
  rc: { cat: "K", type: 321, level: 1, title: "The Wolf's Song", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o)), L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false }, F = (p, o) => L(p, WT.fine, o || {}), C = (x, y, r, w = WT.part) => S(k.circ(x, y, r, 24), w), O = (x, y, rx, ry, w = WT.part) => S(k.earc(x, y, rx, ry, 0, 360, 32), w);
    const D = (p, g = 13) => k.dotted(p, g, 2.1), E = (x, y, r = 6) => k.dot(x, y, r, INK) + k.dot(x + r * .35, y - r * .35, r * .3, "#fff");
    const B = (p, w = WT.edge) => S(k.smooth(p.concat([p[0]])), w);                      // a closed smooth shape
    const R = (keys, hw, w = WT.edge) => S(k.ribbon(keys, hw), w);
    const tuft = (x, y, h = 20) => F([[x - h * .6, y], [x - h * .35, y - h * .8], [x - h * .1, y - 3], [x + h * .1, y - h], [x + h * .3, y - 3], [x + h * .6, y - h * .65], [x + h * .7, y]], H);
    const flower = (x, y, r = 9) => { let g = F([[x, y + r * 3.4], [x - 2, y + r * 1.4], [x, y]]) + F([[x - 1, y + r * 2.4], [x - r * 1.4, y + r * 1.5], [x - r * .2, y + r * 2]]); for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; g += C(x + r * Math.cos(a), y + r * Math.sin(a), r * .68, WT.small); } return g + C(x, y, r * .5, WT.small); };
    const cloud = (x, y, w) => F([[x - w, y], [x - w * .7, y - 14], [x - w * .35, y - 10], [x - w * .1, y - 28], [x + w * .3, y - 16], [x + w * .6, y - 20], [x + w, y]]) + F([[x - w * 1.1, y], [x + w * 1.1, y]], H);
    const fur = (x, y, n, dx = 12, len = 14, lean = 4) => { let g = ""; for (let i = 0; i < n; i++) g += F([[x + i * dx, y + (i % 2) * 5], [x + i * dx + lean, y + len * .6 + (i % 2) * 5], [x + i * dx + lean * .4, y + len + (i % 3) * 3]]); return g; };
    const paw = (x, y, r) => O(x, y, r, r * .82, WT.bold) + F([[x - r * .45, y - r * .6], [x - r * .4, y - r * .1]]) + F([[x, y - r * .72], [x, y - r * .18]]) + F([[x + r * .45, y - r * .6], [x + r * .4, y - r * .1]]);
    // animal heads, facing us: centre and radius
    const muzzle = (x, y, r) => O(x, y + r * .4, r * .52, r * .4, WT.bold) + B([[x - r * .2, y + r * .2], [x, y + r * .14], [x + r * .2, y + r * .2], [x, y + r * .36]], WT.part) + F([[x, y + r * .36], [x, y + r * .52]]) + F([[x - r * .22, y + r * .6], [x, y + r * .52], [x + r * .22, y + r * .6]]);
    const eyes = (x, y, r) => E(x - r * .36, y - r * .12, Math.max(3, r * .11)) + E(x + r * .36, y - r * .12, Math.max(3, r * .11)) + F([[x - r * .54, y - r * .34], [x - r * .36, y - r * .42], [x - r * .18, y - r * .34]]) + F([[x + r * .18, y - r * .34], [x + r * .36, y - r * .42], [x + r * .54, y - r * .34]]);
    const bear = (x, y, r) => [-1, 1].map(f => C(x + f * r * .74, y - r * .72, r * .32, WT.edge) + C(x + f * r * .74, y - r * .72, r * .17, WT.small)).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + muzzle(x, y, r);
    const rabbit = (x, y, r) => [-1, 1].map(f => R([[x + f * r * .4, y - r * .6], [x + f * r * .62, y - r * 1.55], [x + f * r * .5, y - r * 2.25]], [r * .22, r * .28, r * .08]) + F([[x + f * r * .46, y - r], [x + f * r * .6, y - r * 1.6], [x + f * r * .53, y - r * 2]])).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + muzzle(x, y, r * .82) + [-1, 1].map(f => F([[x + f * r * .45, y + r * .35], [x + f * r * 1.15, y + r * .2]], H) + F([[x + f * r * .45, y + r * .48], [x + f * r * 1.15, y + r * .56]], H)).join("");
    const boar = (x, y, r) => [-1, 1].map(f => B([[x + f * r * .45, y - r * .75], [x + f * r * 1.05, y - r * 1.25], [x + f * r * .95, y - r * .45]])).join("") + C(x, y, r, WT.edge) + eyes(x, y, r) + O(x, y + r * .42, r * .46, r * .34, WT.bold) + E(x - r * .16, y + r * .42, r * .08) + E(x + r * .16, y + r * .42, r * .08) + [-1, 1].map(f => B([[x + f * r * .44, y + r * .6], [x + f * r * .72, y + r * .36], [x + f * r * .6, y + r * .7]], WT.part)).join("");
    const duck = (x, y, r, f = 1) => C(x, y, r, WT.edge) + B([[x + f * r * .8, y - r * .15], [x + f * r * 1.75, y + r * .18], [x + f * r * .8, y + r * .45]], WT.bold) + F([[x + f * r * .85, y + r * .17], [x + f * r * 1.55, y + r * .2]], H) + E(x + f * r * .25, y - r * .2, r * .16) + F([[x - f * r * .2, y - r], [x - f * r * .05, y - r * 1.4], [x + f * r * .2, y - r * 1.05]]);
    // a body under a head at (x, y): smock, two arms, two feet
    const body = (x, y, r, foot) => [-1, 1].map(f => O(x + f * r * .55, foot - 5, r * .42, r * .2, WT.bold)).join("") + B([[x - r * .95, foot - 8], [x - r * .7, y + r * .9], [x, y + r * .65], [x + r * .7, y + r * .9], [x + r * .95, foot - 8], [x, foot - 2]]) + [-1, 1].map(f => R([[x + f * r * .55, y + r * 1.1], [x + f * r * 1.15, y + r * 1.55], [x + f * r * .75, y + r * 1.95]], [r * .24, r * .2, r * .17], WT.bold)).join("") + F([[x, y + r * 1.5], [x, foot - 14]], H);
    let s = "";
    s += cloud(660, 960, 50) + C(724, 880, 30, WT.bold);
    // the ribbon of song, from the mouth, wide enough to draw in
    const keys = [[300, 704], [480, 760], [690, 690], [660, 540], [430, 500], [210, 460], [170, 340], [360, 280], [560, 300], [730, 262]], hw = [9, 30, 52, 62, 66, 66, 66, 64, 60, 56];
    s += R(keys, hw);
    s += F(k.smooth([[360, 712], [520, 742], [668, 676], [632, 578], [430, 548], [200, 500], [140, 360], [200, 280], [360, 240], [560, 258], [720, 224]]));
    // the first things the song is about
    const small = (x, y) => S([[x - 20, y], [x - 20, y - 22], [x, y - 40], [x + 20, y - 22], [x + 20, y]], WT.bold, H) + S([[x - 6, y], [x - 6, y - 13], [x + 6, y - 13], [x + 6, y]], WT.small, H);
    s += small(612, 706) + flower(668, 632, 10) + C(566, 516, 17, WT.bold); for (let i = 0; i < 8; i++) { const a = i * .785; s += F([[566 + 23 * Math.cos(a), 516 + 23 * Math.sin(a)], [566 + 33 * Math.cos(a), 516 + 33 * Math.sin(a)]], H); }
    s += D([[452, 520], [452, 480], [476, 462], [500, 480], [500, 520], [452, 520]]) + D(k.circ(330, 482, 24));
    // the wolf, sitting on a rock, chin up
    s += B([[62, 1012], [70, 950], [130, 918], [240, 910], [330, 940], [350, 1012]]) + F([[110, 950], [150, 944], [166, 962]]) + F([[270, 936], [292, 960], [286, 984]]);
    s += R([[124, 902], [94, 870], [98, 812], [126, 790]], [20, 28, 22, 4]);
    s += B([[104, 940], [96, 860], [130, 780], [180, 730], [240, 750], [262, 830], [250, 940], [180, 950]]);
    for (const x of [196, 240]) s += R([[x, 850], [x + 6, 900], [x + 8, 930]], [17, 14, 13], WT.bold) + paw(x + 14, 932, 17);
    // head: ears, long open muzzle pointing up to the song
    s += B([[128, 720], [106, 640], [170, 692]]) + B([[182, 682], [196, 604], [232, 690]]);
    s += B([[118, 760], [128, 704], [172, 676], [232, 682], [264, 712], [298, 686], [312, 692], [292, 734], [250, 746], [300, 728], [308, 736], [270, 776], [210, 794], [148, 790]]);
    s += B([[292, 674], [318, 680], [320, 698], [298, 696]], WT.bold) + k.dot(306, 687, 6, INK) + L([[188, 724], [204, 712], [220, 722]], WT.edge) + F([[180, 704], [204, 694], [228, 702]]) + fur(134, 760, 7, 12, 14, -4) + fur(150, 830, 5, 13, 16, 3);
    // notes
    const note = (x, y) => O(x, y, 13, 9, WT.bold) + L([[x + 12, y], [x + 12, y - 44]], WT.bold, H) + L([[x + 12, y - 44], [x + 28, y - 30]], WT.bold);
    s += note(420, 890) + note(486, 936) + note(560, 872) + note(104, 520) + note(700, 420);
    return s;
  }
};
