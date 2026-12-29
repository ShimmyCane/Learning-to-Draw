/* The Snail's Rooms (50%). A shell cut open: a true logarithmic spiral, three times wider every turn,
   so each wall runs from one whorl to the next. Furnish the rooms. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Snail's Rooms", how: "", inspired: "Learning to Draw: House" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const C = (p, w, o) => L(k.smooth(p), w, o);                       // smooth open curve
    const G = 3, R = 430, PHI = 78, cx = 318, cy = 495, TH = 0.952;
    // t: degrees travelled inwards from the mouth; f: fraction of the radius (TH = inside face of the shell)
    const P = (t, f = 1) => { const r = f * R * Math.pow(G, -t / 360), a = (PHI - t) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const run = (t0, t1, f = 1) => Array.from({ length: Math.ceil((t1 - t0) / 3) + 1 }, (_, i, A) => P(t0 + (t1 - t0) * i / Math.ceil((t1 - t0) / 3), f));
    let s = "";

    // the body, behind the shell
    const body = [[55, 1003], [130, 968], [230, 915], [330, 872], [470, 858], [590, 850], [650, 810], [668, 735], [690, 680], [735, 660], [776, 685], [792, 750], [786, 850], [760, 940], [710, 990], [600, 1003], [420, 1006], [220, 1008], [55, 1003]];
    // stalks and eyes
    const stalk = (p, w) => L(k.ribbon(p, w), WT.edge, { close: true, fill: "#fff" });
    const eye = (x, y) => L(k.earc(x, y, 17, 17, 0, 360, 36), WT.bold, { close: true, fill: "#fff" }) + k.dot(x + 4, y + 1, 7, INK);
    s += stalk([[715, 690], [700, 635], [690, 570]], [11, 8, 7]) + eye(689, 555);
    s += stalk([[752, 682], [770, 625], [776, 555]], [11, 8, 7]) + eye(777, 542);
    s += L(k.smooth(body), WT.edge, { close: true, fill: "#fff" });
    s += C([[722, 757], [745, 772], [771, 762]], WT.bold);

    // the shell: white, then its wall with a thickness, whorl inside whorl
    const wall = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1];
      return Array.from({ length: 25 }, (_, i) => { const q = i / 24, e = 0.11 * Math.sin(Math.PI * q); return [a[0] + dx * q - dy * e, a[1] + dy * q + dx * e]; }); };
    const front = wall(P(360), P(0));
    s += L(run(0, 360).concat(front), WT.edge, { close: true, fill: "#fff" });
    s += L(run(0, 1500), WT.edge);
    s += L(run(0, 960, TH), WT.part);
    const end = P(0, TH), near = front.reduce((b, q) => Math.hypot(q[0] - end[0], q[1] - end[1]) < Math.hypot(b[0] - end[0], b[1] - end[1]) ? q : b);
    s += L([end, near], WT.part);

    // fewer walls, so the rooms are big enough to draw in
    const WALLS = [58, 140, 235, 345, 470];
    WALLS.forEach(t => s += L(wall(P(t + 360), P(t, TH)), WT.bold));
    // a level floor across the front room
    const Y = 775, meet = pts => pts.reduce((best, q) => Math.abs(q[1] - Y) < Math.abs(best[1] - Y) ? q : best);
    const left = meet(front), right = meet(Array.from({ length: 300 }, (_, i) => P(i * 0.3, TH)));
    s += L([[left[0], Y], [right[0], Y]], WT.bold);
    // one small start in each room: what is it? Whoever draws decides
    const mid = t => { const a = P(t, 0.66); return a; };
    const ring = (x, y, r, w = WT.part) => L(k.earc(x, y, r, r, 0, 360, 40), w, { close: true });
    const top = P(99, TH);                                                        // something hangs
    s += L([[top[0], top[1]], [top[0], top[1] + 34]], WT.small) + ring(top[0], top[1] + 46, 12);
    const [ax, ay] = mid(188); s += ring(ax, ay, 30, WT.bold) + L([[ax - 30, ay], [ax + 30, ay]], WT.small) + L([[ax, ay - 30], [ax, ay + 30]], WT.small);   // a window
    const [bx, by] = mid(290); s += C([[bx - 40, by + 6], [bx, by - 6], [bx + 40, by + 6]], WT.bold) + L([[bx, by - 4], [bx, by + 30]], WT.bold);          // a table top, or an umbrella
    const [dx, dy] = mid(408); s += C([[dx - 14, dy + 8], [dx - 8, dy - 10], [dx + 8, dy - 10], [dx + 14, dy + 8]], WT.part);                              // a little arch
    s += L([[left[0] + 30, Y], [left[0] + 30, Y - 34], [left[0] + 92, Y - 34], [left[0] + 92, Y]], WT.part) + ring(left[0] + 61, Y - 48, 7);                 // a stool with something on it
    // outside: the ground goes on, with a mailbox and the start of a path
    s += L([[55, 1006], [795, 1006]], WT.part);
    s += L([[92, 1006], [92, 935]], WT.bold) + L([[64, 935], [64, 908], [70, 898], [116, 898], [122, 908], [122, 935]], WT.part, { close: true }) + L([[122, 912], [136, 912], [136, 900]], WT.small);
    s += k.dotted([[80, 230], [120, 205], [160, 222]], 10, 1.8) + ring(742, 250, 34);                                                                        // the sky: a cloud begun, and a round thing
    return s;
  }
};
