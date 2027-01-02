// The Tree Remembers (draft).
module.exports = {
  rc: { cat: "K", type: 308, level: 2, title: "The Tree Remembers", how: "", inspired: "Expansion Wars" },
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
    const cx = 425, cy = 610;
    const ring = (r, i) => { const p = []; for (let a = 0; a < 360; a += 20) { const t = a * Math.PI / 180, q = r + 7 * Math.sin(a / 20 * 1.7 + i) + 4 * Math.cos(a / 20 * .9 + i * 2); p.push([cx + q * Math.cos(t), cy + q * 1.06 * Math.sin(t)]); } return p; };
    // bark
    const bark = []; for (let a = 0; a < 360; a += 6) { const t = a * Math.PI / 180, q = 348 + (a % 12 ? 12 : -2) + 4 * Math.sin(a); bark.push([cx + q * Math.cos(t), cy + q * 1.06 * Math.sin(t)]); }
    s += B(bark);
    for (let a = 3; a < 360; a += 12) { const t = a * Math.PI / 180; s += F([[cx + 330 * Math.cos(t), cy + 350 * Math.sin(t)], [cx + 346 * Math.cos(t + .03), cy + 367 * Math.sin(t + .03)]]); }
    // five wide rings, one for each story
    [322, 262, 202, 142, 82].forEach((r, i) => { s += B(ring(r, i), i ? WT.bold : WT.edge); s += F(ring(r - 12, i).concat([ring(r - 12, i)[0]])); });
    // cracks and the heart
    for (const a of [35, 158, 262]) { const t = a * Math.PI / 180; s += L([[cx + 20 * Math.cos(t), cy + 20 * Math.sin(t)], [cx + 70 * Math.cos(t + .06), cy + 70 * Math.sin(t + .06)], [cx + 104 * Math.cos(t), cy + 104 * Math.sin(t)]], WT.fine); }
    // the oldest story, in the heart: an acorn planted
    s += B([[405, 606], [425, 592], [447, 606], [440, 636], [426, 648], [411, 636]], WT.bold) + B([[400, 604], [412, 585], [438, 585], [452, 604], [426, 598]], WT.bold) + L([[426, 586], [430, 570]], WT.bold) + F([[410, 598], [440, 598]]);
    // second ring: a first house and a sprout, drawn to copy
    s += S([[398, 520], [398, 494], [425, 472], [452, 494], [452, 520]], WT.bold, H) + S([[418, 520], [418, 502], [432, 502], [432, 520]], WT.small, H);
    s += flower(320, 592, 8) + flower(528, 600, 8) + tuft(505, 690) + tuft(340, 690);
    // third ring: a bridge begun; the rest dotted for you
    s += O(575, 526, 30, 11, WT.bold) + S([[545, 526], [548, 548], [602, 548], [605, 526], [575, 536]], WT.bold) + L([[550, 526], [550, 488]], WT.bold, H) + L([[600, 526], [600, 488]], WT.bold, H) + S([[538, 490], [575, 466], [612, 490]], WT.bold, H) + D([[245, 570], [270, 530], [300, 560]]) + D(k.circ(595, 640, 26)) + D([[400, 800], [425, 760], [450, 800]]);
    // an ant walks the years, a bird keeps the place
    for (let i = 0; i < 3; i++) s += O(112 + i * 15, 905 - i * 5, 9, 7, WT.small); s += F([[108, 912], [102, 924]]) + F([[127, 906], [128, 920]]) + F([[146, 892], [154, 882]]) + D([[100, 920], [76, 880], [90, 830]], 12);
    s += O(655, 262, 42, 30, WT.edge) + duck(690, 228, 22) + B([[618, 262], [578, 240], [590, 272]], WT.part) + fur(630, 258, 4, 11, 12) + L([[645, 291], [645, 312]], WT.bold, H) + L([[668, 291], [668, 308]], WT.bold, H);
    s += L([[200, 262], [178, 228]], WT.bold) + B([[178, 230], [150, 214], [158, 196], [184, 206]], WT.bold) + F([[158, 202], [178, 226]]);
    return s;
  }
};
