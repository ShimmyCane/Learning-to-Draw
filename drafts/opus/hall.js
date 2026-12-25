// The Long Hall (LD-K10, type 10). Notes 4 to 8: the knights, the right side, the footprints, the numbers and the floor stars.
// Rule: every line going away runs to one point, the keyhole in the far door (425, 480).
// Layout: at(X,Y,Z): X -1 left wall, +1 right wall; Y 530 floor, -285 ceiling; Z 0 near, 3 far wall.
// knight(k0, foot, f, mode): local units, height 385, y up from the feet; screen = foot + (dx, -dy) * f
// mode: "near" (part outline, feather plume), "mid" (small, horns), "far" (small, crescent), "dash" (dashed silhouette, no crest)
function knight(k, foot, f, mode) {
  const { WT } = k;
  const M = pts => pts.map(([x, y]) => [foot[0] + x * f, foot[1] - y * f]);
  if (mode === "dash") {                                   // one outer silhouette, white inside, dashed; one eye-slit line
    const half = [[4, 0], [40, 0], [45, 6], [38, 24], [33, 42], [34, 95], [32, 150], [42, 198], [47, 225], [56, 250], [62, 272], [57, 290], [45, 297], [31, 298], [31, 325], [25, 340], [12, 349], [0, 351]];
    const outer = half.concat(half.slice(0, -1).reverse().map(([x, y]) => [-x, y]));
    return k.solid(M(outer), { w: k.WT.small, c: k.TRACE, dash: "7 7" }) + k.line(M([[-20, 320], [20, 320]]), { w: k.WT.small, c: k.TRACE, dash: "7 7" });
  }
  const dash = false;
  const OW = mode === "near" ? WT.part : WT.small;
  const IW = WT.fine;
  const outline = (pts) => dash ? k.line(M(pts), { w: WT.small, c: k.TRACE, dash: "7 7", close: true }) : k.solid(M(pts), { w: OW });
  const detail = pts => dash ? "" : k.line(M(pts), { w: IW });
  const circL = (cx, cy, r) => outline(k.circ(cx, cy, r));
  const mirror = pts => pts.map(([x, y]) => [-x, y]);
  const both = pts => outline(pts) + outline(mirror(pts));
  let s = "";
  if (!dash) {
    if (mode === "near") {                                   // tall feather plume
      s += outline([[-7, 348], [-16, 362], [-15, 378], [-6, 388], [4, 386], [14, 376], [13, 362], [7, 348]]);
      if (!dash) s += detail([[-2, 352], [-6, 376]]) + detail([[4, 352], [8, 374]]);
    } else if (mode === "mid") {                             // a pair of horns
      s += outline(k.ribbon([[-8, 344], [-22, 362], [-34, 380]], [5, 4, 1.5])) + outline(k.ribbon([[8, 344], [22, 362], [34, 380]], [5, 4, 1.5]));
    } else {                                                 // crescent moon
      const pts = []; for (let a = 100; a <= 260; a += 10) pts.push([16 * Math.cos(a * Math.PI / 180), 368 + 16 * Math.sin(a * Math.PI / 180)]);
      for (let a = 245; a >= 115; a -= 10) pts.push([9 + 14 * Math.cos(a * Math.PI / 180), 368 + 14 * Math.sin(a * Math.PI / 180)]);
      s += outline(pts);
    }
  }
  // boots, toes turned slightly out; leg plates to 150, knee caps at 95
  s += outline([[-46, 8], [-40, 0], [-4, 0], [-4, 40], [-32, 40], [-36, 24]]) + outline([[46, 8], [40, 0], [4, 0], [4, 40], [32, 40], [36, 24]]);
  s += both([[-38, 40], [-6, 40], [-8, 150], [-34, 150]]);
  s += circL(-21, 95, 15) + circL(21, 95, 15);
  // skirt: three overlapping plates 150 to 200, flaring to 84 wide; each lower plate overlaps the one above
  s += both([[-30, 150], [30, 150], [33, 172], [-33, 172]]);
  s += both([[-33, 166], [33, 166], [38, 188], [-38, 188]]);
  s += both([[-38, 182], [38, 182], [42, 200], [-42, 200]]);
  if (!dash) for (const x of [-16, 0, 16]) s += detail([[x * 0.8, 152], [x * 1.1, 198]]);
  // breastplate 200 to 290, waist 56, shoulders 90, with a gear on the chest
  s += outline([[-28, 200], [28, 200], [36, 236], [44, 268], [45, 290], [-45, 290], [-44, 268], [-36, 236]]);
  s += detail([[-24, 214], [-30, 240]]) + detail([[24, 214], [30, 240]]) + detail([[0, 204], [0, 290]]);
  const g = M([[0, 246]])[0];
  if (!dash) s += k.line(k.gearPts(g[0], g[1], 14 * f, 8), { w: IW, close: true, fill: "#fff" });
  // round shoulder caps with a rim line
  s += circL(-46, 276, 17) + circL(46, 276, 17);
  if (!dash) s += k.line(M(k.circ(-46, 276, 11)), { w: IW, close: true }) + k.line(M(k.circ(46, 276, 11)), { w: IW, close: true });
  // arms hang to the gauntlets, which meet at the front on the hilt at 210
  s += outline(k.ribbon([[-42, 262], [-50, 236], [-36, 216], [-10, 210]], [12, 10, 9, 8])) + outline(k.ribbon([[42, 262], [50, 236], [36, 216], [10, 210]], [12, 10, 9, 8]));
  s += circL(-10, 210, 7) + circL(10, 210, 7);
  // helmet 290 to 350: rounded top, pointed chin, eye slit, breathing holes; neck ring below
  s += outline([[-26, 288], [-14, 282], [0, 280], [14, 282], [26, 288]]);
  s += outline([[-34, 300], [-34, 322], [-26, 342], [-10, 352], [10, 352], [26, 342], [34, 322], [34, 300], [16, 298], [0, 284], [-16, 298]]);
  if (!dash) {
    s += k.line(M([[-26, 322], [26, 322]]), { w: IW }) + k.line(M([[-26, 326], [-6, 326]]), { w: IW, close: false });
    for (const x of [-14, -6, 2, 10]) s += detail([[x, 304], [x, 310]]);
  }
  // sword: hilt at 210, long blade point resting on the floor between the boots
  s += outline([[-16, 212], [16, 212], [16, 208], [-16, 208]]);
  s += outline([[-4, 208], [4, 208], [3, 210], [-3, 210]]);
  s += outline([[-6, 208], [6, 208], [3, 80], [0, 0], [-3, 80]]);
  return s;
}
module.exports = {
  rc: { cat: "K", type: 10, level: 2, title: "The Long Hall", how: "", inspired: "Felix Gear Wars" },
  draw(k0) {
    // every line is straight (soft: false): columns, beams, walls and floor do not bend
    const k = Object.assign({}, k0, { line: (p, o = {}) => k0.line(p, Object.assign({ soft: false }, o)), solid: (p, o = {}) => k0.solid(p, Object.assign({ soft: false }, o)) });
    const at = (X, Y, Z) => { const t = 1 / (1 + Z); return [425 + 370 * X * t, 480 + Y * t]; };
    const { WT } = k;
    let s = "";
    // far wall with the arched double door (Z = 3), its keyhole on (425, 480)
    s += k.solid([at(-1, 530, 3), at(-1, -285, 3), at(1, -285, 3), at(1, 530, 3)], { w: WT.bold });
    const DX = 0.45, DT = -60, DR = 168;
    const arch = []; for (let i = 0; i <= 24; i++) { const a = Math.PI * (1 - i / 24); arch.push(at(DX * Math.cos(a), DT - DR * Math.sin(a), 3)); }
    s += k.solid([at(-DX, 530, 3), ...arch, at(DX, 530, 3)], { w: WT.bold });
    s += k.line([at(0, 530, 3), at(0, DT - DR, 3)], { w: WT.fine });
    for (const X of [-0.3, -0.15, 0.15, 0.3]) s += k.line([at(X, 530, 3), at(X, DT, 3)], { w: WT.fine });
    for (const sg of [-1, 1]) {
      for (const Y of [220, -20]) {                       // iron hinge: a strap from the door edge, ending in a curling leaf
        s += k.line([at(sg * DX, Y + 20, 3), at(sg * 0.3, Y + 20, 3), at(sg * 0.3, Y - 20, 3), at(sg * DX, Y - 20, 3)], { w: WT.fine });
        const c = at(sg * 0.3, Y, 3), spiral = [];
        for (let a = 0; a <= 330; a += 22) { const r = 14 * (1 - a / 430); const t = (sg > 0 ? a : -a) * Math.PI / 180; spiral.push([c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)]); }
        s += k.line(spiral, { w: WT.fine });
      }
      const r = at(sg * 0.2, 120, 3);
      s += k.line(k.circ(r[0], r[1], 6 / 4 * 1.6), { w: WT.fine, close: true, fill: "#fff" });
    }
    s += k.line(k.heartPts(425, 480, 9), { w: WT.small, close: true, fill: "#fff" });
    // floor tiles
    for (const X of [-1, -0.6, -0.2, 0.2, 0.6, 1]) s += k.line([at(X, 530, 0), at(X, 530, 3)], { w: WT.fine, c: k.PREV });
    for (const Z of [0, 0.25, 0.55, 0.95, 1.5, 2.2, 3]) s += k.line([at(-1, 530, Z), at(1, 530, Z)], { w: WT.fine, c: k.PREV });
    // a small four-point star, flat on the floor, in every other tile of the left half
    const Xs = [-1, -0.6, -0.2], Zs = [0, 0.25, 0.55, 0.95, 1.5, 2.2, 3];
    for (let i = 0; i < Xs.length - 1; i++) for (let j = 0; j < Zs.length - 1; j++) {
      if ((i + j) % 2 || (i === 0 && j === 0)) continue;     // no star by the front left column
      const cx = (Xs[i] + Xs[i + 1]) / 2, cz = (Zs[j] + Zs[j + 1]) / 2, sc = 0.07;
      const pts = k.starPts(0, 0, 1, 0.4, 4).map(([x, y]) => at(cx + sc * x, 530, cz + sc * y));
      s += k.line(pts, { w: WT.fine, c: k.PREV, close: true });
    }
    // footprints: the creature came out of the door toward us. Long pad, three fat toes with a claw line each, toes toward the viewer.
    // one print: one closed outline, lying flat. Heel at the top (toward the door), ball, three fat toes toward the viewer, each with a claw.
    // one foot lying on the floor, toes towards us: a soft outline, three round toes, a curved claw on each
    const print = (X, Z, w) => {
      const F = pts => pts.map(([dx, dz]) => at(X + dx, 530, Z + dz)), c = w === WT.part ? k.INK : k.TRACE;
      const side = [[0.012, 0.150], [0.028, 0.135], [0.038, 0.105], [0.042, 0.06], [0.050, 0.01], [0.062, -0.04], [0.069, -0.08]];
      const toe = (cx, r, cz) => [[r, 0.012], [r * 0.95, -0.012], [r * 0.6, -0.032], [0, -0.04], [-r * 0.6, -0.032], [-r * 0.95, -0.012], [-r, 0.012]].map(([a, b]) => [cx + a, cz + b]);
      const toes = [[0.047, 0.023, -0.095], [0, 0.024, -0.108], [-0.047, 0.023, -0.095]];
      let o = "";
      for (const [cx, , cz] of toes) o += k0.solid(F([[cx + 0.010, cz - 0.034], [cx + 0.007, cz - 0.052], [cx + 0.001, cz - 0.068], [cx - 0.006, cz - 0.052], [cx - 0.010, cz - 0.034]]), { w: Math.min(w, WT.small), c });
      return o + k0.solid(F([...side, ...toes.flatMap(t => toe(...t)), ...side.slice().reverse().map(([x, z]) => [-x, z])]), { w, c });
    };
    const walk = [[2.4, -0.1], [2.05, 0.1], [1.7, -0.1], [1.4, 0.1], [1.1, -0.1], [0.8, 0.1]];
    for (const [Z, X] of walk) s += print(X, Z, WT.fine);
    s += print(-0.16, 0.22, WT.part) + print(0.16, 0.22, WT.part);
    // the size lines on the left, behind the knights: head top (Y 180) and feet (Y 530)
    s += k.line([at(-0.7, 180, 0.3), at(-0.7, 180, 3)], { w: WT.fine, c: k.TRACE, dash: "7 7" });
    s += k.line([at(-0.7, 530, 0.3), at(-0.7, 530, 3)], { w: WT.fine, c: k.TRACE, dash: "7 7" });
    // the columns and the beams, far to near, with the three knights on the left and the child's marks on the right
    const beam = Z => k.solid([at(-1, -285, Z), at(1, -285, Z), at(1, -235, Z), at(-1, -235, Z)], { w: WT.part }) +
      k.solid([at(-1, -235, Z), at(1, -235, Z), at(1, -235, Z + 0.12), at(-1, -235, Z + 0.12)], { w: WT.fine });
    const column = (sg, z0, w) => {
      const cx0 = sg * 1, cx1 = sg * 0.86, z1 = z0 + 0.1 * (1 + z0);
      let o = "";
      o += k.solid([at(cx0, 530, z0), at(cx1, 530, z0), at(cx1, -285, z0), at(cx0, -285, z0)], { w });
      o += k.solid([at(cx1, 530, z0), at(cx1, 530, z1), at(cx1, -285, z1), at(cx1, -285, z0)], { w: WT.part });
      for (const Y of [300, 80, -100, -200]) o += k.line([at(cx0, Y, z0), at(cx1, Y, z0)], { w: WT.fine });
      o += k.solid([at(cx0, 530, z0), at(cx0, 470, z0), at(cx1, 470, z0), at(cx1, 530, z0)], { w: WT.part });
      o += k.solid([at(cx0, -240, z0), at(cx1, -240, z0), at(cx1, -285, z0), at(cx0, -285, z0)], { w: WT.part });
      o += k.line([at(cx0, 455, z0), at(cx1, 455, z0)], { w: WT.fine }) + k.line([at(cx0, -255, z0), at(cx1, -255, z0)], { w: WT.fine });   // one moulding line at the foot and the capital
      return o;
    };
    const kn = (X, Z, mode) => { const foot = at(X, 530, Z); return knight(k0, foot, 1 / (1 + Z), mode); };
    const markRight = Z => {                               // the child's marks: a grey dot at head height, two grey footmarks
      const h = at(0.7, 180, Z), o = [];                    // the top of the helmet, Y 530 - 350
      o.push(k.dot(h[0], h[1], 3));
      for (const dx of [-0.05, 0.05]) { const p = at(0.7 + dx, 530, Z); o.push(k.line(k.earc(p[0], p[1], 3, 2, 0, 360), { w: WT.small, c: k.TRACE, close: true })); }
      return o.join("");
    };
    // far to near: the knight at 1.3 (far), 0.75 (middle), 0.3 (nearest) on the left
    s += beam(1.7) + column(-1, 1.7, WT.part) + column(1, 1.7, WT.part);
    s += kn(-0.7, 1.3, "far") + markRight(1.3);
    s += beam(1.0) + column(-1, 1.0, WT.part) + column(1, 1.0, WT.part);
    s += kn(-0.7, 0.75, "mid") + markRight(0.75);
    s += beam(0.5) + column(-1, 0.5, WT.part) + column(1, 0.5, WT.part);
    s += kn(-0.7, 0.3, "near");
    s += beam(0.1) + column(-1, 0.1, WT.bold) + column(1, 0.1, WT.bold);
    // dashed lines along the heads and along the feet, from the left row's X on the right, to the far wall; drawn before the dashed knight so its white fill hides them
    s += k.line([at(0.7, 180, 0.3), at(0.7, 180, 3)], { w: WT.fine, c: k.TRACE, dash: "7 7" });
    s += k.line([at(0.7, 530, 0.3), at(0.7, 530, 3)], { w: WT.fine, c: k.TRACE, dash: "7 7" });
    s += kn(0.7, 0.3, "dash");
    // numbers
    const num = (x, y, n) => k.line(k.circ(x, y, 22), { w: WT.small, close: true, fill: "#fff" }) + k.text(x, y + 10, String(n), { size: 30, anchor: "middle", font: "gear", weight: 700 });
    s += num(112, 262, 1) + num(738, 262, 2) + num(425, 932, 3);
    return s;
  }
};
