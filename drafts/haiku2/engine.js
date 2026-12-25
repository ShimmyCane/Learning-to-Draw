/* PLAN: Gears With Pictures (LD-K5, type 5, the child's part is the spokes)
   Six gears of different sizes mesh in a tree, from one big gear. Each gear's tooth pitch is the same
   (30.5 units of arc), so neighbours really mesh: a tooth of one sits in the gap of the next.
   Inside each rim the spokes are replaced by pictures.
   Layout (page 850 x 1100, drawing box x 50-800, y 190-1020; the clip box is the same):
     A  largest, N 36, centre 430,600   EMPTY. A mouse sits on the top tooth.
     B  N 20, centre ~665,464           FINISHED: a sun face with curling rays
     C  N 12, centre ~657,309           BEGUN: one leaf drawn, light guides for the other slots
     D  N 16, centre ~211,726           EMPTY
     E  N 24, centre ~576,852           FINISHED: six fish chasing each other round the rim
     F  N 10, centre ~93,683            BEGUN: a bird drawn, runs off the left edge (clipped)
   Mesh rule: each child sits on a tooth centre of its parent, and its own tooth gap faces the parent.
   Gear outlines are straight-sided polygons (teeth), drawn as raw paths and clipped to the drawing box. */

const T = 30.5;                                    // arc per tooth on the pitch circle
const pitch = N => N * T / (2 * Math.PI);          // pitch radius for N teeth
const rad = a => a * Math.PI / 180;

// place a child gear on the parent's tooth nearest the wished angle (so the teeth interlock)
function place(parent, wish, N) {
  const p = pitch(N), phiP = 360 / parent.N;
  const th = parent.rot + Math.round((wish - parent.rot) / phiP) * phiP;
  const d = parent.p + p;
  const phi = 360 / N;
  return { cx: parent.cx + d * Math.cos(rad(th)), cy: parent.cy + d * Math.sin(rad(th)), p, N, rot: th + 180 + phi / 2 };
}

