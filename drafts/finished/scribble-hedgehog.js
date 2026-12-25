// Scribble Hedgehog. A small knight whose back bristles with spikes: the rear half is done, the front waits.
module.exports = {
  rc: { cat: "K", type: 100, level: 1, title: "Scribble Hedgehog", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    // one spike, pointing away from (cx, cy)
    const spike = (x, y, cx, cy, len = 46, w = 9, wt = WT.small) => { const a = Math.atan2(y - cy, x - cx), c = Math.cos(a), n = Math.sin(a); return L([[x + n * w, y - c * w], [x + c * len, y + n * len], [x - n * w, y + c * w]], wt, H); };

    // ---------- castle on the hill, pennants ----------
    const far = { soft: false, c: k.PREV };
    s += L([[50, 420], [90, 420], [90, 330], [104, 330], [104, 346], [118, 346], [118, 330], [134, 330], [134, 420], [196, 420], [196, 300], [210, 300], [210, 316], [224, 316], [224, 300], [240, 300], [240, 316], [254, 316], [254, 300], [268, 300], [268, 420], [320, 440]], WT.part, far);
    s += L([[232, 300], [232, 250], [268, 260], [232, 272]], WT.part, far) + L([[214, 420], [214, 390], [232, 376], [250, 390], [250, 420]], WT.part, far);
    const puff = (x, y) => S([...k.earc(x - 30, y, 24, 20, 90, 290, 10), ...k.earc(x + 4, y - 14, 28, 26, 200, 340, 10), ...k.earc(x + 34, y, 22, 20, 280, 450, 10)], WT.part);
    s += puff(450, 240) + puff(620, 330);
    s += L([[50, 920], [220, 908], [420, 924], [640, 912], [800, 920]], WT.bold);
    [60, 130, 500, 540, 760].forEach(x => { s += L([[x, 946], [x + 6, 926], [x + 10, 944], [x + 17, 922], [x + 22, 946]], WT.small, H); });

    // ---------- the lance: a long needle with a flag (behind him) ----------
    s += S([[718, 856], [724, 300], [731, 232], [737, 300], [732, 856]], WT.bold, H) + S(k.earc(728, 300, 3, 14, 0, 360), WT.small);
    s += S([[724, 340], [660, 352], [680, 372], [656, 394], [722, 390]], WT.bold, H) + S(k.heartPts(700, 368, 10), WT.part);

    // ---------- the back: a big dome ----------
    const cx = 350, cy = 750;
    const dome = k.earc(cx, cy, 250, 290, 180, 360, 40).concat([[590, 800], [520, 838], [350, 852], [180, 838], [110, 806]]);
    // the fringe around the edge: done to the top, a few starts beyond
    for (let a = 180; a <= 282; a += 6.8) { const r = a * Math.PI / 180; s += spike(cx + 248 * Math.cos(r), cy + 288 * Math.sin(r), cx, cy, 52, 12, WT.part); }
    s += S(dome, WT.edge);
    for (let q = 0.86, row = 0; q > 0.2; q -= 0.165, row++) {
      const step = 9.5 / q;
      for (let a = 182 + (row % 2) * step / 2; a < 358; a += step) {
        const r = a * Math.PI / 180, x = cx + 250 * q * Math.cos(r), y = cy + 290 * q * Math.sin(r) + 30 * (1 - q);
        if (x < 340) s += spike(x, y, cx, cy + 40, 46, 9);
      }
    }
    for (let y = 770; y < 830; y += 40) for (let x = 130 + (y % 80 ? 20 : 0); x < 320; x += 46) if (inside([x - 40, y], dome)) s += spike(x, y, cx, cy + 40, 36, 8);
    // three starts on the empty side
    s += spike(372, 540, cx, cy + 40) + spike(408, 552, cx, cy + 40) + spike(380, 606, cx, cy + 40);

    // ---------- legs in armoured boots ----------
    [[240, 0], [480, 1]].forEach(([x]) => {
      s += S([[x - 28, 830], [x + 28, 830], [x + 26, 884], [x - 26, 884]], WT.bold);
      s += S([[x - 32, 870], [x + 26, 870], [x + 34, 890], [x + 62, 900], [x + 66, 920], [x - 34, 920]], WT.edge) + L([[x - 30, 886], [x + 30, 886]], WT.part) + L([[x + 36, 896], [x + 30, 920]], WT.part) + k.dot(x - 18, 878, 3, k.INK) + k.dot(x + 14, 878, 3, k.INK);
    });

    // ---------- head ----------
    const face = [[470, 590], [540, 572], [600, 590], [640, 640], [690, 682], [752, 700], [742, 736], [680, 752], [636, 800], [560, 826], [490, 806], [456, 720]];
    s += S(face, WT.edge);
    s += S(k.circ(752, 712, 20), WT.bold) + k.dot(752, 712, 14, k.INK) + k.dot(747, 706, 5, "#fff");
    s += S(k.earc(586, 672, 24, 27, 0, 360), WT.part) + k.dot(592, 676, 15, k.INK) + k.dot(586, 669, 6, "#fff") + L([[566, 642], [590, 634], [612, 646]], WT.bold);
    s += L([[646, 746], [678, 738], [702, 722]], WT.part) + L([[696, 718], [708, 728]], WT.small) + S(k.earc(546, 720, 17, 10, 0, 360), WT.fine);
    s += L([[690, 706], [712, 690]], WT.fine) + L([[678, 700], [692, 678]], WT.fine);
    // helmet with a plume and a gear
    s += S(k.ribbon([[540, 520], [508, 472], [460, 462], [420, 488]], [8, 20, 18, 3]), WT.bold) + L([[532, 508], [502, 480], [462, 476], [436, 488]], WT.small);
    s += S([[458, 624], [464, 562], [494, 526], [540, 512], [588, 526], [622, 564], [632, 622]], WT.edge);
    s += S([[446, 610], [500, 602], [560, 600], [644, 608], [642, 632], [560, 624], [500, 626], [448, 636]], WT.bold) + [470, 520, 576, 624].map(x => k.circ(x, 617, 4)).map(p => S(p, WT.small)).join("");
    s += S(k.gearPts(540, 560, 20, 10), WT.part, H) + S(k.circ(540, 560, 8), WT.small) + L([[540, 514], [540, 532]], WT.part);
    // ear
    s += S([[464, 640], [446, 662], [450, 692], [474, 700], [486, 670]], WT.bold) + L([[468, 654], [460, 672], [466, 688]], WT.small);

    // ---------- arm, shield, hand on the lance ----------
    s += S(k.ribbon([[530, 800], [630, 836], [718, 800]], [25, 20, 15]), WT.edge);
    s += S([[702, 774], [726, 760], [750, 772], [752, 804], [730, 818], [706, 808]], WT.edge) + L([[714, 782], [746, 782]], WT.part) + L([[714, 796], [746, 796]], WT.part);
    s += S([[362, 736], [426, 720], [490, 736], [484, 810], [458, 860], [426, 886], [394, 860], [368, 810]], WT.edge) + L([[374, 746], [426, 734], [478, 746], [472, 806], [450, 848], [426, 868], [402, 848], [380, 806], [374, 746]], WT.part);
    s += S(k.gearPts(426, 794, 30, 10), WT.bold, H) + S(k.circ(426, 794, 19), WT.small) + S(k.heartPts(426, 794, 12), WT.part);

    // ---------- the squire, only just begun; his apple ----------
    const bx = 150, by = 974;
    s += S([...k.earc(bx, by, 66, 62, 180, 310, 20), [bx + 56, by - 26], [bx + 90, by - 4], [bx + 66, by + 12], [bx + 30, by + 18], [bx - 56, by + 16]], WT.edge);
    k.earc(bx, by, 60, 56, 186, 240, 3).forEach(([x, y]) => { s += spike(x, y, bx, by, 24, 6); });
    s += k.dot(bx + 46, by - 18, 6, k.INK) + k.dot(bx + 90, by - 4, 7, k.INK) + L([[bx + 58, by + 2], [bx + 72, by]], WT.small);
    s += L([[bx - 30, by + 17], [bx - 30, by + 30], [bx - 16, by + 30]], WT.bold) + L([[bx + 26, by + 18], [bx + 26, by + 30], [bx + 40, by + 30]], WT.bold);
    s += S([[660, 962], [682, 944], [702, 956], [722, 944], [744, 964], [736, 996], [716, 1012], [702, 1006], [688, 1012], [668, 996]], WT.bold) + L([[702, 956], [706, 930]], WT.part) + S([[706, 938], [724, 924], [740, 930], [724, 942]], WT.small);
    return s;
  }
};
