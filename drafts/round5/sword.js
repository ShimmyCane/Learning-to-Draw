// The Story Sword (LD-K12, type 12). Fewer, much bigger pictures; the blade tells a story and the smith stopped halfway.
// Rule: four pictures up the blade, and the child draws the rest, up to the point.
//
// Layout (page 850 x 1100):
//   blade: half width 170 (x 255 to 595) from y 870 to y 430; the point curves in from both sides, sharp
//          at (425,193). Border the same shape, half width 157, tip y 213, 12 inside the edge.
//   bands: two lines across the blade, edge to edge of the border, at y 690 and y 510.
//   A (y 705-862): the champion (x 340, 135 tall) and a rocky cave mouth cut by the border on the right
//   B (y 525-680): one dragon eye 270 wide, scales all round, the champion in the iris
//   C (y 350-500): a ground line and the lantern lying on its side, 80 long, turned 80 degrees
//   D (y 200-340): the point, empty
//   guard y 870-915: one bar, each end a clean spiral of one and a half turns (radius 34 to 8); heart gear r 34
//   grip: 80 wide from y 915 to the page bottom, crossing bands; no pommel, no tassel
const mirrorX = pts => pts.map(([x, y]) => [850 - x, y]);
// one side of the point: upright where it leaves the blade, steep enough at the tip to stay sharp
const point = (half, tip) => Array.from({ length: 12 }, (_, i) => { const t = i / 11; return [425 + half * (1 - Math.pow(t, 1.8)), 430 - (430 - tip) * t]; });
const BLADE_R = point(170, 193), BORDER_R = point(157, 212);
// the closed blade outline: bottom left, up the left side, round the point, down the right side
function bladeOutline() {
  return [[255, 870]].concat(mirrorX(BLADE_R), BLADE_R.slice(0, -1).reverse(), [[595, 870]]);
}
// the border, an open path from the bottom left, up, round the tip, down to the bottom right
function borderPath() {
  return [[268, 860]].concat(mirrorX(BORDER_R), BORDER_R.slice(0, -1).reverse(), [[582, 860]]);
}
// a band across the blade, edge to edge inside the border: an arched upper line and a fine lower line
function band(k, yb) {
  const pts = dy => { const o = []; for (let i = 0; i <= 20; i++) { const x = 268 + i * 314 / 20; o.push([x, yb + dy + 10 * (1 - Math.pow((x - 425) / 157, 2))]); } return o; };
  return k.line(pts(0), { w: k.WT.part, soft: false }) + k.line(pts(8), { w: k.WT.fine, soft: false });
}
// the guard arm: a bar from the heart gear to a clean spiral of one and a half turns, radius 34 shrinking to 8
function guardSpine() {
  const C = [120, 930], arm = [[425, 892], [330, 892], [230, 894], [120, 896]];   // the arm ends where the spiral starts, so no overlap
  const spiral = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36, phi = -Math.PI / 2 - 3 * Math.PI * t, r = 34 - 26 * t;
    spiral.push([C[0] + r * Math.cos(phi), C[1] + r * Math.sin(phi)]);
  }
  return arm.concat(spiral.slice(1));
}
// the champion, seen from behind the side and facing right: local units, y up from the feet, about 147 tall
function champion(k, fx, fy, s) {
  const { WT } = k;
  const P = (x, y) => [fx + s * x, fy - s * y];
  const Q = pts => pts.map(([x, y]) => P(x, y));
  const Pp = WT.part, Ps = WT.small, Pf = WT.fine;
  let o = "";
  o += k.solid(Q(k.smooth([[-4, 106], [-20, 100], [-34, 80], [-40, 54], [-34, 32], [-26, 46], [-18, 36], [-10, 66], [-4, 84]], 6)), { w: Pp });   // a cape that flows back
  o += k.solid(Q(k.earc(-18, 94, 15, 22, 0, 360, 28)), { w: Pp });
  o += k.line(Q(k.earc(-18, 94, 8, 13, 0, 360, 20)), { w: Pf });
  o += k.line(Q([[-27, 114], [-14, 70]]), { w: Ps }) + k.line(Q([[-8, 114], [-15, 70]]), { w: Ps });
  // back leg, rounder boot
  o += k.solid(Q(k.ribbon([[-2, 62], [-7, 40], [-10, 18]], [8, 6.5, 5.5])), { w: Pp });
  o += k.solid(Q([[-16, 20], [-2, 20], [6, 10], [7, 4], [4, 0], [-16, 0]]), { w: Pp });
  // tunic
  o += k.solid(Q([[-14, 70], [12, 70], [15, 42], [19, 36], [-17, 36], [-12, 44]]), { w: Pp });
  // front leg, rounder boot
  o += k.solid(Q(k.ribbon([[3, 62], [8, 40], [7, 18]], [9, 7, 6])), { w: Pp });
  o += k.solid(Q([[2, 20], [13, 20], [22, 10], [24, 4], [20, 0], [2, 0]]), { w: Pp });
  o += k.line(Q([[-13, 69], [13, 69]]), { w: Ps });
  // round shoulder, then torso
  o += k.solid(Q(k.circ(-1, 96, 13)), { w: Pp });
  o += k.solid(Q(k.ribbon([[-3, 104], [2, 88], [1, 72]], [13, 12, 11])), { w: Pp });
  // bigger head: a round head, a 30-wide helmet dome on top, a feather curving back from inside the helmet
  o += k.solid(Q(k.circ(2, 116, 14)), { w: Pp });
  o += k.solid(Q(k.earc(2, 118, 15, 13, 0, 180, 16)), { w: Ps });
  o += k.solid(Q(k.ribbon([[0, 124], [-6, 138], [-14, 144], [-22, 139]], [4, 6, 5, 2])), { w: Ps });
  // thicker near arm, the hand
  o += k.solid(Q(k.ribbon([[4, 98], [14, 86], [26, 89]], [8, 7, 6])), { w: Pp });
  o += k.solid(Q(k.circ(28, 89, 5)), { w: Ps });
  for (const y of [86, 89, 92]) o += k.line(Q([[31, y], [36, y + 1]]), { w: Pf });   // fingers curled round the ring
  // the lantern hanging from the hand: ring, cage with four bars, cap, flame, rays
  o += k.line(Q(k.circ(28, 84, 3)), { w: Pf });
  o += k.solid(Q([[24, 64], [34, 64], [34, 76], [24, 76]]), { w: Ps });
  for (const x of [26.5, 29, 31.5]) o += k.line(Q([[x, 64], [x, 76]]), { w: Pf });
  o += k.solid(Q([[23, 76], [35, 76], [31, 80], [27, 80]]), { w: Ps });
  o += k.solid(Q([[29, 66], [31, 70], [29, 74], [27, 70]]), { w: Pf });
  for (const a of [-50, -20, 10, 40]) {
    const r = k.deg(a);
    o += k.line([P(29 + 18 * Math.cos(r), 70 + 18 * Math.sin(r)), P(29 + 27 * Math.cos(r), 70 + 27 * Math.sin(r))], { w: Pf });
  }
  return o;
}
// picture A's cave: a rocky mouth, one uneven arch, hatched dark, two eyes 26 wide, six lumpy boulders; cut at x 578
function cave(k) {
  const { WT } = k, cx = 530, cy = 862, rx = 58, ry = 118, cut = x => Math.min(x, 578);
  let o = "";
  const arch = [];
  for (let i = 0; i <= 24; i++) {
    const th = Math.PI + Math.PI * i / 24, f = 1 + 0.07 * Math.sin(5 * th) + 0.04 * Math.sin(9 * th + 1);
    arch.push([cut(cx + rx * f * Math.cos(th)), cy + ry * f * Math.sin(th)]);
  }
  o += k.solid(arch.concat([[cut(cx + rx), cy]]), { w: WT.part });
  for (let x = 484; x <= 574; x += 6) {
    const h = Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / rx, 2)));
    if (h > 0.05) o += k.line([[cut(x), cy - 6], [cut(x + 5), cy - ry * h * 0.92 + 12]], { w: WT.fine, soft: false });
  }
  for (const [ex, ey] of [[526, 798], [554, 794]]) {
    o += k.solid(k.smooth([[ex - 13, ey], [ex, ey - 6], [ex + 13, ey], [ex, ey + 6], [ex - 13, ey]], 6), { w: WT.small, soft: false });
    o += k.dot(ex, ey, 3.5, k.INK) + k.line([[ex + 4, ey - 4], [ex + 6, ey - 6]], { w: WT.fine, soft: false });
  }
  // six boulders of different sizes, lumpy and flattened, overlapping
  const boulders = [[478, 850, 24, 15, 1], [486, 800, 17, 13, 2], [506, 752, 17, 12, 3], [544, 734, 16, 11, 4], [578, 762, 15, 13, 5], [568, 820, 14, 10, 6]];
  for (const [bx, by, rxb, ryb, sd] of boulders) {
    const pts = [];
    for (let i = 0; i < 16; i++) {
      const th = 2 * Math.PI * i / 16, f = 1 + 0.1 * Math.sin(3 * th + sd) + 0.05 * Math.sin(5 * th + 2 * sd);
      pts.push([cut(bx + rxb * f * Math.cos(th)), by + ryb * f * Math.sin(th)]);
    }
    o += k.solid(pts, { w: WT.part });
  }
  // the ground under the boulders, moss on two of them, and a fish skeleton on the path outside
  o += k.line([[440, 868], [500, 867], [578, 868]], { w: WT.fine, soft: false });
  for (const [mx, my] of [[500, 744], [536, 724]]) o += k.line(k.earc(mx, my, 6, 3, 180, 360, 6), { w: WT.fine });
  o += k.line([[382, 838], [424, 838]], { w: WT.fine, soft: false });
  for (const x of [390, 402, 414]) o += k.line([[x, 838], [x + 4, 830]], { w: WT.fine, soft: false }) + k.line([[x, 838], [x + 4, 846]], { w: WT.fine, soft: false });
  o += k.line([[382, 838], [370, 826]], { w: WT.small, soft: false }) + k.line([[382, 838], [370, 850]], { w: WT.small, soft: false });   // forked tail
  o += k.solid(k.smooth([[424, 838], [432, 830], [442, 838], [432, 846]], 4), { w: WT.small });   // a fish head
  return o;
}
// the lantern lying on its side: upright in local units, turned 80 degrees; its flame still burns upwards
function lantern(k) {
  const { WT } = k, a = k.deg(80), c = Math.cos(a), n = Math.sin(a);
  const T = pts => pts.map(([x, y]) => [420 + x * c - y * n, 462 + x * n + y * c]);
  let o = k.line(T(k.circ(0, -50, 10)), { w: WT.small, close: true });
  o += k.solid(T([[-6, -42], [6, -42], [20, -26], [-20, -26]]), { w: WT.part, soft: false });
  o += k.solid(T([[-14, -26], [-20, -12], [-22, 4], [-20, 18], [-14, 30], [14, 30], [20, 18], [22, 4], [20, -12], [14, -26]]), { w: WT.part });
  for (const x of [-8, 8]) o += k.line(T([[x * 0.7, -26], [x * 1.15, 3], [x * 0.7, 30]]), { w: WT.fine });
  o += k.solid(T([[-18, 30], [18, 30], [21, 38], [-21, 38]]), { w: WT.part, soft: false });
  o += k.solid([[418, 475], [409, 468], [412, 458], [420, 446], [424, 457], [429, 467], [418, 475]], { w: WT.small });
  for (const d of [215, 245, 275, 305, 330]) { const r = k.deg(d); o += k.line([[420 + 46 * Math.cos(r), 462 + 36 * Math.sin(r)], [420 + 64 * Math.cos(r), 462 + 54 * Math.sin(r)]], { w: WT.fine }); }
  return o;
}
module.exports = {
  rc: { cat: "K", type: 12, level: 2, title: "The Story Sword", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    // 1. the blade: the one edge line, the border, the bands, the centre ridge in the empty tip
    s += k.solid(bladeOutline(), { w: WT.edge });
    s += k.line(borderPath(), { w: WT.fine });
    s += band(k, 690) + band(k, 510);
    // 2. the grip first, so the heart gear can cover its top end
    s += k.solid([[385, 915], [465, 915], [465, 1020], [385, 1020]], { w: WT.fine, soft: false });
    for (let y = 922; y + 40 <= 1020; y += 26) {
      s += k.line([[385, y], [465, y + 40]], { w: WT.fine, soft: false });
      s += k.line([[465, y], [385, y + 40]], { w: WT.fine, soft: false });
    }
    // 3. the guard: one bar with a spiral at each end, the heart gear in the middle
    const spine = guardSpine(), N = spine.length;
    const widths = spine.map((_, j) => 12 - 7 * j / (N - 1));
    const armL = k.ribbon(spine, widths);
    s += k.solid(armL, { w: WT.part, soft: false });
    s += k.solid(mirrorX(armL), { w: WT.part, soft: false });
    s += k.solid(k.gearPts(425, 892, 34, 10), { w: WT.part, soft: false });
    s += k.line(k.heartPts(425, 892, 14), { w: WT.fine, close: true, fill: "#fff", soft: false });
    // A (y 705-862): the champion, then the cave cut by the border
    s += champion(k, 340, 862, 0.92);
    s += cave(k);
    // B (y 525-680): one dragon eye 270 wide with a heavy lid, wrinkles, rays in the iris, a slit pupil,
    // scales all round it, and the champion's silhouette with its lantern in the iris
    const eye = [[288, 604], [318, 580], [365, 556], [425, 546], [485, 556], [532, 580], [562, 604], [532, 630], [485, 652], [425, 660], [365, 652], [318, 630]];
    for (let r = 0, y = 530; y <= 684; r++, y += 12) {
      for (let x = 271 + (r % 2) * 8; x <= 579; x += 16) {
        const u = Math.abs(x - 425) / 142;                       // clear of the lids, which meet in a point each side
        if (u < 1.04 && Math.abs(y + 5 - 602) < 10 + 62 * Math.sqrt(Math.max(0, 1 - Math.pow(u, 1.6)))) continue;
        s += k.line(k.earc(x, y, 8, 10, 0, 180, 8), { w: WT.fine });
      }
    }
    s += k.solid(eye, { w: WT.bold });
    s += k.line(k.circ(425, 602, 52), { w: WT.part });
    for (let a = 0; a < 24; a++) {
      const r = k.deg(a * 15);
      s += k.line([[425 + 20 * Math.cos(r), 602 + 20 * Math.sin(r)], [425 + 48 * Math.cos(r), 602 + 48 * Math.sin(r)]], { w: WT.fine, soft: false });
    }
    s += k.solid(k.smooth([[425, 552], [434, 602], [425, 652], [416, 602], [425, 552]], 6), { w: WT.part, soft: false });
    for (let i = 0; i < 3; i++) s += k.line([[420 + i * 2.5, 572], [420 + i * 2.5, 632]], { w: WT.fine, soft: false });
    // the heavy lid: the same upper edge, and a lower edge that covers the top of the iris
    s += k.solid([[288, 604], [318, 580], [365, 556], [425, 546], [485, 556], [532, 580], [562, 604], [526, 588], [480, 573], [425, 567], [370, 573], [324, 588]], { w: WT.bold });
    s += champion(k, 392, 640, 0.28);
    // C (y 350-500): the ground line and the lantern lying on its side
    s += k.line([[272, 488], [320, 480], [380, 484], [440, 490], [510, 482], [578, 487]], { w: WT.fine });
    s += lantern(k);
    return s;
  }
};
