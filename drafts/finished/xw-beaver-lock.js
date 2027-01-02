// The River Gate (draft).
module.exports = {
  rc: { cat: "K", type: 318, level: 3, title: "The River Gate", how: "", inspired: "Expansion Wars" },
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
    s += cloud(130, 240, 55) + cloud(700, 225, 55);
    const water = (x0, x1, y, n) => { let g = ""; for (let r = 0; r < n; r++) for (let x = x0 + (r % 2) * 26; x < x1 - 44; x += 62) g += F([[x, y + r * 30], [x + 12, y + r * 30 - 6], [x + 24, y + r * 30], [x + 36, y + r * 30 + 6], [x + 44, y + r * 30]]); return g; };
    // high water left, low water right
    s += L([[55, 600], [350, 600]], WT.edge) + water(62, 350, 630, 11) + L([[500, 840], [795, 840]], WT.edge) + water(508, 795, 868, 4);
    // stone pier with the gate
    s += S([[350, 490], [500, 490], [500, 985], [350, 985]], WT.edge, H);
    for (let y = 530, r = 0; y < 985; y += 42, r++) { s += F([[350, y], [500, y]], H); for (let x = 350 + (r % 2 ? 38 : 75); x < 500; x += 75) s += F([[x, y - 40], [x, y]], H); }
    s += S([[394, 590], [456, 590], [456, 940], [394, 940]], WT.edge, H); for (let x = 406; x < 456; x += 13) s += F([[x, 596], [x, 934]], H); s += L([[394, 640], [456, 640]], WT.bold, H) + L([[394, 880], [456, 880]], WT.bold, H);
    // the rack that lifts the gate
    s += S([[416, 300], [434, 300], [434, 590], [416, 590]], WT.bold, H); for (let y = 310; y < 580; y += 22) s += S([[434, y], [448, y + 4], [448, y + 12], [434, y + 16]], WT.small, H);
    const gear = (x, y, r, n) => { let g = S(k.gearPts(x, y, r, n), WT.edge, H) + C(x, y, r * .62, WT.part) + C(x, y, r * .18, WT.bold); for (let i = 0; i < 5; i++) { const a = i * 1.2566; g += F([[x + r * .18 * Math.cos(a), y + r * .18 * Math.sin(a)], [x + r * .62 * Math.cos(a), y + r * .62 * Math.sin(a)]], H); } return g; };
    s += gear(506, 406, 58, 14) + gear(600, 380, 40, 10);
    // the missing gear, and the wheel in the low water
    s += D(k.gearPts(684, 420, 44, 11), 9) + C(684, 420, 8, WT.bold);
    const wx = 660, wy = 826; for (let i = 0; i < 8; i++) { const a = i * .785, c = Math.cos(a), q = Math.sin(a); s += L([[wx, wy], [wx + 82 * c, wy + 82 * q]], WT.bold, H) + S([[wx + 72 * c - 16 * q, wy + 72 * q + 16 * c], [wx + 98 * c - 16 * q, wy + 98 * q + 16 * c], [wx + 98 * c + 6 * q, wy + 98 * q - 6 * c], [wx + 72 * c + 6 * q, wy + 72 * q - 6 * c]], WT.part, H); }
    s += L(k.circ(wx, wy, 72), WT.bold) + C(wx, wy, 14, WT.bold) + D([[wx, wy - 16], [684, 470]]);
    // the beaver on the bank above, turning the handle
    s += S([[55, 492], [350, 492], [350, 522], [55, 522]], WT.edge, H); for (const x of [90, 190, 290]) s += S([[x - 12, 522], [x + 12, 522], [x + 12, 600], [x - 12, 600]], WT.bold, H);
    s += B([[96, 478], [52, 440], [70, 400], [116, 440], [130, 478]]); for (let i = 0; i < 4; i++) s += F([[66 + i * 9, 424 + i * 12], [96 + i * 9, 412 + i * 14]], H);
    s += body(190, 336, 52, 492);
    s += C(150, 296, 17, WT.edge) + C(232, 296, 17, WT.edge) + C(190, 336, 52) + eyes(190, 332, 52) + muzzle(190, 332, 52) + S([[178, 368], [202, 368], [202, 394], [178, 394]], WT.bold, H) + F([[190, 368], [190, 394]], H);
    s += R([[218, 406], [290, 396], [356, 370]], [15, 11, 10], WT.bold) + L([[356, 370], [420, 380]], WT.edge, H) + C(356, 370, 12, WT.bold);
    // fish and a spare log
    const fish = (x, y, f) => B([[x - 30 * f, y], [x, y - 14], [x + 24 * f, y], [x, y + 14]], WT.bold) + S([[x - 28 * f, y], [x - 48 * f, y - 13], [x - 48 * f, y + 13]], WT.part, H) + E(x + 10 * f, y - 3, 3);
    s += fish(170, 720, 1) + fish(260, 850, -1) + fish(560, 950, 1) + D(k.smooth([[150, 920], [200, 895], [240, 920], [200, 945], [150, 920]]), 11);
    return s;
  }
};
