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

    // the walls: each from the whorl inside to the shell outside, all bowed the same way
    const WALLS = [58, 118, 182, 252, 330, 425];
    WALLS.forEach(t => s += L(wall(P(t + 360), P(t, TH)), WT.bold));

    // two rooms started: a lamp to hang things under, and a bed
    const lamp = (x, y) => L([[x, y], [x, y + 36]], WT.small) + L([[x - 8, y + 36], [x + 8, y + 36], [x + 23, y + 60], [x - 23, y + 60]], WT.part, { close: true }) + L(k.earc(x, y + 60, 8, 8, 0, 180, 16), WT.part);
    const top = P(150, TH);
    s += lamp(top[0], top[1]);
    const bed = (x, y) => L([[x - 52, y - 34], [x - 52, y + 20]], WT.bold) + L([[x + 52, y - 10], [x + 52, y + 20]], WT.bold) + L([[x - 52, y + 8], [x + 52, y + 8]], WT.bold) + C([[x - 47, y + 7], [x - 45, y - 9], [x - 30, y - 13], [x - 18, y - 7], [x - 17, y + 7]], WT.part) + C([[x - 17, y - 6], [x + 10, y - 13], [x + 36, y - 8], [x + 52, y - 3]], WT.part);
    // a level floor across the front room, from wall to shell, and a bed standing on it
    const Y = 775, meet = pts => pts.reduce((best, q) => Math.abs(q[1] - Y) < Math.abs(best[1] - Y) ? q : best);
    const left = meet(front), right = meet(Array.from({ length: 300 }, (_, i) => P(i * 0.3, TH)));
    s += L([[left[0], Y], [right[0], Y]], WT.bold) + bed(left[0] + 72, Y - 20);
    return s;
  }
};
