// The Shadow (LD-K14, type 14). A very small champion lifts a lantern; the shadow on the wall is something else.
// What it teaches: marks closer together and crossed make it darker; the eyes stay white.
// Layout: 1 niche (612-798, 200-420): a mouse, its candle, its lion shadow, finished. 2 floor stones (y 912-1012): three
// tones made, one to mix. 3 the wall (60-640, 200-890): the champion's shadow, only begun.
module.exports = {
  rc: { cat: "K", type: 14, level: 2, title: "The Shadow", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    const L = (p, w, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w, o = {}) => k.solid(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const O = (x, y, r, w, o = {}) => S(k.circ(x, y, r, 40), w, o);
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
    const bounds = p => [Math.min(...p.map(q => q[0])), Math.min(...p.map(q => q[1])), Math.max(...p.map(q => q[0])), Math.max(...p.map(q => q[1]))];
    // dots on a shaken grid inside a shape
    const dots = (p, gap, r = 1.4) => { let o = ""; const [x0, y0, x1, y1] = bounds(p); for (let y = y0 + gap / 2, row = 0; y < y1; y += gap * 0.87, row++) for (let x = x0 + (row % 2) * gap / 2 + 2; x < x1; x += gap) { const qx = x + (rnd() - 0.5) * gap * 0.5, qy = y + (rnd() - 0.5) * gap * 0.5; if (inside(p, qx, qy)) o += k.dot(qx, qy, r, k.INK); } return o; };
    // parallel strokes inside a shape, leaving out the holes
    const hatch = (p, ang, gap, holes = []) => {
      let o = ""; const c = Math.cos(k.deg(ang)), sn = Math.sin(k.deg(ang)), rot = ([x, y]) => [x * c + y * sn, -x * sn + y * c], back = ([u, v]) => [u * c - v * sn, u * sn + v * c];
      const q = p.map(rot), [, v0, , v1] = bounds(q);
      for (let v = v0 + gap / 2; v < v1; v += gap) {
        const xs = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if ((a[1] > v) !== (b[1] > v)) xs.push(a[0] + (v - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }
        xs.sort((a, b) => a - b);
        for (let i = 0; i + 1 < xs.length; i += 2) {
          let run = [];
          const flush = () => { if (run.length > 1) o += L([run[0], run[run.length - 1]], WT.fine, hard); run = []; };
          for (let u = xs[i] + 1.5; u <= xs[i + 1] - 1.5; u += 1.5) { const pt = back([u, v]); if (holes.some(h => inside(h, pt[0], pt[1]))) flush(); else run.push(pt); }
          flush();
        }
      }
      return o;
    };
    let s = "";

    // ---------- the wall: a few stones at the edges, a skirting, the floor ----------
    const stone = (x, y, w, h) => L([[x + 5, y], [x + w - 5, y], [x + w, y + 5], [x + w, y + h - 5], [x + w - 5, y + h], [x + 5, y + h], [x, y + h - 5], [x, y + 5]], WT.fine, { c: k.PREV, close: true, soft: false });
    const brick = (x, y, w) => L([[x, y], [x + w, y], [x + w, y + 22], [x, y + 22]], WT.fine, { c: k.PREV, close: true, soft: false });
    for (const [x, y, w] of [[52, 196, 48], [100, 196, 48], [148, 196, 30], [52, 218, 24], [76, 218, 48], [52, 240, 30],
      [430, 196, 48], [478, 196, 48], [526, 196, 34], [454, 218, 48], [752, 448, 48], [728, 470, 48], [776, 470, 24], [752, 492, 48],
      [52, 790, 24], [76, 790, 48], [52, 812, 48], [100, 812, 48], [52, 834, 30]]) s += brick(x, y, w);
    for (const c of [[[124, 240], [132, 254], [127, 262], [138, 276]], [[760, 514], [752, 528], [758, 538], [750, 552]]]) s += L(c, WT.fine, { c: k.PREV, soft: false });
    for (const [a, b] of [[50, 306], [520, 800]]) s += L([[a, 868], [b, 868]], WT.small, hard);
    for (const [a, b] of [[50, 344], [506, 800]]) s += L([[a, 890], [b, 890]], WT.bold, hard);

    // ---------- 3: the shadow, only begun ----------
    const eyeL = [[205, 452], [224, 434], [250, 430], [272, 446], [250, 461], [224, 464]];
    const eyeR = [[318, 438], [338, 423], [363, 422], [385, 434], [364, 451], [338, 454]];
    // the foot of it grows from the champion's heels
    const dark = [[505, 888], [420, 882], [354, 867], [320, 833], [296, 790], [260, 738], [222, 694], [206, 650], [300, 620], [420, 640], [510, 690]];
    const lim = v => Math.max(0, Math.min(1, v)), depth = (x, y) => (y - 650) / 238 + 0.05 * Math.sin(x / 23) + 0.04 * Math.sin(x / 9 + y / 31);
    for (let y = 640, row = 0; y < 886; y += 9, row++) for (let x = 212 + (row % 2) * 6; x < 508; x += 12) {
      const qx = x + (rnd() - 0.5) * 9, qy = y + (rnd() - 0.5) * 8, d = depth(qx, qy);
      if (d < 0.5 && rnd() < lim(d / 0.42) && inside(dark, qx, qy)) s += k.dot(qx, qy, 0.9 + 0.6 * lim(d * 2.5), k.INK);
    }
    const grow = (ang, from, over) => {
      const c = Math.cos(k.deg(ang)), sn = Math.sin(k.deg(ang));
      for (let v = -900; v < 1100; v += 9) {
        let a = null, b = null;
        const flush = () => { if (a && Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.5) s += L([a, b], WT.fine, hard); a = null; };
        for (let u = -700; u < 1200; u += 1.5) {
          const x = u * c - v * sn, y = u * sn + v * c;
          if (x < 200 || x > 512 || y < 640 || y > 890 || !inside(dark, x, y)) { flush(); continue; }
          const duty = lim((depth(x, y) - from) / over), phase = ((u + v * 1.7) % 15 + 15) % 15;
          if (duty > 0.08 && phase <= 15 * duty) { if (!a) a = [x, y]; b = [x, y]; } else flush();
        }
        flush();
      }
    };
    grow(45, 0.34, 0.34); grow(-45, 0.66, 0.24);
    // an open end trails off the way the line was going
    const fade = (p, q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / l, dy = (q[1] - p[1]) / l, at = d => [q[0] + dx * d, q[1] + dy * d];
      for (const [a, b, c, w] of [[9, 19, k.INK, WT.part], [28, 35, k.TRACE, WT.small], [44, 48, k.PREV, WT.fine]]) s += L([at(a), at(b)], w, { c, soft: false }); };
    const out = pts => { s += L(pts, WT.part); };
    out([[500, 889], [420, 884], [352, 868], [316, 832], [292, 782], [252, 736], [214, 686], [196, 640]]); fade([214, 686], [196, 640]);
    out([[704, 552], [672, 576], [640, 584], [618, 578]]); fade([640, 586], [618, 578]);
    // a curl of something
    const curl = []; for (let i = 0; i <= 40; i++) { const q = k.deg(70 + i * 13), r = 58 - i * 1.05; curl.push([122 + r * Math.cos(q), 586 + r * Math.sin(q) * 0.95]); }
    out([[170, 636], ...curl]); fade(curl[1], [170, 636]);
    // a point, high up
    out([[176, 360], [186, 318], [190, 268], [186, 212], [224, 238], [258, 276], [284, 316]]); fade([186, 318], [176, 360]); fade([258, 276], [284, 316]);
    // three hooked fingers reaching over
    out([[438, 322], [492, 332], [538, 360], [570, 408], [576, 456]]); fade([492, 332], [438, 322]);
    out([[576, 456], [552, 420], [524, 398]]); out([[524, 398], [536, 432], [534, 470]]); out([[534, 470], [514, 434], [486, 418]]);
    out([[486, 418], [492, 444], [484, 474]]); out([[484, 474], [468, 436], [438, 418]]); fade([468, 436], [438, 418]);
    {   // a flower, held out over the champion
      s += L([[534, 470], [556, 486], [580, 500], [606, 506], [628, 520]], WT.part);
      s += S([[572, 496], [586, 498], [595, 508], [598, 520], [599, 533], [587, 530], [577, 524], [571, 512], [572, 496]], WT.part) + L([[572, 496], [582, 508], [591, 519], [597, 530]], WT.fine) +
        L([[580, 506], [590, 507]], WT.fine) + L([[586, 513], [584, 521]], WT.fine);
      const petals = []; for (let i = 0; i <= 60; i++) { const q = k.deg(i * 6), r = 17 + 11 * Math.abs(Math.sin(q * 3)); petals.push([642 + r * Math.cos(q), 540 + r * Math.sin(q)]); }
      s += S(petals, WT.part) + O(642, 540, 8, WT.part) + hatch(k.circ(642, 540, 8, 30), 45, 3.5);
    }
    // two white eyes look down at the champion; a little dark started round them
    const stroke = (x, y, n, len) => { let o = ""; for (let i = 0; i < n; i++) { const l = len * (0.6 + rnd() * 0.6); o += L([[x + i * 8, y + i * 1.5], [x + i * 8 - l * 0.7, y + i * 1.5 + l * 0.7]], WT.fine, hard); } return o; };
    s += stroke(214, 414, 8, 17) + stroke(196, 468, 4, 20) + stroke(236, 470, 7, 24) + stroke(348, 402, 5, 15) + stroke(366, 462, 4, 18);
    s += S(eyeL, WT.part) + S(eyeR, WT.part) + k.dot(253, 450, 7, k.INK) + k.dot(367, 440, 7, k.INK);

    // ---------- 1: the mouse, finished ----------
    const niche = [[612, 420], [612, 292], ...k.earc(705, 292, 93, 92, 180, 360), [798, 420]];
    s += S(niche, WT.bold);
    // the lion on the niche wall
    const mane = [];
    for (let i = 0; i < 11; i++) for (const [da, r] of [[0, 41], [5, 47], [12, 52], [21, 55], [31, 58], [29, 51], [29, 46], [31, 43]]) { const a = k.deg(i * 360 / 11 - 90 + da); mane.push([672 + r * Math.cos(a), 312 + r * Math.sin(a)]); }
    const body = [...k.earc(671, 382, 40, 42, 142, 398, 40), [687, 408], [655, 408]];
    const crown = [[645, 266], [641, 232], [657, 248], [671, 224], [685, 248], [702, 232], [697, 266]];
    const lEyes = [k.circ(655, 300, 6, 16), k.circ(690, 300, 6, 16)];
    const muzzle = k.earc(672, 336, 17, 13, 0, 360, 28).slice(0, -1);
    s += hatch(body, 45, 6, [mane]) + hatch(mane, 45, 6, [...lEyes, muzzle, crown]) + hatch(mane, -45, 6, [...lEyes, muzzle, crown]) + hatch(crown, 90, 5);
    for (let i = 0; i < 11; i++) { const at = (da, r) => { const a = k.deg(i * 360 / 11 - 90 + da); return [672 + r * Math.cos(a), 312 + r * Math.sin(a)]; }; s += L([at(6, 34), at(14, 43), at(23, 49)], WT.fine); }
    s += L([[634, 402], [620, 398], [614, 386], [618, 372]], WT.part) + S([[618, 374], [611, 366], [614, 356], [619, 348], [621, 358], [627, 364], [625, 372], [618, 374]], WT.small);
    s += L(mane, WT.small, { close: true }) + L(body, WT.small) + S(muzzle, WT.small) + O(655, 300, 6, WT.small) + O(690, 300, 6, WT.small) + k.dot(655, 301, 2.2, k.INK) + k.dot(690, 301, 2.2, k.INK);
    s += L([[665, 329], [679, 329], [672, 336]], WT.small, { close: true, soft: false }) + L([[672, 336], [672, 342], [665, 345]], WT.fine) + L([[672, 342], [679, 345]], WT.fine);
    for (const d of [-1, 1]) for (const dy of [-4, 3]) s += L([[672 + d * 17, 336 + dy / 2], [672 + d * 34, 336 + dy * 1.6]], WT.fine);
    s += S(crown, WT.small, hard) + hatch(crown, 90, 5);
    for (const x of [657, 686]) s += S([[x - 11, 408], [x - 10, 399], [x - 4, 395], [x + 4, 395], [x + 10, 399], [x + 11, 408]], WT.small) + L([[x - 3, 408], [x - 3, 402]], WT.fine) + L([[x + 4, 408], [x + 4, 402]], WT.fine);
    s += S([[608, 408], [798, 408], [798, 420], [608, 420]], WT.part, hard);
    // the mouse faces its candle
    s += L([[718, 402], [704, 406], [692, 401], [690, 392], [697, 387], [703, 392]], WT.part);
    s += O(728, 366, 10, WT.part) + O(728, 366, 5, WT.fine);
    s += S([[718, 408], [715, 394], [720, 381], [732, 372], [746, 372], [756, 379], [768, 388], [757, 393], [748, 395], [748, 408]], WT.part);
    s += O(741, 368, 9, WT.part) + O(741, 368, 4.5, WT.fine) + k.dot(750, 383, 2, k.INK) + k.dot(768, 388, 2.2, k.INK);
    s += L([[762, 390], [766, 400]], WT.fine) + L([[759, 392], [758, 401]], WT.fine) + L([[741, 400], [750, 398], [752, 402]], WT.small) + L([[722, 394], [729, 397], [731, 408]], WT.fine);
    s += S([[773, 408], [773, 372], [787, 372], [787, 408]], WT.part, hard) + S([[780, 371], [774, 360], [777, 350], [781, 342], [785, 352], [786, 362]], WT.small);
    for (const a of [-150, -120, -90, -60, -30]) s += L([[780 + 11 * Math.cos(k.deg(a)), 350 + 14 * Math.sin(k.deg(a))], [780 + 15 * Math.cos(k.deg(a)), 350 + 19 * Math.sin(k.deg(a))]], WT.fine);

    // ---------- the champion ----------
    // cape, flying out behind, scalloped, with a gear sewn on
    const cape = [[548, 752], [520, 770], [498, 806], [486, 844], [478, 872], [494, 864], [506, 876], [520, 864], [534, 876], [548, 864], [562, 874], [580, 820], [580, 752]];
    s += S(cape, WT.edge) + L([[540, 772], [520, 800], [508, 852]], WT.fine) + L([[560, 780], [548, 814], [542, 856]], WT.fine);
    s += S(k.gearPts(525, 830, 14, 9), WT.small) + O(525, 830, 5, WT.fine);
    // boots with curled toes and striped hose
    const leg = x => S([[x, 838], [x + 18, 838], [x + 17, 866], [x + 1, 866]], WT.part) + L([[x + 1, 847], [x + 17, 847]], WT.fine) + L([[x + 1, 856], [x + 17, 856]], WT.fine) +
      S([[x - 2, 862], [x + 19, 862], [x + 21, 876], [x + 34, 878], [x + 44, 872], [x + 45, 864], [x + 50, 872], [x + 46, 884], [x + 34, 889], [x - 2, 889]], WT.part) + L([[x - 4, 864], [x + 21, 864]], WT.part) + O(x + 46, 863, 3, WT.fine);
    s += leg(550) + leg(590);
    // tunic with a zigzag hem, belt, buckle gear
    s += S([[558, 758], [604, 756], [614, 800], [626, 846], [610, 838], [596, 850], [582, 838], [568, 850], [554, 838], [540, 846], [552, 800]], WT.edge);
    s += S([[552, 808], [614, 806], [617, 820], [549, 822]], WT.part) + S(k.gearPts(590, 814, 11, 8), WT.small) + O(590, 814, 3, WT.fine);
    for (const x of [582, 602]) s += L(k.heartPts(x, 836 - 4, 5), WT.fine, { close: true });
    // a key on the belt, a sword hilt over the back
    s += O(562, 829, 5, WT.small) + L([[562, 834], [562, 850], [568, 850]], WT.small) + L([[562, 844], [567, 844]], WT.small);
    // neck
    s += S([[570, 736], [592, 738], [594, 764], [572, 764]], WT.part);
    // an enormous plume, from the back of the hat
    const feather = (spine, half) => { let o = S(k.ribbon(spine, half), WT.part); o += L(k.smooth(spine), WT.fine);
      for (let i = 1; i < spine.length - 1; i++) { const [x, y] = spine[i], dx = spine[i + 1][0] - spine[i - 1][0], dy = spine[i + 1][1] - spine[i - 1][1], l = Math.hypot(dx, dy); for (const d of [-1, 1]) o += L([[x, y], [x + dx / l * 9 - d * dy / l * 9, y + dy / l * 9 + d * dx / l * 9]], WT.fine); } return o; };
    s += feather([[550, 678], [526, 654], [498, 646], [474, 656], [462, 678]], [5, 12, 13, 9, 1]);
    s += feather([[556, 670], [540, 628], [514, 606], [486, 604], [466, 618]], [5, 12, 12, 8, 1]);
    // head, in its own frame: 0,0 is the middle, facing right
    const H = pts => pts.map(([x, y]) => [584 + x, 722 + y]), tip = body => `<g transform="rotate(-18 584 722)">${body}</g>`;
    let h = S(H([[-14, 30], [-25, 18], [-30, 2], [-27, -16], [-15, -28], [2, -32], [17, -27], [25, -16], [27, -6], [31, 0], [36, 5], [38, 10], [35, 14], [30, 15], [27, 16], [28, 21], [26, 27], [24, 32], [18, 37], [9, 39], [-2, 36]]), WT.edge);
    h += S(H([[-10, -27], [-27, -16], [-33, 2], [-34, 18], [-41, 30], [-30, 30], [-28, 37], [-19, 27], [-17, 12], [-15, -2], [-8, -16], [-10, -27]]), WT.part) + L(H([[-22, -10], [-27, 8], [-28, 24]]), WT.fine);
    h += L(k.earc(575, 727, 6, 8, 40, 320, 20), WT.part) + L(k.earc(576, 727, 2.5, 4, 70, 290, 12), WT.fine);
    h += S(k.earc(598, 717, 5.5, 7, 0, 360, 24), WT.small) + k.dot(600, 714, 3.2, k.INK) + L(H([[7, -16], [15, -19], [23, -15]]), WT.part);
    h += S(H([[28, 20], [21, 22], [13, 19], [14, 25], [19, 30], [25, 27], [28, 20]]), WT.small) + L(H([[18, 29], [21, 26], [25, 27]]), WT.fine);
    h += L(H([[5, 13], [9, 16], [8, 20]]), WT.fine);
    // the hat, pushed back
    h += S(H([[-31, -24], [-30, -50], [-19, -69], [2, -76], [22, -68], [31, -50], [31, -26]]), WT.edge);
    h += S(H([[-50, -20], [-28, -29], [0, -31], [30, -29], [54, -39], [48, -23], [27, -16], [0, -19], [-26, -18], [-41, -12], [-50, -20]]), WT.edge);
    h += L(H([[-30, -42], [0, -48], [31, -43]]), WT.part);
    for (const x of [-21, -10, 1, 24]) h += O(584 + x, 722 - 37, 2.4, WT.fine);
    h += S(k.gearPts(596, 670, 13, 9), WT.small) + L(k.starPts(596, 670, 6, 2.6), WT.fine, { close: true, soft: false });
    s += tip(h);
    // ruff
    s += S([[556, 754], [564, 768], [573, 760], [581, 772], [590, 761], [600, 770], [606, 758], [613, 761], [603, 752], [582, 757], [564, 750]], WT.part);
    // lantern hanging from the fist
    const before = s.length;
    s += O(678, 722, 13, WT.part);
    s += S([[660, 728], [696, 728], [708, 744], [648, 744]], WT.part, hard) + O(678, 720, 4, WT.small);
    s += S([[654, 744], [702, 744], [710, 766], [702, 792], [654, 792], [646, 766]], WT.bold);
    s += L([[664, 744], [660, 766], [664, 792]], WT.small) + L([[692, 744], [696, 766], [692, 792]], WT.small);
    s += S([[678, 786], [666, 774], [668, 764], [676, 758], [678, 748], [686, 762], [690, 773]], WT.part) + L(k.heartPts(678, 774, 7), WT.fine, { close: true });
    s += S([[650, 792], [706, 792], [696, 804], [660, 804]], WT.part, hard) + S(k.gearPts(678, 808, 7, 8), WT.fine);
    // light: short rays, longer then shorter
    for (let a = -75, i = 0; a <= 75; a += 15, i++) { const c = Math.cos(k.deg(a)), sn = Math.sin(k.deg(a)), r1 = i % 2 ? 72 : 86; s += L([[678 + 52 * c, 766 + 52 * sn], [678 + r1 * c, 766 + r1 * sn]], WT.fine, { c: k.PREV }); }

    s = s.slice(0, before) + `<g transform="translate(10 24)">${s.slice(before)}</g>`;
    // arm: shoulder, elbow, wrist; one sleeve with folds at the bend
    s += S([[570, 776], [580, 767], [592, 775], [606, 785], [622, 792], [638, 773], [655, 735], [670, 744], [660, 768], [646, 796], [634, 809], [620, 811], [600, 802], [578, 793]], WT.part);
    s += L([[611, 790], [620, 798], [632, 798]], WT.fine) + L([[618, 808], [624, 800], [636, 793]], WT.fine) + L([[603, 797], [611, 795], [616, 800]], WT.fine) + L([[640, 785], [649, 783]], WT.fine);
    // one hand: back, four fingers curled over the handle, thumb under it
    const hand = [[658, 732], [665, 722], [677, 717], [691, 719], [700, 726], [702, 742]];
    for (let i = 3; i >= 0; i--) { const x = 674 + i * 7; hand.push([x + 5.5, 747], [x + 3.5, 748], [x + 1.5, 747], [x, 742]); }
    s += S([...hand, [671, 737], [667, 746]], WT.part);
    for (let i = 1; i < 4; i++) { const x = 674 + i * 7; s += L([[x, 742], [x - 0.5, 736], [x - 2, 730]], WT.small); }
    s += S([[667, 737], [673, 740], [679, 747], [678, 751], [673, 752], [668, 748], [663, 743]], WT.small);
    s += S([[651, 734], [660, 728], [673, 744], [664, 750]], WT.part, hard) + L([[654, 737], [663, 731]], WT.fine);
    // the shoulder guard sits on the shoulder: two lapped plates
    s += S([[564, 782], [567, 771], [574, 764], [583, 763], [592, 768], [597, 777], [598, 784], [581, 781], [564, 782]], WT.part) + S([[563, 791], [565, 781], [581, 779], [599, 783], [602, 794], [583, 790], [563, 791]], WT.part);
    for (const [x, y] of [[572, 773], [586, 772], [570, 785], [593, 787]]) s += O(x, y, 1.6, WT.fine);

    // ---------- 2: four floor stones ----------
    const flag = i => { const x = 96 + i * 172; return [[x + 14, 916], [x + 164, 916], [x + 150, 1008], [x, 1008]]; };
    s += dots(flag(0), 17) + hatch(flag(1), 60, 10) + hatch(flag(2), 60, 8) + hatch(flag(2), -30, 8);
    for (let i = 0; i < 4; i++) s += L(flag(i), WT.part, { close: true, soft: false });
    // the fourth is only begun
    s += k.dot(650, 946, 1.6, k.INK) + k.dot(664, 958, 1.6, k.INK) + k.dot(645, 968, 1.6, k.INK) + L([[668, 992], [690, 970]], WT.fine) + L([[678, 996], [700, 974]], WT.fine);

    const num = (x, y, n) => S(k.circ(x, y, 19), WT.small) + k.text(x, y + 9, String(n), { size: 26, anchor: "middle", font: "gear", weight: 700 });
    s += num(612, 214, 1) + num(72, 962, 2) + num(96, 330, 3);
    return s;
  }
};
