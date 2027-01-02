// The Long Table (draft).
module.exports = {
  rc: { cat: "K", type: 314, level: 2, title: "The Long Table", how: "", inspired: "Expansion Wars" },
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
    // grass all round, seen from above
    for (const [x, y] of [[80, 230], [150, 420], [90, 620], [140, 820], [80, 1000], [770, 230], [710, 420], [765, 620], [712, 820], [762, 1000]]) s += tuft(x, y, 18);
    s += flower(120, 240, 8) + flower(726, 980, 8) + flower(745, 225, 7) + flower(104, 982, 7);
    // the table, planks and a runner
    s += S([[268, 200], [582, 200], [582, 1012], [268, 1012]], WT.edge, H);
    for (const x of [316, 534]) s += F([[x, 206], [x, 1006]], H);
    for (const [x, y] of [[292, 300], [558, 560], [290, 780], [556, 930]]) s += F(k.earc(x, y, 8, 20, 0, 360)) + F([[x - 2, y - 44], [x + 3, y - 24]]);
    s += S([[362, 214], [488, 214], [488, 998], [362, 998]], WT.part, H);
    for (let x = 372; x < 486; x += 18) s += F([[x, 214], [x + 9, 228], [x + 18, 214]], H) + F([[x, 998], [x + 9, 984], [x + 18, 998]], H);
    // a guest at each place: seen from above, paws reaching in
    const chair = (x, y, f) => S([[x - 50 * f, y - 52], [x + 20 * f, y - 52], [x + 20 * f, y + 52], [x - 50 * f, y + 52]], WT.bold, H) + L([[x - 38 * f, y - 52], [x - 38 * f, y + 52]], WT.part, H);
    const arms = (x, y, f) => [-1, 1].map(g => R([[x, y + g * 34], [x + f * 40, y + g * 46], [x + f * 76, y + g * 30]], [17, 13, 11], WT.bold) + C(x + f * 82, y + g * 28, 13, WT.bold)).join("");
    const plate = (x, y) => C(x, y, 38, WT.bold) + C(x, y, 27, WT.small) + L([[x - 14, y - 56], [x + 14, y - 56]], WT.part, H);
    const kinds = [bear, duck, rabbit, boar];
    [310, 500, 690, 880].forEach((y, i) => { for (const f of [1, -1]) { const x = 425 - f * 270, who = kinds[(i + (f > 0 ? 0 : 2)) % 4]; s += chair(x, y, f) + plate(425 - f * 108, y) + arms(x, y, f) + O(x - f * 6, y, 31, 54, WT.edge); s += who === duck ? duck(x, y, 30, f) : who === rabbit ? rabbit(x, y + 22, 27) : who(x, y, 34); } });
    // one dish to copy, three places for feasts
    s += O(425, 300, 50, 50, WT.edge) + C(425, 300, 38, WT.small) + B([[398, 306], [406, 280], [425, 272], [444, 280], [452, 306], [425, 318]], WT.bold) + F([[410, 292], [418, 300]]) + F([[424, 284], [432, 294]]) + F([[438, 292], [444, 300]]);
    s += D(k.circ(425, 480, 54)) + D(k.circ(425, 660, 62)) + D(k.circ(425, 870, 56));
    return s;
  }
};
