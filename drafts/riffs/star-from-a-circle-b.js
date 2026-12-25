// The Secret Shield (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "The Secret Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a huge shield full of very faint compass circles: darken lines to invent an emblem
    s += S([[90, 230], [425, 200], [760, 230], [745, 560], [640, 830], [425, 1010], [210, 830], [105, 560]], WT.edge, hard);
    s += L([[125, 262], [425, 236], [725, 262], [712, 555], [615, 808], [425, 968], [235, 808], [138, 555]], WT.bold, { soft: false, close: true });
    const cx = 425, cy = 540, r = 135;
    const faint = { w: WT.small, c: k.GUIDE, soft: false };
    const p = [[cx, cy]];
    for (let i = 0; i < 6; i++) p.push([cx + r * Math.cos(i * Math.PI / 3 - Math.PI / 2), cy + r * Math.sin(i * Math.PI / 3 - Math.PI / 2)]);
    for (const [x, y] of p) s += k.line(k.circ(x, y, r, 90), faint);
    for (let i = 1; i <= 3; i++) s += k.line([p[i], p[i + 3]], faint);
    // three petals already darkened: the two arcs from the centre to an outer point
    for (const i of [1, 2, 4]) {
      const a = (i - 1) * 60 - 90;
      for (const d of [-1, 1]) {
        const o = p[(i - 1 + d + 6) % 6 + 1];
        const pts = [];
        for (let j = 0; j <= 12; j++) {
          const t = (a - d * 120 + d * j * 5) * Math.PI / 180;
          pts.push([o[0] + r * Math.cos(t), o[1] + r * Math.sin(t)]);
        }
        s += L(pts, WT.edge, hard);
      }
    }
    return s;
  }
};
