// Trails Over the Camp. All night the stars go round the one that stays still; finish their trails.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Trails Over the Camp", how: "", inspired: "Generate Clouds" },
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
    const O = (x, y, r, w = "part", o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, w = "part", o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 48), w, o);
    const poly = (p, w = "part", o = {}) => S(p, w, Object.assign({ soft: false }, o));
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const star = (x, y, r = 10, w = "small", rot = 0) => { const p = k.starPts(0, 0, r, r * 0.46), c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return poly(p.map(([u, v]) => [x + u * c - v * n, y + u * n + v * c]), w); };
    const spark = (x, y, r = 8, w = "fine") => C([[x, y - r], [x + r * 0.15, y - r * 0.15], [x + r, y]], w) + C([[x + r, y], [x + r * 0.15, y + r * 0.15], [x, y + r]], w) + C([[x, y + r], [x - r * 0.15, y + r * 0.15], [x - r, y]], w) + C([[x - r, y], [x - r * 0.15, y - r * 0.15], [x, y - r]], w);
    const moonC = (x, y, r, w = "bold", face = true) => { let o = S(k.earc(x, y, r, r, 55, 305).concat(sm([[x + r * 0.574, y - r * 0.819], [x + r * 0.02, y - r * 0.45], [x - r * 0.12, y + r * 0.1], [x + r * 0.08, y + r * 0.55], [x + r * 0.574, y + r * 0.819]])), w); if (face) o += C([[x - r * 0.62, y - r * 0.2], [x - r * 0.5, y - r * 0.3], [x - r * 0.38, y - r * 0.2]], "small") + C([[x - r * 0.55, y + r * 0.35], [x - r * 0.38, y + r * 0.45], [x - r * 0.2, y + r * 0.38]], "small") + C([[x - r * 0.4, y - r * 0.12], [x - r * 0.3, y + r * 0.08], [x - r * 0.42, y + r * 0.14]], "fine"); return o; };
    const tuft = (x, y, q = 1) => C([[x - 9 * q, y], [x - 9 * q, y - 8 * q], [x - 13 * q, y - 14 * q]], "fine") + C([[x - 2 * q, y], [x, y - 12 * q], [x + 3 * q, y - 19 * q]], "fine") + C([[x + 6 * q, y], [x + 8 * q, y - 8 * q], [x + 14 * q, y - 13 * q]], "fine");
    const pine = (x, y, h, w = "part") => { const q = h / 100, P = a => a.map(([u, v]) => [x + u * q, y + v * q]); let o = poly(P([[-5, 0], [-4, -16], [4, -16], [5, 0]]), w); for (const [b, t, hw] of [[-14, -52, 32], [-37, -74, 26], [-59, -100, 19]]) { o += S(sm(P([[0, t], [hw * 0.35, (t + b) / 2], [hw, b]]), 8).concat(sm(P([[hw, b], [hw * 0.5, b - 5], [hw * 0.25, b + 3], [0, b - 3], [-hw * 0.3, b + 3], [-hw * 0.55, b - 5], [-hw, b]]), 5), sm(P([[-hw, b], [-hw * 0.35, (t + b) / 2], [0, t]]), 8)), w); o += C(P([[4, t + 14], [9, (t + b) / 2 + 4], [hw * 0.55, b - 8]]), "fine"); } return o; };
    const fox = (x, y, q, d = 1, up = 0) => {
      const P = p => p.map(([u, v]) => [x + d * u * q, y + v * q]);
      let g = B(P([[-14, -4], [-40, -2], [-66, -14], [-76, -38], [-68, -54], [-62, -36], [-52, -24], [-30, -22]]), "bold") + C(P([[-75, -37], [-67, -36], [-66, -44], [-60, -39]]), "small") + C(P([[-58, -18], [-44, -12], [-28, -11]]), "fine");
      g += B(P([[14, -66], [26, -44], [24, -20], [22, 0], [0, 0], [-26, -2], [-34, -16], [-28, -34], [-12, -46], [-6, -66]]), "bold") + C(P([[-26, -4], [-24, -24], [-10, -30], [2, -20], [0, -2]]), "part");
      g += C(P([[8, -38], [8, -20], [7, -1]]), "part") + C(P([[18, -40], [20, -20], [20, -1]]), "fine") + E(x + d * 10 * q, y - 2 * q, 9 * q, 4 * q, "small") + E(x + d * 26 * q, y - 2 * q, 8 * q, 4 * q, "small") + C(P([[18, -52], [14, -44], [18, -42], [13, -34]]), "fine");
      const h = a => P(a.map(([u, v]) => [u, v - up * (u - 8) * 0.25]));
      g += B(h([[-14, -84], [-20, -112], [-4, -100], [6, -102], [18, -116], [22, -94], [30, -84], [50, -76], [50, -70], [30, -66], [16, -58], [0, -60], [-14, -70]]), "bold");
      g += C(h([[-12, -92], [-15, -104], [-7, -97]]), "fine") + C(h([[15, -101], [18, -108], [19, -96]]), "fine") + C(h([[49, -72], [32, -74], [18, -68], [4, -70], [-12, -73]]), "small");
      const e = h([[19, -84], [50, -73]]); g += dot(e[0][0], e[0][1], 3.2 * q + 0.3) + dot(e[1][0], e[1][1], 3.6 * q + 0.3) + C(h([[14, -90], [20, -92], [25, -88]]), "fine");
      return g;
    };
    const cx = 425, cy = 508;
    // trails: each star has drawn part of its circle, the dots carry on round
    const trails = [[52, 200, 330, 560], [88, 20, 130, 380], [124, 130, 250, 490], [160, 300, 400, 660], [196, 170, 270, 530], [232, 300, 385, 495], [266, 205, 250, 330], [298, 285, 320, 415]];
    const clip = (R, a0, a1, fn) => { let run = [], g = ""; for (let a = a0; a <= a1; a += 2) { const x = cx + R * Math.cos(rad(a)), y = cy + R * Math.sin(rad(a)); if (x > 56 && x < 794 && y > 198 && y < 704) run.push([x, y]); else { if (run.length > 1) g += fn(run); run = []; } } if (run.length > 1) g += fn(run); return g; };
    for (const [R, a0, a1, a2] of trails) s += clip(R, a1, a2, p => faint(p)) + clip(R, a0, a1, p => L(p, "part")) + clip(R - 4, a1 - (a1 - a0) * 0.5, a1, p => L(p, "fine")) + star(cx + R * Math.cos(rad(a1)), cy + R * Math.sin(rad(a1)), 10, "part", a1 % 40);
    s += O(cx, cy, 20, "bold") + poly(k.starPts(cx, cy, 16, 5.5, 8), "small");
    // the moon peeping
    s += moonC(92, 244, 38, "bold", true);
    // ridge and forest
    s += S(sm([[50, 748], [130, 716], [220, 740], [320, 718], [420, 752], [540, 722], [660, 744], [800, 700]]).concat([[800, 1018], [50, 1018]]), "edge", H);
    for (const [x, y, h] of [[84, 776, 100], [120, 766, 66], [760, 738, 116], [722, 748, 74], [420, 766, 52], [446, 768, 36]]) s += pine(x, y, h);
    // tent: canvas with sag, flap tied back
    s += S(sm([[92, 958], [150, 884], [206, 796], [240, 776]]).concat(sm([[240, 776], [276, 800], [330, 884], [386, 950]]), sm([[386, 950], [240, 962], [92, 958]])), "edge", H);
    s += C([[240, 776], [236, 752]], "part") + B([[236, 754], [262, 748], [258, 760], [266, 766], [236, 768]], "part");
    s += S(sm([[238, 800], [204, 880], [184, 958]]).concat(sm([[184, 958], [240, 962], [300, 956]]), sm([[300, 956], [276, 880], [238, 800]])), "part", H);
    s += B([[238, 802], [264, 870], [292, 920], [270, 914], [252, 934], [250, 870]], "part") + C([[206, 830], [160, 900], [128, 954]], "fine") + C([[278, 830], [320, 900], [350, 946]], "fine") + seg([[92, 958], [62, 984]], "small") + seg([[386, 950], [418, 980]], "small") + seg([[58, 978], [68, 992]], "part") + seg([[414, 986], [424, 974]], "part");
    // campfire
    const fx = 484, fy = 944;
    s += B([[fx - 36, fy + 6], [fx - 14, fy - 60], [fx - 8, fy - 36], [fx + 6, fy - 92], [fx + 16, fy - 46], [fx + 28, fy - 62], [fx + 36, fy + 4], [fx, fy + 16]], "bold") + B([[fx - 14, fy + 6], [fx - 2, fy - 36], [fx + 6, fy - 20], [fx + 14, fy - 42], [fx + 18, fy + 4], [fx, fy + 12]], "part");
    s += RB([[fx - 52, fy + 30], [fx + 36, fy + 2]], [10, 10], "bold") + RB([[fx - 36, fy + 2], [fx + 52, fy + 30]], [10, 10], "bold") + E(fx + 52, fy + 30, 6, 9, "small") + E(fx - 52, fy + 30, 6, 9, "small");
    for (let i = 0; i < 9; i++) s += E(fx - 72 + i * 18, fy + 46 - Math.sin(i / 8 * PI) * -8, 11, 7, "part");
    for (const [x, y] of [[462, 842], [500, 826], [480, 806]]) s += spark(x, y, 5, "fine");
    // sleeper in a bag, still awake
    s += B([[576, 966], [604, 944], [680, 938], [752, 950], [772, 972], [748, 996], [660, 1004], [590, 994]], "bold") + C([[634, 942], [628, 972], [640, 1002]], "part") + C([[672, 948], [700, 962], [742, 958]], "fine") + C([[668, 978], [704, 988], [748, 980]], "fine");
    s += E(590, 946, 25, 24, "bold") + B([[566, 946], [564, 924], [584, 916], [608, 920], [618, 936], [602, 932], [590, 934], [576, 944], [570, 964]], "part") + dot(588, 944, 2.6) + dot(604, 946, 2.6) + C([[588, 956], [596, 961], [606, 958]], "small");
    s += fox(708, 892, 0.72, -1, 3) + C([[650, 894], [712, 902], [776, 892]], "part");
    for (const [x, y] of [[140, 1002], [340, 996], [560, 920], [420, 1006], [780, 1010]]) s += tuft(x, y);
    return s;
  }
};
