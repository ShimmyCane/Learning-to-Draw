// Sand Above, Sea Below. Finished from the picked riff.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Sand Above, Sea Below", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const sm = (p, closed, n = 10) => { const N = p.length, out = [], g = i => closed ? p[(i + N) % N] : p[Math.max(0, Math.min(N - 1, i))];
      for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t;
          out.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } }
      if (!closed) out.push(p[N - 1]);
      return out; };
    const o_ = (w, o) => Object.assign({ w: WT[w], soft: false }, o);
    const P = (p, w = "part", o) => k.solid(p, o_(w, o));                       // straight-sided solid
    const B = (p, w = "part", o) => k.solid(sm(p, true), o_(w, o));             // curved solid
    const L = (p, w = "part", o) => k.line(p, o_(w, o));                        // straight line
    const C = (p, w = "part", o) => k.line(sm(p, false), o_(w, o));             // curved line
    const E = (x, y, rx, ry, w = "part", o) => k.solid(k.earc(x, y, rx, ry, 0, 360, 48), o_(w, o));
    const dot = (x, y, r = 3, c = INK) => k.dot(x, y, r, c);
    const faint = (p, closed) => k.line(sm(closed ? p.concat([p[0]]) : p, false), { w: WT.small, c: PREV, dash: "7 9", soft: false });
    const dots = (p, step = 17, r = 2) => k.dotted(sm(p, false), step, r);
    const at = (x, y, sc = 1, fl = 1) => p => p.map(([u, v]) => [x + u * sc * fl, y + v * sc]);
    const tube = (p, ws, w = "part", o) => { const q = sm(p, false, 14), n = q.length, A = [], Z = [];
      for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
        const t = i / (n - 1) * (ws.length - 1), j = Math.min(ws.length - 2, Math.floor(t)), h = ws[j] + (ws[j + 1] - ws[j]) * (t - j);
        A.push([q[i][0] + nx * h, q[i][1] + ny * h]); Z.push([q[i][0] - nx * h, q[i][1] - ny * h]); }
      const cap = (c, from, h) => { const out = []; for (let i = 1; i < 10; i++) { const a = from - Math.PI * i / 10; out.push([c[0] + h * Math.cos(a), c[1] + h * Math.sin(a)]); } return out; };
      const h1 = ws[ws.length - 1], h0 = ws[0], a1 = Math.atan2(A[n - 1][1] - q[n - 1][1], A[n - 1][0] - q[n - 1][0]), a0 = Math.atan2(Z[0][1] - q[0][1], Z[0][0] - q[0][0]);
      return k.solid(A.concat(cap(q[n - 1], a1, h1), Z.reverse(), cap(q[0], a0, h0)), o_(w, o)); };
    const eye = (x, y, r, dx = 0.2, dy = 0) => E(x, y, r, r * 1.1, "small") + dot(x + r * dx, y + r * dy, r * 0.55) + dot(x + r * dx + r * 0.2, y + r * dy - r * 0.2, r * 0.17, "#fff");
    const tuft = (x, y, q = 1) => C([[x - 14 * q, y - 10 * q], [x - 6 * q, y - 3 * q], [x, y]], "fine") + C([[x - 2 * q, y - 18 * q], [x, y - 8 * q], [x, y]], "fine") + C([[x + 13 * q, y - 12 * q], [x + 5 * q, y - 4 * q], [x, y]], "fine");
    const pebble = (x, y, r) => B([[x - r, y], [x - r * 0.5, y - r * 0.6], [x + r * 0.4, y - r * 0.7], [x + r, y - r * 0.1], [x + r * 0.5, y + r * 0.5], [x - r * 0.5, y + r * 0.5]], "fine");
    const curl = (x, y, r, a = 0) => { const p = []; for (let i = 0; i <= 10; i++) { const t = a + i / 10 * 4.6, q = r * (1 - i / 16); p.push([x + q * Math.cos(t), y + q * Math.sin(t)]); } return k.line(p, o_("fine")); };
    const sun = (x, y, r) => { let o = E(x, y, r, r, "bold"); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, l = i % 2 ? 1.5 : 1.8; o += L([[x + r * 1.22 * Math.cos(a), y + r * 1.22 * Math.sin(a)], [x + r * l * Math.cos(a), y + r * l * Math.sin(a)]], "part"); }
      o += C([[x - r * 0.45, y - r * 0.15], [x - r * 0.3, y - r * 0.3], [x - r * 0.15, y - r * 0.15]], "small") + C([[x + r * 0.15, y - r * 0.15], [x + r * 0.3, y - r * 0.3], [x + r * 0.45, y - r * 0.15]], "small") + C([[x - r * 0.4, y + r * 0.2], [x, y + r * 0.45], [x + r * 0.4, y + r * 0.2]], "small"); return o; };
    const cloud = (x, y, q) => B([[x - 60, y + 14], [x - 52, y - 8], [x - 30, y - 10], [x - 18, y - 30], [x + 12, y - 32], [x + 28, y - 14], [x + 52, y - 12], [x + 62, y + 10], [x + 30, y + 18], [x, y + 14], [x - 30, y + 19]].map(([u, v]) => [x + (u - x) * q, y + (v - y) * q]), "small");
    // a fish facing left (fl = -1 faces right)
    const fish = (x, y, q, fl = 1) => { const T = at(x, y, q, fl); let o = B(T([[30, -4], [58, -26], [55, -6], [52, 2], [60, 24], [32, 6]]), "part");
      o += B(T([[-8, -18], [8, -36], [22, -28], [18, -15]]), "small") + B(T([[-42, 2], [-30, -15], [-5, -22], [22, -15], [38, -2], [38, 5], [22, 16], [-5, 22], [-30, 17]]), "bold");
      o += C(T([[-18, -17], [-11, -3], [-12, 9], [-19, 18]]), "small") + C(T([[-41, 6], [-33, 8], [-27, 6]]), "small");
      for (const [u, v] of [[0, -6], [12, -2], [0, 8], [22, 4], [12, 10]]) o += C(T([[u - 3, v - 6], [u + 4, v], [u - 3, v + 6]]), "fine");
      o += B(T([[-6, 5], [8, 8], [12, 18], [0, 16]]), "fine") + eye(x - 28 * q * fl, y - 4 * q, 6 * q, -0.2 * fl); return o; };
    // a desert fox head with huge ears, centre of the face at x,y
    const foxHead = (x, y, q, shut) => { const T = at(x, y, q); let o = "";
      for (const f of [1, -1]) { const F = at(x, y, q, f); o += B(F([[-14, -22], [-34, -58], [-56, -82], [-62, -66], [-56, -36], [-40, -6], [-24, -12]]), "bold") + B(F([[-26, -24], [-42, -54], [-52, -66], [-51, -44], [-38, -18]]), "fine"); }
      o += B(T([[-34, -12], [-18, -29], [0, -32], [18, -29], [34, -12], [40, 6], [24, 14], [12, 26], [0, 33], [-12, 26], [-24, 14], [-40, 6]]), "edge");
      o += C(T([[-34, 6], [-16, 6], [-6, -6], [0, -14]]), "fine") + C(T([[34, 6], [16, 6], [6, -6], [0, -14]]), "fine");
      if (shut) o += C(T([[-22, -6], [-15, -1], [-8, -5]]), "part") + C(T([[22, -6], [15, -1], [8, -5]]), "part"); else o += eye(x - 15 * q, y - 6 * q, 6.5 * q) + eye(x + 15 * q, y - 6 * q, 6.5 * q);
      o += B(T([[-7, 19], [0, 17], [7, 19], [0, 27]]), "part", { fill: INK });
      o += C(T([[0, 27], [-3, 30], [-9, 29]]), "small") + C(T([[0, 27], [3, 30], [9, 29]]), "small");
      for (const f of [1, -1]) { const F = at(x, y, q, f); o += C(F([[-14, 20], [-32, 20], [-46, 16]]), "fine") + C(F([[-13, 24], [-28, 28], [-42, 29]]), "fine"); }
      return o; };
    // a child explorer standing with feet at x,y ; hands = [left, right] points relative to the feet
    const person = (x, y, q, hands = [[-44, -58], [44, -58]], hat = true) => { const T = at(x, y, q); let o = "";
      for (const f of [-1, 1]) { o += tube(T([[11 * f, -54], [14 * f, -32], [13 * f, -12]]), [9 * q, 7 * q, 6 * q], "part"); o += B(T([[13 * f - 8, -15], [13 * f + 8, -15], [13 * f + 9, -8], [13 * f + 19 * f, -4], [13 * f + 18 * f, 1], [13 * f - 7, 1]]), "bold"); }
      o += B(T([[-16, -100], [0, -104], [16, -100], [23, -75], [27, -48], [8, -45], [-8, -45], [-27, -48], [-23, -75]]), "bold");
      o += C(T([[-24, -64], [0, -60], [24, -64]]), "small") + dot(x, y - 82 * q, 2 * q) + dot(x, y - 72 * q, 2 * q) + C(T([[-10, -100], [0, -90], [10, -100]]), "small");
      hands.forEach(([hx, hy], i) => { const f = i ? 1 : -1; o += tube(T([[15 * f, -93], [(15 * f + hx) / 2 + 7 * f, (-93 + hy) / 2 + 3], [hx, hy]]), [9 * q, 7 * q, 5.5 * q], "part"); o += E(x + hx * q, y + hy * q, 7.5 * q, 7.5 * q, "part"); });
      o += B(T([[-24, -126], [-17, -147], [0, -153], [17, -147], [24, -126], [18, -108], [0, -101], [-18, -108]]), "edge");
      o += eye(x - 9 * q, y - 125 * q, 4.5 * q) + eye(x + 9 * q, y - 125 * q, 4.5 * q) + C(T([[-9, -113], [0, -108], [9, -113]]), "small") + C(T([[-2, -120], [2, -117], [-1, -115]]), "fine");
      if (hat) o += B(T([[-37, -138], [-20, -142], [-18, -160], [0, -167], [18, -160], [20, -142], [37, -138], [20, -133], [0, -136], [-20, -133]]), "bold") + C(T([[-19, -146], [0, -143], [19, -146]]), "small");
      else o += C(T([[-23, -130], [-8, -140], [4, -138], [10, -146], [23, -130]]), "part");
      return o; };
    const penguin = (x, y, q) => { const T = at(x, y, q); let o = "";
      for (const f of [-1, 1]) { const F = at(x, y, q, f); o += B(F([[8, -8], [24, -8], [38, 0], [30, 3], [24, -1], [18, 4], [7, 0]]), "part"); }
      o += B(T([[0, -128], [24, -118], [30, -94], [28, -78], [40, -48], [36, -18], [18, -4], [-18, -4], [-36, -18], [-40, -48], [-28, -78], [-30, -94], [-24, -118]]), "edge");
      o += B(T([[0, -100], [13, -112], [24, -98], [20, -78], [28, -46], [22, -18], [0, -10], [-22, -18], [-28, -46], [-20, -78], [-24, -98], [-13, -112]]), "part");
      o += eye(x - 11 * q, y - 97 * q, 6 * q) + eye(x + 11 * q, y - 97 * q, 6 * q) + B(T([[-10, -85], [0, -90], [10, -85], [0, -71]]), "bold") + L(T([[-8, -83], [8, -83]]), "fine");
      return o; };
    // a woolly or rocky outline: round bumps all along a smooth closed shape
    const bumps = (pts, len = 34, h = 9, w = "edge") => { const q = sm(pts, true, 12), acc = [0]; for (let i = 1; i <= q.length; i++) acc.push(acc[i - 1] + Math.hypot(q[i % q.length][0] - q[i - 1][0], q[i % q.length][1] - q[i - 1][1]));
      const T = acc[q.length], n = Math.round(T / len), at_ = d => { let i = 1; while (acc[i] < d && i < q.length) i++; const t = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1), a = q[i - 1], b = q[i % q.length]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }, out = [];
      for (let j = 0; j < n; j++) { const a = at_(j * T / n), b = at_((j + 1) * T / n), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l;
        for (let m = 0; m < 8; m++) { const t = m / 8, z = h * Math.pow(Math.sin(Math.PI * t), 0.7); out.push([a[0] + (b[0] - a[0]) * t + nx * z, a[1] + (b[1] - a[1]) * t + ny * z]); } }
      return k.solid(out, { w: WT[w], soft: false }); };
    s += sun(705, 262, 34) + cloud(440, 240, 0.8);
    // dunes and a palm-less desert
    s += C([[52, 400], [130, 362], [215, 372], [300, 420]], "small") + C([[520, 420], [610, 372], [700, 380], [798, 412]], "small");
    const top = [[52, 455], [160, 420], [270, 440], [370, 478], [480, 455], [600, 430], [700, 448], [798, 470]];
    s += C(top, "edge") + C([[120, 452], [190, 444], [240, 460]], "fine") + C([[560, 462], [640, 450], [700, 468]], "fine");
    // camel
    for (const [x, d] of [[132, 0], [162, -6], [228, 0], [258, -4]]) s += tube([[x, 368 + d], [x + 3, 400], [x - 2, 428]], [8, 5.5, 5], "bold") + B([[x - 9, 424], [x + 6, 424], [x + 10, 434], [x - 9, 434]], "part");
    s += tube([[244, 368], [298, 360], [312, 330], [314, 308]], [17, 12, 9, 10], "edge");
    s += B([[112, 360], [128, 330], [152, 330], [170, 298], [190, 328], [206, 330], [226, 296], [250, 332], [278, 348], [270, 384], [220, 394], [150, 390]], "edge");
    s += C([[114, 358], [102, 378], [104, 398]], "part") + B([[302, 310], [304, 292], [318, 288], [338, 298], [352, 310], [346, 322], [324, 318], [308, 322]], "bold") + B([[304, 294], [298, 276], [310, 282], [314, 292]], "part") + eye(320, 299, 4) + C([[336, 316], [344, 317], [350, 312]], "fine");
    // the well, and a rope going all the way down
    s += P([[466, 455], [474, 405], [546, 405], [554, 452]], "bold"); for (const [x, y] of [[476, 422], [508, 422], [492, 440], [524, 440]]) s += L([[x, y - 14], [x, y]], "small"); s += L([[472, 422], [548, 422]], "small") + L([[470, 440], [550, 440]], "small");
    s += L([[478, 405], [478, 340]], "bold") + L([[542, 405], [542, 340]], "bold") + B([[458, 348], [486, 322], [510, 302], [534, 322], [562, 348], [510, 340]], "bold") + E(510, 368, 11, 11, "part") + L([[480, 368], [556, 368], [564, 384]], "part");
    // girl peeking: a child at the well
    s += person(598, 446, 0.72, [[-58, -82], [34, -54]]);
    // rock layers, then the hidden sea
    s += C([[52, 520], [170, 505], [300, 535], [460, 515], [620, 500], [798, 528]], "small") + C([[52, 570], [200, 560], [340, 590], [470, 575]], "fine") + C([[550, 560], [680, 570], [798, 562]], "fine");
    for (const [x, y, r] of [[110, 545, 13], [260, 505, 9], [420, 550, 11], [640, 535, 16], [745, 500, 8]]) s += pebble(x, y, r);
    const roof = [[52, 640], [90, 612], [120, 618], [140, 668], [158, 620], [230, 600], [300, 606], [322, 646], [345, 604], [430, 594], [560, 598], [590, 660], [616, 604], [700, 612], [724, 644], [748, 608], [798, 628]];
    s += C(roof, "edge");
    const surf = []; for (let x = 52; x <= 798; x += 24) surf.push([x, 700 + ((x - 52) / 24 % 2 ? -8 : 7)]); surf.push([798, 700]); s += C(surf, "bold");
    // rope and bucket, with a surprised fish in it
    s += L([[510, 379], [510, 640]], "small") + C([[488, 668], [510, 636], [534, 668]], "part") + B([[492, 668], [500, 652], [520, 648], [534, 658], [548, 646], [546, 670], [530, 668]], "part") + eye(505, 660, 4) + P([[486, 666], [536, 666], [528, 712], [494, 712]], "edge") + L([[490, 682], [532, 682]], "small");
    // things in the sea
    s += fish(150, 800, 1.1) + fish(700, 760, 0.8, -1) + fish(690, 905, 0.55);
    // jellyfish
    s += B([[316, 790], [326, 750], [355, 734], [386, 748], [398, 790], [378, 782], [358, 794], [336, 782]], "bold") + eye(343, 764, 5) + eye(370, 764, 5) + C([[348, 776], [356, 781], [365, 776]], "small");
    for (const [x, l] of [[330, 70], [348, 92], [366, 80], [384, 62]]) s += C([[x, 790], [x - 8, 790 + l * 0.35], [x + 7, 790 + l * 0.68], [x - 3, 790 + l]], "part");
    // sea floor: a sunken camel saddle pot, weed, shells
    s += C([[52, 985], [160, 965], [300, 990], [450, 975], [600, 995], [700, 968], [798, 980]], "edge");
    for (const [x, h] of [[76, 130], [104, 85], [760, 150], [732, 92]]) s += tube([[x, 978], [x - 12, 978 - h * 0.35], [x + 10, 978 - h * 0.68], [x - 4, 978 - h]], [9, 8, 6, 1], "part");
    s += B([[180, 975], [168, 938], [186, 912], [180, 896], [212, 894], [208, 912], [228, 938], [214, 977]], "bold") + C([[172, 936], [198, 944], [224, 936]], "small") + C([[169, 920], [154, 930], [170, 946]], "part");
    const starf = k.starPts(268, 992, 24, 12); s += B(starf.map((p, i) => p), "part") + dot(262, 990, 2) + dot(274, 990, 2);
    for (const [x, y, r] of [[360, 930, 6], [368, 905, 9], [356, 872, 5], [120, 760, 7], [128, 735, 5]]) s += E(x, y, r, r, "fine");
    // your creature: a big start in the deep
    s += faint([[420, 870], [455, 815], [530, 800], [605, 832], [640, 880]]) + faint([[420, 870], [460, 920], [545, 935]]) + E(462, 852, 13, 14, "part") + dot(459, 855, 6);
    s += C([[424, 880], [448, 890], [474, 886]], "part");
    return s;
  }
};
