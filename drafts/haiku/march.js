/* The March to the Far Castle (LD-K4, type 4). Redrawn 2026-12-25.
   Art idea: depth. Near things are big and overlap; far things are small and faint.
   Three marchers stand on the left road, shrinking into the distance (side view, cape,
   round gear shield, spear with a pennant). The right side of the road is open: only
   a light head line and a light foot ring beside each empty place for the child.
   Layout (drawing box x 50-800, y 190-1020):
     castle      small, crooked, far end, centred near (425,470), gate on the road
     hills       two curved ridges behind the castle; two ears peek over the right one
     road        from the gate (425,470) to the bottom edge (135..715, 1010)
     marchers    left lane at y 560 (far), 720 (middle), 900 (near); each shrinks with depth
     gaps        right lane at y 600, 790, 975; a light head line and a light foot ring
     sun         top right (705,255); one cloud top left */
module.exports = {
  rc: { cat: "K", type: 4, level: 2, title: "The March to the Far Castle", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, earc, circ, gearPts, ribbon, INK, PREV, GUIDE, TRACE, WT } = k;
    let s = "";
    const VX = 425, HY = 470, BOT = 1010, HALF = 290;
    const sc = y => (y - HY) / (BOT - HY);                  // 0 at the horizon, 1 at the bottom edge
    const at = (lane, y) => [VX + lane * HALF * sc(y), y];  // lane -1 and 1 are the road edges
    const H = y => 470 * sc(y);                             // a marcher's height at that depth

    // one marcher, feet at (x, fy), facing right in profile. Closed shapes only:
    // cape behind, legs and tunic as solid ribbons, round helmet, round gear shield, spear.
    const fig = (x, fy, h, c, edge) => {
      const u = h / 15.5, col = c || INK;
      const P = (a, b) => [x + a * u, fy + b * u];
      const L = pts => pts.map(p => P(p[0], p[1]));
      const sol = (pts, o) => solid(pts, Object.assign({ w: edge ? WT.edge : WT.part, c: col }, o || {}));
      const fine = pts => line(pts, { w: WT.fine, c: col });
      const rib = (keys, widths) => ribbon(L(keys), widths.map(q => q * u));
      let g = "";
      g += sol(rib([[-0.4, -10.4], [-1.9, -7.2], [-3.0, -2.6]], [1.5, 1.9, 1.2]));   // cape, flowing behind
      g += sol(rib([[-0.2, -4.6], [-1.1, -2.2], [-1.4, 0]], [1.25, 1.05, 0.95]));    // back leg
      g += sol(earc(P(-1.2, -0.4)[0], P(-1.2, -0.4)[1], 0.9 * u, 0.35 * u, 0, 360));  // back boot
      g += sol(rib([[0.6, -4.6], [1.6, -2.2], [1.9, 0]], [1.3, 1.1, 1.0]));          // front leg
      g += sol(earc(P(2.1, -0.4)[0], P(2.1, -0.4)[1], 1.0 * u, 0.35 * u, 0, 360));    // front boot, toe forward
      g += sol(rib([[-0.6, -9.0], [0.1, -6.2], [0.3, -4.2]], [1.9, 2.1, 2.4]));      // tunic, flaring at the hem
      g += fine(L([[-1.6, -6.2], [1.4, -6.2]]));                                      // belt
      if (u > 7) g += fine(L([[1.0, -8.2], [1.5, -5.4]]));                             // a fold on the far side
      g += line(L([[0.4, -8.2], [1.6, -7.2], [2.5, -6.0]]), { w: WT.part, c: col });   // spear arm, one open line
      const hd = P(0.3, -10.2);
      g += sol(circ(hd[0], hd[1], 1.35 * u));                                         // helmet
      g += fine(L([[0.9, -10.0], [2.6, -10.2]]));                                     // visor slit
      g += sol(L([[-0.6, -11.3], [-1.5, -12.6], [0.2, -12.2]]));                       // crest, swept back
      const sh = P(-1.7, -6.6);
      g += sol(circ(sh[0], sh[1], 1.85 * u));                                         // round shield
      g += fine(gearPts(sh[0], sh[1], 1.15 * u, 8));                                  // gear on the shield
      g += solid(circ(sh[0], sh[1], 0.3 * u), { w: WT.fine, c: col });
      g += line(L([[2.5, -6.0], [2.9, -10.0], [3.3, -15.2]]), { w: WT.small, c: col });   // spear shaft, a thin open line
      g += sol(L([[3.1, -15.2], [3.4, -17.0], [3.7, -15.2]]));                         // spear tip
      g += sol(L([[3.2, -12.8], [4.4, -12.4], [3.2, -11.8]]));                         // pennant
      return g;
    };

    // a gap: a light head line and a light foot ring, dashed; the child fills the space
    const gap = (lane, y) => {
      const h = H(y), [x, fy] = at(lane, y), tx = x + 0.22 * h + 14;
      return line(earc(x, fy, 0.22 * h, 0.05 * h + 1.5, 0, 360), { w: WT.fine, c: GUIDE, dash: "6 8" }) +
        line([[tx - 6, fy - h], [tx + 6, fy - h]], { w: WT.small, c: GUIDE });
    };

    // far sky: the sun and one cloud
    const sun = [705, 255];
    s += line(circ(sun[0], sun[1], 36), { w: WT.part, close: true, fill: "#fff" });
    for (let a = 0; a < 360; a += 45) {
      const r = a * Math.PI / 180;
      s += line([[sun[0] + 48 * Math.cos(r), sun[1] + 48 * Math.sin(r)], [sun[0] + 60 * Math.cos(r), sun[1] + 60 * Math.sin(r)]], { w: WT.small });
    }
    const cloud = (x, y, q) => line([].concat(earc(x, y, 26 * q, 16 * q, 180, 300), earc(x + 30 * q, y - 8 * q, 26 * q, 20 * q, 210, 330), earc(x + 58 * q, y, 24 * q, 15 * q, 250, 360), [[x - 26 * q, y]]), { w: WT.fine, c: PREV });
    s += cloud(170, 300, 1);

    // far country: two curved ridges behind the castle; two ears peek over the right one
    s += line([[50, 470], [120, 438], [200, 448], [280, 424], [350, 452], [400, 462]], { w: WT.fine, c: PREV });
    s += line([[470, 460], [540, 430], [610, 440], [690, 418], [760, 436], [800, 458]], { w: WT.fine, c: PREV });
    s += solid(earc(596, 436, 6, 10, 180, 360), { w: WT.fine, c: PREV, fill: "#fff" });
    s += solid(earc(616, 434, 6, 10, 180, 360), { w: WT.fine, c: PREV, fill: "#fff" });

    // the castle at the far end: small and crooked (the towers lean a little), gate on the road
    const lean = (x, y, dx) => [x + dx * (470 - y) / 120, y];
    const tower = (x0, x1, top, dx) => solid([lean(x0, 470, dx), lean(x0, top + 14, dx), lean(x0 + 4, top + 14, dx), lean(x0 + 4, top, dx), lean(x0 + 8, top, dx), lean(x0 + 8, top + 14, dx), lean(x1, top + 14, dx), lean(x1, 470, dx)], { w: WT.fine, c: PREV });
    s += tower(362, 384, 372, -1.5) + tower(466, 488, 368, 2);
    s += solid([lean(384, 470, 0), lean(384, 404, 0), lean(410, 404, 0), lean(410, 470, 0)], { w: WT.fine, c: PREV });
    s += solid([lean(396, 404, -1), lean(394, 350, -1), lean(414, 328, 0), lean(440, 350, 1), lean(436, 404, 1)], { w: WT.fine, c: PREV });
    s += line([[420, 326], [418, 298]], { w: WT.fine, c: PREV });
    s += solid([[418, 298], [434, 304], [418, 310]], { w: WT.fine, c: PREV });
    s += line(earc(422, 470, 9, 15, 180, 360), { w: WT.fine, c: PREV });

    // the road: two edges from the gate to the bottom of the page
    s += line([[VX, HY], [VX - HALF, BOT]], { w: WT.part });
    s += line([[VX, HY], [VX + HALF, BOT]], { w: WT.part });

    // grass tufts beside the road, small and light
    [[0.2, 0.9], [0.45, -0.7], [0.7, 0.8]].forEach(([q, l]) => {
      const y = HY + q * (BOT - HY), [x] = at(l, y);
      s += line([[x - 3, y], [x - 5, y - 6]], { w: WT.fine, c: TRACE }) + line([[x, y], [x, y - 8]], { w: WT.fine, c: TRACE }) + line([[x + 3, y], [x + 5, y - 6]], { w: WT.fine, c: TRACE });
    });

    // the gaps on the right, light: they are the child's to fill
    s += gap(0.55, 600) + gap(0.55, 790) + gap(0.5, 975);

    // the three marchers on the left, far to near (each shrinks with depth)
    const items = [];
    const put = (y, out) => items.push({ y, out });
    const marcher = (lane, y, c, edge) => { const [x, fy] = at(lane, y); put(y, fig(x, fy, H(y), c, edge)); };
    marcher(-0.3, 560, PREV);     // far, small and faint
    marcher(-0.55, 720);          // middle
    marcher(-0.8, 900, null, true); // near, biggest, its edge heavier
    items.sort((a, b) => a.y - b.y).forEach(it => { s += it.out; });
    return s;
  }
};
