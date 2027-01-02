// Under the Hill (draft).
module.exports = {
  rc: { cat: "K", type: 309, level: 2, title: "Under the Hill", how: "", inspired: "Expansion Wars" },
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
    // sky, a hill town, grass
    s += cloud(170, 240, 60) + cloud(640, 225, 52);
    const hill = [[55, 420], [180, 350], [330, 392], [480, 300], [640, 350], [795, 320]];
    s += L(k.smooth(hill), WT.edge);
    for (const [x, y] of [[90, 398], [130, 378], [250, 365], [380, 372], [560, 320], [700, 338], [752, 330]]) s += tuft(x, y, 16);
    const house = (x, y, w) => S([[x - w, y], [x - w, y - w * 1.3], [x + w, y - w * 1.3], [x + w, y]], WT.bold, H) + S([[x - w * 1.3, y - w * 1.25], [x, y - w * 2.4], [x + w * 1.3, y - w * 1.25]], WT.bold, H) + S([[x - w * .3, y], [x - w * .3, y - w * .7], [x + w * .3, y - w * .7], [x + w * .3, y]], WT.small, H);
    s += house(182, 352, 24) + house(480, 300, 30) + house(636, 348, 20);
    // soil: stones and roots
    for (const [x, y, r] of [[90, 480, 14], [350, 470, 10], [760, 470, 18], [80, 700, 11], [420, 690, 16], [140, 820, 20], [750, 900, 12], [90, 990, 10], [440, 1000, 9], [770, 660, 9]]) s += B([[x - r, y], [x - r * .4, y - r * .8], [x + r * .8, y - r * .5], [x + r, y + r * .4], [x - r * .2, y + r * .7]], WT.small);
    for (const [x, y] of [[182, 356], [636, 352]]) s += F([[x, y], [x + 10, y + 40], [x - 6, y + 74], [x + 4, y + 104]]) + F([[x + 10, y + 40], [x + 30, y + 58], [x + 34, y + 82]]) + F([[x - 6, y + 74], [x - 26, y + 88]]);
    // tunnels, then rooms
    const dig = t => k.line(t, { w: 50, c: INK }) + k.line(t, { w: 45, c: "#fff" });
    for (const t of [[[392, 372], [420, 430], [380, 484], [300, 500], [220, 560]], [[220, 560], [300, 660], [420, 600], [560, 640], [640, 570]], [[420, 600], [380, 730], [260, 770], [240, 880]]]) s += dig(k.smooth(t));
    const room = (x, y, rx, ry) => O(x, y, rx, ry, WT.edge) + F(k.earc(x, y + 6, rx - 12, ry - 14, 30, 150));
    // bedroom: a mole asleep
    const mole = (x, y, r) => B([[x - r, y + r], [x - r * .8, y - r * .5], [x, y - r], [x + r * .8, y - r * .5], [x + r, y + r]]) + B([[x - r * .42, y + r * .2], [x - r * .16, y - r * .16], [x + r * .16, y - r * .16], [x + r * .42, y + r * .2], [x, y + r * .42]], WT.bold) + k.dot(x, y - r * .08, r * .14, INK) + E(x - r * .36, y - r * .28, 4) + E(x + r * .36, y - r * .28, 4) + [-1, 1].map(f => F([[x + f * r * .3, y + r * .2], [x + f * r * 1.05, y]], H) + F([[x + f * r * .3, y + r * .3], [x + f * r * 1.05, y + r * .36]], H) + paw(x + f * r * .68, y + r * .82, r * .26)).join("");
    s += room(190, 590, 112, 80) + S([[102, 622], [280, 622], [268, 652], [114, 652]], WT.bold, H) + mole(150, 604, 30) + B([[176, 598], [220, 590], [268, 608], [276, 624], [170, 624]], WT.bold) + F([[200, 596], [206, 622]]) + F([[236, 598], [240, 622]]) + k.text(206, 548, "z", { size: 22 }) + k.text(224, 532, "z", { size: 28 });
    // pantry
    s += room(648, 552, 104, 78) + L([[566, 572], [730, 572]], WT.bold, H);
    for (const x of [590, 632, 674, 712]) s += B([[x - 15, 570], [x - 18, 544], [x - 9, 536], [x + 9, 536], [x + 18, 544], [x + 15, 570]], WT.part) + S([[x - 11, 536], [x - 11, 528], [x + 11, 528], [x + 11, 536]], WT.small, H);
    s += mole(648, 598, 24);
    // the digger
    s += room(250, 910, 130, 88) + mole(218, 920, 40) + L([[262, 930], [336, 866]], WT.edge, H) + B([[318, 850], [348, 846], [362, 876], [340, 884]], WT.bold);
    for (const [x, y] of [[130, 975], [152, 966], [172, 982]]) s += C(x, y, 7, WT.small);
    // your rooms
    s += D(k.earc(590, 760, 130, 90, 0, 360), 15) + D(k.earc(520, 935, 100, 62, 0, 360), 15) + D(k.smooth([[560, 650], [600, 670], [600, 690]]), 12) + D(k.smooth([[730, 560], [780, 650], [750, 730], [710, 760]]), 14) + D(k.smooth([[590, 852], [560, 870], [535, 872]]), 12);
    return s;
  }
};
