// The Great Yawn (draft).
module.exports = {
  rc: { cat: "K", type: 326, level: 1, title: "The Great Yawn", how: "", inspired: "Expansion Wars" },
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
    // horns and ears first, so the head holds them
    for (const f of [-1, 1]) { s += R([[425 + f * 170, 610], [425 + f * 300, 580], [425 + f * 338, 500], [425 + f * 292, 438]], [40, 30, 20, 3]) + F([[425 + f * 306, 564], [425 + f * 332, 548]]) + F([[425 + f * 322, 520], [425 + f * 346, 516]]); s += B([[425 + f * 210, 640], [425 + f * 300, 612], [425 + f * 352, 650], [425 + f * 296, 682], [425 + f * 220, 682]]) + F([[425 + f * 260, 652], [425 + f * 330, 650]]); }
    // the hill is a bison, mouth wide
    s += B([[70, 990], [84, 780], [150, 640], [200, 560], [300, 510], [425, 492], [550, 510], [650, 560], [700, 640], [766, 780], [780, 990], [600, 1012], [250, 1012]]);
    for (let i = 0; i < 4; i++) s += fur(300 + i * 8, 508 + i * 16, 20 - i, 13, 18, i % 2 ? -5 : 5);
    // eyes squeezed shut, happy brows
    for (const x of [300, 550]) s += L([[x - 46, 622], [x, 600], [x + 46, 622]], WT.edge) + L([[x - 34, 624], [x - 40, 638]]) + L([[x, 611], [x, 628]]) + L([[x + 34, 624], [x + 40, 638]]) + F([[x - 50, 582], [x, 562], [x + 50, 582]]);
    // nose and the great mouth
    s += B([[300, 670], [425, 648], [550, 670], [540, 710], [425, 698], [310, 710]], WT.bold) + O(372, 678, 17, 10, WT.bold) + O(478, 678, 17, 10, WT.bold);
    const mouth = [[250, 760], [320, 722], [425, 732], [530, 722], [600, 760], [590, 880], [520, 962], [425, 978], [330, 962], [260, 880]];
    s += B(mouth);
    for (let i = 0; i < 6; i++) s += S([[298 + i * 43, 730], [336 + i * 43, 732], [330 + i * 43, 766], [304 + i * 43, 764]], WT.bold, H);
    s += B([[330, 934], [380, 888], [425, 902], [470, 888], [520, 934], [470, 964], [425, 970], [380, 964]], WT.bold) + F([[425, 906], [425, 956]]);
    for (const x of [356, 494]) s += S([[x - 18, 962], [x + 18, 962], [x + 15, 936], [x - 15, 936]], WT.bold, H);
    // grass beard and shoes
    for (const x of [96, 130, 168, 204, 640, 680, 720, 752]) s += tuft(x, 1000, 22);
    s += flower(140, 880, 9) + flower(176, 900, 7) + flower(690, 876, 9);
    // what flew out: a few to start, then yours
    const moth = (x, y, q) => B([[x, y], [x - 30 * q, y - 24 * q], [x - 38 * q, y + 6 * q], [x - 10 * q, y + 12 * q]], WT.bold) + B([[x, y], [x + 30 * q, y - 24 * q], [x + 38 * q, y + 6 * q], [x + 10 * q, y + 12 * q]], WT.bold) + O(x, y + 4 * q, 6 * q, 18 * q, WT.part) + F([[x - 2, y - 12 * q], [x - 12 * q, y - 30 * q]]) + F([[x + 2, y - 12 * q], [x + 12 * q, y - 30 * q]]);
    s += moth(122, 330, 1.2) + D(k.smooth([[250, 760], [150, 720], [96, 560], [150, 440], [122, 366]]), 16);
    s += B([[650, 322], [690, 306], [740, 318], [776, 296], [764, 344], [716, 364], [668, 356]]) + duck(660, 300, 30, -1) + B([[690, 326], [736, 330], [720, 352], [696, 346]], WT.bold) + L([[694, 362], [704, 382]], WT.bold) + L([[724, 360], [738, 378]], WT.bold) + D(k.smooth([[690, 350], [720, 420], [650, 460], [540, 480]]), 16);
    s += S([[380, 222], [440, 212], [452, 268], [394, 278]], WT.edge, H) + F([[392, 232], [434, 225]], H) + F([[394, 246], [436, 239]], H) + F([[396, 260], [420, 256]], H);
    for (const [x, y, r] of [[250, 270, 52], [560, 400, 42], [300, 390, 32], [540, 250, 36]]) s += D(k.circ(x, y, r), 14);
    return s;
  }
};
