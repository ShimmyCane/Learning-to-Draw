module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Bounce", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT;
    s += k.line([[50, 960], [800, 960]], { w: W.bold, soft: false });
    // the path of the bounce, dotted, drawn first so the golems hide it
    s += k.dotted(k.smooth([[170, 910], [300, 520], [430, 910], [570, 520], [680, 910]], 12), 26, 3.6);
    // squash on the ground (wide and low), stretch in the air (tall and thin)
    const golem = (cx, cy, rx, ry, ghost) => {
      const body = k.earc(cx, cy, rx, ry, 0, 360, 48);
      if (ghost) return k.dotted(body, 22, 3.6) + k.dotted(k.earc(cx, cy + ry * 0.1, rx * 0.28, ry * 0.12, 20, 160, 10), 16, 3);
      let o = k.solid(body, { w: W.edge });
      o += k.solid(k.ribbon([[cx - rx * 0.9, cy + ry * 0.1], [cx - rx * 1.3, cy + ry * 0.3]], [14, 10]), { w: W.bold });
      o += k.solid(k.ribbon([[cx + rx * 0.9, cy + ry * 0.1], [cx + rx * 1.3, cy + ry * 0.3]], [14, 10]), { w: W.bold });
      o += k.dot(cx - rx * 0.3, cy - ry * 0.2, 6, k.INK) + k.dot(cx + rx * 0.3, cy - ry * 0.2, 6, k.INK);
      o += k.line(k.earc(cx, cy + ry * 0.15, rx * 0.3, ry * 0.12, 20, 160, 10), { w: W.small });
      o += k.line([[cx - rx * 0.4, cy - ry * 0.8], [cx - rx * 0.2, cy - ry * 0.45], [cx - rx * 0.45, cy - ry * 0.2]], { w: W.small, soft: false });
      return o;
    };
    s += golem(170, 910, 76, 50, false);      // landing, squashed
    s += golem(300, 520, 50, 84, false);      // top of the bounce, stretched
    s += golem(430, 910, 76, 50, false);      // landing, squashed
    s += golem(570, 520, 50, 84, true);       // missing: stretched, to draw
    s += golem(680, 910, 76, 50, true);       // missing: squashed, to draw
    return s;
  }
};
