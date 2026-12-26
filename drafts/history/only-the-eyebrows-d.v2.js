// What Did They See? Upstairs the lookout is done and his window is empty. Downstairs it is the other way round:
// the window shows what happened, and the furious cook is a dotted outline to draw.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "What Did They See?", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    let ghost = false;                                                   // true while the cook is drawn as a dotted outline
    const G = { c: k.TRACE, dash: "7 7" };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o, ghost ? G : {}));
    const L = (p, w = WT.part, o = {}) => ghost && w === WT.fine ? "" : k.line(p, Object.assign({ w }, o, ghost ? G : {}));
    const D = (x, y, r, c) => ghost ? (r > 4 ? L(k.circ(x, y, r), WT.part, { close: true }) : "") : k.dot(x, y, r, c);
    const H = { soft: false };
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.small, a0 = 0, a1 = 360) => S(k.earc(x, y, rx, ry, a0, a1), w);
    const R = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    const limb = (keys, wid, w = WT.bold) => S(k.ribbon(keys, wid), w);

    // an open hand: palm, four round fingers and a thumb. ang: where the fingers point; th: thumb side
    const hand = (x, y, ang, th, z = 1) => {
      const a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), vx = -uy, vy = ux;
      const P = (f, t) => [x + (ux * f + vx * t) * z, y + (uy * f + vy * t) * z];
      const out = [P(-13, -th * 11), P(2, -th * 14)];
      // four fingers in one outline, fanning a little, little finger first
      [[-13, 31], [-4.4, 39], [4.4, 42], [13.2, 37]].forEach(([c, len]) => {
        const at_ = (f, t) => P(f, th * (t + c * 0.028 * Math.max(0, f - 14)));
        out.push(at_(16, c - 4.2));
        for (let j = 0; j <= 8; j++) { const q = (-90 + j * 22.5) * Math.PI / 180; out.push(at_(len - 4.3 + 4.3 * Math.cos(q), c + 4.3 * Math.sin(q))); }
        out.push(at_(16, c + 4.2));
      });
      out.push(P(10, th * 19), P(15, th * 26), P(19, th * 30), P(19, th * 34), P(15, th * 36), P(9, th * 33), P(-2, th * 22), P(-13, th * 11));
      let o = S(out, WT.part, H) + L([P(-2, th * 12), P(4, th * 17), P(10, th * 19)], WT.fine) + L([P(2, -th * 6), P(5, th * 4)], WT.fine);
      return o;
    };

    // ---------- the tower wall: a few stones here and there ----------
    const stones = (x, y, rows) => rows.map((r, i) => r.map(([dx, w]) => S(R(x + dx, y + i * 22, w, 22), WT.fine, { soft: false, c: k.PREV })).join("")).join("");
    s += stones(52, 196, [[[0, 52], [52, 40]], [[0, 30]]]) + stones(236, 196, [[[0, 46], [46, 56]], [[60, 42]]]) + stones(52, 418, [[[0, 26]], [[0, 44]]]) + stones(300, 510, [[[18, 40]], [[0, 56]]]);
    s += stones(52, 624, [[[0, 56], [56, 34]], [[0, 34]]]) + stones(258, 624, [[[0, 44], [44, 36]], [[36, 44]]]) + stones(52, 880, [[[0, 30]], [[0, 46]]]);

    // ---------- the two windows: empty, deep, waiting ----------
    const window_ = (top, bot) => {
      const x0 = 372, x1 = 798, cx = (x0 + x1) / 2, spring = top + 120;
      const arch = (inset, up) => [[x0 + inset, bot - up]].concat(k.earc(cx, spring, (x1 - x0) / 2 - inset, spring - top - inset, 180, 360, 36), [[x1 - inset, bot - up]]);
      let o = S(arch(0, 16), WT.bold);
      // voussoirs and jamb stones
      for (let a = 195; a < 360; a += 30) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); o += L([[cx + c * 213, spring + n * 120], [cx + c * 190, spring + n * 98]], WT.small, H); }
      for (let y = spring + 4; y < bot - 30; y += 52) o += L([[x0, y], [x0 + 23, y]], WT.small, H) + L([[x1 - 23, y], [x1, y]], WT.small, H);
      o += S(arch(23, 34), WT.edge);
      o += L(arch(30, 34).slice(1, -1), WT.fine);
      // the sill
      o += S([[x0 - 8, bot - 34], [x1 + 2, bot - 34], [x1 + 2, bot - 16], [x0 - 8, bot - 16]], WT.bold, H) + S([[x0 + 4, bot - 16], [x1 - 10, bot - 16], [x1 - 22, bot], [x0 + 16, bot]], WT.part, H);
      return o;
    };
    s += window_(196, 604) + window_(622, 1018);

    // the floors they stand on: a beam with pegs, and the ground
    s += S(R(50, 574, 306, 22), WT.bold, H) + L([[60, 585], [170, 582], [240, 587], [346, 584]], WT.fine) + [66, 340].map(x => C(x, 585, 4)).join("");
    s += S([[88, 596], [112, 596], [92, 618]], WT.part, H) + S([[294, 596], [318, 596], [314, 618]], WT.part, H);
    s += L([[50, 996], [358, 996]], WT.bold, H) + [[50, 130], [130, 230], [230, 358]].map(([a, b], i) => L([[a + 14 * i + 8, 996], [a + 14 * i, 1018]], WT.fine, H)).join("");

    // ---------- the lookout: startled ----------
    const gx = 200;
    // legs, knees knocking: thigh in, shin out
    [-1, 1].forEach(d => {
      // one smooth bent leg in puffed breeches and a stocking, knee turned in
      s += limb([[gx + d * 34, 548], [gx + d * 40, 566]], [8, 8]);
      s += limb([[gx + d * 28, 498], [gx + d * 19, 520], [gx + d * 20, 534], [gx + d * 36, 562]], [17, 11, 9, 9]);
      s += L([[gx + d * 8, 534], [gx + d * 20, 538], [gx + d * 31, 530]], WT.part) + L([[gx + d * 30, 508], [gx + d * 24, 522]], WT.fine);
      s += S([[gx + d * 26, 552], [gx + d * 47, 552], [gx + d * 52, 563], [gx + d * 76, 567], [gx + d * 78, 574], [gx + d * 24, 574]], WT.bold) + L([[gx + d * 27, 560], [gx + d * 50, 560]], WT.small);
      s += L([[gx + d * 52, 526], [gx + d * 60, 522]], WT.small) + L([[gx + d * 54, 538], [gx + d * 63, 538]], WT.small);
    });
    // the spear, slipping away
    s += S(k.ribbon([[56, 570], [65, 458], [76, 344]], [4.5, 4.5, 4.5]), WT.part) + S([[69, 344], [83, 346], [88, 332], [87, 310], [79, 290], [70, 312], [66, 334]], WT.bold) + L([[79, 297], [76, 340]], WT.fine);
    s += L([[72, 530], [80, 510]], WT.small) + L([[80, 556], [90, 536]], WT.small) + L([[94, 308], [100, 292]], WT.small);
    // coat and breastplate
    s += S([[gx - 46, 412], [gx, 402], [gx + 46, 412], [gx + 52, 452], [gx + 42, 476], [gx + 58, 508], [gx + 28, 514], [gx, 504], [gx - 28, 514], [gx - 58, 508], [gx - 42, 476], [gx - 52, 452]], WT.bold);
    s += S([[gx - 36, 418], [gx, 410], [gx + 36, 418], [gx + 40, 448], [gx + 28, 470], [gx, 474], [gx - 28, 470], [gx - 40, 448]], WT.part) + L([[gx, 412], [gx + 2, 444], [gx, 472]], WT.small);
    s += S([[gx - 43, 472], [gx, 478], [gx + 43, 472], [gx + 44, 486], [gx, 492], [gx - 44, 486]], WT.part) + S(R(gx - 9, 474, 18, 19), WT.part, H) + C(gx, 483.5, 3);
    [-1, 1].forEach(d => { s += k.dot(gx + d * 28, 426, 2.5, k.INK) + k.dot(gx + d * 30, 456, 2.5, k.INK) + L([[gx + d * 22, 494], [gx + d * 30, 510]], WT.fine) + L([[gx + d * 8, 496], [gx + d * 10, 506]], WT.fine); });
    // arms flung up
    [-1, 1].forEach(d => {
      s += limb([[gx + d * 40, 428], [gx + d * 68, 447], [gx + d * 90, 455], [gx + d * 110, 444], [gx + d * 117, 420], [gx + d * 118, 392]], [15, 14, 14, 13, 11, 10]);
      s += S(k.earc(gx + d * 43, 432, 21, 23, 180, 360, 20).concat([[gx + d * 43 + 21, 440], [gx + d * 43, 436], [gx + d * 43 - 21, 440]]), WT.bold, H) + L([[gx + d * 43 - 20, 429], [gx + d * 43, 424], [gx + d * 43 + 20, 429]], WT.small) + k.dot(gx + d * 43, 417, 2.5, k.INK) + L([[gx + d * 80, 440], [gx + d * 96, 468]], WT.small) + L([[gx + d * 104, 398], [gx + d * 133, 399]], WT.part);
      s += hand(gx + d * 119, 378, -90 + d * 14, -d, 0.95);
    });
    // neck scarf
    s += S([[gx - 28, 396], [gx, 402], [gx + 28, 396], [gx + 18, 416], [gx + 4, 424], [gx - 16, 416]], WT.part);
    // head
    const gy = 336;
    [-1, 1].forEach(d => { s += E(gx + d * 70, gy + 6, 11, 17, WT.part) + L([[gx + d * 71, gy - 2], [gx + d * 76, gy + 7], [gx + d * 71, gy + 15]], WT.fine); });
    s += S([[gx - 68, gy - 30], [gx - 70, gy + 10], [gx - 58, gy + 46], [gx - 32, gy + 68], [gx, gy + 76], [gx + 32, gy + 68], [gx + 58, gy + 46], [gx + 70, gy + 10], [gx + 68, gy - 30], [gx + 40, gy - 56], [gx, gy - 62], [gx - 40, gy - 56]], WT.edge);
    // eyes wide, both sliding toward the window
    [-1, 1].forEach(d => {
      s += E(gx + d * 26, gy + 1, 20, 22, WT.part) + k.dot(gx + d * 26 + 8, gy + 2, 8.5, k.INK) + k.dot(gx + d * 26 + 5, gy - 1.5, 2.6, "#fff");
      s += L([[gx + d * 6, gy - 27], [gx + d * 14, gy - 38], [gx + d * 28, gy - 41], [gx + d * 44, gy - 32]], 3.2);
    });
    s += L([[gx + 1, gy + 14], [gx + 11, gy + 27], [gx + 1, gy + 31]], WT.part);
    s += E(gx + 2, gy + 52, 14, 18, WT.bold) + L([[gx - 8, gy + 62], [gx + 2, gy + 57], [gx + 12, gy + 62]], WT.small) + L([[gx - 7, gy + 39], [gx + 2, gy + 41], [gx + 11, gy + 39]], WT.fine);
    [[-50, 26], [-44, 32], [44, 32], [52, 25]].forEach(([a, b]) => { s += k.dot(gx + a, gy + b, 1.6, k.INK); });
    // the helmet, jumped clean off
    const hy = gy - 98;
    s += S([[gx - 58, hy + 14], [gx - 50, hy - 14], [gx - 24, hy - 30], [gx + 8, hy - 32], [gx + 40, hy - 22], [gx + 56, hy + 2]], WT.edge);
    s += S([[gx - 26, hy - 30], [gx - 8, hy - 46], [gx + 20, hy - 46], [gx + 36, hy - 30], [gx + 38, hy - 22], [gx + 8, hy - 32]], WT.part) + [-10, 4, 18].map(d => L([[gx + d, hy - 44], [gx + d - 3, hy - 34]], WT.fine)).join("");
    s += S([[gx - 76, hy + 22], [gx - 40, hy + 8], [gx, hy + 5], [gx + 40, hy + 1], [gx + 74, hy - 8], [gx + 62, hy + 8], [gx + 20, hy + 19], [gx - 30, hy + 24]], WT.bold);
    [-36, -12, 12, 36].forEach(d => { s += C(gx + d, hy + 7 - d * 0.14, 3, WT.fine); });
    // tufts of hair standing up, and marks of the jump
    s += L([[gx - 30, gy - 58], [gx - 34, gy - 74], [gx - 18, gy - 62]], WT.part) + L([[gx - 8, gy - 62], [gx - 2, gy - 80], [gx + 8, gy - 62]], WT.part) + L([[gx + 18, gy - 61], [gx + 34, gy - 73], [gx + 30, gy - 57]], WT.part);
    s += L([[gx - 92, hy + 8], [gx - 102, hy - 8]], WT.small) + L([[gx + 90, hy - 4], [gx + 102, hy - 20]], WT.small);
    s += S([[gx + 92, gy - 24], [gx + 100, gy - 10], [gx + 97, gy - 2], [gx + 89, gy - 3], [gx + 86, gy - 11]], WT.part);

    // ---------- the cook: furious ----------
    const cx = 200, cy = 762;
    ghost = true;
    // clogs and legs
    [-1, 1].forEach(d => {
      s += limb([[cx + d * 30, 930], [cx + d * 38, 956], [cx + d * 40, 976]], [18, 14, 12]);
      s += S([[cx + d * 24, 968], [cx + d * 56, 968], [cx + d * 74, 977], [cx + d * 82, 986], [cx + d * 76, 996], [cx + d * 22, 996]], WT.bold) + L([[cx + d * 26, 986], [cx + d * 79, 986]], WT.small);
      [34, 48, 62].forEach(a => { s += D(cx + d * a, 991, 1.6, k.INK); });
    });
    // jacket and apron
    s += S([[cx - 56, 838], [cx, 828], [cx + 56, 838], [cx + 68, 890], [cx + 70, 946], [cx + 30, 954], [cx, 950], [cx - 30, 954], [cx - 70, 946], [cx - 68, 890]], WT.bold);
    s += S([[cx - 44, 894], [cx, 900], [cx + 44, 894], [cx + 58, 958], [cx + 20, 967], [cx - 20, 967], [cx - 58, 958]], WT.bold) + S([[cx - 46, 888], [cx, 894], [cx + 46, 888], [cx + 47, 900], [cx, 906], [cx - 47, 900]], WT.part);
    s += S([[cx - 24, 920], [cx + 24, 920], [cx + 20, 946], [cx, 952], [cx - 20, 946]], WT.small) + L([[cx - 20, 925], [cx, 928], [cx + 20, 925]], WT.fine);
    [[-16, 862], [16, 862], [-16, 880], [16, 880]].forEach(([a, b]) => { s += C(cx + a, b, 4.5); });
    s += L([[cx + 34, 906], [cx + 40, 918], [cx + 35, 928]], WT.fine) + E(cx - 36, 938, 7, 5, WT.fine) + D(cx - 25, 950, 2, k.INK);
    // fist on the hip: sleeve, rolled cuff, forearm, knuckles
    s += limb([[cx - 46, 852], [cx - 72, 866], [cx - 94, 890]], [17, 15, 13]);
    s += limb([[cx - 92, 891], [cx - 76, 906], [cx - 54, 906]], [11, 10, 9]);
    s += S([[cx - 107, 884], [cx - 84, 874], [cx - 78, 887], [cx - 99, 901]], WT.part);
    s += S([[cx - 60, 892], [cx - 48, 887], [cx - 36, 890], [cx - 31, 896], [cx - 36, 900], [cx - 30, 905], [cx - 35, 910], [cx - 31, 915], [cx - 40, 921], [cx - 54, 919], [cx - 61, 908]], WT.bold) + [[900], [910]].map(([y]) => L([[cx - 49, y], [cx - 36, y]], WT.small)).join("") + L([[cx - 56, 894], [cx - 46, 896], [cx - 42, 892]], WT.small);
    // the rolling pin, raised
    s += limb([[cx + 46, 852], [cx + 82, 868], [cx + 108, 866], [cx + 120, 840], [cx + 122, 808]], [18, 15, 13, 12, 11]) + L([[cx + 107, 815], [cx + 137, 817]], WT.part) + L([[cx + 90, 862], [cx + 104, 884]], WT.small);
    const pin = (a, b) => [cx + 122 + a * 0.45 + b * 0.89, 790 - a * 0.89 + b * 0.45];
    s += S(k.ribbon([pin(-44, 0), pin(96, 0)], [6, 6]), WT.part) + C(...pin(-46, 0), 8, WT.part) + C(...pin(98, 0), 8, WT.part);
    s += S([pin(16, -16), pin(80, -16), pin(86, 0), pin(80, 16), pin(16, 16), pin(10, 0)], WT.bold) + L([pin(24, -9), pin(72, -9)], WT.fine) + L([pin(34, 6), pin(62, 6)], WT.fine);
    s += E(cx + 122, 793, 17, 17, WT.bold) + [784, 793, 802].map(y => L([[cx + 108, y - 3], [cx + 130, y + 3]], WT.small)).join("") + S(k.ribbon([[cx + 108, 798], [cx + 116, 782], [cx + 130, 780]], [5.5, 5.5, 4.5]), WT.part);
    // neckerchief
    s += S([[cx - 32, 822], [cx, 830], [cx + 32, 822], [cx + 20, 840], [cx + 2, 858], [cx - 18, 840]], WT.part) + E(cx, 835, 8, 7, WT.part);
    // head
    [-1, 1].forEach(d => { s += E(cx + d * 70, cy + 8, 11, 16, WT.part) + L([[cx + d * 71, cy + 1], [cx + d * 76, cy + 9], [cx + d * 71, cy + 16]], WT.fine); });
    s += S([[cx - 68, cy - 28], [cx - 72, cy + 12], [cx - 64, cy + 44], [cx - 40, cy + 64], [cx, cy + 70], [cx + 40, cy + 64], [cx + 64, cy + 44], [cx + 72, cy + 12], [cx + 68, cy - 28], [cx + 38, cy - 48], [cx, cy - 52], [cx - 38, cy - 48]], WT.edge);
    // tall white hat
    s += S([[cx - 46, cy - 50]].concat(k.earc(cx - 42, cy - 82, 27, 26, 110, 280, 16), k.earc(cx - 2, cy - 100, 33, 30, 200, 340, 16), k.earc(cx + 40, cy - 83, 28, 27, 265, 430, 16), [[cx + 46, cy - 50]]), WT.edge, H);
    s += L([[cx - 26, cy - 106], [cx - 20, cy - 86], [cx - 24, cy - 64]], WT.small) + L([[cx + 30, cy - 108], [cx + 22, cy - 88], [cx + 28, cy - 64]], WT.small) + L([[cx - 56, cy - 76], [cx - 46, cy - 66]], WT.fine) + L([[cx + 56, cy - 76], [cx + 46, cy - 66]], WT.fine);
    s += S([[cx - 56, cy - 58], [cx, cy - 66], [cx + 56, cy - 58], [cx + 62, cy - 36], [cx, cy - 46], [cx - 62, cy - 36]], WT.bold);
    // eyes under heavy, slanting brows
    [-1, 1].forEach(d => {
      s += S([[cx + d * 8, cy + 3], [cx + d * 26, cy - 6], [cx + d * 44, cy - 14], [cx + d * 46, cy + 1], [cx + d * 40, cy + 13], [cx + d * 26, cy + 18], [cx + d * 13, cy + 14]], WT.part);
      s += D(cx + d * 25 + 8, cy + 6, 7, k.INK) + D(cx + d * 25 + 5.5, cy + 3.5, 2, "#fff");
      const M = p => p.map(([a, b]) => [cx + d * a, cy + b]);
      s += S(M([[3, 1], [16, -15], [24, -13], [35, -27], [42, -23], [55, -31], [55, -16], [38, -10], [20, -1], [8, 8]]), WT.bold);
      [[14, -4], [27, -12], [40, -18]].forEach(([a, b]) => { s += L(M([[a, b], [a + 6, b - 5]]), WT.fine); });
      // hot cheeks and puffs of steam from the ears
      [0, 7, 14].forEach(i => { s += L(M([[42 + i, 27], [37 + i, 37]]), WT.fine); });
      const px = cx + d * 102, py = cy - (d > 0 ? 22 : 8);
      const puff = [].concat(k.earc(px - 13, py + 2, 11, 11, 90, 270, 12), k.earc(px - 2, py - 9, 13, 13, 190, 320, 10), k.earc(px + 14, py - 2, 12, 12, 260, 420, 12), k.earc(px + 4, py + 7, 11, 9, 20, 150, 9));
      s += S(puff, WT.part, H) + L([[cx + d * 80, cy - 2 - (d > 0 ? 8 : 0)], [cx + d * 86, cy - 7 - (d > 0 ? 8 : 0)]], WT.small);
    });
    s += L([[cx - 3, cy - 14], [cx - 2, cy - 4]], WT.small) + L([[cx + 4, cy - 14], [cx + 3, cy - 4]], WT.small);
    s += E(cx + 4, cy + 25, 11, 10, WT.part);
    // moustache and clenched teeth
    s += S([[cx - 24, cy + 46], [cx - 8, cy + 42], [cx + 16, cy + 42], [cx + 30, cy + 47], [cx + 24, cy + 59], [cx + 2, cy + 54], [cx - 18, cy + 59]], WT.part, H) + [-10, 2, 14].map(a => L([[cx + a, cy + 44], [cx + a, cy + 55]], WT.fine)).join("") + L([[cx - 22, cy + 50], [cx + 28, cy + 50]], WT.fine);
    s += S([[cx + 2, cy + 34], [cx - 14, cy + 32], [cx - 28, cy + 38], [cx - 40, cy + 52], [cx - 44, cy + 43], [cx - 32, cy + 43], [cx - 18, cy + 44], [cx - 6, cy + 43], [cx + 2, cy + 38], [cx + 10, cy + 43], [cx + 22, cy + 44], [cx + 36, cy + 43], [cx + 48, cy + 43], [cx + 44, cy + 52], [cx + 32, cy + 38], [cx + 18, cy + 32]], WT.part);

    ghost = false;

    // ---------- witnesses ----------
    // a mouse on the upper sill edge of the beam, who has seen it too
    const mx = 334, my = 574;
    s += L([[mx - 10, my - 6], [mx - 28, my - 2], [mx - 36, my - 16], [mx - 28, my - 24]], WT.part);
    s += S([[mx - 14, my], [mx - 16, my - 18], [mx - 6, my - 34], [mx + 8, my - 34], [mx + 16, my - 18], [mx + 14, my]], WT.part);
    s += C(mx - 8, my - 56, 9, WT.part) + C(mx - 8, my - 56, 4.5, WT.fine) + S([[mx - 10, my - 44], [mx - 2, my - 54], [mx + 8, my - 52], [mx + 18, my - 44], [mx + 27, my - 40], [mx + 16, my - 34], [mx + 2, my - 30], [mx - 8, my - 33]], WT.part);
    s += k.dot(mx + 7, my - 43, 3, k.INK) + k.dot(mx + 27, my - 40, 2.6, k.INK) + L([[mx + 3, my - 49], [mx + 11, my - 52]], WT.small) + L([[mx + 18, my - 37], [mx + 30, my - 31]], WT.fine) + L([[mx - 2, my - 20], [mx + 9, my - 14], [mx + 14, my - 19]], WT.small);
    // a gear snail on the floor, hurrying away
    const sx = 322, sy = 994;
    s += S([[sx - 26, sy], [sx - 28, sy - 16], [sx - 36, sy - 30], [sx - 26, sy - 32], [sx - 16, sy - 14], [sx + 18, sy - 8], [sx + 32, sy]], WT.part);
    s += L([[sx - 33, sy - 30], [sx - 40, sy - 44]], WT.small) + L([[sx - 27, sy - 31], [sx - 27, sy - 46]], WT.small) + k.dot(sx - 40, sy - 45, 3, k.INK) + k.dot(sx - 27, sy - 47, 3, k.INK);
    s += S(k.gearPts(sx + 6, sy - 24, 18, 10), WT.part, H) + C(sx + 6, sy - 24, 10) + L(k.earc(sx + 6, sy - 24, 5, 5, 0, 280), WT.fine);

    // ---------- only a beginning inside each window ----------
    const g = { c: k.PREV, dash: "8 9" };
    // for the lookout: two enormous eyes are just coming up over the sill
    s += [-1, 1].map(d => L(k.earc(585 + d * 62, 520, 38, 40, 0, 360, 30), WT.bold, g) + k.dot(585 + d * 62 - 14, 524, 9, k.GUIDE)).join("");
    s += L([[396, 566], [458, 548], [488, 500]], WT.bold, g) + L([[682, 500], [712, 548], [774, 566]], WT.bold, g);
    // ---------- what made the cook so angry: it has all happened, inside his window ----------
    const px = 585;
    // the pan rail, one pot knocked swinging
    s += L([[478, 690], [692, 690]], WT.part, H) + C(480, 690, 4) + C(690, 690, 4);
    s += L([[668, 690], [684, 722]], WT.small) + S([[666, 718], [708, 730], [696, 756], [678, 762], [662, 746]], WT.part) + E(687, 724, 22, 6, WT.small) + L([[652, 724], [646, 716]], WT.small) + L([[656, 744], [646, 746]], WT.small);
    s += L([[506, 690], [506, 712]], WT.small) + E(506, 728, 13, 17, WT.part) + E(506, 728, 7, 10, WT.fine);
    // table and cloth
    s += S(R(432, 940, 14, 44), WT.part, H) + S(R(724, 940, 14, 44), WT.part, H);
    const cloth = [[414, 914], [756, 914], [760, 944]];
    for (let x = 738; x >= 432; x -= 36) cloth.push([x, 954], [x - 18, 942]);
    s += S(cloth.concat([[410, 944]]), WT.bold);
    s += L([[416, 926], [754, 926]], WT.fine);
    // bottom tier, squashed, with icing drips
    s += S([[480, 918], [486, 866], [530, 854], [585, 860], [640, 854], [686, 866], [694, 918]], WT.bold);
    s += L([[484, 876], [498, 892], [512, 878], [528, 904], [544, 880], [564, 888], [582, 908], [598, 882], [622, 894], [638, 878], [656, 902], [672, 878], [690, 884]], WT.part);
    [512, 558, 614, 668].forEach(x => { s += E(x, 908, 5, 5, WT.small); });
    // the pig: sat right in the middle of it, very pleased
    s += S([[px - 58, 866], [px - 66, 832], [px - 46, 806], [px, 800], [px + 46, 806], [px + 66, 832], [px + 58, 866], [px, 878]], WT.bold);
    // broken cake round his bottom
    s += S([[px - 84, 866], [px - 74, 844], [px - 60, 858], [px - 46, 846], [px - 32, 866], [px - 10, 856], [px + 12, 870], [px + 34, 854], [px + 50, 862], [px + 66, 840], [px + 84, 866], [px + 60, 878], [px, 884], [px - 60, 878]], WT.part);
    [-1, 1].forEach(d => {
      // back trotters poking up out of the cake
      s += S(k.ribbon([[px + d * 46, 856], [px + d * 76, 846], [px + d * 92, 832]], [17, 13, 11]), WT.part);
      s += S([[px + d * 84, 824], [px + d * 98, 812], [px + d * 103, 822], [px + d * 100, 826], [px + d * 110, 830], [px + d * 100, 844]], WT.part);
      // ears, one flopping
      s += d < 0 ? S([[px - 52, 746], [px - 70, 710], [px - 44, 716], [px - 20, 726]], WT.bold) + L([[px - 58, 724], [px - 38, 734]], WT.fine)
                 : S([[px + 20, 726], [px + 50, 712], [px + 76, 724], [px + 70, 752], [px + 60, 736]], WT.bold) + L([[px + 46, 724], [px + 66, 730]], WT.fine);
    });
    s += S([[px - 56, 754], [px - 34, 728], [px, 720], [px + 34, 728], [px + 56, 754], [px + 62, 788], [px + 44, 816], [px, 826], [px - 44, 816], [px - 62, 788]], WT.edge);
    // shut happy eyes, snout, a wide chewing grin
    [-1, 1].forEach(d => { s += L([[px + d * 16, 760], [px + d * 26, 751], [px + d * 36, 760]], 3.2) + [0, 7, 14].map(i => L([[px + d * (36 + i), 778], [px + d * (33 + i), 786]], WT.fine)).join(""); });
    s += E(px, 778, 24, 17, WT.bold) + k.dot(px - 9, 778, 4.5, k.INK) + k.dot(px + 9, 778, 4.5, k.INK);
    s += L([[px - 28, 799], [px - 12, 810], [px + 6, 812], [px + 26, 800]], WT.bold) + L([[px - 2, 812], [px + 2, 820], [px + 10, 819], [px + 12, 810]], WT.part);
    // icing on his head, with the cherry still on top
    s += S([[px - 28, 730], [px - 22, 716], [px - 6, 718], [px, 704], [px + 12, 716], [px + 26, 720], [px + 28, 732], [px + 16, 730], [px + 10, 742], [px + 2, 730], [px - 14, 734]], WT.part);
    s += C(px + 4, 698, 10, WT.part) + L([[px + 6, 689], [px + 14, 676], [px + 24, 678]], WT.small);
    // a fistful of cake
    s += S([[px - 64, 824], [px - 26, 810], [px - 18, 834], [px - 58, 846]], WT.part) + L([[px - 62, 834], [px - 22, 821]], WT.small);
    s += S(k.ribbon([[px - 52, 816], [px - 62, 842], [px - 40, 848]], [12, 11, 9]), WT.part) + L([[px - 34, 844], [px - 38, 852]], WT.small);
    // the top tier, toppled, candles and all
    s += S([[676, 914], [690, 866], [746, 880], [736, 918]], WT.bold) + L([[688, 874], [700, 888], [712, 880], [722, 898], [734, 884], [743, 890]], WT.part);
    [[706, 868, 714, 844], [730, 874, 744, 852]].forEach(([a, b, c, d]) => { s += S(k.ribbon([[a, b], [c, d]], [4, 4]), WT.small) + S([[c, d - 4], [c - 2, d - 12], [c + 5, d - 20], [c + 7, d - 9]], WT.small); });
    // a tipped flour sack with its tied neck, the flour spilt, and trotter prints heading for the cake
    s += S([[428, 912], [398, 900], [396, 874], [414, 858], [440, 866], [458, 888], [470, 884], [478, 896], [466, 904], [478, 914], [462, 910], [448, 914]], WT.bold);
    s += L([[456, 887], [462, 910]], WT.part) + L([[408, 870], [420, 888], [418, 902]], WT.fine);
    s += S([[448, 914], [462, 906], [480, 910], [496, 900], [512, 914]], WT.part) + [[486, 894], [500, 890], [510, 904]].map(([x, y]) => C(x, y, 2.5, WT.fine)).join("");
    [[418, 972], [462, 964], [506, 974], [552, 966]].forEach(([x, y]) => { [-1, 1].forEach(d => { s += S([[x + d * 2, y - 10], [x + d * 10, y - 2], [x + d * 9, y + 6], [x + d * 3, y + 6]], WT.small); }); });
    // a broken plate on the floor and cream flung up the walls
    s += S([[622, 982], [634, 966], [652, 974], [646, 984]], WT.part) + S([[656, 984], [668, 968], [680, 972], [696, 966], [700, 982]], WT.part) + L([[634, 976], [642, 978]], WT.fine);
    [[436, 760, 13], [452, 812, 7], [740, 790, 12], [722, 830, 6], [540, 672, 6], [632, 668, 9]].forEach(([x, y, r]) => {
      const p = [1.35, 0.8, 1.1, 0.75, 1.5, 0.8, 1.05, 0.7, 1.3, 0.8].map((q, i) => [x + r * q * Math.cos(i * Math.PI / 5), y + r * q * Math.sin(i * Math.PI / 5)]);
      s += S(p, WT.small) + C(x + r * 1.9, y + r * 0.9, 2.5, WT.fine);
    });
    return s;
  }
};