module.exports = {
  rc: { cat: "K", type: 5, level: 2, title: "Gears With Pictures", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT || { edge: 2.8, bold: 2, part: 1.4, small: 1, fine: 0.7 };
    const INK = k.INK, GUIDE = k.GUIDE;

    // the gear tree
    const A = { cx: 430, cy: 600, p: pitch(36), N: 36, rot: 0 };
    const B = place(A, -30, 20);
    const E = place(A, 60, 24);
    const C = place(B, -100, 12);
    const D = place(A, 150, 16);
    const F = place(D, 200, 10);
    const gears = [A, B, C, D, E, F];

    // outline: teeth with a flat tip and a flat root, straight sides
    const outline = g => {
      const pts = [], phi = 360 / g.N, rt = g.p + 7, rr = g.p - 9;
      for (let i = 0; i < g.N; i++) {
        const c = g.rot + i * phi;
        [[c - 0.28 * phi, rr], [c - 0.16 * phi, rt], [c + 0.16 * phi, rt], [c + 0.28 * phi, rr]].forEach(([a, r]) =>
          pts.push([g.cx + r * Math.cos(rad(a)), g.cy + r * Math.sin(rad(a))]));
      }
      return '<path d="M' + pts.map(p => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L") + ' Z" fill="#fff" stroke="' + INK +
        '" stroke-width="' + W.bold + '" stroke-linejoin="round"/>';
    };
    // a rim line, a little inside the teeth, and a small axle
    const rim = (g, r) => k.line(k.circ(g.cx, g.cy, r), { w: W.fine, close: true });
    const axle = (x, y, r) => k.line(k.circ(x, y, r), { w: W.part, close: true, fill: "#fff" });

    // clip everything to the drawing box, so the gear at the left edge runs off the page
    s += '<defs><clipPath id="ltd-k5-clip"><rect x="50" y="190" width="750" height="830"/></clipPath></defs>';
    s += '<g clip-path="url(#ltd-k5-clip)">';
    gears.forEach(g => { s += outline(g); });

    // A: EMPTY, big, the spokes are left for the child; a rim and an axle
    s += rim(A, 160) + axle(A.cx, A.cy, 14);

    // B: FINISHED sun. A face in the middle, rays that curl round it
    const sx = B.cx, sy = B.cy;
    for (let i = 0; i < 10; i++) {
      const a0 = i * 36, pts = [];
      for (let t = 0; t <= 1.001; t += 0.25) {
        const r = 46 + 26 * t, a = a0 + 30 * t * t;
        pts.push([sx + r * Math.cos(rad(a)), sy + r * Math.sin(rad(a))]);
      }
      s += k.line(pts, { w: W.part });
    }
    s += k.line(k.circ(sx, sy, 38), { w: W.part, close: true, fill: "#fff" });
    s += k.dot(sx - 13, sy - 8, 3.5, INK) + k.dot(sx + 13, sy - 8, 3.5, INK);
    s += k.line(k.earc(sx, sy + 4, 17, 12, 20, 160), { w: W.part });
    s += rim(B, 80);

    // C: BEGUN. Four slots on a small ring. One leaf is drawn; light guides mark the other three.
    const cx = C.cx, cy = C.cy, slot = 26;
    s += rim(C, 42) + axle(cx, cy, 5);
    const leafPts = [];
    for (let t = 0; t <= 1.001; t += 0.25) leafPts.push([cx + slot - 10 + 20 * t, cy - 6 * Math.sin(Math.PI * t)]);
    for (let t = 1; t >= -0.001; t -= 0.25) leafPts.push([cx + slot - 10 + 20 * t, cy + 6 * Math.sin(Math.PI * t)]);
    s += k.line(leafPts, { w: W.part, close: true, fill: "#fff" });
    s += k.line([[cx + slot - 8, cy], [cx + slot + 8, cy]], { w: W.fine });
    [[0, slot], [-slot, 0], [0, -slot]].forEach(([x, y]) => { s += k.dot(cx + x, cy + y, 3, GUIDE); });

    // D: EMPTY, a rim and an axle
    s += rim(D, 60) + axle(D.cx, D.cy, 8);

    // E: FINISHED. Six fish, each one chasing the next round the rim
    const ex = E.cx, ey = E.cy;
    for (let i = 0; i < 6; i++) {
      const a = i * 60, h = rad(a + 90), sc = 1.1;
      const P = (x, y) => [ex + 62 * Math.cos(rad(a)) + sc * (x * Math.cos(h) - y * Math.sin(h)), ey + 62 * Math.sin(rad(a)) + sc * (x * Math.sin(h) + y * Math.cos(h))];
      const body = [[18, 0], [10, -7], [-4, -8], [-12, 0], [-4, 8], [10, 7], [18, 0]].map(([x, y]) => P(x, y));
      const tail = [[-10, -2], [-22, -10], [-17, 0], [-22, 10], [-10, 2]].map(([x, y]) => P(x, y));
      s += k.line(body, { w: W.part, close: true, fill: "#fff" });
      s += k.line(tail, { w: W.small });
      const eye = P(9, -2);
      s += k.dot(eye[0], eye[1], 2.2, INK);
    }
    s += rim(E, 100);

    // F: BEGUN. A bird in the ring, its wing dashed as a guide. The gear runs off the left edge.
    const fx = F.cx, fy = F.cy;
    const Q = (x, y) => [fx + x, fy + y];
    s += rim(F, 34) + axle(fx, fy, 4);
    s += k.line(k.earc(...Q(2, 2), 14, 9, 0, 360), { w: W.part, close: true, fill: "#fff" });
    s += k.line(k.circ(...Q(17, -6), 6), { w: W.part, close: true, fill: "#fff" });
    s += k.line([Q(21, -9), Q(28, -6), Q(21, -4)], { w: W.fine, close: true, fill: "#fff" });
    s += k.dot(...Q(19, -8), 1.8, INK);
    s += k.line([Q(-12, 0), Q(-22, -6), Q(-20, 4)], { w: W.part, close: true, fill: "#fff" });
    s += k.trace(k.earc(...Q(0, 2), 8, 5, 200, 340), { w: W.fine });

    // The mouse sits on the top tooth of A (tooth tip at 430, 418)
    // local mouse coordinates, scaled 1.6 about its middle at (430, 392); its feet end on the tooth tip at y 418
    const mx = 430, my = 392, ms = 1.6;
    const M = (x, y) => [mx + x * ms, my + y * ms];
    s += k.line(k.earc(...M(0, 0), 17, 10, 0, 360), { w: W.part, close: true, fill: "#fff" });
    s += k.line(k.circ(...M(13, -5), 8), { w: W.part, close: true, fill: "#fff" });
    s += k.line(k.circ(...M(15, -13), 4.5), { w: W.part, close: true, fill: "#fff" });
    s += k.dot(...M(17, -6), 2.2, INK) + k.dot(...M(22, -3), 1.8, INK);
    s += k.line([M(-15, 0), M(-28, -6), M(-38, 2), M(-46, -4)], { w: W.small });
    s += k.line([M(-6, 9), M(-6, 15)], { w: W.part }) + k.line([M(6, 9), M(6, 15)], { w: W.part });

    s += "</g>";
    return s;
  }
};
