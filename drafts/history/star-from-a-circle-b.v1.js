// The Secret Shield: a great shield on the castle wall, full of faint compass circles. Darken lines to find its emblem.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Secret Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { earc, circ, smooth, ribbon, gearPts, starPts, dot, INK, PREV, TRACE, GUIDE, WT } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const P = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
    const CX = 425, CY = 530, R = 228, r = R / 3;

    // ---------- the stone wall ----------
    const stone = (x, y, w, h) => L([[x + 7, y], [x + w - 7, y], [x + w, y + 6], [x + w, y + h - 6], [x + w - 7, y + h], [x + 7, y + h], [x, y + h - 6], [x, y + 6]], WT.small, { c: PREV, close: true, soft: false }) + L([[x + 12, y + h - 9], [x + 24, y + h - 9]], WT.fine, { c: PREV }) + L([[x + w - 22, y + 9], [x + w - 12, y + 10]], WT.fine, { c: PREV });
    [[52, 340, 56, 36], [52, 382, 36, 36], [52, 512, 40, 36], [52, 554, 66, 36], [94, 596, 52, 36], [52, 746, 52, 36], [110, 746, 70, 36], [52, 788, 80, 36], [742, 330, 56, 36], [760, 372, 38, 36], [732, 470, 66, 36], [756, 512, 42, 36], [640, 812, 70, 36], [716, 812, 82, 36], [52, 246, 30, 36], [768, 246, 30, 36]].forEach(a => { s += stone(...a); });

    // ---------- two crossed lances behind ----------
    const lance = (d) => {
      const X = x => 425 + d * x, A = [X(-316), 258], B = [X(314), 868];
      const ux = (B[0] - A[0]) / Math.hypot(B[0] - A[0], B[1] - A[1]), uy = (B[1] - A[1]) / Math.hypot(B[0] - A[0], B[1] - A[1]);
      const len = Math.hypot(B[0] - A[0], B[1] - A[1]);
      const q = (t, n) => [A[0] + ux * t - uy * n, A[1] + uy * t + ux * n];
      let o = S([q(0, 7), q(len - 18, 7), q(len - 18, -7), q(0, -7)], WT.bold, H);
      o += S([q(-78, 0), q(-52, 14), q(-26, 19), q(-4, 9), q(-4, -9), q(-26, -19), q(-52, -14)], WT.bold) + L([q(-68, 0), q(-8, 0)], WT.small, H);
      o += S([q(-4, 11), q(12, 11), q(12, -11), q(-4, -11)], WT.part, H);
      [20, 28, 36].forEach(t => { o += L([q(t, 7), q(t + 4, -7)], WT.small, H); });
      o += S([q(len - 18, 10), q(len - 3, 10), q(len + 1, 0), q(len - 3, -10), q(len - 18, -10)], WT.part, H);
      return o;
    };
    s += lance(1) + lance(-1);
    // tassels under each spear head
    [[1, 118, 274], [-1, 732, 274]].forEach(([d, x, y]) => { s += S([[x - 7, y], [x + 7, y], [x + 15 - d * 4, y + 44], [x + 5 - d * 3, y + 36], [x - d * 3, y + 48], [x - 6 - d * 3, y + 36], [x - 15 - d * 4, y + 44]], WT.part, H) + S(circ(x, y, 8), WT.part) + L([[x - 3, y + 12], [x - 6, y + 34]], WT.fine) + L([[x + 3, y + 12], [x + 4, y + 34]], WT.fine); });

    // ---------- the nail and the strap it hangs from ----------
    s += L([[300, 232], [425, 198], [550, 232]], WT.bold, H) + L([[318, 236], [425, 208], [532, 236]], WT.small, H) + S(circ(425, 201, 9), WT.bold) + dot(425, 201, 3, INK);

    // ---------- somebody who knows the secret, hiding behind ----------
    // legs and boots
    [[672, -1], [720, 1]].forEach(([x, d]) => {
      s += S(ribbon([[x, 764], [x + d * 6, 806], [x + d * 4, 852]], [17, 12, 10]), WT.bold) + L([[x + d * 6 - 9, 803], [x + d * 6, 808], [x + d * 6 + 9, 804]], WT.small);
      s += S([[x + d * 4 - 13, 842], [x + d * 4 + 13, 842], [x + d * 4 + 14, 866], [x + d * 4 + 34, 874], [x + d * 4 + 38, 884], [x + d * 4 + 32, 889], [x + d * 4 - 13, 889], [x + d * 4 - 16, 874]], WT.bold) + L([[x + d * 4 - 16, 850], [x + d * 4, 855], [x + d * 4 + 16, 850]], WT.part) + L([[x + d * 4 - 14, 880], [x + d * 4 + 36, 880]], WT.fine);
    });
    // tunic and belt
    s += S([[660, 624], [724, 628], [752, 660], [750, 712], [766, 780], [736, 772], [712, 790], [684, 772], [652, 782], [660, 700]], WT.edge);
    s += L([[662, 722], [712, 730], [752, 720]], WT.bold) + L([[662, 736], [712, 744], [755, 735]], WT.small) + S([[716, 722], [734, 723], [733, 746], [715, 745]], WT.part, H) + L([[720, 752], [728, 774]], WT.small);
    // head: looking out, one finger to the lips
    s += S([[688, 560], [712, 540], [746, 542], [768, 564], [772, 596], [760, 622], [736, 636], [706, 628], [690, 604]], WT.bold);
    s += S([[678, 566], [692, 538], [720, 522], [752, 526], [776, 546], [782, 576], [788, 604], [772, 598], [764, 572], [748, 562], [738, 548], [722, 564], [704, 568]], WT.bold);
    s += L([[720, 532], [748, 540], [768, 558]], WT.fine) + L([[700, 546], [720, 538]], WT.fine);
    s += S(earc(769, 596, 8, 11, 0, 360), WT.part) + L(earc(769, 596, 3.5, 6, 100, 280), WT.fine);
    [[720, 586], [746, 586]].forEach(([x, y]) => { s += S(circ(x, y, 7.5), WT.small) + dot(x - 2.5, y + 1, 3.6, INK) + L([[x - 9, y - 13], [x + 1, y - 16], [x + 9, y - 13]], WT.part); });
    s += L([[733, 590], [728, 603], [735, 604]], WT.part) + L([[724, 615], [734, 613], [745, 616]], WT.part);
    [[749, 604], [755, 607], [751, 610]].forEach(([x, y]) => { s += dot(x, y, 1.2, INK); });
    // arm and shushing hand
    s += S(ribbon([[738, 646], [760, 672], [767, 702]], [14, 13, 12]), WT.bold);
    s += S(ribbon([[768, 704], [750, 690], [732, 656]], [12, 10, 8.5]), WT.bold) + L([[727, 667], [743, 659]], WT.part) + L([[761, 690], [772, 686]], WT.fine);
    s += S([[718, 652], [714, 634], [724, 628], [724, 604], [728, 600], [733, 603], [734, 628], [744, 632], [746, 646], [740, 656], [726, 658]], WT.part) + L([[726, 638], [743, 640]], WT.fine) + L([[726, 647], [743, 649]], WT.fine);

    // ---------- the shield ----------
    const half = [[425, 222], [565, 227], [708, 244], [710, 390], [702, 520], [674, 650], [612, 758], [522, 834], [425, 884]];
    const inner = [[425, 250], [560, 255], [681, 269], [682, 390], [675, 515], [648, 637], [592, 735], [510, 804], [425, 850]];
    const whole = h => h.concat(h.slice(1, -1).reverse().map(([x, y]) => [850 - x, y]));
    const outline = h => { const right = smooth(h.slice(2), 6); return [h[0], h[1]].concat(right, right.slice(0, -1).reverse().map(([x, y]) => [850 - x, y]), [[850 - h[1][0], h[1][1]]]); };
    s += S(outline(half), WT.edge, H) + L(outline(inner), WT.bold, { close: true, soft: false });
    // fingers curling round the edge from behind, and the thumbless rest of the hand hidden
    [[671, 664], [663, 682], [654, 700]].forEach(([x, y], i) => {
      const P2 = (u, v) => [x + u * 0.94 - v * 0.34, y + u * 0.34 + v * 0.94];
      s += S([P2(4, -9), P2(-14, -9), P2(-23, -7), P2(-27, 0), P2(-23, 7), P2(-14, 9), P2(4, 9), P2(7, 0)], WT.bold) + L([P2(-10, -5), P2(-9, 5)], WT.fine) + L([P2(-23, -4), P2(-19, 0), P2(-23, 4)], WT.fine);
    });
    // rivets round the rim
    const mid = whole(half.map((p, i) => [(p[0] + inner[i][0]) / 2, (p[1] + inner[i][1]) / 2]));
    let left = 24;
    for (let i = 0; i < mid.length; i++) {
      const a = mid[i], b = mid[(i + 1) % mid.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      let t = left;
      for (; t < l; t += 54) { const x = a[0] + (b[0] - a[0]) * t / l, y = a[1] + (b[1] - a[1]) * t / l; if (!(x > 595 && y > 650 && y < 725)) s += S(circ(x, y, 7, 24), WT.part) + L(earc(x, y, 4, 4, 180, 290), WT.fine); }
      left = t - l;
    }

    // ---------- corner ornaments: one gear made, one begun ----------
    const g = (x, y, o) => o ? L(gearPts(x, y, 23, 9), WT.small, { close: true, soft: false, c: TRACE, dash: "6 6" }) : S(gearPts(x, y, 23, 9), WT.part, H) + S(circ(x, y, 14), WT.small) + S(starPts(x, y, 10, 4), WT.small, H);
    s += g(214, 309) + g(636, 309, true);

    // ---------- the toothed ring round the secret ----------
    const teeth = [];
    for (let i = 0; i < 36; i++) [[0, R + 8], [1.5, R + 20], [5.5, R + 20], [7, R + 8]].forEach(([d, q]) => teeth.push(P(CX, CY, q, i * 10 + d)));
    s += S(teeth, WT.bold, H) + L(circ(CX, CY, R, 180), WT.part, { close: true });

    // ---------- the faint compass circles, the child's to darken ----------
    const at = (i, j) => [CX + (i + j / 2) * r * Math.sqrt(3) / 1, CY + j * r * 1.5];
    // lattice with one axis upright, so that petals point up, as on a compass rose
    const node = (i, j) => [CX + i * r * Math.sqrt(3) / 2, CY + (j + i / 2) * r];
    const faint = { c: GUIDE, soft: false };
    for (let i = -4; i <= 4; i++) for (let j = -5; j <= 5; j++) {
      const [x, y] = node(i, j);
      if (Math.hypot(x - CX, y - CY) > R + 1) continue;
      let run = [];
      for (let a = 0; a <= 363; a += 3) {
        const p = P(x, y, r, a);
        if (Math.hypot(p[0] - CX, p[1] - CY) <= R + 0.5) run.push(p);
        else { if (run.length > 1) s += L(run, WT.small, faint); run = []; }
      }
      if (run.length > 1) s += L(run, WT.small, faint);
    }

    // ---------- begun: a few petals found ----------
    const V = (n, q = r) => P(CX, CY, q, n * 60 - 90);
    const arc = (c, a, b) => { let a0 = Math.atan2(a[1] - c[1], a[0] - c[0]) * 180 / Math.PI, d = Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI - a0; d = ((d + 540) % 360) - 180; const o = []; for (let i = 0; i <= 16; i++) o.push(P(c[0], c[1], r, a0 + d * i / 16)); return o; };
    const petal = (a, b, w = WT.edge) => {
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, h = Math.sqrt(3) / 2, nx = -(b[1] - a[1]) * h, ny = (b[0] - a[0]) * h;
      return L(arc([mx + nx, my + ny], a, b), w, H) + L(arc([mx - nx, my - ny], a, b), w, H);
    };
    const C = [CX, CY];
    s += petal(C, V(0)) + petal(C, V(1)) + petal(C, V(2)) + petal(V(0), V(1)) + petal(V(1), V(2));
    // one petal filled with a pattern, as an idea
    const bx = V(0)[0];
    [-62, -51, -40, -29, -18].forEach(d => { const w = Math.sqrt(r * r - (d + r / 2) ** 2) - r * Math.sqrt(3) / 2; s += L([[bx - w, CY + d], [bx, CY + d + 7], [bx + w, CY + d]], WT.small, H); });
    

    // ---------- the floor, and three small emblems that came out of the same circles ----------
    s += L([[50, 890], [800, 890]], WT.bold, H);
    const badge = (x, n) => {
      const y = 960, q = 44, lim = 50, V = i => P(x, y, q, i * 60 - 90);
      let o = S(circ(x, y, 58), WT.bold) + L(circ(x, y, 52), WT.small, { close: true });
      for (let i = -1; i < 6; i++) {                       // the same seven circles, so every dark line lies on a faint one
        const c = i < 0 ? [x, y] : V(i);
        let run = [];
        for (let a = 0; a <= 363; a += 3) {
          const p = P(c[0], c[1], q, a);
          if (Math.hypot(p[0] - x, p[1] - y) <= lim) run.push(p);
          else { if (run.length > 1) o += L(run, WT.fine, { c: PREV, soft: false }); run = []; }
        }
        if (run.length > 1) o += L(run, WT.fine, { c: PREV, soft: false });
      }
      const bow = (c, a, b, w) => { let a0 = Math.atan2(a[1] - c[1], a[0] - c[0]) * 180 / Math.PI, d = Math.atan2(b[1] - c[1], b[0] - c[0]) * 180 / Math.PI - a0; d = ((d + 540) % 360) - 180; const p = []; for (let i = 0; i <= 16; i++) p.push(P(c[0], c[1], q, a0 + d * i / 16)); return L(p, w, H); };
      if (n === 0) for (let i = 0; i < 6; i++) o += bow(V(i + 5), [x, y], V(i), WT.bold) + bow(V(i + 1), [x, y], V(i), WT.bold);
      if (n === 1) o += L([V(0), V(2), V(4)], WT.bold, { close: true, soft: false }) + L([V(1), V(3), V(5)], WT.bold, { close: true, soft: false }) + S(circ(x, y, 8), WT.part);
      if (n === 2) {                                       // a butterfly: two wings a side, then a body and feelers
        const C = [x, y], petal = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, h = Math.sqrt(3) / 2, nx = -(b[1] - a[1]) * h, ny = (b[0] - a[0]) * h; return bow([mx + nx, my + ny], a, b, WT.bold) + bow([mx - nx, my - ny], a, b, WT.bold); };
        [[1, 2], [5, 4]].forEach(([i, j]) => { o += petal(C, V(i)) + petal(C, V(j)) + petal(V(i), V(j)); });
        o += S(earc(x, y + 3, 4.5, 24, 0, 360), WT.part) + S(circ(x, y - 25, 6), WT.part) + L([[x - 3, y - 30], [x - 8, y - 39], [x - 14, y - 41]], WT.small) + L([[x + 3, y - 30], [x + 8, y - 39], [x + 14, y - 41]], WT.small);
      }
      return o;
    };
    s += badge(215, 0) + badge(425, 1) + badge(635, 2);
    // a mouse with a shield of its own
    s += L(smooth([[62, 888], [56, 874], [66, 862], [80, 866]]), WT.part);
    s += S([[76, 889], [78, 866], [90, 850], [108, 846], [118, 858], [120, 889]], WT.part) + S(circ(92, 839, 10), WT.part) + L(circ(92, 839, 5), WT.fine) + S([[92, 850], [104, 840], [118, 844], [132, 856], [118, 862], [102, 862]], WT.part) + dot(113, 851, 2.4, INK) + dot(132, 856, 3, INK) + L([[125, 858], [140, 852]], WT.fine) + L([[125, 860], [141, 864]], WT.fine);
    s += S([[116, 866], [142, 866], [140, 879], [129, 888], [118, 879]], WT.part, H) + S(starPts(129, 875, 7, 3), WT.fine, H);
    return s;
  }
};
