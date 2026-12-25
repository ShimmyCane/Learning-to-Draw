/* The Great Shield (LD-K9, type 9). Rule: the pattern goes round, A, B, A, B.
   Shield centre C = (425, 640), radius 325. Wedge 0 starts at the top and runs clockwise, 12 wedges of 30 degrees.
   Wedge A = even wedges (leaf in the outer band, three nested arches inside). Wedge B = odd wedges (gear in the
   outer band, a fan of fine lines inside).
   Stage 1 (see it): wedges 0-4 finished, A B A B A. Stage 2 (try it): wedges 5-7 half given, dashed outlines only.
   Stage 3 (make your own): wedges 8-11 empty. The middle (under r 105) is empty, with a gear-tooth edge round it.
   Numbers 1, 2, 3 sit outside the rim beside their part. Drawing box x 50-800, y 190-1020. */
module.exports = {
  rc: { cat: "K", type: 9, level: 2, title: "The Great Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, line, solid, dot, text, earc, circ, ribbon, gearPts, INK, TRACE } = k;
    const at = (i, u, r) => { const a = (-90 + (i + u) * 30) * Math.PI / 180; return [425 + r * Math.cos(a), 640 + r * Math.sin(a)]; };
    const C = 425, CY = 640;
    const k_smooth = keys => k.smooth(keys);
    const FINGER_DEG = [168, 175, 182, 189, -9, -2, 5, 12];
    const DASH = "10 8";
    // clearance (note 5): nothing within 5 of a wedge line, a ring or the motif
    const RINGS = [105, 200, 295, 325], rad = Math.PI / 180;
    const BOUNDS = [0, 1, 2, 3, 4, 5].map(q => (-90 + 30 * q) * rad);
    const lineDist = (p, a) => Math.abs((p[0] - 425) * Math.sin(a) - (p[1] - 640) * Math.cos(a));
    const ringOK = p => { const d = Math.hypot(p[0] - 425, p[1] - 640); return RINGS.every(R => Math.abs(d - R) >= 5); };
    const clearOK = (pts, mp) => pts.every(p => ringOK(p) && BOUNDS.every(a => lineDist(p, a) >= 5) && mp.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= 5));
    // rows of small U-shaped scales, opening outwards, each row shifted half a scale
    const U_SCALE = [[-4.5, 3.5], [-4.5, -0.5], [-3, -3], [0, -4], [3, -3], [4.5, -0.5], [4.5, 3.5]];
    const scaleRows = (i, mp) => {
      let o = "";
      const th0 = (-90 + 30 * i) * rad, th1 = th0 + 30 * rad;
      for (let rc = 119; rc <= 290; rc += 8.5) {
        const arc = rc * (th1 - th0), shift = Math.round(rc / 8.5) % 2 ? 4.75 : 0;
        for (let t = 4.75 + shift; t < arc - 4; t += 9.5) {
          const th = th0 + t / rc, c = Math.cos(th), sn = Math.sin(th);
          const pts = U_SCALE.map(([dt, dr]) => [425 + rc * c + dt * (-sn) + dr * c, 640 + rc * sn + dt * c + dr * sn]);
          if (clearOK(pts, mp)) o += line(pts, { w: WT.fine });
        }
      }
      return o;
    };
    // fine arcs that follow the ring, 8 apart (the wedge B texture)
    const ringWaves = (i, mp) => {
      let o = "";
      const th0 = (-90 + 30 * i) * rad, th1 = th0 + 30 * rad;
      for (let rr = 218; rr <= 286; rr += 8) {
        let seg = [];
        for (let th = th0 + 5 / rr; th <= th1 - 5 / rr; th += 1.5 / rr) {
          const p = [425 + rr * Math.cos(th), 640 + rr * Math.sin(th)];
          if (mp.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= 5)) seg.push(p);
          else { if (seg.length > 1) o += line(seg, { w: WT.fine }); seg = []; }
        }
        if (seg.length > 1) o += line(seg, { w: WT.fine });
      }
      return o;
    };

    // ---- wedge A: a tall flame, a smaller flame inside, a centre vein, three half-circle arches (note 4) ----
    // flame profile: rounded foot at r0, widest (hw) at fraction 0.33, narrow point at r1
    // flame half-width (fraction of the wedge) at each radius: the left side, the tip at 291 (note 2 of round 2)
    const FLAME = [[208, 0.05], [214, 0.16], [224, 0.23], [236, 0.25], [250, 0.21], [262, 0.15], [274, 0.09], [284, 0.04], [291, 0]];
    const hwAt = r => { for (let n = 0; n < FLAME.length - 1; n++) { const [r0, w0] = FLAME[n], [r1, w1] = FLAME[n + 1]; if (r >= r0 && r <= r1) return w0 + (w1 - w0) * (r - r0) / (r1 - r0); } return 0; };
    // one flame: 8 points up the left side, the single tip, 8 mirrored down the right side; scale 1 = full, inner = 55% wide, 216 to 270
    const flame = (i, scale = 1, rLo = 208, rHi = 291) => {
      const pts = FLAME.map(([r, w]) => [rLo + (r - 208) / 83 * (rHi - rLo), w * scale]);
      const L = pts.slice(0, 8).map(([r, w]) => at(i, 0.5 - w, r));
      const tip = at(i, 0.5, pts[8][0]);
      const R = pts.slice(0, 8).reverse().map(([r, w]) => at(i, 0.5 + w, r));
      return [...L, tip, ...R];
    };
    const OUTER = { r0: 208, r1: 291 };
    const ARCH_H = [26, 17, 9], ARCH_TOP = [191, 167, 143];           // half-widths and top radii of the nested arches
    // arch in the wedge's own frame: legs at tangential +-h from radius 125, a half circle on top
    const archPts = (i, h, top) => {
      const th = (-90 + (i + 0.5) * 30) * Math.PI / 180, ur = [Math.cos(th), Math.sin(th)], ut = [-Math.sin(th), Math.cos(th)];
      const P2 = (rho, tau) => [425 + rho * ur[0] + tau * ut[0], 640 + rho * ur[1] + tau * ut[1]];
      const c = top - h, pts = [];
      for (let n = 0; n <= 10; n++) pts.push(P2(125 + (c - 125) * n / 10, -h));
      for (let n = 1; n < 20; n++) { const ph = Math.PI * (1 - n / 20); pts.push(P2(c + h * Math.sin(ph), h * Math.cos(ph))); }
      for (let n = 10; n >= 0; n--) pts.push(P2(125 + (c - 125) * n / 10, h));
      return pts;
    };
    const drawA = (i, mode) => {
      let o = "";
      const outer = flame(i), inner = flame(i, 0.55, 216, 270);
      const arches = ARCH_H.map((h, n) => archPts(i, h, ARCH_TOP[n]));
      if (mode === "outline") {
        o += line(outer, { w: WT.small, close: true, dash: DASH });
        o += line(inner, { w: WT.small, close: true, dash: DASH });
        arches.forEach(a => { o += line(a, { w: WT.small, dash: DASH }); });
        return o;
      }
      o += solid(outer, { w: WT.bold });
      o += solid(inner, { w: WT.part });
      o += line([at(i, 0.5, 214), at(i, 0.5, 280)], { w: WT.part });   // centre vein
      [236, 252, 266].forEach(r => {
        const w = hwAt(r) * 0.7;
        o += line([at(i, 0.5, r), at(i, 0.5 - w / 2, r + 5), at(i, 0.5 - w, r + 11)], { w: WT.small });
        o += line([at(i, 0.5, r), at(i, 0.5 + w / 2, r + 5), at(i, 0.5 + w, r + 11)], { w: WT.small });
      });
      arches.forEach(a => { o += line(a, { w: WT.part }); });
      const mp = [];
      const addPts = pts => pts.forEach(p => mp.push(p));
      addPts(k.sample([...outer, outer[0]], 2)); addPts(k.sample([...inner, inner[0]], 2));
      arches.forEach(ar => addPts(k.sample(ar, 2)));
      addPts(k.sample([at(i, 0.5, 214), at(i, 0.5, 280)], 2));
      [236, 252, 266].forEach(r => { const w = hwAt(r) * 0.7; addPts(k.sample([at(i, 0.5, r), at(i, 0.5 - w, r + 11)], 2)); addPts(k.sample([at(i, 0.5, r), at(i, 0.5 + w, r + 11)], 2)); });
      o += scaleRows(i, mp);
      return o;
    };

    // ---- wedge B: outline (half-given) or full ----
    const drawB = (i, mode) => {
      let o = "";
      const gc = at(i, 0.5, 250), gx = gc[0], gy = gc[1];
      const teeth = gearPts(gx, gy, 32, 8);
      if (mode === "outline") {
        o += line(teeth, { w: WT.small, close: true, dash: DASH });                      // gear, dashed
        o += line(circ(gx, gy, 12), { w: WT.small, close: true, dash: DASH });          // hub, dashed
        [0.14, 0.86].forEach(u => { o += dot(...at(i, u, 122), 3, INK) + dot(...at(i, u, 186), 3, INK); }); // fan's top and bottom dots
        return o;
      }
      o += solid(teeth, { w: WT.bold });
      o += line(circ(gx, gy, 12), { w: WT.part, close: true, fill: "#fff" });
      o += dot(gx, gy, 3, INK);
      const mpB = k.sample([...teeth, teeth[0]], 2).concat(k.sample([...circ(gx, gy, 12), circ(gx, gy, 12)[0]], 2));
      o += ringWaves(i, mpB);
      for (let n = 0; n < 7; n++) {
        const u = 0.14 + n * 0.12;
        o += line([at(i, u, 122), at(i, u, 186)], { w: WT.fine });
        o += dot(...at(i, u, 122), 3, INK) + dot(...at(i, u, 186), 3, INK);
      }
      return o;
    };

    let s = "";
    // ---- behind the shield (drawn first; the shield's white fill hides what is below it) ----
    // boots: point outwards, the left one to the left, the right one mirrored (note 3)
    const bootL = [[380, 948], [380, 992], [392, 1012], [392, 1016], ...earc(318, 1000, 18, 16, 90, 270, 10), [318, 984], [345, 972], [345, 948]];
    const bootR = bootL.map(([x, y]) => [850 - x, y]);
    s += solid(bootL, { w: WT.part }) + solid(bootR, { w: WT.part });
    [0, 1].forEach(m => {
      const X = v => m ? 850 - v : v;
      s += solid([[X(338), 966], [X(390), 966], [X(390), 978], [X(338), 978]], { w: WT.small });   // cuff
      s += line([[X(322), 1006], [X(390), 1006]], { w: WT.small });                              // sole line
      s += line([[X(345), 992], [X(380), 992]], { w: WT.small }) + line([[X(345), 1000], [X(380), 1000]], { w: WT.small }); // straps
    });
    // head: plume, bowl, brim with rivets, ridge, face (note 1)
    for (let k = 0; k < 5; k++) {
      const base = [425, 208], end = [470 + 15 * k, 194 + 11.5 * k], mid = [(base[0] + end[0]) / 2, (base[1] + end[1]) / 2 - 2];
      const spine = [base, mid, end];
      s += solid(ribbon(spine, [1, 5, 1]), { w: WT.small });
      s += line(k_smooth(spine), { w: WT.fine });
    }
    s += solid([...earc(425, 268, 82, 62, 180, 360)], { w: WT.bold });
    const sag = t => 262 + 10 * (1 - t * t);
    const brimTop = [], brimBot = [];
    for (let n = 0; n <= 20; n++) { const x = 335 + 180 * n / 20, t = (x - 425) / 90; brimTop.push([x, sag(t)]); brimBot.push([x, sag(t) + 18]); }
    s += solid([...brimTop, ...brimBot.reverse()], { w: WT.part });
    [360, 393, 425, 457, 490].forEach(x => { const t = (x - 425) / 90; s += dot(x, sag(t) + 9, 3.5, INK); });
    s += solid([[418, 262], [418, 210], [432, 210], [432, 262]], { w: WT.small });
    s += solid([[362, 280], [488, 280], [488, 330], [362, 330]], { w: WT.part });
    [[397, 306, -1], [453, 306, 1]].forEach(([x, y, sg]) => {
      s += solid(circ(x, y, 13), { w: WT.small });
      s += dot(x, y + 4, 5, INK);
      s += line([[x - sg * 15, 290], [x + sg * 13, 284]], { w: WT.small });
    });
    // ---- the shield: rim, inner rim, rings, rivets, wedge lines ----
    s += solid(circ(C, CY, 325), { w: WT.edge });
    s += line(circ(C, CY, 295), { w: WT.part, close: true });
    s += line(circ(C, CY, 200), { w: WT.part, close: true });
    s += line(circ(C, CY, 105), { w: WT.part, close: true });
    for (let i = 0; i < 12; i++) {
      s += line([at(i, 0, 105), at(i, 0, 295)], { w: WT.small });
      [0.25, 0.75].forEach(u => { const ang = -90 + (i + u) * 30; if (!FINGER_DEG.some(f => Math.abs(((ang - f + 540) % 360) - 180) < 6)) s += dot(...at(i, u, 310), 4, INK); });
    }

    // ---- fingers: sausages over the rim, drawn after the shield (note 2) ----
    FINGER_DEG.forEach(a => {
      const r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), vx = -uy, vy = ux;
      const P2 = (rho, tau) => [C + rho * ux + tau * vx, CY + rho * uy + tau * vy];
      const pts = [];
      for (let n = 0; n <= 4; n++) pts.push(P2(305 + 30 * n / 4, 10));          // outer side, inner to outer
      for (let n = 0; n <= 4; n++) pts.push(P2(335, 10 - 20 * n / 4));          // fingertip
      for (let n = 0; n <= 4; n++) pts.push(P2(335 - 30 * n / 4, -10));         // inner side back
      for (let n = 1; n < 12; n++) { const th = Math.PI * n / 12; pts.push(P2(305 - 10 * Math.sin(th), -10 * Math.cos(th))); }
      s += solid(pts, { w: WT.part });
      s += line([P2(326, -6), P2(326, 6)], { w: WT.small });                    // nail
    });

    // ---- the three stages ----
    for (let i = 0; i <= 4; i++) s += (i % 2 ? drawB(i, "full") : drawA(i, "full"));           // 1: see it
    for (let i = 5; i <= 7; i++) s += (i % 2 ? drawB(i, "outline") : drawA(i, "outline"));     // 2: try it
    // 3: wedges 8-11 stay empty

    // the middle: empty, with a gear-tooth edge round it
    s += line(gearPts(C, CY, 80, 16), { w: WT.small, close: true });

    // the numbers, outside the rim beside their part
    s += text(735, 330, "1", { size: 48, anchor: "middle", font: "gear", weight: 700 });
    s += text(700, 975, "2", { size: 48, anchor: "middle", font: "gear", weight: 700 });
    s += text(95, 420, "3", { size: 48, anchor: "middle", font: "gear", weight: 700 });
    return s;
  }
};
