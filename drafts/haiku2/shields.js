/* PLAN: Mirror Shields (LD-K6, type 6)
   Task: the shields of Felix Gear Wars fighters are mirror-symmetric about a dashed centre line.
   Rule: every shape has a twin the same distance from the line, on the other side, at the same height.
         The gear boss sits on the line: stage 1 shows it whole; stage 2 cuts it, so the child copies its right half.
   Art idea: a heater shield with an inner border, two studs each side, and a gear boss on the line.
   Decision: stage 1 shows the whole shield with a double arrow across the top (same on both sides);
             stage 2 shows only the left half, with a dotted arrow pointing right: the child copies it across;
             stage 3 is an open frame with the centre line and a start dot; the child invents a half and mirrors it.
   Layout (x, y, w, h), page 850 x 1100, centre line x = 425:
     stage 1 label      80, 262, 30, 30       big "1" at left
     stage 1 shield     325, 262, 200, 200    whole shield (half-width 100, height 200), arrow above at y 236
     stage 2 arrow      345, 520, 160, 20     dotted, pointing right, between the stages
     stage 2 shield     325, 548, 200, 200    left half only: outer edge, inner edge, two studs; gear whole on the line
     stage 3 label      80, 850, 30, 30      big "3" at left
     stage 3 frame      150, 790, 550, 215   open space, dotted GUIDE outline, centre line 812-984, start dot at y 842
   Gear boss: centre (425, 362) and (425, 648), radius 30, 8 teeth.
   Studs: at x = 425 +/- 62, y = top + 0.28H and top + 0.66H.
*/
const CX = 425, W = 100, H = 200;                    // centre line, half-width, height of the shield

// the right half of a heater shield, from the top centre down to the bottom point (s scales it about its middle)
function half(t, s) {
  const cy = t + H / 2;
  const P = (a, f) => [CX + a * W * s, cy + (t + f * H - cy) * s];
  return [P(0, 0), P(0.55, 0.02), P(1, 0.12), P(1, 0.45), P(0.9, 0.68), P(0.45, 0.92), P(0, 1)];
}
const mirror = pts => pts.map(p => [2 * CX - p[0], p[1]]);

module.exports = {
  rc: { cat: "K", type: 6, level: 2, title: "Mirror shields", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const smooth = pts => k.smooth(pts);
    const rightSide = (t, s) => smooth(half(t, s));
    const outline = (t, s) => { const r = rightSide(t, s); return r.concat(mirror(r).reverse()); };   // whole closed shield
    const leftSide = (t, s) => mirror(rightSide(t, s));                                              // left half, top to bottom

    const studs = (t, sides) => sides.map(sd => k.dot(CX + sd * 0.62 * W, t + 0.28 * H, 6, k.INK) + k.dot(CX + sd * 0.62 * W, t + 0.66 * H, 6, k.INK)).join("");
    const gear = t => k.solid(k.gearPts(CX, t + H / 2, 30, 8), { w: 4.5 }) + k.line(k.circ(CX, t + H / 2, 14, 40), { w: 3.5, close: true }) + k.dot(CX, t + H / 2, 6, k.INK);
    // a chevron band across the top, pointing down to the centre line (its middle point sits on the line)
    const chevron = (t, sides) => k.line(sides === 2 ? [[CX - 0.7 * W, t + 0.14 * H], [CX, t + 0.24 * H], [CX + 0.7 * W, t + 0.14 * H]] : [[CX - 0.7 * W, t + 0.14 * H], [CX, t + 0.24 * H]], { w: 5 });
    // the left half of the gear, cut by the centre line: its points at angles 90 to 270 (gear teeth 2 to 6)
    const gearHalf = t => {
      const cy = t + H / 2;
      return k.line(k.gearPts(CX, cy, 30, 8).slice(8, 25), { w: 4.5 }) + k.line(k.earc(CX, cy, 14, 14, 90, 270, 20), { w: 3.5 }) + k.line(k.earc(CX, cy, 6, 6, 90, 270, 12), { w: 1, close: true, fill: k.INK });
    };
    const centreLine = (y0, y1) => k.line([[CX, y0], [CX, y1]], { w: 2.5, c: k.TRACE, dash: "10 9" });

    let s = "";

    // ---- stage 1: the whole shield, a double arrow across the top (the same on both sides)
    const t1 = 262;
    s += k.text(80, 280, "1", { size: 52, anchor: "middle", font: "gear", weight: 700 });
    s += k.line([[CX - W, 236], [CX + W, 236]], { w: 4 });
    s += k.line([[CX - W + 12, 226], [CX - W, 236], [CX - W + 12, 246]], { w: 4 });
    s += k.line([[CX + W - 12, 226], [CX + W, 236], [CX + W - 12, 246]], { w: 4 });
    s += k.solid(outline(t1, 1), { w: 5 });
    s += k.line(outline(t1, 0.84), { w: 4, close: true });
    s += studs(t1, [-1, 1]);
    s += chevron(t1, 2);
    s += centreLine(t1 - 12, t1 + H + 12);
    s += gear(t1);

    // ---- stage 2: the left half only; a dotted arrow shows the copy going across
    const t2 = 548;
    s += k.text(80, 575, "2", { size: 52, anchor: "middle", font: "gear", weight: 700 });
    s += k.line([[CX - 80, 520], [CX + 80, 520]], { w: 4.5, dash: "3 10" });
    s += k.line([[CX + 68, 508], [CX + 80, 520], [CX + 68, 532]], { w: 4.5 });
    s += k.line(leftSide(t2, 1), { w: 5 });
    s += k.line(leftSide(t2, 0.84), { w: 4 });
    s += studs(t2, [-1]);
    s += chevron(t2, 1);
    s += centreLine(t2 - 12, t2 + H + 12);
    s += gearHalf(t2);

    // ---- stage 3: an open frame with the centre line and a start dot; the child invents a half and mirrors it
    s += k.text(80, 862, "3", { size: 52, anchor: "middle", font: "gear", weight: 700 });
    s += k.rect(150, 790, 550, 215, { c: k.GUIDE, w: 3, dash: "8 10" });
    s += k.line([[CX, 812], [CX, 984]], { w: 2.5, c: k.TRACE, dash: "10 9" });
    s += k.dot(CX, 842, 8, k.INK);

    return s;
  }
};
