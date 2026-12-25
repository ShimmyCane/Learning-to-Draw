/* LD-K6, The castle in the lake (type 6, level 2). No words on the page: the child looks.
   Castle on a rock, top half (y 190 to 600). Waterline at y 600. Below it the left third (x 50 to 300) is the
   reflection: every castle line mirrored (y becomes 1200 - y), broken and light, clipped at x 300.
   The joke: the sleeping dragon on the left tower roof is awake in its reflection, one eye open.
   The rest of the water is empty for the child, with a few ripples to start from. */
const BASE = 548;          // where the walls and towers stand on the rock
const XC = 300;            // the left third: reflection is drawn only at x <= XC
const WL = 600;            // waterline

// clip a polyline to x <= XC, returning the runs that are left
function runs(pts) {
  const ins = p => p[0] <= XC, out = [];
  let cur = null;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (i > 0) {
      const q = pts[i - 1];
      if (ins(q) !== ins(p)) {
        const t = (XC - q[0]) / (p[0] - q[0]), c = [XC, q[1] + (p[1] - q[1]) * t];
        if (ins(q)) { cur.push(c); out.push(cur); cur = null; } else cur = [c];
      }
    }
    if (ins(p)) { if (!cur) cur = []; cur.push(p); }
  }
  if (cur && cur.length > 1) out.push(cur);
  return out;
}
const mirror = pts => pts.map(p => [p[0], 2 * WL - p[1]]);
const arch = (x0, x1, top, ry) => [[x0, BASE], ...arcPts((x0 + x1) / 2, top, (x1 - x0) / 2, ry, 180, 360), [x1, BASE]];
// a tiny local arc (the kit's earc does the same; this keeps the file independent of the kit at load time)
function arcPts(cx, cy, rx, ry, a0, a1) {
  const out = [];
  for (let i = 0; i <= 24; i++) { const a = (a0 + (a1 - a0) * i / 24) * Math.PI / 180; out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); }
  return out;
}
const win = (x, y) => [[x - 7, y + 18], [x - 7, y], ...arcPts(x, y, 7, 7, 180, 360), [x + 7, y + 18]];

