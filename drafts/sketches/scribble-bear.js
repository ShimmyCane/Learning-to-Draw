// Rough sketch: Scribble Bear. A guard bear of happy loops: loose on the lit side, tight on the shadow side. Its friend is an outline.
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Scribble Bear", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    // a loop scribble inside a circle: loops every step; tight loops when dark, loose when lit
    const scribble = (cx, cy, R, n, loop, turns, side) => {
      const p = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n * Math.PI * 2 * turns;
        const x = cx + R * Math.cos(t * 0.5 + side), y = cy + R * Math.sin(t * 0.5 + side);
        p.push([x + loop * Math.cos(t * 7), y + loop * Math.sin(t * 7)]);
      }
      return p;
    };
    // the bear body: a fat sitting bear, the head on top, ears as rings
    const body = scribble(330, 690, 230, 420, 22, 1, 0);
    s += k.line(body, { w: WT.small, c: k.INK }) + k.line(scribble(330, 690, 230, 420, 22, 1, 0.1), { w: WT.small, c: k.INK });
    // dark side (right): tight loops, a second pass layered on
    const dark = scribble(470, 700, 170, 360, 9, 1.4, 0.3);
    s += k.line(dark, { w: WT.small, c: k.INK });
    s += k.line(scribble(500, 720, 150, 300, 6, 1.6, 0.6), { w: WT.small, c: k.INK });
    // the head: a loose ring of loops
    s += k.line(scribble(330, 430, 120, 220, 16, 1, 0), { w: WT.small, c: k.INK });
    // two ears as rings, a nose and eyes as dots
    s += k.line(k.circ(245, 352, 46, 40), { w: WT.part, close: true, c: k.INK, fill: "#fff" });
    s += k.line(k.circ(415, 352, 46, 40), { w: WT.part, close: true, c: k.INK, fill: "#fff" });
    s += k.dot(296, 414, 9, k.INK) + k.dot(364, 414, 9, k.INK) + k.dot(330, 452, 11, k.INK);
    // the friend: an outline, plain, on the right, bottom
    const fx = 680, fy = 880;
    s += k.line(k.circ(fx, fy, 70, 48), { w: WT.edge, close: true, fill: "#fff" });
    s += k.line([[fx - 36, fy - 62], [fx - 60, fy - 150], [fx - 14, fy - 88]], { w: WT.edge, fill: "#fff", close: true });
    s += k.line([[fx + 36, fy - 62], [fx + 60, fy - 150], [fx + 14, fy - 88]], { w: WT.edge, fill: "#fff", close: true });
    s += k.dot(fx - 22, fy - 16, 6, k.INK) + k.dot(fx + 22, fy - 16, 6, k.INK);
    return s;
  }
};
