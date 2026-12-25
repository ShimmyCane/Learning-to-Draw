// Scribble Bear. A sitting guard bear: loose loops where the sun hits, tight loops in shadow. His head is done; the rest is waiting.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Scribble Bear", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.small, a0 = 0, a1 = 360) => S(k.earc(x, y, rx, ry, a0, a1), w);
    const far = { c: k.PREV };

    // ---------- loop scribble, kept inside a shape; tighter and smaller as the light falls away ----------
    const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const clamp = v => Math.max(0, Math.min(1, v));
    const scribble = (poly, shade, o = {}) => {
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      let out = "", run = [];
      const flush = () => { if (run.length > 6) out += L(run, o.w || WT.fine, H); run = []; };
      const pass = (off, only) => {
        for (let y = y0 + off, row = 0; y < y1; y += 17, row++) {
          let x = x0 - 10 + (row % 2) * 6, t = 0;
          while (x < x1 + 10) {
            const d = clamp(shade(x, y));
            const r = 10.5 - 4 * d, adv = 28 - 19 * d, wob = 2.2 * Math.sin(t * 0.37 + row * 1.9);
            const p = [x + adv * (t % (2 * Math.PI)) * 0 + r * Math.sin(t), y - r * Math.cos(t) + wob];
            if (d >= only && inside(p, poly)) run.push(p); else flush();
            t += 0.36; x += adv * 0.36 / (2 * Math.PI);
          }
          flush();
        }
      };
      pass(8, -1);
      return out;
    };
    const oval = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 350, 40);

    // ---------- the castle gate behind, the sun, the ground ----------
    // wall stones, far and faint
    const st = (x, y, w) => L([[x, y], [x + w, y], [x + w, y + 28], [x, y + 28], [x, y]], WT.fine, Object.assign({ soft: false }, far));
    [[52, 420, 60], [112, 420, 44], [52, 448, 34], [660, 420, 58], [718, 420, 80], [744, 448, 54], [52, 850, 52], [52, 878, 30], [744, 600, 54], [718, 628, 80]].forEach(a => { s += st(...a); });
    // the arch of the gate
    s += L([[168, 990]].concat(k.earc(400, 450, 232, 250, 180, 360, 30), [[632, 990]]), WT.small, far);
    s += L([[196, 990]].concat(k.earc(400, 450, 204, 222, 180, 360, 30), [[604, 990]]), WT.fine, far);
    for (let a = 192; a < 360; a += 17) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += L([[400 + c * 204, 450 + n * 222], [400 + c * 232, 450 + n * 250]], WT.fine, far); }
    for (let y = 490; y < 980; y += 70) s += L([[168, y], [196, y]], WT.fine, far) + L([[604, y], [632, y]], WT.fine, far);
    // the sun, top left: the light comes from here
    s += C(104, 260, 30, WT.bold);
    for (let a = 0; a < 360; a += 30) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180), len = a % 60 ? 46 : 54; s += L([[104 + c * 37, 260 + n * 37], [104 + c * len, 260 + n * len]], WT.part); }
    s += L([[94, 254], [97, 251], [100, 254]], WT.small) + L([[109, 254], [112, 251], [115, 254]], WT.small) + L([[93, 267], [104, 275], [116, 267]], WT.small);
    // ground and grass
    s += L([[50, 990], [800, 990]], WT.part, H);
    [66, 120, 176, 418, 640, 788 - 14].forEach(x => { s += L([[x, 1008], [x + 3, 996], [x + 6, 1008], [x + 11, 993], [x + 13, 1008]], WT.fine, H); });
    [96, 230, 330, 500, 590, 700].forEach(x => { s += E(x, 1006, 9, 4, WT.fine); });

    // ---------- the halberd he guards with ----------
    const px = 636;
    s += S([[px - 6, 296], [px + 6, 296], [px + 6, 988], [px - 6, 988]], WT.part, H);
    s += S([[px - 6, 270], [px - 1, 220], [px, 198], [px + 1, 220], [px + 6, 270]], WT.bold, H);
    s += S([[px + 6, 282], [px + 24, 276], [px + 52, 254], [px + 62, 290], [px + 56, 330], [px + 30, 318], [px + 6, 320]], WT.bold) + L([[px + 46, 270], [px + 52, 292], [px + 47, 314]], WT.fine) + C(px + 22, 298, 6);
    s += S([[px - 6, 288], [px - 34, 296], [px - 46, 312], [px - 26, 308], [px - 6, 314]], WT.bold);
    s += S([[px - 10, 268], [px + 10, 268], [px + 10, 326], [px - 10, 326]], WT.part, H);
    s += S([[px - 8, 330], [px - 24, 374], [px - 10, 368], [px - 8, 392], [px + 2, 366], [px + 8, 384], [px + 8, 330]], WT.part);

    // ---------- the bear: a faint shape to fill ----------
    const faint = { c: k.PREV };
    // one pear of a body, sloping shoulders into a heavy seat
    const body = [[332, 520], [292, 546], [266, 602], [246, 690], [228, 780], [232, 870], [268, 935], [340, 958], [400, 960], [460, 958], [532, 935], [568, 870], [572, 780], [554, 690], [534, 602], [508, 546], [468, 520]];
    s += S(body, WT.part, faint);
    // a start on the shoulder and chest
    s += scribble([[338, 522], [294, 550], [270, 608], [306, 648], [346, 612], [388, 582], [400, 540]], () => 0.08);

    // thick back legs coming forward, ending in the soles of the feet
    s += S([[262, 800], [214, 830], [194, 890], [206, 950], [256, 986], [320, 974], [352, 930], [348, 868], [316, 836]], WT.part, faint);
    s += S([[538, 800], [586, 830], [606, 890], [594, 950], [544, 986], [480, 974], [448, 930], [452, 868], [484, 836]], WT.part, faint);
    const foot = x => {
      let o = S([[x - 58, 920], [x - 50, 882], [x - 24, 866], [x, 870], [x + 24, 866], [x + 50, 882], [x + 58, 920], [x + 48, 964], [x + 22, 986], [x - 22, 986], [x - 48, 964]], WT.bold);
      o += S([[x - 30, 940], [x - 20, 925], [x, 930], [x + 20, 925], [x + 30, 940], [x + 24, 960], [x, 972], [x - 24, 960]], WT.part);
      [[-36, 903], [-13, 890], [13, 890], [36, 903]].forEach(([a, y]) => { o += E(x + a, y, 10, 12, WT.part) + L([[x + a - 3, y - 13], [x + a * 1.08, y - 22], [x + a + 3, y - 13]], WT.small, H); });
      return o;
    };
    s += foot(266) + foot(534);

    // arms growing out of the shoulders
    s += S([[322, 548], [280, 568], [244, 622], [222, 692], [226, 748], [252, 778], [296, 790], [314, 752], [286, 738], [278, 706], [290, 654], [316, 614]], WT.part, faint);
    s += S([[478, 548], [522, 568], [556, 612], [590, 636], [626, 638], [628, 692], [586, 696], [548, 678], [510, 640], [484, 612]], WT.part, faint);
    // right paw: a furry fist closed round the pole
    s += S([[604, 632], [628, 618], [652, 622], [668, 636], [658, 648], [670, 658], [658, 669], [668, 680], [652, 694], [624, 698], [602, 682], [596, 656]], WT.bold);
    s += L([[658, 648], [636, 648]], WT.part) + L([[658, 669], [636, 670]], WT.part);
    s += S([[610, 640], [622, 628], [642, 626], [648, 636], [636, 640], [624, 650]], WT.part);
    [[665, 637], [667, 659], [665, 681]].forEach(([x, y]) => { s += S([[x - 3, y - 5], [x + 8, y + 1], [x + 9, y + 5], [x - 4, y + 4]], WT.small); });

    // a belt with a gear buckle
    s += S([[240, 776], [320, 798], [400, 804], [480, 798], [562, 776], [563, 806], [480, 830], [400, 836], [320, 830], [240, 806]], WT.bold);
    [272, 312, 488, 528].forEach(x => { s += C(x, 812 - Math.pow((x - 400) / 62, 2) * 3, 4); });
    s += S(k.gearPts(400, 818, 28, 12), WT.bold, H) + C(400, 818, 20) + S(k.heartPts(400, 819, 13), WT.part);

    // left paw resting on the belt, round toes and short claws
    s += S([[262, 752], [284, 740], [312, 742], [334, 756], [340, 778], [334, 794], [322, 790], [318, 803], [304, 800], [298, 810], [284, 804], [276, 808], [266, 794], [258, 774]], WT.bold);
    [[322, 791, 8], [301, 801, 2], [280, 803, -4]].forEach(([x, y, d]) => { s += L([[x + 2, y - 18], [x, y - 3]], WT.small) + S([[x - 4, y + 2], [x + 4, y + 2], [x + d * 0.4, y + 13]], WT.small, H); });

    // ---------- the head: done, as the example ----------
    const hx = 400, hy = 420;
    // ears
    [-1, 1].forEach(d => {
      const ex = hx + d * 106, ey = 322;
      s += E(ex, ey, 50, 48, WT.part, 0, 360);
      s += scribble(oval(ex, ey, 49, 47), () => d < 0 ? 0.1 : 0.95);
      s += E(ex + d * -2, ey + 3, 24, 23, WT.bold) + L(k.earc(ex - d * 2, ey + 6, 14, 13, 200, 340), WT.fine);
    });
    const tufts = [[126, 440], [148, 468], [120, 472], [136, 498], [100, 497], [68, 526], [34, 537], [0, 541]];
    const head = k.earc(hx, hy, 128, 114, 180, 360, 28).concat(tufts.map(p => [hx + p[0], hy + p[1] - 420]), tufts.slice(0, -1).reverse().map(p => [hx - p[0], hy + p[1] - 420]));
    s += S(head, WT.part);
    s += scribble(head, (x, y) => (x - hx + 40) / 140 + (y - 430) / 420);
    // face: clear white patches so the eyes and nose read at once
    [-1, 1].forEach(d => {
      const ex = hx + d * 52;
      s += E(ex, 404, 26, 28, WT.part) + k.dot(ex, 407, 13, k.INK) + k.dot(ex - 5, 402, 4.5, "#fff");
      s += S([[ex - d * 30, 376], [ex - d * 10, 362], [ex + d * 20, 362], [ex + d * 34, 372], [ex + d * 14, 372], [ex - d * 10, 374]], WT.bold);
    });
    s += S([[hx, 428], [hx + 44, 436], [hx + 68, 466], [hx + 58, 500], [hx + 28, 518], [hx, 522], [hx - 28, 518], [hx - 58, 500], [hx - 68, 466], [hx - 44, 436]], WT.bold);
    s += S([[hx - 26, 446], [hx, 440], [hx + 26, 446], [hx + 22, 462], [hx + 6, 473], [hx - 6, 473], [hx - 22, 462]], WT.bold) + E(hx - 9, 450, 7, 3.5, WT.small);
    s += L([[hx, 473], [hx, 489]], WT.part) + L([[hx - 30, 486], [hx - 16, 496], [hx, 489], [hx + 16, 496], [hx + 30, 486]], WT.bold) + L([[hx - 10, 505], [hx, 509], [hx + 10, 505]], WT.small);
    [-1, 1].forEach(d => [[34, 476], [44, 482], [36, 488]].forEach(([a, y]) => { s += k.dot(hx + d * a, y, 1.8, k.INK); }));
    // a little guard's helmet between the ears
    s += S(k.ribbon([[hx, 248], [hx + 22, 214], [hx + 54, 206], [hx + 84, 226]], [6, 13, 12, 2]), WT.part) + L([[hx + 8, 240], [hx + 30, 214], [hx + 66, 214]], WT.fine);
    s += S([[hx - 58, 310], [hx - 54, 276], [hx - 32, 252], [hx, 244], [hx + 32, 252], [hx + 54, 276], [hx + 58, 310]], WT.edge) + L([[hx, 246], [hx, 304]], WT.small) + L([[hx - 36, 268], [hx - 44, 298]], WT.fine);
    s += S([[hx - 76, 306], [hx - 40, 298], [hx, 296], [hx + 40, 298], [hx + 76, 306], [hx + 70, 322], [hx + 34, 314], [hx, 312], [hx - 34, 314], [hx - 70, 322]], WT.bold);
    [-48, -22, 22, 48].forEach(a => { s += C(hx + a, 306 + Math.abs(a) / 20, 3.2, WT.fine); });
    s += S(k.gearPts(hx, 278, 13, 9), WT.part, H) + C(hx, 278, 5);
    // collar
    s += S([[hx - 74, 524], [hx - 36, 540], [hx, 545], [hx + 36, 540], [hx + 74, 524], [hx + 80, 546], [hx + 44, 568], [hx, 576], [hx - 44, 568], [hx - 80, 546]], WT.bold);
    [-52, -18, 18, 52].forEach(a => { s += C(hx + a, 558 - Math.abs(a) / 6, 4); });

    // ---------- light to shadow: two patches made, two to make ----------
    const patch = (y, d) => C(102, y, 40, WT.part) + (d === null ? "" : scribble(oval(102, y, 37, 37), () => d));
    s += patch(550, 0) + patch(650, 1) + patch(750, null) + patch(850, null);
        s += L([[56, 530], [56, 866]], WT.small, H) + L([[51, 854], [56, 866], [61, 854]], WT.small, H);

    // ---------- the friend: nothing but an outline ----------
    const rx = 718;
    s += C(rx + 52, 950, 19, WT.bold);
    s += S([[rx - 26, 858], [rx + 24, 858], [rx + 50, 905], [rx + 56, 950], [rx + 36, 982], [rx - 36, 982], [rx - 56, 950], [rx - 48, 905]], WT.edge);
    s += L([[rx + 20, 978], [rx + 14, 944], [rx + 40, 920], [rx + 54, 940]], WT.part);
    [-1, 1].forEach(d => { s += S([[rx + d * 8, 974], [rx + d * 24, 968], [rx + d * 46, 976], [rx + d * 48, 988], [rx + d * 10, 989]], WT.bold) + L([[rx + d * 32, 981], [rx + d * 34, 988]], WT.small) + L([[rx + d * 42, 981], [rx + d * 43, 987]], WT.small); });
    s += S(k.ribbon([[rx - 14, 800], [rx - 34, 760], [rx - 38, 722], [rx - 30, 700]], [11, 16, 14, 5]), WT.edge) + L([[rx - 22, 784], [rx - 34, 752], [rx - 34, 724]], WT.small);
    s += S(k.ribbon([[rx + 14, 800], [rx + 30, 766], [rx + 50, 746], [rx + 72, 752]], [11, 16, 13, 4]), WT.edge) + L([[rx + 22, 788], [rx + 36, 766], [rx + 58, 754]], WT.small);
    s += S([[rx, 790], [rx + 30, 798], [rx + 44, 824], [rx + 38, 854], [rx + 16, 870], [rx, 872], [rx - 16, 870], [rx - 38, 854], [rx - 44, 824], [rx - 30, 798]], WT.edge);
    s += k.dot(rx - 19, 822, 6, k.INK) + k.dot(rx + 13, 822, 6, k.INK) + k.dot(rx - 21, 820, 2, "#fff") + k.dot(rx + 11, 820, 2, "#fff");
    s += S([[rx - 9, 837], [rx + 3, 837], [rx - 3, 844]], WT.small, H) + L([[rx - 12, 852], [rx - 7, 850], [rx - 3, 844], [rx + 1, 850], [rx + 6, 852]], WT.small) + S([[rx - 8, 853], [rx + 2, 853], [rx + 1, 862], [rx - 7, 862]], WT.small, H) + L([[rx - 3, 853], [rx - 3, 862]], WT.fine);
    [-1, 1].forEach(d => [0, 1].forEach(i => { s += L([[rx + d * 22, 840 + i * 6], [rx + d * 56, 834 + i * 14]], WT.fine); }));
    // she holds a little gear for him
    s += S(k.gearPts(rx - 2, 920, 22, 10), WT.bold, H) + C(rx - 2, 920, 7);
    [-1, 1].forEach(d => { s += S(k.ribbon([[rx + d * 36, 888], [rx + d * 36, 914], [rx - 2 + d * 24, 922]], [9, 9, 8]), WT.part); });

    // a bee, curious about all those loops
    const bx = 742, by = 508;
    s += L([[bx - 8, by + 14], [bx - 30, by + 40], [bx - 20, by + 58], [bx - 6, by + 44], [bx - 24, by + 40], [bx - 46, by + 62], [bx - 44, by + 88]], WT.fine, { dash: "5 6" });
    s += E(bx - 6, by - 18, 9, 16, WT.small) + E(bx + 12, by - 16, 9, 14, WT.small) + E(bx, by, 24, 16, WT.part) + L([[bx - 4, by - 15], [bx - 7, by], [bx - 4, by + 15]], WT.part) + L([[bx + 8, by - 14], [bx + 6, by], [bx + 8, by + 14]], WT.part) + S([[bx - 23, by - 4], [bx - 32, by], [bx - 23, by + 4]], WT.small, H);
    s += k.dot(bx + 17, by - 3, 3, k.INK) + L([[bx + 18, by - 14], [bx + 28, by - 26]], WT.fine) + k.dot(bx + 28, by - 26, 2, k.INK);
    return s;
  }
};
