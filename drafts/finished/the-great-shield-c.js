/* Finished: Who Is Hiding? Bits of someone poke out all round a great shield; the child draws the rest on it. */
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Who Is Hiding?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const H = { soft: false };
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const P = (keys, w = WT.edge) => S(k.smooth(keys), w, H);                    // smooth closed shape
    const C = (x, y, r, w = WT.part) => S(k.circ(x, y, r, 40), w);
    const fine = (p, o = {}) => L(p, WT.fine, o);
    const far = (p, o = {}) => L(p, WT.fine, Object.assign({ c: PREV }, o));
    const rad = a => a * Math.PI / 180;

    // ---------- the hall behind: stones, a torch, a window, gears, the floor ----------
    const stone = (x, y, w, h = 28) => far(k.smooth([[x + 6, y], [x + w - 6, y], [x + w, y + 6], [x + w, y + h - 6], [x + w - 6, y + h], [x + 6, y + h], [x, y + h - 6], [x, y + 6], [x + 6, y]], 4), H);
    [[52, 420, 56], [112, 420, 44], [52, 452, 34], [90, 452, 60], [52, 620, 44], [52, 652, 66], [54, 760, 60], [118, 760, 48], [84, 792, 62],
     [230, 196, 62], [296, 196, 46], [262, 228, 66], [540, 200, 58], [602, 200, 50], [570, 232, 62], [736, 620, 60], [722, 652, 48], [740, 940, 56], [724, 908, 46]].forEach(a => s += stone(...a));
    // torch
    s += S([[84, 318], [106, 318], [101, 392], [89, 392]], WT.part, H);
    for (const y of [334, 346]) s += fine([[86, y], [104, y]], H);
    s += S([[74, 306], [116, 306], [108, 322], [82, 322]], WT.bold, H);
    s += P([[95, 306], [76, 290], [78, 264], [88, 276], [92, 246], [101, 222], [104, 252], [116, 266], [112, 242], [122, 270], [114, 294], [95, 306]], WT.part);
    s += fine([[95, 300], [86, 286], [96, 262], [106, 284], [95, 300]]);
    s += S([[58, 352], [70, 352], [70, 392], [58, 392]], WT.part, H) + C(64, 359, 2.5, WT.fine) + C(64, 385, 2.5, WT.fine) + S([[70, 367], [87, 367], [87, 377], [70, 377]], WT.part, H) + S([[85, 363], [105, 363], [104, 381], [86, 381]], WT.bold, H);
    // window with a moon
    s += S([[718, 372], [718, 270], ...k.earc(750, 270, 32, 40, 180, 360), [782, 372]], WT.bold, H);
    s += L([[750, 230], [750, 372]], WT.small, H) + L([[718, 312], [782, 312]], WT.small, H);
    s += L([[740, 248], [731, 258], [730, 272], [740, 284], [737, 270], [740, 248]], WT.small);
    s += L(k.starPts(766, 342, 9, 4), WT.fine, { close: true, soft: false });
    s += S([[710, 372], [790, 372], [786, 384], [714, 384]], WT.part, H);
    // two meshing gears on the wall
    const gear = (x, y, r, n, rot) => { const q = 360 / n, p = []; for (let i = 0; i < n; i++) for (const [a, m] of [[0, 1], [0.2, 1.25], [0.5, 1.25], [0.7, 1]]) p.push([x + r * m * Math.cos(rad(rot + (i + a) * q)), y + r * m * Math.sin(rad(rot + (i + a) * q))]); return S(p, WT.part, H); } ;
    const wheel = (x, y, r, n, rot) => gear(x, y, r, n, rot) + C(x, y, r * 0.62, WT.fine) + C(x, y, r * 0.2, WT.small) +
      [0, 90, 180, 270].map(a => fine([[x + r * 0.2 * Math.cos(rad(a + 45)), y + r * 0.2 * Math.sin(rad(a + 45))], [x + r * 0.62 * Math.cos(rad(a + 45)), y + r * 0.62 * Math.sin(rad(a + 45))]], H)).join("");
    s += wheel(748, 462, 30, 11, 66 - 0.35 * 360 / 11) + wheel(770.5, 512.5, 19.1, 7, 246 - 0.85 * 360 / 7);   // meshed: same tooth size
    // floor
    s += L([[50, 984], [800, 984]], WT.bold, H);
    for (const x of [110, 205, 425, 640, 735]) s += far([[x, 984], [425 + (x - 425) * 1.12, 1018]], H);
    s += far([[50, 1004], [178, 1004]], H) + far([[390, 1006], [470, 1006]], H) + far([[668, 1003], [800, 1003]], H);

    // ---------- the tail ----------
    const tk = [[540, 800], [640, 890], [708, 920], [754, 894], [764, 848], [756, 810]];
    s += S(k.ribbon(tk, [40, 34, 27, 21, 15, 9]), WT.edge, H);
    const sp = k.smooth(tk);
    // spikes on the outer side, belly bands inside
    for (let i = 14; i < sp.length - 4; i += 5) {
      const a = sp[i - 1], b = sp[i + 1], p = sp[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], n = [-t[1], t[0]];
      const q = i / 8, W = [40, 34, 27, 21, 15, 9], j = Math.floor(q), w = W[j] + ((W[j + 1] || 9) - W[j]) * (q - j);
      const at = (u, v) => [p[0] + t[0] * u + n[0] * v, p[1] + t[1] * u + n[1] * v];
      s += S([at(-10, w - 1), at(5, w + 15), at(9, w - 1)], WT.part, H);
      s += fine([at(-4, -w + 2), at(4, -w * 0.45), at(-2, 0)]);
      s += fine(k.earc(p[0] + n[0] * w * 0.4, p[1] + n[1] * w * 0.4, w * 0.3, w * 0.3, 10, 170));
    }
    s += S([[745, 744], [766, 770], [788, 816], [766, 808], [757, 820], [746, 810], [720, 822], [728, 776], [745, 744]], WT.edge, H);
    s += fine([[755, 808], [751, 780], [746, 756]]);

    // ---------- horns ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;
      const hk = [[X(150), 455], [X(228), 390], [X(267), 312], [X(248), 214]];
      s += S(k.ribbon(hk, [46, 37, 23, 1]), WT.edge, H);
      const hp = k.smooth(hk);
      for (let i = 7; i < 23; i += 3) {
        const a = hp[i - 1], b = hp[i + 1], p = hp[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
        const q = i / 8, W = [46, 37, 23, 1], j = Math.floor(q), w = (W[j] + (W[j + 1] - W[j]) * (q - j)) * 0.98;
        s += L([[p[0] - t[1] * w, p[1] + t[0] * w], [p[0] + t[0] * 8, p[1] + t[1] * 8], [p[0] + t[1] * w, p[1] - t[0] * w]], WT.small);
      }
    }
    // ---------- hair tuft and eyes on stalks ----------
    for (const [a, b, c, w] of [[[405, 420], [392, 362], [368, 346], 8], [[420, 420], [418, 346], [440, 318], 9], [[438, 420], [446, 372], [478, 358], 8]]) s += S(k.ribbon([a, b, c], [w, w * 0.7, 1]), WT.part);
    const eye = (x, y, bx, lid) => {
      let o = S(k.ribbon([[bx, 440], [(bx + x) / 2 + (x < 425 ? -10 : 10), 370], [x, y + 30]], [26, 17, 19]), WT.edge, H);
      for (const t of [0, 13, 26]) o += fine([[(bx + x) / 2 - 17 + (x < 425 ? -8 : 8), 352 + t], [(bx + x) / 2 + (x < 425 ? -8 : 8), 357 + t], [(bx + x) / 2 + 16 + (x < 425 ? -8 : 8), 351 + t]]);
      o += C(x, y, 50, WT.edge);
      o += C(x - 11, y + 13, 23, WT.small) + k.dot(x - 13, y + 15, 13, INK) + k.dot(x - 8, y + 9, 4.5, "#fff");
      // heavy eyelid
      const arc = k.earc(x, y, 50, 50, 180 + lid, 360 - lid);
      o += S([...arc, ...k.smooth([arc[arc.length - 1], [x, y - 14], arc[0]])], WT.bold, H);
      o += fine(k.smooth([[x - 36, y - 25], [x, y - 33], [x + 36, y - 25]]), H);
      for (const a of [-130, -108, -72, -50]) o += L([[x + 50 * Math.cos(rad(a)), y + 50 * Math.sin(rad(a))], [x + 63 * Math.cos(rad(a - 4)), y + 63 * Math.sin(rad(a - 4))]], WT.part, H);
      return o;
    };
    s += eye(338, 285, 372, -6) + eye(516, 274, 480, 6);

    // ---------- legs, feet ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;
      // shaggy leg
      s += S([[X(62), 800], [X(68), 870], [X(62), 915], [X(76), 910], [X(78), 935], [X(150), 938], [X(158), 912], [X(172), 918], [X(166), 890], [X(182), 892], [X(170), 850], [X(180), 790]], WT.edge, H);
      for (const [x, y] of [[92, 888], [130, 902], [112, 868], [150, 872]]) s += fine([[X(x), y], [X(x + 5), y + 14], [X(x + 12), y + 3]], H);
      // foot with three toes and claws
      for (const [tx, ty] of [[92, 978], [138, 982], [184, 974]]) s += P([[X(tx - 4), ty - 5], [X(tx + 12), ty + 1], [X(tx + 27), ty + 15], [X(tx + 7), ty + 11], [X(tx - 7), ty + 5], [X(tx - 4), ty - 5]], WT.part);
      s += P([[X(78), 930], [X(58), 950], [X(58), 974], [X(76), 986], [X(96), 977], [X(116), 987], [X(140), 982], [X(160), 986], [X(184), 980], [X(200), 964], [X(188), 940], [X(150), 928], [X(115), 924], [X(78), 930]]);
      for (const x of [97, 141]) s += L([[X(x), 978], [X(x + 2), 966], [X(x - 2), 956]], WT.part);
      s += fine([[X(100), 938], [X(114), 944], [X(130), 938]]);
    }

    // ---------- arms: elbows out, coming round from behind ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;
      s += S(k.smooth([[X(190), 462], [X(250), 484], [X(305), 530], [X(340), 594], [X(341), 648], [X(312), 690], [X(268), 704], [X(232), 692], [X(232), 650], [X(262), 638], [X(280), 610], [X(272), 572], [X(244), 538], [X(190), 515]], 10), WT.edge, H);
      // tufts of fur at the elbow and along the arm
      for (const [x, y] of [[340, 612], [338, 644], [322, 670]]) s += L([[X(x - 6), y - 6], [X(x + 17), y + 6], [X(x - 8), y + 10]], WT.part, H);
      for (const [x, y, a] of [[262, 500, 0], [296, 532, 1], [316, 578, 1], [320, 622, 0], [294, 672, 1], [290, 562, 0], [298, 642, 0]]) s += fine([[X(x), y], [X(x + 12), y + 9 + a * 3], [X(x), y + 14]], H);
    }

    // ---------- the shield ----------
    const half = k.smooth([[235, 402], [237, 520], [228, 640], [190, 742], [112, 834], [0, 915]], 10);
    const edge = [...k.smooth([[-235, 402], [-120, 391], [0, 387], [120, 391], [235, 402]], 8), ...half, ...half.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y]) => [425 + x, y]);
    const sc = (f) => edge.map(([x, y]) => [425 + (x - 425) * f, 610 + (y - 610) * f]);
    s += S(edge, WT.edge, H);
    s += L(sc(0.965), WT.fine, { soft: false, close: true });
    s += L(sc(0.875), WT.bold, { soft: false, close: true });
    const mid = sc(0.92);
    let run = 30;
    for (let i = 1; i < mid.length; i++) {
      const a = mid[i - 1], b = mid[i], len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (run + len >= 62) { const t = (62 - run) / len; const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; s += C(x, y, 6, WT.small) + k.dot(x, y, 1.6, INK); run = -len * t; }
      run += len;
    }
    // an old dent and a scratch on the rim
    s += fine([[262, 402], [272, 418], [268, 428]], H) + fine([[592, 790], [604, 800], [601, 812]], H);

    // ---------- the hands over the edge ----------
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;
      // one paw: four fingers wrapped round the rim, claws under the tips
      const ends = [174, 164, 168, 184], outline = [[X(268), 552], [X(250), 540]];
      [564, 607, 650, 693].forEach((y, i) => {
        const e = ends[i];
        outline.push([X(222), y - 20], [X(198), y - 17], [X(e + 4), y - 18], [X(e - 11), y - 9], [X(e - 13), y + 7], [X(e - 2), y + 17], [X(e + 18), y + 17], [X(206), y + 16], [X(222), y + 22]);
        s += S([[X(e), y - 6], [X(e - 25), y], [X(e - 36), y + 19], [X(e - 18), y + 13], [X(e + 2), y + 12]], WT.part);
      });
      outline.push([X(246), 722], [X(266), 706], [X(276), 660], [X(277), 600]);
      s += S(k.smooth(outline.concat([outline[0]]), 8), WT.edge, H);
      [564, 607, 650, 693].forEach((y, i) => {
        const e = ends[i];
        if (i < 3) s += L([[X(222), y + 22], [X(246), y + 20]], WT.part);
        s += fine([[X(212), y - 11], [X(206), y], [X(212), y + 10]]) + fine([[X(e + 10), y - 11], [X(e + 3), y], [X(e + 9), y + 11]]);
      });
      for (const y of [578, 630, 678]) s += fine([[X(258), y], [X(248), y + 8], [X(256), y + 16]]);
    }

    // ---------- the child's start: faint dots where the hidden parts carry on ----------
    const dots = keys => k.dotted(k.smooth(keys), 12, 2.3);
    s += dots([[350, 436], [353, 470], [362, 504], [376, 530]]) + dots([[394, 436], [393, 470], [398, 500], [408, 522]]);
    s += dots([[457, 436], [458, 470], [452, 500], [442, 522]]) + dots([[502, 436], [500, 470], [488, 504], [474, 530]]);
    for (const d of [-1, 1]) {
      const X = x => 425 + d * x;
      s += dots([[X(128), 560], [X(94), 570], [X(70), 596], [X(62), 624]]) + dots([[X(128), 700], [X(94), 692], [X(72), 668], [X(64), 640]]);
      s += dots([[X(62), 800], [X(56), 772], [X(58), 740], [X(70), 712]]) + dots([[X(122), 764], [X(108), 740], [X(104), 712], [X(106), 690]]);
    }

    // ---------- a very small witness with a very small shield ----------
    s += L(k.smooth([[114, 960], [96, 966], [70, 980], [56, 966], [62, 948], [52, 932]]), WT.bold, H);       // tail
    for (const [x, y] of [[96, 898], [156, 896]]) s += C(x, y, 17, WT.bold) + C(x, y + 2, 9, WT.fine);
    s += P([[100, 940], [102, 908], [126, 897], [150, 908], [152, 940], [100, 940]], WT.bold);
    for (const x of [114, 137]) s += C(x, 917, 8, WT.small) + k.dot(x + 2.5, 915, 4, INK);
    s += fine([[108, 902], [120, 906]]) + fine([[132, 904], [145, 898]]);
    for (const x of [108, 144]) s += P([[x - 11, 975], [x - 3, 966], [x + 9, 968], [x + 13, 980], [x, 983], [x - 11, 975]], WT.part);
    s += S([[92, 928], [126, 924], [160, 928], [157, 950], [145, 966], [126, 978], [107, 966], [95, 950]], WT.edge, H);
    s += S(k.gearPts(126, 948, 10, 8), WT.small, H) + C(126, 948, 3.5, WT.fine);
    for (const d of [-1, 1]) for (const y of [938, 947]) s += P([[126 + d * 40, y - 4], [126 + d * 27, y - 4], [126 + d * 25, y], [126 + d * 28, y + 4], [126 + d * 40, y + 3]], WT.small);
    for (const d of [-1, 1]) s += fine([[126 + d * 16, 927], [126 + d * 44, 920]], H);
    return s;
  }
};
