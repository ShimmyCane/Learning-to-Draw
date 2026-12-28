// The Atlas Opens. A whale on the left page; on the right, stars still looking for their creature.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Atlas Opens", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    let s = "";
    const PI = Math.PI, rad = d => d * PI / 180;
    const S = (p, w = "part", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o));
    const L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const H = { soft: false };
    const sm = (p, n = 8) => k.smooth(p, n);
    const loop = (p, n = 8) => { const m = p.length, o = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) { const t = j / n, q = [p[(i - 1 + m) % m], p[i], p[(i + 1) % m], p[(i + 2) % m]]; o.push([0, 1].map(c => 0.5 * (2 * q[1][c] + (q[2][c] - q[0][c]) * t + (2 * q[0][c] - 5 * q[1][c] + 4 * q[2][c] - q[3][c]) * t * t + (3 * q[1][c] - q[0][c] - 3 * q[2][c] + q[3][c]) * t * t * t))); } return o; };
    const B = (p, w = "part", o = {}) => S(loop(p), w, o);
    const C = (p, w = "part", o = {}) => L(sm(p), w, o);
    const RB = (p, wd, w = "part", o = {}) => S(k.ribbon(p, wd), w, o);
    const E = (x, y, rx, ry, w = "part", o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 48), w, o);
    const poly = (p, w = "part", o = {}) => S(p, w, Object.assign({ soft: false }, o));
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const star = (x, y, r = 10, w = "small", rot = 0) => { const p = k.starPts(0, 0, r, r * 0.46), c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return poly(p.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w); };
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const moonC = (x, y, r, w = "bold", face = true) => { let o = S(k.earc(x, y, r, r, 55, 305).concat(sm([[x + r * 0.574, y - r * 0.819], [x + r * 0.02, y - r * 0.45], [x - r * 0.12, y + r * 0.1], [x + r * 0.08, y + r * 0.55], [x + r * 0.574, y + r * 0.819]])), w); if (face) o += C([[x - r * 0.62, y - r * 0.2], [x - r * 0.5, y - r * 0.3], [x - r * 0.38, y - r * 0.2]], "small") + C([[x - r * 0.55, y + r * 0.35], [x - r * 0.38, y + r * 0.45], [x - r * 0.2, y + r * 0.38]], "small") + C([[x - r * 0.4, y - r * 0.12], [x - r * 0.3, y + r * 0.08], [x - r * 0.42, y + r * 0.14]], "fine"); return o; };
    // cover and page edges
    s += S(sm([[60, 418], [160, 388], [300, 392], [425, 434]]).concat(sm([[425, 434], [550, 392], [690, 388], [790, 418]]), sm([[790, 418], [796, 640], [800, 902]]), sm([[800, 902], [690, 874], [550, 878], [425, 930], [300, 878], [160, 874], [50, 902]]), sm([[50, 902], [54, 640], [60, 418]])), "edge", H);
    const page = d => { const X = u => 425 + d * u; return S(sm([[X(0), 420], [X(60), 374], [X(160), 352], [X(260), 366], [X(350), 396]]).concat(sm([[X(350), 396], [X(356), 620], [X(360), 862]]), sm([[X(360), 862], [X(260), 836], [X(160), 828], [X(60), 848], [X(0), 896]]), [[X(0), 420]]), "bold", H); };
    s += page(-1) + page(1);
    for (const d of [-1, 1]) for (let i = 1; i < 4; i++) s += C([[425, 896 + i * 9], [425 + d * 70, 848 + i * 10], [425 + d * 170, 830 + i * 10], [425 + d * 270, 838 + i * 10], [425 + d * 362, 864 + i * 10]], "fine");
    s += C([[425, 420], [421, 640], [425, 896]], "part") + C([[412, 436], [408, 640], [412, 878]], "fine") + C([[438, 436], [442, 640], [438, 878]], "fine");
    // left page: a whale about its stars
    s += S(sm([[112, 614], [124, 560], [170, 532], [240, 534], [296, 570], [330, 582], [340, 548], [316, 522], [346, 526], [362, 508], [388, 500], [378, 530], [360, 546], [358, 600], [330, 650], [260, 690], [180, 686], [130, 660], [112, 614]]), "bold");
    s += C([[114, 628], [150, 640], [190, 634]], "part") + E(152, 588, 9, 10, "small") + dot(153, 590, 5) + C([[138, 668], [220, 672], [300, 640]], "fine") + C([[160, 680], [220, 682], [280, 662]], "fine") + B([[228, 636], [262, 648], [278, 678], [246, 672]], "part");
    s += C([[196, 532], [192, 494], [170, 484], [158, 500]], "part") + C([[198, 532], [208, 490], [234, 484], [244, 502]], "part");
    const W = [[126, 582], [200, 556], [272, 584], [346, 572], [374, 514], [262, 640], [168, 656]];
    s += seg([W[0], W[1], W[2], W[3], W[4]], "small") + seg([W[2], W[5], W[6], W[0]], "small"); for (const [x, y] of W) s += star(x, y, 11, "part");
    s += faint(sm([[104, 440], [200, 424], [300, 444]]), {});
    for (const [x, y] of [[130, 740], [200, 764], [270, 736], [150, 796], [250, 800]]) s += C([[x - 28, y + 4], [x - 10, y - 8], [x + 8, y - 6], [x + 12, y + 2], [x + 4, y + 3]], "fine") + C([[x + 8, y - 6], [x + 20, y + 2], [x + 34, y + 3]], "fine");
    // right page: stars only, one join begun
    const Q = [[492, 480], [560, 436], [636, 470], [726, 444], [702, 540], [610, 572], [520, 604], [488, 700], [580, 724], [668, 660], [738, 720], [650, 790], [530, 780]];
    s += seg([Q[0], Q[1]], "small"); Q.forEach(([x, y], i) => s += star(x, y, i % 3 ? 10 : 14, "part", (i * 29) % 34));
    // ribbon marker
    s += B([[440, 882], [456, 890], [468, 946], [492, 990], [470, 986], [456, 1008], [448, 950], [434, 896]], "part");
    // things escaping the book
    s += C([[425, 420], [418, 368], [430, 330]], "part") + C([[414, 410], [396, 366], [414, 326]], "fine") + C([[436, 412], [452, 370], [444, 328]], "fine") + star(430, 304, 22, "bold", 12) + faint(sm([[425, 420], [360, 350], [284, 318], [200, 330]])) + faint(sm([[425, 420], [520, 370], [620, 340], [680, 290]]));
    for (const [x, y, q] of [[190, 322, 17], [272, 270, 11], [360, 244, 14], [502, 262, 10], [690, 276, 16], [590, 232, 8], [118, 264, 8]]) s += star(x, y, q, "part", x % 40);
    for (const [x, y, q] of [[80, 340, 9], [240, 220, 7], [440, 210, 9], [770, 340, 8], [330, 324, 6], [620, 300, 6]]) s += spark(x, y, q, "small");
    s += moonC(730, 232, 36, "bold", true);
    // inkwell, quill
    s += B([[96, 952], [128, 940], [166, 952], [172, 992], [152, 1010], [108, 1010], [90, 992]], "bold") + E(130, 946, 22, 8, "part") + RB([[132, 944], [176, 908], [236, 904]], [2, 13, 3], "part") + C([[130, 946], [180, 912], [234, 904]], "fine") + C([[170, 920], [176, 902]], "fine") + C([[194, 908], [198, 894]], "fine");
    // a mouse reader
    const mx = 700, my = 994;
    s += C([[mx + 30, my + 8], [mx + 62, my + 14], [mx + 80, my - 6], [mx + 66, my - 18]], "part") + B([[mx - 30, my + 6], [mx - 22, my - 30], [mx + 4, my - 44], [mx + 28, my - 28], [mx + 34, my + 4], [mx + 16, my + 16], [mx - 14, my + 16]], "bold") + E(mx - 26, my - 78, 15, 16, "part") + E(mx + 24, my - 78, 15, 16, "part") + B([[mx - 26, my - 60], [mx, my - 76], [mx + 24, my - 60], [mx + 14, my - 40], [mx, my - 28], [mx - 14, my - 40]], "bold") + dot(mx - 8, my - 56, 3.2) + dot(mx + 8, my - 56, 3.2) + dot(mx, my - 36, 3.6) + C([[mx - 8, my - 38], [mx - 36, my - 44]], "fine") + C([[mx + 8, my - 38], [mx + 36, my - 44]], "fine") + E(mx - 12, my - 10, 8, 6, "small") + E(mx + 14, my - 10, 8, 6, "small");
    s += C([[50, 1018], [300, 1012], [560, 1018], [800, 1012]], "part");
    return s;
  }
};
