// The Team Photo (LD-K11, type 11). Ten champions in three rows, and a dog in the front corner waiting for a hat.
// Rule: the same plain head becomes a different person when the hat, brows, beard and mouth change.
// Layout: rows back (y 385), middle (y 600), front (y 830). Each row overlaps the one behind (solid white fills).
// Head: egg 120 x 145, varied by dw, dh, jaw. Shoulders 190 wide, narrowed only where a row meets the frame (x 52 to 800).
// Lines: bare heads, ears and shoulders small; finished heads and hats part; fine for texture and guides.
// STAGE builds the picture one step at a time: 1 bare heads, 2 samurai, 3 musketeer, 4 eagle warrior,
// 5 queen, 6 half-ready pair, 7 dog. The shipped file has STAGE 99 (everything).
const STAGE = 99;

module.exports = {
  rc: { cat: "K", type: 11, level: 2, title: "The Team Photo", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT, INK = k.INK;
    const S = (pts, w = W.part) => k.solid(pts, { w });
    const L = (pts, w = W.part) => k.line(pts, { w });
    const D = (x, y, r, c = INK) => k.dot(x, y, r, c);
    const mir = (pts, cx) => pts.map(([x, y]) => [2 * cx - x, y]);
    const egg = (cx, cy, rw, rh, jaw, sq) => {
      const o = [];
      for (let a = 0; a < 360; a += 12) {
        const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
        // square jaw: the lower half keeps its width down to the chin, then turns sharply
        const x = sq && c < 0 ? rw * Math.sign(s) * Math.pow(Math.abs(s), 0.42) : rw * s * (c < 0 ? 1 - jaw * (-c) : 1);
        o.push([cx + x, cy - rh * c]);
      }
      return o;
    };
    const size = h => ({ rw: 60 * (1 + h.dw), rh: 72.5 * (1 + h.dh) });
    const sw = h => Math.min(95, h.x - 52, 800 - h.x);

    // everything behind the head: shoulders, neck, ears. Small lines throughout.
    const under = (h, ears = true) => {
      const { x: cx, y: cy } = h, w = sw(h), { rw } = size(h);
      // the body runs down behind the next row: white fill with no edge at the bottom, only the top and sides inked
      const bot = h.y >= 800 ? 150 : 230;
      const top = [[cx - w, cy + bot], [cx - w + 3, cy + 112], [cx - w * 0.78, cy + 94], [cx - 40, cy + 84], [cx, cy + 82],
        [cx + 40, cy + 84], [cx + w * 0.78, cy + 94], [cx + w - 3, cy + 112], [cx + w, cy + bot]];
      let s = k.solid(top.concat([[cx + w, cy + bot + 4], [cx - w, cy + bot + 4]]), { w: W.small, c: "#fff" });
      s += k.line(top, { w: W.small });
      s += k.solid([[cx - 30, cy + 40], [cx - 30, cy + 84], [cx, cy + 82], [cx + 30, cy + 84], [cx + 30, cy + 40]], { w: W.small });
      if (ears) for (const sg of [-1, 1]) s += k.solid(k.circ(cx + sg * (rw - 2), cy + 6, 14 * (h.ear || 1)), { w: W.small });
      return s;
    };
    const head = (h, w) => { const { rw, rh } = size(h); return S(egg(h.x, h.y, rw, rh, h.jaw, h.sq), w); };
    // unfinished extras: a collar and a sleeve begun on the child and the square jaw, not finished
    const begun = h => {
      const cx = h.x, cy = h.y, w = sw(h);
      return L([[cx - 30, cy + 88], [cx, cy + 96], [cx + 30, cy + 88]], W.small)
        + L(k.smooth([[cx - w * 0.72, cy + 104], [cx - w * 0.98, cy + 134], [cx - w * 0.9, cy + 168]], 6), W.small);
    };
    // two faint guides for a bare head: across at eye height, down the middle
    const guides = h => {
      const { rw, rh } = size(h);
      return k.line([[h.x - rw * 0.62, h.y - 8], [h.x + rw * 0.62, h.y - 8]], { w: W.fine, c: k.PREV })
        + k.line([[h.x, h.y - rh * 0.8], [h.x, h.y + rh * 0.8]], { w: W.fine, c: k.PREV });
    };
    // a feather or plume: a tapering solid along a curved spine, with a fine spine and barbs
    const plume = (keys, widths, step = 3) => {
      const sp = k.smooth(keys, 8), n = sp.length;
      const wAt = i => { const t = i / 8, a = Math.min(widths.length - 1, Math.floor(t)), b = Math.min(widths.length - 1, a + 1); return widths[a] + (widths[b] - widths[a]) * (t - a); };
      let s = S(k.ribbon(keys, widths), W.part) + L(sp, W.fine);
      for (let i = 3; i < n - 3; i += step) {
        const a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        const nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = wAt(i) * 0.8;
        for (const sg of [-1, 1]) s += L([sp[i], [sp[i][0] + sg * nx * w, sp[i][1] + sg * ny * w]], W.fine);
      }
      return s;
    };

    // ---- the champions ----
    const samurai = h => {
      const cx = h.x, cy = h.y;
      let s = under(h);
      // horns grow from one point at the centre front of the helmet (drawn first, the helmet covers their root)
      for (const sg of [-1, 1]) s += S(k.ribbon([[cx + sg * 4, cy - 78], [cx + sg * 40, cy - 104], [cx + sg * 66, cy - 142], [cx + sg * 62, cy - 190]], [9, 9, 6, 0.4]), W.part);
      s += head(h, W.part);
      // brows, eyes, nose, moustache, mouth
      for (const sg of [-1, 1]) {
        s += L([[cx + sg * 36, cy - 22], [cx + sg * 22, cy - 20], [cx + sg * 10, cy - 16]], W.part);
        s += L([[cx + sg * 28, cy - 6], [cx + sg * 16, cy - 10], [cx + sg * 6, cy - 6]], W.small) + D(cx + sg * 16, cy - 6, 2.4);
      }
      s += L([[cx, cy - 2], [cx - 3, cy + 12], [cx + 2, cy + 13]], W.small);
      s += S(k.ribbon([[cx - 28, cy + 26], [cx - 14, cy + 18], [cx, cy + 22], [cx + 14, cy + 18], [cx + 28, cy + 26]], [0.5, 5, 4, 5, 0.5]), W.part);
      s += L([[cx - 8, cy + 36], [cx, cy + 34], [cx + 8, cy + 36]], W.small);
      // neck guard: four rows that flare outwards, laced
      for (const sg of [-1, 1]) for (let i = 3; i >= 0; i--) {
        const y = cy - 34 + i * 17, a = 50 + i * 3, b = 74 + i * 7;
        s += S([[cx + sg * a, y], [cx + sg * (b - 6), y + 2], [cx + sg * b, y + 18], [cx + sg * (a + 10), y + 22], [cx + sg * (a - 2), y + 18]], W.small);
        for (const t of [0.35, 0.65]) s += L([[cx + sg * (a + (b - a) * t), y + 5], [cx + sg * (a + (b - a) * t + 2), y + 16]], W.fine);
      }
      // a cord tied under the chin
      s += L([[cx - 56, cy + 30], [cx - 40, cy + 64], [cx - 6, cy + 80], [cx + 6, cy + 80], [cx + 40, cy + 64], [cx + 56, cy + 30]], W.part);
      s += S(k.circ(cx, cy + 80, 4), W.small) + L([[cx, cy + 82], [cx - 6, cy + 96]], W.small) + L([[cx + 2, cy + 82], [cx + 7, cy + 96]], W.small);
      // the helmet: bowl with a brim, a small gear badge in front
      s += S([[cx - 76, cy - 34], [cx - 70, cy - 62], [cx - 40, cy - 88], [cx, cy - 96], [cx + 40, cy - 88], [cx + 70, cy - 62],
        [cx + 76, cy - 34], [cx + 60, cy - 30], [cx, cy - 34], [cx - 60, cy - 30]], W.part);
      for (const x of [-48, -26, 26, 48]) s += L([[cx + x, cy - 38], [cx + x * 0.86, cy - 62], [cx + x * 0.5, cy - 84]], W.fine);
      s += k.line(k.gearPts(cx, cy - 62, 13, 10), { w: W.small, close: true, fill: "#fff" });
      return s;
    };

    const musketeer = h => {
      const cx = h.x, cy = h.y;
      let s = under(h) + head(h, W.part);
      // brows: one raised, one lowered, both real curves
      s += L([[cx - 38, cy - 24], [cx - 31, cy - 31], [cx - 22, cy - 33], [cx - 12, cy - 28]]) + L([[cx + 12, cy - 20], [cx + 26, cy - 20], [cx + 38, cy - 24]]);
      for (const sg of [-1, 1]) s += L(k.circ(cx + sg * 22, cy - 8, 6), W.small) + D(cx + sg * 22, cy - 8, 2.2);
      s += L([[cx + 2, cy - 4], [cx - 4, cy + 12], [cx + 4, cy + 14]], W.small);
      s += L([[cx - 8, cy + 37], [cx, cy + 40], [cx + 9, cy + 35]], W.small);
      // wide flat lace collar with a scalloped edge, lying on the shoulders
      const top = [[cx - 74, cy + 100], [cx - 50, cy + 88], [cx, cy + 84], [cx + 50, cy + 88], [cx + 74, cy + 100]];
      let edge = [];
      for (let i = 0; i < 6; i++) {
        const mx = cx + 75 - 25 * i - 12.5;
        edge = edge.concat(k.earc(mx, cy + 100, 12.5, 12, 0, 180, 8));
      }
      s += S(top.concat(edge), W.part);
      s += L([[cx - 62, cy + 98], [cx, cy + 94], [cx + 62, cy + 98]], W.fine);
      // moustache curling up, and a small pointed beard inside the face
      s += S([[cx - 9, cy + 44], [cx - 8, cy + 58], [cx, cy + 80], [cx + 8, cy + 58], [cx + 9, cy + 44], [cx, cy + 48]], W.small);
      for (const o of [-3, 3]) s += L([[cx + o, cy + 52], [cx + o * 0.4, cy + 70]], W.fine);
      for (const sg of [-1, 1]) s += S(k.ribbon([[cx + sg, cy + 25], [cx + sg * 14, cy + 28], [cx + sg * 27, cy + 24], [cx + sg * 32, cy + 13]], [3.5, 4.5, 2.5, 0.4]), W.small);
      // the hat: a soft round crown, a band with a buckle, and one side of the brim pinned up
      s += S([[cx - 50, cy - 52], [cx - 50, cy - 78], [cx - 36, cy - 104], [cx - 16, cy - 110], [cx, cy - 102], [cx + 18, cy - 110], [cx + 38, cy - 102], [cx + 50, cy - 78], [cx + 50, cy - 52]], W.part);
      s += L([[cx - 51, cy - 72], [cx, cy - 80], [cx + 51, cy - 72]], W.small);
      s += S([[cx - 124, cy - 42], [cx - 90, cy - 62], [cx - 40, cy - 58], [cx, cy - 66], [cx + 40, cy - 58], [cx + 90, cy - 62],
        [cx + 124, cy - 42], [cx + 96, cy - 28], [cx + 40, cy - 42], [cx, cy - 50], [cx - 40, cy - 42], [cx - 96, cy - 28]], W.part);
      // the ostrich feather: a curling spine with soft lobes on both sides, sweeping to the left over the brim
      const sp = k.smooth([[cx + 30, cy - 70], [cx - 20, cy - 92], [cx - 74, cy - 96], [cx - 112, cy - 74], [cx - 118, cy - 48]], 10), n = sp.length;
      const side = sg => {
        const o = [];
        for (let i = 2; i < n - 2; i++) {
          const a = sp[i - 1], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, t = i / (n - 1);
          const w = 21 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.9)), 0.6) * (0.86 + 0.14 * Math.abs(Math.sin(t * Math.PI * 6)));
          o.push([sp[i][0] - sg * (b[1] - a[1]) / l * w, sp[i][1] + sg * (b[0] - a[0]) / l * w]);
        }
        return o;
      };
      const A = side(1), B = side(-1);
      s += S([sp[0], ...A, sp[n - 1], ...B.slice().reverse()], W.part) + L(sp, W.small);
      for (let i = 3; i < A.length - 2; i += 3) for (const E of [A, B]) {
        const c = sp[i], e = E[i + 1]; s += L([c, [(c[0] + e[0]) / 2 - 2, (c[1] + e[1]) / 2], [c[0] + (e[0] - c[0]) * 0.85, c[1] + (e[1] - c[1]) * 0.85]], W.fine);
      }
      return s;
    };

    const eagle = h => {                   // the face looks out of the open beak of an eagle helmet
      const cx = h.x, cy = h.y;
      let s = "";
      // eleven rounded feathers fan out behind
      for (const i of [-5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0]) {
        const th = i * 17 * Math.PI / 180, ux = Math.sin(th), uy = -Math.cos(th), R = 134 - Math.abs(i) * 11, m = Math.min(1, 74 / Math.abs(ux * R || 1));
        const at = (d, w) => [cx + ux * d * m - uy * w, cy - 28 + uy * d * m + ux * w];
        s += S([at(30, -8), at(R * 0.7, -13), at(R * 0.92, -10), at(R, 0), at(R * 0.92, 10), at(R * 0.7, 13), at(30, 8)], W.small) + L([at(40, 0), at(R * 0.9, 0)], W.fine);
        for (const q of [0.66, 0.76]) s += L([at(R * q, -9), at(R * (q - 0.05), 0), at(R * q, 9)], W.fine);
      }
      s += under(h, false);
      for (const sg of [-1, 1]) s += S(k.circ(cx + sg * 58, cy + 26, 14), W.small) + S(k.circ(cx + sg * 58, cy + 26, 6), W.small);
      s += head(h, W.part);
      // lower beak, curving under the chin
      s += S([[cx - 54, cy + 38], [cx - 42, cy + 72], [cx, cy + 98], [cx + 42, cy + 72], [cx + 54, cy + 38], [cx + 38, cy + 56], [cx, cy + 74], [cx - 38, cy + 56]], W.part);
      // the person inside: wide eyes, nose, mouth
      for (const sg of [-1, 1]) s += L(k.circ(cx + sg * 20, cy + 14, 8), W.small) + D(cx + sg * 20, cy + 14, 3.2);
      s += L([[cx, cy + 20], [cx - 4, cy + 34], [cx + 3, cy + 35]], W.small) + L([[cx - 10, cy + 48], [cx, cy + 51], [cx + 10, cy + 48]], W.small);
      // the eagle's head as a hood over the forehead, feathers at its edge
      const hood = [[cx - 60, cy + 12], [cx - 64, cy - 26], [cx - 46, cy - 68], [cx, cy - 88], [cx + 46, cy - 68], [cx + 64, cy - 26], [cx + 60, cy + 12]];
      s += S(hood.concat([[cx + 47, cy + 2], [cx + 40, cy + 8], [cx + 32, cy - 6], [cx, cy - 10], [cx - 32, cy - 6], [cx - 40, cy + 8], [cx - 47, cy + 2]]), W.part);
      // the hooked upper beak: broad at the brow, coming down to a point over the nose
      s += S([[cx - 22, cy - 46], [cx, cy - 56], [cx + 22, cy - 46], [cx + 21, cy - 22], [cx + 11, cy - 2], [cx, cy + 16], [cx - 11, cy - 2], [cx - 21, cy - 22]], W.part);
      for (const sg of [-1, 1]) {
        s += L([[cx + sg * 8, cy - 36], [cx + sg * 12, cy - 31]], W.small);
        s += S(k.circ(cx + sg * 39, cy - 32, 9), W.small) + D(cx + sg * 37, cy - 31, 4);
        s += S(k.ribbon([[cx + sg * 24, cy - 36], [cx + sg * 38, cy - 45], [cx + sg * 57, cy - 48]], [1, 4, 0.5]), W.small);
        for (const [x, y] of [[18, -68], [34, -62], [50, -14]]) s += L(k.earc(cx + sg * x, cy + y, 6, 6, 0, 180), W.fine);
      }
      return s;
    };

    const queen = h => {
      const cx = h.x, cy = h.y;
      let s = under(h);
      // long straight hair curtains with six fine lines each, behind the head
      const hairL = [[cx - 50, cy - 60], [cx - 72, cy - 34], [cx - 84, cy + 10], [cx - 86, cy + 104], [cx - 44, cy + 104], [cx - 44, cy]];
      s += S(hairL, W.part) + S(mir(hairL, cx), W.part);
      for (const sg of [-1, 1]) for (let i = 0; i < 6; i++) s += L([[cx + sg * (62 + i * 2.6), cy - 30 + i * 6], [cx + sg * (56 + i * 4.8), cy + 20], [cx + sg * (54 + i * 5.4), cy + 100]], W.fine);
      s += head(h, W.part);
      // a straight fringe that follows the forehead, cut in fine lines
      s += S([[cx - 60, cy - 24], [cx - 58, cy - 50], [cx - 42, cy - 72], [cx + 42, cy - 72], [cx + 58, cy - 50], [cx + 60, cy - 24], [cx + 30, cy - 33], [cx, cy - 36], [cx - 30, cy - 33]], W.small);
      for (let x = -48; x <= 48; x += 8) s += L([[cx + x, cy - 66], [cx + x * 1.05, cy - 37 + Math.abs(x) * 0.12]], W.fine);
      // almond eyes as closed curved shapes, with a long liner line
      for (const sg of [-1, 1]) {
        s += S([[cx + sg * 32, cy - 6], [cx + sg * 20, cy - 11], [cx + sg * 8, cy - 6], [cx + sg * 20, cy - 3]], W.small);
        s += L([[cx + sg * 32, cy - 6], [cx + sg * 38, cy - 7], [cx + sg * 44, cy - 12]], W.part);
        s += L([[cx + sg * 30, cy - 20], [cx + sg * 20, cy - 24], [cx + sg * 8, cy - 20]], W.small) + D(cx + sg * 20, cy - 7, 3);
      }
      s += L([[cx, cy - 2], [cx - 4, cy + 12], [cx + 3, cy + 13]], W.small);
      s += L([[cx - 8, cy + 32], [cx, cy + 34], [cx + 8, cy + 32]], W.small);
      // four wide flat rings lying on the shoulders, alternating open beads and bars (no black dots)
      [58, 70, 82, 94].forEach((R, i) => {
        const ring = k.earc(cx, cy + 70, R, R, 0, 180).concat(k.earc(cx, cy + 70, R - 8, R - 8, 180, 0));
        s += S(ring, W.small);
        if (i % 2 === 0) {
          for (let a = 12; a < 180; a += 22) {
            const t = a * Math.PI / 180;
            s += S(k.circ(cx + (R - 4) * Math.cos(t), cy + 70 + (R - 4) * Math.sin(t), 2.6, 12), W.small);
          }
        } else {
          for (let a = 6; a < 180; a += 14) {
            const t = a * Math.PI / 180;
            s += L([[cx + (R - 8) * Math.cos(t), cy + 70 + (R - 8) * Math.sin(t)], [cx + R * Math.cos(t), cy + 70 + R * Math.sin(t)]], W.small);
          }
        }
      });
      // the tall flat-topped crown: flaring, a patterned band, a rearing cobra in front
      s += S([[cx - 50, cy - 60], [cx - 60, cy - 100], [cx - 76, cy - 146], [cx, cy - 154], [cx + 76, cy - 146], [cx + 60, cy - 100], [cx + 50, cy - 60], [cx, cy - 66]], W.part);
      for (const [y, w] of [[-92, 57], [-116, 65]]) s += L([[cx - w, cy + y], [cx, cy + y - 7], [cx + w, cy + y]], W.small);
      for (let i = -3; i <= 3; i++) if (i) { const x = cx + i * 16, y = cy - 109 + Math.abs(i) * 1.6; s += L([[x, y - 9], [x + 6, y], [x, y + 9], [x - 6, y], [x, y - 9]], W.fine); }
      s += S([[cx - 5, cy - 62], [cx - 4, cy - 78], [cx - 12, cy - 92], [cx - 8, cy - 108], [cx, cy - 114], [cx + 8, cy - 108], [cx + 12, cy - 92], [cx + 4, cy - 78], [cx + 5, cy - 62]], W.small);
      s += D(cx - 3, cy - 106, 1.3) + D(cx + 3, cy - 106, 1.3) + L([[cx, cy - 98], [cx, cy - 70]], W.fine);
      return s;
    };

    // ---- the two half-ready ones ----
    const hatOnly = h => {                 // a tall cap with a tassel and a brim; the face stays empty
      const cx = h.x, cy = h.y;
      let s = under(h) + head(h, W.part);
      s += S([[cx - 54, cy - 52], [cx - 40, cy - 104], [cx - 10, cy - 150], [cx + 16, cy - 172], [cx + 40, cy - 120], [cx + 54, cy - 52]], W.part);
      // a band round the cap, and two folds going up into the point
      s += L([[cx - 52, cy - 80], [cx - 20, cy - 88], [cx + 20, cy - 92], [cx + 48, cy - 84]], W.small);
      s += L([[cx - 22, cy - 62], [cx - 30, cy - 92], [cx - 16, cy - 124]], W.fine) + L([[cx + 14, cy - 62], [cx + 22, cy - 98], [cx + 12, cy - 136]], W.fine);
      s += S(k.ribbon([[cx + 16, cy - 170], [cx + 36, cy - 160], [cx + 50, cy - 140], [cx + 46, cy - 126]], [2, 4, 5, 3]), W.small);
      s += S([[cx - 72, cy - 50], [cx - 40, cy - 64], [cx, cy - 68], [cx + 40, cy - 64], [cx + 72, cy - 50], [cx + 40, cy - 38], [cx, cy - 34], [cx - 40, cy - 38]], W.part);
      return s;
    };
    const funny = h => {                   // a full face, but no hat
      const cx = h.x, cy = h.y;
      let s = under(h) + head(h, W.part);
      s += L([[cx - 34, cy - 26], [cx - 28, cy - 33], [cx - 20, cy - 34], [cx - 12, cy - 28]]) + L([[cx + 12, cy - 22], [cx + 20, cy - 26], [cx + 28, cy - 25], [cx + 34, cy - 20]]);
      s += L(k.circ(cx - 22, cy - 8, 8), W.small) + D(cx - 20, cy - 8, 3.4);
      s += L([[cx + 13, cy - 5], [cx + 18, cy - 9], [cx + 25, cy - 9], [cx + 30, cy - 5]], W.part);      // one eye shut
      s += L([[cx, cy - 2], [cx - 4, cy + 10], [cx + 3, cy + 11]], W.small);
      s += L([[cx - 26, cy + 22], [cx - 10, cy + 34], [cx + 10, cy + 34], [cx + 26, cy + 22]], W.part);
      // a rounded tongue hanging out to one side
      s += S([[cx - 1, cy + 35], [cx, cy + 45], [cx + 4, cy + 53], [cx + 11, cy + 56], [cx + 17, cy + 51], [cx + 19, cy + 42], [cx + 17, cy + 31]], W.part);
      s += L([[cx + 8, cy + 42], [cx + 8, cy + 50]], W.fine);
      // cheeks
      for (const sg of [-1, 1]) s += L(k.circ(cx + sg * 34, cy + 14, 7, 24), W.small);
      return s;
    };

    // ---- the dog, sitting upright, waiting for a hat ----
    const dog = () => {
      const cx = 730;
      let s = S(k.ribbon([[cx + 26, 1002], [cx + 52, 998], [cx + 62, 976], [cx + 54, 956]], [5, 6, 5, 1]), W.small);          // tail
      s += S([[cx - 40, 1012], [cx - 46, 992], [cx - 34, 966], [cx - 24, 944], [cx + 24, 944], [cx + 34, 966], [cx + 46, 992], [cx + 40, 1012]], W.part);
      for (const sg of [-1, 1]) {                                                                                       // front legs and paws
        s += L([[cx + sg * 4, 974], [cx + sg * 5, 1000]], W.small);
        s += S([[cx + sg * 3, 1012], [cx + sg * 3, 1002], [cx + sg * 14, 996], [cx + sg * 25, 1002], [cx + sg * 26, 1012]], W.small) + L([[cx + sg * 14, 1004], [cx + sg * 14, 1011]], W.fine);
      }
      s += S([[cx, 878], [cx + 28, 884], [cx + 38, 906], [cx + 34, 932], [cx + 22, 956], [cx, 966], [cx - 22, 956], [cx - 34, 932], [cx - 38, 906], [cx - 28, 884]], W.part);
      for (const sg of [-1, 1]) {
        s += S([[cx + sg * 22, 882], [cx + sg * 42, 884], [cx + sg * 56, 906], [cx + sg * 58, 934], [cx + sg * 48, 946], [cx + sg * 38, 932], [cx + sg * 32, 908]], W.part);   // ear
        s += D(cx + sg * 14, 909, 4) + L([[cx + sg * 8, 896], [cx + sg * 15, 892], [cx + sg * 21, 897]], W.small);
        s += L([[cx, 938], [cx + sg * 5, 946], [cx + sg * 13, 947], [cx + sg * 18, 940]], W.small);
      }
      s += S([[cx - 10, 924], [cx, 921], [cx + 10, 924], [cx + 7, 933], [cx, 938], [cx - 7, 933]], W.small) + S([[cx - 5, 947], [cx - 5, 955], [cx, 960], [cx + 5, 955], [cx + 5, 947]], W.small);
      return s;
    };

    // ---- the ten heads, back row first; each row covers the one behind ----
    // stage: the STAGE number at which the head is finished (before that it is a bare head)
    const H = [
      { x: 210, y: 385, dw: 0.10, dh: -0.05, jaw: 0.12, kind: "hat", stage: 6 },
      { x: 425, y: 385, dw: -0.08, dh: 0.10, jaw: 0.05, kind: "samurai", stage: 2 },
      { x: 640, y: 385, dw: -0.22, dh: -0.14, jaw: 0, kind: "bare", stage: 99, begun: 1 },   // a child
      { x: 135, y: 600, dw: -0.12, dh: 0.08, jaw: 0, kind: "bare", stage: 99, ear: 1.5 },      // very old, big ears
      { x: 325, y: 600, dw: 0.05, dh: 0, jaw: 0.15, kind: "musketeer", stage: 3 },
      { x: 530, y: 600, dw: 0.18, dh: -0.1, jaw: 0, kind: "bare", stage: 99, sq: 1, begun: 1 }, // square jaw
      { x: 725, y: 600, dw: -0.05, dh: 0.12, jaw: 0.18, kind: "eagle", stage: 4 },
      { x: 215, y: 830, dw: -0.15, dh: 0.05, jaw: 0.1, kind: "longhair", stage: 99 },      // long hair, no face
      { x: 425, y: 830, dw: 0.1, dh: 0.12, jaw: 0.04, kind: "queen", stage: 5 },
      { x: 635, y: 830, dw: 0.04, dh: -0.08, jaw: 0.2, kind: "funny", stage: 6 },
    ];
    const longhair = h => {                // long hair falling either side, and the face left blank
      const cx = h.x, cy = h.y;
      const hairL = [[cx - 52, cy - 56], [cx - 76, cy - 30], [cx - 88, cy + 14], [cx - 90, cy + 104], [cx - 50, cy + 104], [cx - 46, cy]];
      let s = under(h) + S(hairL, W.part) + S(mir(hairL, cx), W.part);
      for (const sg of [-1, 1]) for (let i = 0; i < 5; i++) s += L([[cx + sg * (64 + i * 2.6), cy - 26 + i * 6], [cx + sg * (58 + i * 4.8), cy + 20], [cx + sg * (56 + i * 5.4), cy + 100]], W.fine);
      return s + head(h, W.part) + guides(h);
    };
    const DRAW = { samurai, musketeer, eagle, queen, hat: hatOnly, funny, longhair };
    let s = "";
    for (const h of H) {
      if (STAGE >= h.stage && DRAW[h.kind]) s += DRAW[h.kind](h);
      else s += under(h) + head(h, W.small) + guides(h) + (h.begun ? begun(h) : "");
    }
    if (STAGE >= 7) s += dog();
    return s;
  }
};
