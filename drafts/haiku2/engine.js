/* Stage 1: the puzzle. Rule: two gears that touch turn opposite ways (one clockwise, the next anticlockwise).

   Layout (page 850 × 1100, drawing box x 50–800, y 190–1020). Gears are gearPts(x, y, 64, 10); the tips reach 80.
   Gear centres sit 146 apart in a row, so neighbours mesh.
   Stage 1 "See it"   band y 200–440, label "1" at (92, 335). Four gears in a row, centres y 320, x 230 / 376 / 522 / 668.
                     Arrows alternate: cw, ccw, cw, ccw. Solid arrows (the example).
   Stage 2 "Try it"   band y 490–740, label "2" at (92, 625). Three gears, centres y 610, x 230 / 356 / 482.
                     Gear 1 has a solid clockwise arrow. Gears 2 and 3 have dashed arrow slots to draw.
                     The only right answer: gear 2 anticlockwise, gear 3 clockwise.
   Stage 3 "Make your own" band y 790–1010, label "3" at (92, 915). Start gear at (230, 900) with a solid clockwise arrow.
                     A dashed ghost gear at (376, 900) says "touch here". Open space x 480–800 for the child's own train.

   Arrows: arc radius 36 around each gear centre, from -150° to -30° (top of the gear). Clockwise on screen = angle rising.

   Child test (picture only, the child cannot read):
   - At 1: four gears, arrows that flip each time. The child can see the pattern, but there is no prompt to copy it.
   - At 2: gear 1 turns clockwise. Gears 2 and 3 are dashed arcs with no arrowhead. The child must add the heads.
     Solved: gear 2 head on the left end (anticlockwise); gear 3 head on the right end (clockwise).
     Only one head position per gear fits the rule, and the example at 1 shows it. Checked.
   - At 3: a solid start gear with a clockwise arrow, and a dashed ghost gear beside it. The child can add a
     touching gear with the opposite arrow. The open space is small, so the child may need to be told it is free.
     Weak: the ghost gear could be traced as a copy. */
module.exports = {
  rc: { cat: "K", type: 5, level: 2, title: "Gears that touch", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const R = 64, TEETH = 10;
    const deg = a => a * Math.PI / 180;
    const gear = (x, y) => k.solid(k.gearPts(x, y, R, TEETH), { w: 4.5 });
    const ghost = (x, y) => k.trace(k.gearPts(x, y, R, TEETH), { close: true });

    // an arrow on a gear: from a0 to a1 degrees around the centre; solid for the example, dashed for the child to draw
    const arrow = (x, y, a0, a1, solid = true) => {
      const Rr = 36, sg = Math.sign(a1 - a0), pts = k.earc(x, y, Rr, Rr, a0, a1, 14);
      const e = pts[pts.length - 1], a = deg(a1);
      const tx = -Math.sin(a) * sg, ty = Math.cos(a) * sg;          // direction of travel at the tip
      const wing = th => {
        const bx = -tx, by = -ty;
        return [e[0] + 18 * (bx * Math.cos(th) - by * Math.sin(th)), e[1] + 18 * (bx * Math.sin(th) + by * Math.cos(th))];
      };
      const head = [wing(0.55), e, wing(-0.55)];
      return solid ? k.ink(pts) + k.ink(head) : k.trace(pts);       // a dashed slot has no arrowhead: the child adds it
    };
    const CW = [-150, -30], CCW = [-30, -150];                       // clockwise and anticlockwise arcs on the top of a gear

    // stage 1: see it. Four gears, arrows alternate.
    const row1 = [230, 376, 522, 668];
    row1.forEach(x => { s += gear(x, 320); });
    row1.forEach((x, i) => { s += arrow(x, 320, ...(i % 2 ? CCW : CW)); });
    s += k.text(92, 335, "1", { size: 64, anchor: "middle", font: "gear", weight: 700 });

    // stage 2: try it. Gear 1 turns; gears 2 and 3 are for the child.
    const row2 = [230, 376, 522];
    // each gear sits on an axle pin: a small hub with a dot in it, so the centre is easy to find
    const wheel = (x, y) => gear(x, y) + k.solid(k.circ(x, y, 12), { w: 3.5 }) + k.dot(x, y, 4, k.INK);
    row2.forEach(x => { s += wheel(x, 610); });
    s += arrow(230, 610, ...CW);
    s += arrow(376, 610, ...CCW, false);
    s += arrow(522, 610, ...CW, false);
    s += k.text(92, 625, "2", { size: 64, anchor: "middle", font: "gear", weight: 700 });

    // stage 3: make your own. A start gear and a ghost gear, then open space.
    s += gear(230, 900) + arrow(230, 900, ...CW);
    s += ghost(376, 900);
    s += k.text(92, 915, "3", { size: 64, anchor: "middle", font: "gear", weight: 700 });

    return s;
  }
};
