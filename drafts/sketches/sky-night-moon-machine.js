/* The Moon Machine (rough sketch). A geared wheel of eight moon windows; four are done, the child draws the curve in the others. */
module.exports = {
  rc: { cat: "K", type: 261, level: 2, title: "The Moon Machine", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, gearPts, starPts, dot, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 580, R = 280, r = 68;
    const at = (a, q = R) => [cx + q * Math.cos(a * Math.PI / 180), cy + q * Math.sin(a * Math.PI / 180)];

    // the stand
    s += solid([[325, 1012], [385, 640], [465, 640], [525, 1012]], { w: WT.edge, soft: false });
    s += line([[250, 1012], [600, 1012]], { w: WT.edge, soft: false });

    // the wheel and its spokes
    s += line(circ(cx, cy, R + 16, 90), { w: WT.bold }) + line(circ(cx, cy, R - 16, 90), { w: WT.part });
    for (let i = 0; i < 8; i++) s += line([at(i * 45 - 90, 60), at(i * 45 - 90, R)], { w: WT.bold, soft: false });

    // gears: the hub, a small one that drives it, and the crank
    s += solid(gearPts(cx, cy, 76, 14), { w: WT.edge, soft: false });
    s += solid(circ(cx, cy, 52), { w: WT.bold });
    // the Earth at the hub
    s += line([[398, 544], [424, 552], [442, 540], [456, 556], [447, 574], [465, 590]], { w: WT.part }) + line([[386, 578], [408, 584], [418, 602], [408, 626]], { w: WT.part });
    s += solid(gearPts(510, 728, 42, 9), { w: WT.bold, soft: false }) + dot(510, 728, 7, INK);
    s += line([[510, 728], [585, 752]], { w: WT.edge, soft: false }) + solid(circ(598, 756, 16), { w: WT.bold });

    // moon windows, clockwise from the top: new, growing, full, shrinking
    for (let i = 0; i < 8; i++) {
      const [x, y] = at(i * 45 - 90);
      s += solid(circ(x, y, r + 12, 50), { w: WT.edge }) + solid(circ(x, y, r, 50), { w: WT.part });
      const done = i === 0 || i === 1 || i === 2 || i === 4;
      if (!done) { s += dot(x, y - r, 5, INK) + dot(x, y + r, 5, INK); continue; }
      if (i === 4) { for (const [dx, dy, q] of [[-22, -20, 17], [14, -30, 11], [20, 16, 21], [-18, 28, 9]]) s += line(circ(x + dx, y + dy, q), { w: WT.small }); continue; }
      const c = i === 0 ? 1 : i === 1 ? .5 : 0;                  // the edge of the light, from -1 (left) to 1 (right)
      const edge = []; for (let j = 0; j <= 24; j++) { const t = (-90 + j * 7.5) * Math.PI / 180; edge.push([x + c * r * Math.cos(t), y + r * Math.sin(t)]); }
      if (i) s += line(edge, { w: WT.bold });
      // light hatching on the dark part
      for (let h = -r + 10; h < r - 4; h += 12) { const w = Math.sqrt(r * r - h * h); const x1 = x + c * w - 4; if (x1 - (x - w) > 12) s += line([[x - w + 4, y + h], [x1, y + h]], { w: WT.small, soft: false }); }
    }
    // which way it turns
    const arc = earc(cx, cy, 150, 150, 292, 338, 20);
    s += line(arc, { w: WT.bold }); const e = arc[arc.length - 1];
    s += line([[e[0] - 18, e[1] - 3], e, [e[0] + 2, e[1] - 20]], { w: WT.bold, soft: false });

    for (const [x, y, q] of [[80, 225, 14], [770, 232, 11], [75, 920, 11], [755, 935, 15], [165, 965, 8], [690, 1000, 8]]) s += solid(starPts(x, y, q, q * .45), { w: WT.part, soft: false });
    return s;
  }
};