module.exports = {
  rc: { cat: "K", type: 6, level: 2, title: "The castle in the lake", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT;
    // the castle: every part is { pts, close, solid, w }
    const castle = [];
    const add = (pts, o = {}) => castle.push(Object.assign({ pts, close: false, solid: false, w: W.part }, o));

    // rock, standing in the lake (solid, so the waterline hides behind it)
    add([[120, WL], [150, 568], [190, 552], [250, 540], [300, 536], [380, 532], [460, 538], [530, 546], [600, 548], [630, WL]], { close: true, solid: true, w: W.edge });
    add(arcPts(176, 566, 14, 4, 180, 360), { w: W.fine });            // moss on the rock
    add(arcPts(470, 552, 12, 4, 180, 360), { w: W.fine });
    add([[238, 552], [246, 564], [240, 576]], { w: W.fine });               // cracks

    // the wall, with battlements; the towers stand on it and cover the battlements behind
    add([[200, BASE], [200, 470], [615, 470], [615, BASE]], { close: true, solid: true, w: W.part });
    for (let x = 194; x <= 596; x += 26) add([[x, 470], [x, 452], [x + 14, 452], [x + 14, 470]], { close: true, solid: true, w: W.small });
    add([[262, 490], [262, 512]], { w: W.small });                          // arrow slits
    add([[560, 490], [560, 512]], { w: W.small });

    // the towers: far first, then the nearer ones
    const tower = (x0, x1, top, ry) => add(arch(x0, x1, top, ry), { close: true, solid: true, w: W.part });
    tower(575, 615, 390, 26);                                              // far tower
    tower(480, 540, 330, 40);                                              // right tower
    tower(320, 420, 260, 30);                                              // keep
    tower(196, 256, 360, 50);                                              // left tower, the dragon's roof

    // flags
    add([[370, 230], [370, 194]], { w: W.part });
    add([[370, 194], [398, 204], [370, 214]], { close: true, solid: true, w: W.small });
    add([[510, 290], [510, 256]], { w: W.part });
    add([[510, 256], [532, 263], [510, 270]], { close: true, solid: true, w: W.small });

    // windows and the gate
    [[352, 300], [388, 300], [370, 370], [226, 410], [510, 380], [595, 420]].forEach(([x, y]) => add(win(x, y), { w: W.small }));
    add([[356, BASE], [356, 512], ...arcPts(370, 512, 14, 14, 180, 360), [384, BASE]], { w: W.part });

    // the bridge, from the rock's right side to the far bank, posts down into the water
    const bridge = arcPts(710, WL, 80, 22, 180, 360);
    add(bridge, { w: W.part });
    [640, 670, 700, 730, 760].forEach(x => {
      const y = WL - 22 * Math.sqrt(Math.max(0, 1 - Math.pow((x - 710) / 80, 2)));
      add([[x, y], [x, y - 10]], { w: W.small });
    });

    // the dragon asleep on the left tower roof (closed eye); awake in the reflection (open eye)
    const dragon = awake => {
      const d = [];
      const at = (pts, o) => d.push(Object.assign({ pts, close: false, solid: false, w: W.part }, o));
      // body: a fat curl draped over the roof, back humped
      at(arcPts(228, 334, 42, 30, 180, 360), { close: true, solid: true, w: W.part });
      // head: a snout to the left, a jaw line, a brow
      at([[192, 330], [176, 306], [158, 304], [150, 314], [158, 324], [172, 332], [186, 340]], { close: true, solid: true, w: W.part });
      at([[160, 320], [170, 322]], { w: W.small });                                      // smiling jaw
      at([[190, 318], [198, 300], [206, 306]], { w: W.small });                          // horn, swept back
      at([[212, 320], [218, 304], [224, 312]], { w: W.small });                          // back spines
      at([[232, 304], [240, 290], [246, 302]], { w: W.small });
      if (awake) {
        at(arcPts(170, 314, 6, 6, 0, 360, 14), { close: true, w: W.small });            // the open eye, wide awake
        at(arcPts(170, 314, 2.4, 2.4, 0, 360, 8), { close: true, solid: true, w: W.small });
      } else {
        at([[164, 312], [170, 318], [176, 312]], { w: W.small });                       // the closed eye
      }
      at([[268, 336], [284, 348], [296, 334], [290, 320], [278, 322]], { w: W.part });   // tail, curled up
      at([[210, 360], [206, 372], [218, 372], [220, 360]], { close: true, solid: true, w: W.small });   // paws
      at([[246, 360], [244, 372], [256, 372], [258, 360]], { close: true, solid: true, w: W.small });
      return d;
    };

    const draw = (p, o) => p.solid ? k.solid(p.pts, { w: p.w }) : k.line(p.pts, Object.assign({ w: p.w, close: p.close }, o || {}));

    let s = "";
    // the waterline, then the castle and the sleeping dragon, solid where they stand
    s += k.line([[50, WL], [800, WL]], { w: W.part });
    castle.forEach(p => { s += draw(p); });
    dragon(false).forEach(p => { s += draw(p); });

    // the reflection: the castle without the sleeping dragon, plus the awake one, mirrored, broken and light
    const reflect = [...castle, ...dragon(true)];
    reflect.forEach(p => {
      const closed = p.close ? p.pts.concat([p.pts[0]]) : p.pts;
      runs(mirror(closed)).forEach(run => { s += k.line(run, { w: W.fine, c: k.PREV, dash: "10 9" }); });
    });

    // ripples: a few small ones on the right, two in the reflection zone
    [[360, 650, 16], [430, 700, 22], [520, 630, 18], [600, 700, 24], [470, 790, 20], [660, 820, 26], [560, 900, 22], [700, 950, 18], [380, 930, 16], [720, 1000, 16]]
      .forEach(([x, y, r]) => { s += k.line(arcPts(x, y, r, 4, 0, 180), { w: W.fine, c: k.TRACE }); });
    [[150, 700, 14], [240, 780, 18]].forEach(([x, y, r]) => { s += k.line(arcPts(x, y, r, 4, 0, 180), { w: W.fine, c: k.TRACE }); });

    return s;
  }
};
