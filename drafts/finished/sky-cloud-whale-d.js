// Rain from the Spout. The whale blows a cloud; the island garden is waiting for rain.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Rain from the Spout", how: "", inspired: "Generate Clouds" },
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
    const A = (x, y, rx, ry, a0, a1, w = "part", o = {}) => L(k.earc(x, y, rx, ry, a0, a1), w, o);
    const poly = (p, w = "part", o = {}) => S(p, w, Object.assign({ soft: false }, o));
    const seg = (p, w = "part", o = {}) => L(p, w, Object.assign({ soft: false }, o));
    const dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const faint = (p, o = {}) => k.line(p, Object.assign({ w: WT.small, c: PREV, dash: "2 8" }, o));
    const cloudPts = (cx, cy, rx, ry, n = 10, puff = 0.22, ph = 0) => { const o = []; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * PI + ph, a1 = (i + 1) / n * 2 * PI + ph; const p0 = [cx + rx * Math.cos(a0), cy + ry * Math.sin(a0)], p1 = [cx + rx * Math.cos(a1), cy + ry * Math.sin(a1)]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2, dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy); const h = l * (puff * 2.2 + 0.05 * Math.sin(i * 2.3)); const nx = dy / l, ny = -dx / l; for (let j = 0; j < 12; j++) { const t = j / 12, b = Math.pow(Math.sin(PI * t), 0.75); const u = t - 0.12 * Math.sin(2 * PI * t); o.push([p0[0] + dx * u + nx * h * b, p0[1] + dy * u + ny * h * b]); } } o.push(o[0]); return o; };
    const cloud = (cx, cy, rx, ry, n = 10, w = "bold", puff = 0.22, ph = 0) => S(cloudPts(cx, cy, rx, ry, n, puff, ph), w) + A(cx - rx * 0.45, cy + ry * 0.15, rx * 0.22, ry * 0.3, 40, 170, "fine") + A(cx + rx * 0.3, cy - ry * 0.1, rx * 0.28, ry * 0.38, 200, 320, "fine") + A(cx + rx * 0.2, cy + ry * 0.45, rx * 0.25, ry * 0.25, 30, 150, "fine");
    const tuft = (x, y, q = 1) => C([[x - 9 * q, y], [x - 9 * q, y - 8 * q], [x - 13 * q, y - 14 * q]], "fine") + C([[x - 2 * q, y], [x, y - 12 * q], [x + 3 * q, y - 19 * q]], "fine") + C([[x + 6 * q, y], [x + 8 * q, y - 8 * q], [x + 14 * q, y - 13 * q]], "fine");
    const hand = (x, y, q, a, side = 1) => { const c = Math.cos(rad(a)), n = Math.sin(rad(a)), P = p => p.map(([u, v]) => [x + (u * c - v * side * n) * q, y + (u * n + v * side * c) * q]); return B(P([[-2, -6], [8, -8], [17, -5], [18, 2], [12, 7], [2, 7], [-3, 3]]), "part") + B(P([[3, -6], [8, -13], [12, -12], [11, -7], [9, -4]]), "small") + C(P([[11, 0], [17, 0]]), "fine") + C(P([[10, 4], [15, 4]]), "fine"); };
    const kid = (x, y, q, o = {}) => {
      const P = p => p.map(([u, v]) => [x + u * q, y + v * q]), la = o.la || [[-32, -62], [-36, -40]], ra = o.ra || [[32, -62], [36, -40]], look = o.look || 0, up = o.up || 0;
      let g = "";
      for (const d of [-1, 1]) {
        g += RB(P([[d * 9, -46], [d * 11, -28], [d * 12, -8]]), [9 * q, 7.5 * q, 6.5 * q], "part");
        g += B(P([[d * 5, -10], [d * 17, -10], [d * 19, -5], [d * 27, -3], [d * 27, 2], [d * 12, 3], [d * 4, 1]]), "part") + C(P([[d * 6, -5], [d * 12, -3], [d * 18, -6]]), "fine");
      }
      for (const [d, arm] of [[-1, la], [1, ra]]) {
        const sh = [d * 14, -80], el = arm[0], hd = arm[1];
        g += RB(P([sh, el, hd]), [8 * q, 6.5 * q, 5 * q], "part");
        g += hand(x + hd[0] * q, y + hd[1] * q, q * 0.75, Math.atan2(hd[1] - el[1], hd[0] - el[0]) * 180 / PI, d);
      }
      g += B(P([[-13, -88], [0, -90], [13, -88], [18, -72], [22, -54], [27, -40], [14, -37], [0, -39], [-14, -37], [-27, -40], [-22, -54], [-18, -72]]), "bold");
      g += C(P([[-12, -87], [-7, -80], [0, -78], [7, -80], [12, -87]]), "small") + C(P([[-22, -46], [-8, -44], [0, -45], [10, -43], [22, -46]]), "fine") + C(P([[2, -62], [4, -52], [8, -42]]), "fine");
      const hx = look * 3, hy = -112 - up * 2;
      g += E(x + (hx - 23) * q, y + hy * q + 2 * q, 5 * q, 7 * q, "part") + E(x + (hx + 23) * q, y + hy * q + 2 * q, 5 * q, 7 * q, "part");
      g += B(P([[hx - 22, hy - 6], [hx - 16, hy - 20], [hx, hy - 25], [hx + 16, hy - 20], [hx + 22, hy - 6], [hx + 20, hy + 10], [hx + 10, hy + 21], [hx, hy + 24], [hx - 10, hy + 21], [hx - 20, hy + 10]]), "bold");
      g += B(P(o.hair === 2 ? [[hx - 26, hy + 14], [hx - 25, hy - 12], [hx - 14, hy - 28], [hx + 4, hy - 31], [hx + 20, hy - 23], [hx + 26, hy - 8], [hx + 26, hy + 14], [hx + 20, hy + 6], [hx + 19, hy - 8], [hx + 6, hy - 14], [hx - 4, hy - 9], [hx - 19, hy - 8], [hx - 20, hy + 6]] : [[hx - 23, hy - 3], [hx - 22, hy - 17], [hx - 9, hy - 28], [hx + 4, hy - 26], [hx + 9, hy - 32], [hx + 14, hy - 24], [hx + 23, hy - 13], [hx + 23, hy - 2], [hx + 16, hy - 10], [hx + 6, hy - 15], [hx - 2, hy - 9], [hx - 4, hy - 15], [hx - 12, hy - 10], [hx - 19, hy - 9]]), "part");
      const ex = hx + look * 4, ey = hy + 1 - up * 4;
      g += dot(x + (ex - 8) * q, y + ey * q, 2.7 * q + 0.4) + dot(x + (ex + 8) * q, y + ey * q, 2.7 * q + 0.4);
      g += C(P([[ex - 12, ey - 7], [ex - 8, ey - 9], [ex - 4, ey - 7]]), "fine") + C(P([[ex + 4, ey - 7], [ex + 8, ey - 9], [ex + 12, ey - 7]]), "fine") + C(P([[ex - 1, ey + 3], [ex + 2, ey + 7], [ex - 1, ey + 8]]), "fine") + C(P([[ex - 7, ey + 12], [ex, ey + 16], [ex + 7, ey + 12]]), "small");
      return g;
    };
    // the spout: two plumes climbing from the blowhole into the cloud
    s += S(sm([[248, 640], [236, 560], [196, 500], [172, 440], [200, 360]]).concat(sm([[200, 360], [330, 360]]), sm([[330, 360], [290, 440], [286, 530], [280, 640]])), "bold");
    s += C([[256, 620], [252, 540], [224, 480], [212, 400]], "small") + C([[268, 624], [272, 520], [262, 450], [270, 380]], "small") + C([[240, 570], [210, 540], [170, 546], [156, 574], [174, 586]], "part") + C([[284, 560], [316, 526], [352, 530], [362, 556], [346, 566]], "part");
    // the cloud
    s += S(cloudPts(400, 332, 300, 82, 13, 0.17, 0.1), "edge") + S(cloudPts(330, 294, 100, 44, 8, 0.2, 0.3), "part") + S(cloudPts(500, 316, 130, 50, 9, 0.2), "part");
    s += E(372, 318, 15, 19, "part") + E(448, 318, 15, 19, "part") + dot(376, 322, 7) + dot(452, 322, 7) + C([[392, 350], [410, 362], [430, 350]], "bold") + A(344, 346, 13, 8, 0, 360, "fine") + A(478, 346, 13, 8, 0, 360, "fine");
    // drops: a few drawn, the rest only begun
    const drop = (x, y, q = 1) => B([[x, y - 18 * q], [x + 6 * q, y - 4 * q], [x + 9 * q, y + 5 * q], [x, y + 12 * q], [x - 9 * q, y + 5 * q], [x - 6 * q, y - 4 * q]], "part") + A(x, y + 2 * q, 5 * q, 5 * q, 20, 100, "fine");
    for (const [x, y] of [[478, 440], [560, 430], [644, 444], [520, 500], [610, 512]]) s += drop(x, y);
    for (const [x, y] of [[700, 420], [500, 570], [580, 585], [670, 575], [725, 500], [540, 650], [640, 655]]) s += faint(loop([[x, y - 18], [x + 7, y], [x + 9, y + 6], [x, y + 12], [x - 9, y + 6], [x - 7, y]]), { dash: "1 7" });
    // whale: head left, tail up
    s += S(sm([[420, 718], [446, 690], [448, 650], [420, 622], [388, 612], [372, 582]]).concat(sm([[372, 582], [424, 578], [456, 596], [468, 620]]), sm([[468, 620], [488, 584], [522, 566], [554, 566]]), sm([[554, 566], [544, 608], [516, 634], [490, 646], [484, 700], [462, 748], [430, 776]])), "edge") + C([[388, 592], [430, 602], [452, 626], [468, 660]], "small") + C([[540, 578], [506, 600], [482, 634]], "small");
    s += S(sm([[58, 760], [68, 690], [124, 642], [220, 628], [320, 646], [396, 692], [440, 718], [452, 752], [420, 790], [330, 850], [220, 866], [120, 850], [70, 810], [58, 760]]), "edge");
    for (const p of [[[66, 802], [160, 836], [300, 832], [402, 790]], [[84, 826], [170, 852], [290, 850], [370, 824]], [[62, 786], [130, 810], [220, 816]]]) s += C(p, "small");
    s += C([[60, 764], [96, 782], [144, 780], [172, 758]], "bold") + E(120, 708, 14, 17, "part") + dot(123, 712, 8) + O(126, 708, 3, "fine") + C([[98, 690], [118, 682], [142, 690]], "part");
    s += B([[222, 776], [262, 784], [318, 806], [338, 836], [298, 838], [244, 816]], "bold") + E(264, 634, 26, 7, "part");
    // sea
    const wave = (x, y, q = 1, w = "part") => C([[x, y], [x + 16 * q, y - 13 * q], [x + 34 * q, y - 18 * q], [x + 46 * q, y - 9 * q], [x + 37 * q, y - 4 * q], [x + 31 * q, y - 10 * q]], w) + C([[x + 46 * q, y - 9 * q], [x + 56 * q, y - 2 * q], [x + 70 * q, y]], w);
    let crest = [];
    for (let x = 52; x < 410; x += 72) crest = crest.concat(sm([[x, 868], [x + 18, 856], [x + 38, 850], [x + 54, 860], [x + 72, 868]]));
    s += S(crest.concat([[428, 880], [412, 896], [52, 896]]), "bold", H).replace(/stroke="#111"/, 'stroke="none"') + L(crest, "bold");
    for (let x = 52; x < 410; x += 72) s += C([[x + 54, 860], [x + 44, 866], [x + 36, 858]], "part");
    for (let y = 916, r = 0; y < 1012; y += 44, r++) for (let x = 56 + (r % 2) * 40; x < 390; x += 116) s += wave(x, y, 0.9, "small");
    // a fish with something to say
    s += B([[180, 952], [208, 938], [240, 950], [256, 940], [252, 958], [256, 978], [238, 966], [208, 976], [182, 962]], "part") + dot(196, 952, 3) + C([[216, 946], [212, 956], [218, 968]], "fine");
    // the island garden
    s += S(sm([[400, 1018], [424, 940], [490, 880], [590, 850], [700, 872], [772, 930], [800, 1018]]), "edge") + C([[440, 960], [520, 922], [640, 910], [760, 946]], "small") + C([[424, 1000], [530, 978], [660, 968], [786, 992]], "small");
    const leaf = (x, y, d, q = 1) => B([[x, y], [x + d * 8 * q, y - 9 * q], [x + d * 22 * q, y - 10 * q], [x + d * 15 * q, y - 1 * q]], "small") + C([[x + d * 3 * q, y - 2 * q], [x + d * 15 * q, y - 7 * q]], "fine");
    // one grown flower shows what rain does
    s += C([[540, 906], [534, 860], [544, 810], [540, 776]], "part") + leaf(536, 862, -1, 1.3) + leaf(540, 832, 1, 1.3);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, x = 540 + 24 * Math.cos(a), y = 752 + 24 * Math.sin(a), c = Math.cos(a), n = Math.sin(a); s += B([[x - c * 12, y - n * 12], [x - n * 10, y + c * 10], [x + c * 14, y + n * 14], [x + n * 10, y - c * 10]], "part"); }
    s += O(540, 752, 15, "bold") + dot(535, 749, 2.4) + dot(546, 749, 2.4) + C([[533, 756], [540, 761], [548, 756]], "small");
    // sprouts waiting
    for (const [x, y, h] of [[620, 912, 34], [690, 926, 24], [480, 944, 20], [590, 956, 16], [746, 962, 18]]) s += C([[x, y], [x - 2, y - h * 0.5], [x, y - h]], "part") + leaf(x, y - h, -1, 0.8) + leaf(x, y - h, 1, 0.8) + C([[x - 12, y + 2], [x, y - 3], [x + 12, y + 2]], "fine");
    s += faint([[660, 900], [664, 830], [656, 780]]) + faint(k.earc(656, 752, 26, 26, 0, 360)) + faint([[730, 920], [722, 850], [738, 810]]);
    // a helper with a watering can, not needed today
    s += kid(722, 900, 0.62, { ra: [[34, -60], [44, -44]], up: 2 }) + poly([[744, 866], [772, 866], [768, 894], [746, 894]], "part") + A(758, 866, 13, 12, 180, 360, "part") + seg([[772, 876], [792, 858]], "part");
    for (const [x, y] of [[450, 940], [560, 990], [650, 998], [720, 990]]) s += tuft(x, y);
    return s;
  }
};
