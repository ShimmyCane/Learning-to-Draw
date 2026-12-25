/* The March to the Far Castle (LD-K4, type 4).
   Plan:
   - Child's task: fill each pale gap with one marcher whose head reaches the pale head-line.
   - Art idea: depth. Near things are big and overlap; far things are small and faint.
   - Layout (x, y, width, height, drawing box x 50-800, y 190-1020):
     castle at the far end, centred on the vanishing point (358-494, 292-470);
     road from the gate (425, 470) to the bottom edge (135-715, 1010);
     marchers in the road, from y 520 (tiny, faint) to y 990 (big, overlapping);
     gaps at y 575 (left), 660 (centre), 860 (right), each sized by its depth;
     fence posts along both edges shrink with depth; sun top right (705, 255). */
module.exports = {
  rc: { cat: "K", type: 4, level: 2, title: "The March to the Far Castle", how: "Fill each gap with a marcher as tall as the grey line beside it.",
        inspired: "Felix Gear Wars", about: "Depth in drawing: near things are big and overlap, far things are small and faint." },
  draw(k) {
    const { line, solid, earc, circ, gearPts, INK, PREV, GUIDE, TRACE } = k;
    let s = "";
    const VX = 425, HY = 470, BOT = 1010, HALF = 290;
    const sc = y => (y - HY) / (BOT - HY);                  // 0 at the horizon, 1 at the bottom edge
    const at = (lane, y) => [VX + lane * HALF * sc(y), y];  // lane -1 and 1 are the road edges
    const H = y => 470 * sc(y);                             // a marcher's height at that depth

    // one marcher, feet at (x, fy): a cape behind, a tunic with a belt, a helmet with a crest,
    // a gear shield, and a spear with a pennant. Units u keep the proportions at every depth.
    const fig = (x, fy, h, c, w) => {
      const u = h / 15.5, P = (a, b) => [x + a * u, fy + b * u];
      const L = pts => pts.map(p => P(p[0], p[1]));
      const lw = w || Math.max(1.8, Math.min(5, u * 0.22)), col = c || INK, o = { w: lw, c: col };
      const sol = pts => solid(pts, { w: lw, c: col });
      const big = u > 9;                                                   // hatching only where it can be seen
      let g = "";
      g += sol(L([[-1.2, -7.9], [-2.1, -7.4], [-2.4, -5.0], [-1.8, -4.4], [-1.5, -6.0]]));   // cape, tucked behind the shield
      g += line(L([[-0.3, -4.6], [-1.5, -2.4], [-1.8, 0]]), o);            // back leg
      g += line(L([[0.5, -4.6], [1.5, -2.4], [1.2, 0]]), o);               // front leg
      g += sol(L([[-1.5, -8.0], [1.5, -8.0], [1.9, -4.2], [-1.9, -4.2]])); // tunic, flaring at the hem
      g += line(L([[-1.5, -6.4], [1.5, -6.4]]), { w: lw * 0.6, c: col });  // belt
      if (big) for (let i = 0; i < 3; i++) g += line(L([[0.8 + i * 0.3, -7.6], [1.2 + i * 0.3, -4.8]]), { w: lw * 0.4, c: col });   // shade on the far side
      g += line(L([[1.5, -7.4], [2.2, -5.6]]), o);                         // spear arm
      const hd = P(0, -9.6);
      g += sol(circ(hd[0], hd[1], 1.3 * u));                               // helmet
      g += line(L([[-1.5, -9.5], [1.5, -9.5]]), { w: lw * 0.6, c: col });  // brim
      g += line(L([[0, -9.2], [0, -8.4]]), { w: lw * 0.6, c: col });       // nose guard
      g += line(L([[0, -10.9], [-0.6, -12.2], [0.5, -12.6]]), { w: lw * 0.6, c: col }); // crest
      const sh = P(-2.4, -6.0);
      g += sol(circ(sh[0], sh[1], 1.7 * u));                               // shield
      g += line(gearPts(sh[0], sh[1], 1.0 * u, 8), { w: lw * 0.5, c: col, close: true }); // gear emblem
      g += k.dot(sh[0], sh[1], Math.max(1.5, 0.25 * u), col);
      g += line(L([[2.2, -5.6], [2.6, -13.5]]), { w: lw * 0.7, c: col });  // spear shaft
      g += sol(L([[2.1, -13.5], [2.6, -15.2], [3.1, -13.5]]));            // spear tip
      g += sol(L([[2.6, -12.2], [3.6, -11.9], [2.6, -11.3]]));            // pennant
      return g;
    };

    // the pale gap: a footprint, and a dashed line at head height (the marcher's head goes on it)
    const gap = (lane, y) => {
      const h = H(y), [x, fy] = at(lane, y), tx = lane > 0.5 ? x + 0.2 * h + 14 : x - 0.2 * h - 14;   // the tick stands beside the footprint, inside the road
      return line(earc(x, fy, 0.2 * h, 0.04 * h + 1.5, 0, 360), { w: 2.2, c: GUIDE, dash: "6 8" }) +
        line([[tx, fy], [tx, fy - h]], { w: 3, c: TRACE, dash: "6 8" }) +
        line([[tx - 8, fy - h], [tx + 8, fy - h]], { w: 3, c: TRACE }) + line([[tx - 8, fy], [tx + 8, fy]], { w: 3, c: TRACE });
    };

    // far sky: sun and one cloud
    const sun = [705, 255];
    s += line(circ(sun[0], sun[1], 36), { w: 3, close: true });
    for (let a = 0; a < 360; a += 45) {
      const r = a * Math.PI / 180;
      s += line([[sun[0] + 48 * Math.cos(r), sun[1] + 48 * Math.sin(r)], [sun[0] + 60 * Math.cos(r), sun[1] + 60 * Math.sin(r)]], { w: 2.5 });
    }
    const cloud = (x, y, q) => line([].concat(earc(x, y, 26 * q, 16 * q, 180, 300), earc(x + 30 * q, y - 8 * q, 26 * q, 20 * q, 210, 330), earc(x + 58 * q, y, 24 * q, 15 * q, 250, 360), [[x - 26 * q, y]]), { w: 1.8, c: PREV });
    s += cloud(170, 300, 1);

    // far country: two ridges behind the castle
    s += line([[50, 470], [130, 425], [220, 452], [300, 430], [370, 462]], { w: 1.8, c: PREV });
    s += line([[480, 462], [560, 428], [650, 450], [740, 420], [800, 470]], { w: 1.8, c: PREV });

    // the castle at the far end: faint, small, with its gate on the road
    const tower = (x0, x1, top) => { const m = (x1 - x0) / 3; return solid([[x0, 470], [x0, top - 12], [x0 + m, top - 12], [x0 + m, top], [x0 + 2 * m, top], [x0 + 2 * m, top - 12], [x1, top - 12], [x1, 470]], { w: 2, c: PREV }); };
    s += solid([[386, 470], [386, 414], [464, 414], [464, 470]], { w: 2, c: PREV });
    s += tower(356, 386, 372) + tower(464, 494, 372);
    s += solid([[402, 400], [402, 350], [425, 318], [448, 350], [448, 400]], { w: 2, c: PREV });
    s += line([[425, 318], [425, 290]], { w: 2, c: PREV });
    s += solid([[425, 290], [442, 296], [425, 302]], { w: 2, c: PREV });
    s += line(earc(425, 470, 11, 17, 180, 360), { w: 2, c: PREV });

    // the road: two edges from the gate to the bottom of the page
    s += line([[VX, HY], [VX - HALF, BOT]], { w: 4.5 });
    s += line([[VX, HY], [VX + HALF, BOT]], { w: 4.5 });

    // trees beyond the right-hand fence, and grass tufts: they shrink with depth
    const tree = (x, y, r) => line([[x, y], [x, y - 2.4 * r]], { w: 2.5 }) + solid(circ(x, y - 3.6 * r, 1.6 * r), { w: 2.8 });
    [[0.2, 1.9], [0.4, 1.9]].forEach(([q, l]) => { const y = HY + q * (BOT - HY); s += tree(at(l, y)[0], y, 22 * q + 4); });
    [[0.2, 0.9], [0.3, -0.7], [0.5, 0.75], [0.62, -0.95], [0.8, 0.8], [0.9, -0.55]].forEach(([q, l]) => {
      const y = HY + q * (BOT - HY), [x] = at(l, y);
      s += line([[x - 4, y], [x - 6, y - 7]], { w: 2, c: TRACE }) + line([[x, y], [x, y - 9]], { w: 2, c: TRACE }) + line([[x + 4, y], [x + 6, y - 7]], { w: 2, c: TRACE });
    });

    // fence posts and rails beside the road: they shrink with depth
    [-1, 1].forEach(side => {
      const pts = [0.12, 0.22, 0.34, 0.5, 0.7, 0.92].map(q => {
        const y = HY + q * (BOT - HY), [x] = at(side * 1.2, y), top = y - 150 * q;
        return { q, x, y, top };
      });
      pts.forEach(p => { const far = p.q < 0.3; s += line([[p.x, p.y], [p.x, p.top]], { w: far ? 1.8 : 3, c: far ? PREV : INK }); });
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], far = a.q < 0.3;
        s += line([[a.x, a.top], [b.x, b.top]], { w: far ? 1.8 : 2.5, c: far ? PREV : INK });
        s += line([[a.x, (a.top + a.y) / 2], [b.x, (b.top + b.y) / 2]], { w: far ? 1.8 : 2.5, c: far ? PREV : INK });
      }
    });

    // marchers and gaps, far to near (sorted by where their feet are)
    const items = [];
    const put = (y, out) => items.push({ y, out });
    const marcher = (lane, y, c, w) => { const [x, fy] = at(lane, y); put(y, fig(x, fy, H(y), c, w)); };
    const gapAt = (lane, y) => put(y, gap(lane, y));
    marcher(-0.25, 530, PREV);    // far, small, faint
    marcher(-0.6, 680);
    marcher(-0.55, 840);          // near
    marcher(-0.85, 990);          // nearest, overlaps the one behind
    gapAt(0.55, 600);
    gapAt(0.55, 770);
    gapAt(0.5, 990);
    items.sort((a, b) => a.y - b.y).forEach(it => { s += it.out; });
    return s;
  }
};
