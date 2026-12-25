// The Champion's Plume (finished draft). A champion's helmet with a plume of four great feathers:
// one finished, one half done, two only begun. A plucked sparrow knows where they came from.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Champion's Plume", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o);
    const far = (p, o = {}) => L(p, WT.fine, Object.assign({ c: PREV }, o));
    const hard = { soft: false };
    const circle = (x, y, r, w = WT.fine) => S(k.circ(x, y, r, 24), w);
    const rivet = (x, y, r = 3.5) => circle(x, y, r);
    const gear = (x, y, r, n, w = WT.part) => S(k.gearPts(x, y, r, n), w, hard) + circle(x, y, r * 0.62) + circle(x, y, r * 0.2, WT.small);

    // ---------- a feather: keys run from the quill to the tip ----------
    const feather = (keys, W, from = 0.1) => {
      const sp = k.smooth(keys, 24), len = [0];
      for (let i = 1; i < sp.length; i++) len.push(len[i - 1] + Math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1]));
      const T = len[len.length - 1];
      const at = t => {                                    // point and unit direction at share t of the length
        const d = Math.max(0, Math.min(1, t)) * T; let i = 1; while (i < sp.length - 1 && len[i] < d) i++;
        const a = sp[i - 1], b = sp[i], u = (d - len[i - 1]) / (len[i] - len[i - 1] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return { p: [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], d: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] };
      };
      const wid = t => t < from ? 0 : W * Math.pow(Math.min(1, (t - from) / 0.26), 0.65) * (t > 0.68 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.68) / 0.32, 2))) : 1);
      const side = (t, sg, f = 1) => { const q = at(t), w = wid(t) * f; return [q.p[0] - sg * q.d[1] * w, q.p[1] + sg * q.d[0] * w]; };
      const edge = (sg, t0, t1, notches = []) => {
        const o = [];
        for (let t = t0; t <= t1 + 1e-6; t += 0.04) {
          const n = notches.find(v => v >= t && v < t + 0.04);
          o.push(side(t, sg));
          if (n !== undefined) o.push(side(n + 0.035, sg, 1.02), side(n - 0.01, sg, 0.42), side(n + 0.065, sg, 0.96)), t += 0.04;
        }
        o.push(side(t1, sg));
        return o;
      };
      const barb = (t, sg, f = 0.93) => {
        const a = at(t).p, e = side(Math.min(0.995, t + 0.085), sg, f), m = side(t + 0.055, sg, f * 0.55);
        return F([a, m, e]);
      };
      const shaft = () => S(k.ribbon(keys, keys.map((_, i) => 6.5 - 5.5 * i / (keys.length - 1))), WT.bold);
      return { at, side, edge, barb, shaft };
    };

    // ---------- far away: the tournament field ----------
    const tent = (x, y, w, h) => {
      let o = far([[x - w / 2, y], [x - w / 2 + 6, y - h * 0.55], [x, y - h], [x + w / 2 - 6, y - h * 0.55], [x + w / 2, y]], hard);
      o += far([[x - w / 2 - 4, y - h * 0.55], [x + w / 2 + 4, y - h * 0.55]], hard);
      for (let i = 0; i < 5; i++) { const a = x - w / 2 + 6 + i * (w - 12) / 5; o += far(k.earc(a + (w - 12) / 10, y - h * 0.55, (w - 12) / 10, 7, 0, 180)); }
      for (const q of [-0.22, 0.2]) o += far([[x, y - h], [x + w * q, y - h * 0.55], [x + w * q * 1.3, y]], hard);
      o += far([[x, y - h], [x, y - h - 30]], hard) + far([[x, y - h - 30], [x + 26, y - h - 25], [x + 14, y - h - 20], [x + 28, y - h - 14], [x, y - h - 16]], hard);
      return o;
    };
    s += tent(112, 966, 110, 100) + tent(208, 966, 76, 72) + tent(690, 966, 84, 92);

    // ---------- how one feather grows: 1, 2, 3 ----------
    // the board stands on its own post
    s += S([[132, 830], [156, 830], [156, 970], [132, 970]], WT.bold, hard) + F([[139, 846], [140, 930]], hard) + F([[149, 870], [148, 958]], hard);
    s += L([[132, 884], [96, 834]], WT.bold, hard) + L([[156, 884], [192, 834]], WT.bold, hard);
    s += S([[56, 590], [232, 586], [236, 838], [52, 834]], WT.part, hard);
    s += F([[64, 599], [224, 595], [227, 828], [61, 825]], Object.assign({ close: true }, hard));
    s += circle(144, 594, 6, WT.part) + k.dot(144, 594, 2, INK);
    [86, 143, 202].forEach((x, i) => {
      const fe = feather([[x - 3, 790], [x - 6, 740], [x, 690], [x + 6, 645], [x + 2, 615]], 24);
      if (i === 1) s += S([...fe.edge(1, 0.12, 1), ...fe.edge(-1, 0.12, 1).reverse()], WT.part);
      if (i === 2) {
        s += S([...fe.edge(1, 0.12, 1, [0.6]), ...fe.edge(-1, 0.12, 1, [0.4]).reverse()], WT.part);
        for (let t = 0.16; t < 0.92; t += 0.07) s += fe.barb(t, 1, 0.9) + fe.barb(t + 0.02, -1, 0.9);
      }
      s += fe.shaft();
      s += k.text(x - 2, 820, String(i + 1), { size: 24, anchor: "middle", font: "gear", weight: 700 });
    });

    // ---------- the plume ----------
    // the child's feathers: the same shape each time, with less drawn: half, a start, only the quill
    const guide = pts => k.dotted(k.smooth(pts, 6), 11, 1.9);
    // 4: a bare quill
    const d = feather([[453, 545], [520, 473], [600, 434], [682, 428], [738, 456], [768, 508]], 56);
    s += d.shaft();

    // 3: the start of both edges, then dots to follow to the tip
    const c = feather([[448, 541], [462, 432], [506, 340], [576, 277], [660, 251], [742, 268]], 48, 0.2);
    for (const sg of [1, -1]) s += L(c.edge(sg, 0.2, 0.44), WT.edge) + guide(c.edge(sg, 0.48, 1));
    for (const t of [0.23, 0.27, 0.31, 0.35]) s += c.barb(t, 1) + c.barb(t, -1);
    s += c.shaft();
    // 2: one whole side done, the other side dotted
    const b = feather([[443, 542], [420, 424], [368, 324], [292, 262], [208, 248], [130, 272]], 52, 0.2);
    s += guide(b.edge(1, 0.2, 1));
    s += S([...b.edge(-1, 0.2, 1, [0.44, 0.7]), b.at(1).p, b.at(0.8).p, b.at(0.6).p, b.at(0.4).p, b.at(0.2).p], WT.edge);
    for (let t = 0.23; t < 0.9; t += 0.032) s += b.barb(t, -1);
    s += b.shaft();
    // 1: finished
    const a = feather([[438, 545], [378, 488], [296, 460], [200, 458], [128, 484], [86, 536]], 55, 0.16);
    s += S([...a.edge(1, 0.16, 1, [0.34, 0.7]), ...a.edge(-1, 0.16, 1, [0.52, 0.8]).reverse()], WT.edge);
    for (let t = 0.19; t < 0.885; t += 0.028) s += a.barb(t, 1) + a.barb(t + 0.012, -1);
    s += a.shaft();
    // ---------- the neck: mail ----------
    const inside = (x, y, p) => p.reduce((c, a, i) => { const b = p[(i + 1) % p.length]; return (a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0]) ? !c : c; }, false);
    const mail = [[362, 800], [356, 860], [342, 912], [368, 945], [460, 955], [560, 940], [625, 912], [596, 862], [578, 812], [470, 800]];
    s += S(mail, WT.bold);
    for (let r = 0; r < 12; r++) {
      const y = 836 + r * 10, x0 = r < 5 ? 364 - r * 8 : 332, x1 = r < 5 ? 582 + r * 8 : 606;
      for (let x = x0 + (r % 2) * 6; x < x1 - 6; x += 12) if (inside(x, y + 6, mail) && inside(x + 10, y + 6, mail)) s += F(k.earc(x + 5, y, 5.5, 6.5, 10, 170));
    }

    // ---------- far shoulder ----------
    s += S([[352, 852], [300, 858], [252, 884], [226, 930], [222, 975], [300, 978], [360, 940], [390, 880]], WT.edge);
    s += L([[240, 922], [290, 906], [345, 912], [372, 924]]) + L([[226, 955], [285, 940], [340, 945], [356, 950]]);
    for (const [x, y] of [[268, 892], [318, 874], [255, 935], [305, 928], [245, 966]]) s += rivet(x, y);

    // ---------- breastplate ----------
    s += S([[350, 920], [420, 905], [500, 912], [578, 902], [590, 945], [575, 1000], [365, 1000], [345, 955]], WT.edge);
    s += L([[362, 932], [425, 918], [500, 926], [574, 916]], WT.small) + L([[470, 926], [478, 960]], WT.small);
    for (const x of [372, 402, 540, 566]) s += rivet(x, x < 450 ? 942 : 936);

    s += S(k.gearPts(515, 944, 18, 9), WT.part, hard) + circle(515, 944, 12) + L(k.heartPts(515, 944, 8), WT.small);

    // ---------- the near shoulder ----------
    s += S([[540, 876], [588, 860], [640, 868], [682, 898], [700, 945], [700, 985], [640, 975], [575, 985], [548, 935]], WT.edge);
    s += L([[552, 918], [600, 905], [650, 912], [693, 928]]) + L([[564, 955], [610, 940], [660, 945], [700, 965]]);
    for (const [x, y] of [[570, 890], [615, 882], [660, 895], [580, 935], [630, 924], [680, 940]]) s += rivet(x, y);

    // ---------- the champion's face ----------
    s += S([[450, 690], [575, 690], [592, 712], [590, 722], [610, 738], [630, 752], [632, 764], [618, 771], [598, 768], [595, 784], [590, 806], [598, 822], [580, 842], [540, 846], [470, 830], [440, 760]], WT.bold);
    // eye looking up at the plume, brow, nose wing
    s += S([[548, 737], [560, 726], [576, 728], [583, 738], [570, 744], [556, 743]], WT.small);
    s += k.dot(572, 733, 5, INK) + k.dot(574, 731, 1.5, "#fff");
    s += S([[534, 727], [548, 715], [566, 712], [592, 718], [580, 721], [588, 725], [570, 722], [560, 726], [554, 722], [546, 729]], WT.small);
    s += F([[598, 754], [606, 748], [614, 756]]) + F([[546, 750], [560, 754], [572, 751]]);
    // beard stubble under the lip, and the great moustache
    s += L([[570, 800], [588, 802]], WT.part) + F([[574, 812], [586, 814]]);
    for (const [x, y] of [[545, 822], [556, 832], [568, 826], [552, 812], [576, 834], [535, 834]]) s += F([[x, y], [x + 2, y + 6]]);
    s += S([[598, 768], [616, 771], [634, 780], [650, 783], [662, 776], [665, 766], [657, 762], [660, 755], [672, 754], [682, 763], [683, 778], [672, 794], [656, 801], [636, 801], [614, 795], [592, 790], [574, 798], [554, 804], [532, 803], [514, 794], [505, 782], [504, 772], [513, 766], [523, 770], [524, 778], [532, 784], [546, 785], [562, 778], [580, 769]], WT.bold);
    s += F([[590, 776], [620, 786], [650, 792]]) + F([[580, 778], [552, 794], [526, 792]]) + F([[615, 779], [640, 792], [668, 784]]);

    // ---------- the helmet ----------
    s += S([[344, 752], [332, 690], [346, 632], [386, 588], [446, 565], [508, 572], [558, 603], [588, 650], [598, 705], [520, 704], [506, 716], [500, 770], [512, 815], [486, 842], [420, 848], [368, 838], [352, 800]], WT.edge);
    s += S([[342, 728], [428, 700], [515, 688], [598, 691], [600, 712], [515, 711], [430, 727], [349, 752]], WT.bold);   // brow band
    for (const [x, y] of [[362, 735], [396, 721], [432, 712], [528, 700], [558, 701], [586, 702]]) s += rivet(x, y, 4);
    s += L([[446, 567], [420, 590], [395, 640], [385, 715]], WT.part) + L([[462, 568], [440, 592], [418, 640], [410, 708]], WT.part);   // the ridge
    for (let i = 0; i < 9; i++) s += F([[342 + i * 2, 688 - i * 9], [362 + i * 3.4, 694 - i * 10]]);      // shade on the back of the dome
    // cheek plate with breathing holes and a strap
    s += L([[490, 724], [484, 772], [494, 812], [478, 828], [420, 832], [374, 822], [362, 780], [358, 756]], WT.small);
    for (const [x, y] of [[420, 786], [438, 786], [456, 786], [429, 801], [447, 801], [465, 801]]) s += circle(x, y, 4);
    for (const [x, y] of [[376, 764], [372, 812], [472, 740], [476, 816], [420, 822]]) s += rivet(x, y);
    // the gorget under the chin
    s += S([[462, 836], [520, 848], [575, 842], [608, 824], [606, 858], [578, 878], [520, 884], [462, 872]], WT.edge);
    s += F([[470, 862], [522, 872], [576, 866], [600, 848]]);
    for (const x of [482, 520, 558]) s += rivet(x, 858 + (x === 520 ? 3 : 0));

    // the visor, pushed up on its gear
    s += S([[452, 686], [492, 650], [556, 626], [630, 618], [704, 606], [720, 614], [690, 636], [650, 662], [600, 682], [530, 696], [482, 716]], WT.edge);
    s += L([[500, 682], [570, 654], [640, 640], [710, 612]], WT.part);
    s += S([[540, 678], [598, 662], [650, 646], [646, 654], [598, 672], [542, 686]], WT.part);        // eye slit
    for (const [x, y] of [[588, 637], [612, 633], [636, 629], [660, 624]]) s += circle(x, y, 3.5);
    s += gear(466, 701, 24, 11);

    // the plume holder, a brass cup
    s += S([[424, 574], [430, 538], [466, 537], [474, 576], [449, 570]], WT.edge, hard);
    s += S([[424, 540], [424, 530], [472, 529], [472, 540]], WT.part, hard);
    s += S([[416, 580], [430, 568], [468, 568], [484, 582], [450, 577]], WT.part);
    s += F([[432, 550], [468, 549]], hard) + F([[431, 557], [469, 556]], hard);

    // ---------- the barrier rail ----------
    const plank = (y0, y1) => S([[50, y0], [800, y0], [800, y1], [50, y1]], WT.edge, hard);
    s += plank(966, 1020);
    s += F([[50, 993], [800, 993]], hard);
    for (const [x, y] of [[104, 980], [250, 1008], [420, 979], [610, 1006], [725, 981]]) s += F(k.earc(x, y, 9, 4, 0, 360), { close: true }) + F([[x - 46, y + 4], [x - 22, y + 1], [x - 10, y - 6], [x + 14, y - 7], [x + 28, y], [x + 60, y - 3]]);
    for (const x of [150, 330, 520, 680]) s += F([[x, 1012], [x + 40, 1010], [x + 75, 1014]]) + F([[x + 20, 973], [x + 62, 975]]);
    for (const x of [62, 340, 500]) s += rivet(x, 978, 4) + rivet(x, 1008, 4);
    // the post with the sparrow's perch
    s += S([[728, 1020], [728, 918], [776, 918], [776, 1020]], WT.edge, hard);
    s += S([[720, 918], [720, 904], [784, 904], [784, 918]], WT.edge, hard);
    s += F([[740, 926], [742, 990]], hard) + F([[762, 940], [760, 1012]], hard) + rivet(752, 978, 5);

    // ---------- the sparrow: two tail feathers short, and cross about it ----------
    s += L([[742, 888], [738, 903]], WT.bold, hard) + L([[762, 888], [764, 903]], WT.bold, hard);
    for (const x of [738, 764]) s += L([[x - 9, 904], [x, 901], [x + 8, 904]], WT.part, hard) + L([[x, 901], [x - 2, 908]], WT.part, hard);
    s += S([[722, 846], [734, 830], [752, 826], [768, 834], [774, 850], [778, 860], [788, 866], [782, 876], [772, 886], [752, 893], [732, 886], [722, 868]], WT.edge);
    for (const q of [[[772, 862], [785, 853], [784, 858], [790, 857], [787, 862], [792, 865], [777, 870]], [[776, 871], [789, 871], [786, 874], [792, 877], [786, 878], [788, 882], [774, 879]]]) s += S(q, WT.part, hard);   // two snapped stubs
    s += S([[772, 884], [784, 892], [794, 890], [799, 896], [790, 899], [778, 896], [766, 891]], WT.part) + F([[768, 888], [782, 895], [794, 894]]);   // the one tail feather left
    s += S([[742, 860], [758, 854], [772, 862], [776, 874], [766, 872], [764, 880], [756, 874], [750, 878], [742, 870]], WT.part);    // wing
    s += S([[724, 842], [700, 838], [724, 854]], WT.part, hard) + F([[700, 838], [723, 848]], hard);      // open beak, facing left
    s += circle(737, 843, 7, WT.small) + k.dot(735, 842, 3.5, INK) + L([[726, 831], [746, 838]], WT.bold, hard);
    s += F([[750, 828], [754, 816], [758, 830]]) + F([[758, 829], [768, 820], [766, 833]]);
    s += F([[730, 866], [736, 870]]) + F([[732, 875], [740, 879]]);
    // a loose tuft drifting down to the barrier
    const t = feather([[756, 738], [746, 762], [728, 780], [702, 790]], 15);
    s += S([...t.edge(1, 0.12, 1, [0.55]), ...t.edge(-1, 0.12, 1).reverse()], WT.part);
    for (let u = 0.18; u < 0.88; u += 0.1) s += t.barb(u, 1, 0.88) + t.barb(u + 0.03, -1, 0.88);
    s += L([[756, 738], [746, 762], [728, 780], [702, 790]], WT.small);
    s += far([[772, 752], [774, 772], [766, 790]]) + far([[762, 800], [752, 812], [738, 816]]);
    return s;
  }
};
