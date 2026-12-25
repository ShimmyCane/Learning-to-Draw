/* Light the Golem (LD-K2). Plan, for the child:
   Task: circle one lamp (A or B) and shade what it cannot reach.
   Art idea: light and shadow. The lamp sets which side is dark, which way the
   ground shadow falls, and which side of each ball goes into shade.
   Decision: A or B. Two pages with different lamps look different.
   Layout (page coordinates):
     lamp A (120,250), lamp B (730,250); dashed rays to the golem
     head       330..450 x 330..470 (right side to x 480): the finished corner
     torso      a barrel, 190..590 x 450..794, courses bend round it; heart gear at (390,600)
     shoulders  rough balls at (160,480) and (620,480), r 62
     arms       tapered ribbons from the shoulders down to the fists (r 50 at y 750)
     pelvis     220..560 x 740..850
     legs       ribbons at x 286 and 494, y 820..940; feet 206..360 and 420..574, y 940..1000
     ground     y 1002; shadow outlines (dashed): A to the right, B to the left
   Finished corner: the head's right side is hatched for lamp A. */
module.exports = {
  rc: { cat: "K", type: 2, level: 2, title: "Light the Golem", how: "Circle lamp A or B, then shade the side it cannot reach.",
        inspired: "Felix Gear Wars", about: "Light falls on one side. The other side goes dark, and the shadow lies the other way." },
  draw(k) {
    const { line, solid, dot, dotted, text, circ, earc, rect, ribbon, gearPts, INK, PREV, TRACE } = k;
    let s = "";
    const dx = 30, dy = -16;                                  // each block's depth: up and to the right

    // clip a line (point A, direction D) to a convex polygon; returns the segment or null
    function clip(poly, A, D) {
      const n = poly.length; let area = 0;
      for (let i = 0; i < n; i++) { const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n]; area += x0 * y1 - x1 * y0; }
      const sg = Math.sign(area) || 1;
      let t0 = -Infinity, t1 = Infinity;
      for (let i = 0; i < n; i++) {
        const [x0, y0] = poly[i], [x1, y1] = poly[(i + 1) % n], ex = x1 - x0, ey = y1 - y0;
        const c0 = sg * (ex * (A[1] - y0) - ey * (A[0] - x0)), c1 = sg * (ex * D[1] - ey * D[0]);
        if (c1 === 0) { if (c0 < 0) return null; }
        else if (c1 > 0) t0 = Math.max(t0, -c0 / c1);
        else t1 = Math.min(t1, -c0 / c1);
      }
      return t0 < t1 ? [[A[0] + D[0] * t0, A[1] + D[1] * t0], [A[0] + D[0] * t1, A[1] + D[1] * t1]] : null;
    }
    // shade a face: short lines rising to the right, clipped inside it
    function hatch(poly, step = 11) {
      const xs = poly.map(p => p[0]), ys = poly.map(p => p[1]);
      let o = "";
      for (let c = Math.min(...xs) + Math.min(...ys); c <= Math.max(...xs) + Math.max(...ys); c += step) {
        const seg = clip(poly, [c, 0], [1, -1]);
        if (seg) o += line(seg, { w: 2 });
      }
      return o;
    }
    // a block: right side (optionally shaded), top, front; solid, so it hides what is behind
    function block(x, y, w, h, shade = false) {
      const side = [[x + w, y], [x + w + dx, y + dy], [x + w + dx, y + h + dy], [x + w, y + h]];
      const top = [[x, y], [x + dx, y + dy], [x + w + dx, y + dy], [x + w, y]];
      const front = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      return solid(side) + (shade ? hatch(side) : "") + solid(top) + solid(front);
    }
    // a rough stone ball: the radius wobbles so it reads as cut rock, not a ball bearing
    function boulder(cx, cy, r, ph = 0) {
      const o = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48 * 2 * Math.PI, q = r * (1 + 0.05 * Math.sin(3 * t + ph) + 0.035 * Math.sin(5 * t + 2 * ph));
        o.push([cx + q * Math.cos(t), cy + q * Math.sin(t)]);
      }
      return o;
    }
    const rock = (cx, cy, r, ph) => solid(boulder(cx, cy, r, ph));

    // the two lamps, with dashed rays toward the golem
    [[120, 250, "A"], [730, 250, "B"]].forEach(([x, y, L]) => {
      s += line(circ(x, y, 22), { w: 3.5 });
      for (let a = 0; a < 360; a += 45) {
        const r = a * Math.PI / 180;
        s += line([[x + 30 * Math.cos(r), y + 30 * Math.sin(r)], [x + 44 * Math.cos(r), y + 44 * Math.sin(r)]], { w: 3 });
      }
      s += text(x, y + 88, L, { size: 34, anchor: "middle" });
    });
    s += line([[160, 276], [250, 430]], { w: 2, c: PREV, dash: "8 10" }) + line([[690, 276], [580, 430]], { w: 2, c: PREV, dash: "8 10" });

    // the ground, and the shadow each lamp throws (dashed: the child fills it)
    s += line([[110, 1002], [700, 1002]], { w: 2.2, c: TRACE });
    s += line([[560, 1000], [730, 1000], [706, 952], [536, 952]], { w: 2.5, c: TRACE, close: true, dash: "10 9" });   // lamp A: to the right
    s += line([[220, 1000], [52, 1000], [76, 952], [244, 952]], { w: 2.5, c: TRACE, close: true, dash: "10 9" });     // lamp B: to the left

    // legs and feet, the hips, then the arms behind the torso
    s += solid(ribbon([[290, 820], [288, 880], [286, 940]], [30, 26, 28])) + solid(ribbon([[490, 820], [492, 880], [494, 940]], [30, 26, 28]));
    s += block(206, 940, 154, 60) + block(420, 940, 154, 60);
    s += block(220, 740, 340, 110);
    s += solid(ribbon([[160, 500], [150, 600], [151, 750]], [40, 34, 38])) + solid(ribbon([[620, 500], [630, 600], [629, 750]], [40, 34, 38]));

    // the torso: a barrel of stone, seen a little from above, so its courses bend round the body
    const R = 200, ry = 34, bx = 390;
    const at2 = (t, y) => [bx + R * Math.sin(t * Math.PI / 180), y + ry * Math.cos(t * Math.PI / 180)];
    s += solid(earc(bx, 450, R, ry, 180, 360).concat(earc(bx, 760, R, ry, 0, 180)));
    [500, 550, 600, 650, 700].forEach(y => { s += line(earc(bx, y, R, ry, 0, 180), { w: 2.2 }); });
    [[450, 500, [-60, -20, 20, 60]], [500, 550, [-40, 0, 40]], [550, 600, [-60, -20, 20, 60]], [600, 650, [-40, 0, 40]], [650, 700, [-60, -20, 20, 60]], [700, 750, [-40, 0, 40]]]
      .forEach(([y0, y1, ts]) => ts.forEach(t => { s += line([at2(t, y0), at2(t, y1)], { w: 2.2 }); }));
    s += line([[238, 580], [246, 612], [232, 640], [244, 672]], { w: 2.2 });
    s += line([[524, 470], [536, 500], [520, 528]], { w: 2.2 });
    s += line(gearPts(390, 600, 44, 12), { w: 3.5, close: true, fill: "#fff" }) + line(circ(390, 600, 14), { w: 3 });

    // the shoulders, cracked; the fists
    s += rock(160, 500, 62, 0.4) + rock(620, 500, 62, 1.9);
    s += line([[118, 460], [140, 472], [136, 490]], { w: 2.2 }) + line([[652, 520], [640, 540], [660, 554]], { w: 2.2 });
    s += rock(151, 750, 50, 2.2) + rock(629, 750, 50, 0.7);

    // the head, sunk between the shoulders: a heavy brow, two eyes, a flat grim mouth
    s += block(330, 330, 120, 140, true);
    s += line([[338, 352], [384, 366], [392, 372]], { w: 6 }) + line([[442, 352], [396, 366]], { w: 6 });   // a heavy stone brow
    s += line([[354, 394], [380, 398]], { w: 5 }) + line([[404, 398], [430, 394]], { w: 5 });                // deep-set eyes
    s += line([[432, 404], [424, 420], [438, 436]], { w: 2.2 }) + line([[360, 430], [390, 436], [420, 430]], { w: 3 });   // a crack, a flat mouth

    // grit on the stone
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 28; i++) {
      const x = 215 + rnd() * 350, y = 470 + rnd() * 260;
      if (Math.hypot(x - 390, y - 600) > 64 && Math.abs(y - 540) > 8 && Math.abs(y - 650) > 8) s += dot(x, y, 2.4, TRACE);
    }
    return s;
  }
};
