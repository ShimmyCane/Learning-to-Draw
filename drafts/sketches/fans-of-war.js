module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Fans of War", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT;
    // a fan opened by `spread` degrees, pinned at (cx, cy), with n ribs including the two edges
    const fan = (cx, cy, R, spread, n, wEdge) => {
      if (spread === 0) return k.line([[cx, cy], [cx, cy - R]], { w: wEdge, soft: false });
      const a0 = -90 - spread / 2, a1 = -90 + spread / 2;
      let out = k.solid([[cx, cy], ...k.earc(cx, cy, R, R, a0, a1, 24)], { w: wEdge, soft: false });
      for (let i = 1; i < n - 1; i++) {
        const a = (a0 + (a1 - a0) * i / (n - 1)) * Math.PI / 180;
        out += k.line([[cx, cy], [cx + R * Math.cos(a), cy + R * Math.sin(a)]], { w: W.part, soft: false });
      }
      return out + k.dot(cx, cy, 5, k.INK);
    };
    // steps 1 to 4 of the opening, in a row near the top, then the blank fully open fan
    [[150, 0], [330, 45], [510, 90], [690, 135]].forEach(([cx, spread], i) => {
      s += fan(cx, 440, 62, spread, 5, W.edge);
      s += k.text(cx, 500, String(i + 1), { size: 40, anchor: "middle", font: "gear", weight: 700 });
    });
    s += fan(425, 1000, 370, 180, 20, W.edge);
    return s;
  }
};
