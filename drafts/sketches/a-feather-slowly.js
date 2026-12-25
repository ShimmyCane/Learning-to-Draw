// A Feather, Slowly (rough sketch). One small feather at real size, one huge one.
// Only the quill and the near edge are begun: the child finishes the rest.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "A Feather, Slowly", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    // a feather from its base, along an angle; the quill is a ribbon that swells at the base and thins to the tip
    const feather = (bx, by, L, deg, W, bow) => {
      const a = deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
      const T = (x, y) => [bx + x * c - y * sn, by + x * sn + y * c];
      const spine = u => bow * Math.sin(Math.PI * u);
      const left = [], right = [];
      for (let i = 0; i <= 12; i++) {
        const u = i / 12, hw = W * Math.sin(Math.PI * Math.pow(u, 0.7)) * (1 - 0.15 * u);
        left.push(T(u * L, spine(u) - hw)); right.push(T(u * L, spine(u) + hw));
      }
      const quill = [0, 0.33, 0.66, 1].map(u => T(u * L, spine(u)));
      return { left, right, quill };
    };
    const f1 = feather(100, 400, 170, -62, 19, -6);
    const f2 = feather(140, 1000, 700, -52, 80, -40);
    // real size: a small feather, its edge begun
    s += k.solid(k.ribbon(f1.quill, [3.2, 2, 1, 0.4]), { w: WT.part });
    s += k.line(f1.left, { w: WT.part });
    s += k.line(f1.right.slice(0, 5), { w: WT.small });
    // enormous: the quill swells and thins in one line, the near edge is drawn, the far edge only at the base
    s += k.solid(k.ribbon(f2.quill, [16, 11, 5, 1.2]), { w: WT.edge });
    s += k.line(f2.left, { w: WT.edge });
    s += k.line(f2.right.slice(0, 4), { w: WT.part, c: k.PREV });
    return s;
  }
};
