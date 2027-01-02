// Braid the Yak (draft).
module.exports = {
  rc: { cat: "K", type: 317, level: 1, title: "Braid the Yak", how: "", inspired: "Expansion Wars" },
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
    s += cloud(130, 250, 55) + cloud(720, 260, 50);
    // the great coat
    s += B([[425, 360], [600, 400], [700, 520], [748, 720], [766, 960], [640, 990], [425, 975], [210, 990], [84, 960], [102, 720], [150, 520], [250, 400]]);
    for (const f of [-1, 1]) s += O(425 + f * 190, 985, 54, 22, WT.edge) + F([[425 + f * 190, 972], [425 + f * 190, 1004]], H);
    for (const f of [-1, 1]) s += R([[425 + f * 84, 400], [425 + f * 200, 390], [425 + f * 262, 310], [425 + f * 218, 232]], [34, 27, 18, 3]) + F([[425 + f * 170, 374], [425 + f * 176, 416]]) + F([[425 + f * 222, 346], [425 + f * 252, 364]]) + B([[425 + f * 104, 460], [425 + f * 180, 450], [425 + f * 214, 490], [425 + f * 158, 508], [425 + f * 108, 498]]);
    // face and forelock
    s += B([[425, 370], [520, 390], [540, 520], [505, 640], [425, 668], [345, 640], [310, 520], [330, 390]]);
    s += O(425, 615, 72, 44, WT.edge) + O(396, 610, 11, 15, WT.bold) + O(454, 610, 11, 15, WT.bold) + F([[392, 640], [425, 650], [458, 640]]);
    for (const x of [378, 472]) s += E(x, 512, 10) + L([[x - 24, 490], [x, 480], [x + 24, 490]], WT.bold);
    for (let i = -4; i <= 4; i++) s += L([[425 + i * 20, 376 + Math.abs(i) * 4], [425 + i * 27, 428 + Math.abs(i) * 2], [425 + i * 20, 462 - Math.abs(i) * 5]], WT.part);
    // one braid done, with a bow; one half; the rest dotted to follow
    const braid = (x, y0, y1) => { let g = ""; for (let y = y0, i = 0; y < y1; y += 24, i++) g += B([[x - 17, y], [x + (i % 2 ? 4 : -4), y + 4], [x + 17, y + 16], [x + 2, y + 34], [x - 12, y + 22]], WT.bold); return g + C(x, y1 + 14, 9, WT.bold) + B([[x, y1 + 14], [x - 30, y1], [x - 28, y1 + 30]], WT.bold) + B([[x, y1 + 14], [x + 30, y1], [x + 28, y1 + 30]], WT.bold) + F([[x - 6, y1 + 22], [x - 14, y1 + 58]]) + F([[x + 2, y1 + 24], [x, y1 + 62]]) + F([[x + 8, y1 + 22], [x + 16, y1 + 56]]); };
    s += braid(160, 660, 860) + braid(252, 690, 780);
    for (const d of [-14, 0, 14]) s += F(k.smooth([[252 + d, 812], [252 + d * 1.6 - 8, 870], [252 + d * 2 + 6, 930]]));
    for (const x of [344, 425, 506, 598, 690]) for (const d of [-14, 14]) s += D(k.smooth([[x + d, 700], [x - d, 760], [x + d, 820], [x - d, 880], [x + d, 940]]), 12);
    // fur round the edges, and a small passenger
    s += fur(150, 560, 5, 15, 26, -8) + fur(630, 560, 5, 15, 26, 8) + fur(118, 700, 3, 15, 28, -6) + fur(690, 700, 3, 15, 28, 6);
    s += duck(660, 468, 20, -1) + B([[656, 482], [700, 478], [712, 500], [668, 508]], WT.bold);
    return s;
  }
};
