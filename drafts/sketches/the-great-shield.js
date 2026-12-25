module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Great Shield", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, dot, circ, earc, starPts, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 600, R = 230;
    // the shy champion: a helmet peeking over the top of the shield (far things first)
    s += solid(earc(cx, 330, 66, 66, 180, 360, 24).concat([[cx + 66, 420], [cx - 66, 420]]), { w: WT.edge });
    s += solid([[cx - 6, 268], [cx + 40, 214], [cx + 62, 236], [cx + 28, 280]], { w: WT.part, soft: false });
    s += dot(cx - 24, 330, 6, INK) + dot(cx + 24, 330, 6, INK);
    // the shield
    s += line(circ(cx, cy, R), { w: WT.edge, close: true, fill: "#fff" });
    s += line(circ(cx, cy, 200), { w: WT.part, close: true });
    s += line(circ(cx, cy, 150), { w: WT.part, close: true });
    // twelve segments in the ring; four are finished with a star
    for (let i = 0; i < 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180, mid = a + Math.PI / 12;
      s += line([[cx + 150 * Math.cos(a), cy + 150 * Math.sin(a)], [cx + 200 * Math.cos(a), cy + 200 * Math.sin(a)]], { w: WT.part, soft: false });
      if (i < 4) s += line(starPts(cx + 175 * Math.cos(mid), cy + 175 * Math.sin(mid), 18, 8), { w: WT.part, close: true });
    }
    // the boss in the middle
    s += line(circ(cx, cy, 60), { w: WT.part, close: true, fill: "#fff" });
    // the champion's hands on the rim
    s += solid(circ(cx - R, cy - 40, 22), { w: WT.part, close: true }) + solid(circ(cx + R, cy - 40, 22), { w: WT.part, close: true });
    return s;
  }
};
