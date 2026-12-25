module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "From Above", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, dot, circ, earc, starPts, WT } = k;
    let s = "";
    const Y = 330;
    // five hats seen from above
    const hat1 = cx => line(circ(cx, Y, 62), { w: WT.edge, close: true }) + line(circ(cx, Y, 34), { w: WT.part, close: true });
    const hat2 = cx => line(starPts(cx, Y, 64, 42, 6), { w: WT.edge, close: true });
    const hat3 = cx => line(circ(cx, Y, 60), { w: WT.edge, close: true }) + line([[cx - 30, Y], [cx + 30, Y]], { w: WT.part, soft: false });
    const hat4 = cx => line(earc(cx, Y, 62, 40, -90, 270, 60), { w: WT.edge, close: true });
    const hat5 = cx => line(earc(cx, Y, 56, 46, -90, 270, 60), { w: WT.edge, close: true }) + dot(cx, Y, 8, k.INK);
    [hat1, hat2, hat3, hat4, hat5].forEach((h, i) => { s += h(150 + i * 140); });
    // five people from the side, with no hats (heads big, closed shapes)
    const person = cx => {
      let o = solid(earc(cx, 560, 50, 50, 180, 360, 24).concat([[cx + 50, 600]]).concat([[cx - 50, 600]]), { w: WT.edge });
      o += solid([[cx - 80, 720], [cx - 80, 640], ...earc(cx, 640, 80, 40, 180, 360, 20), [cx + 80, 720]], { w: WT.edge, soft: false });
      o += dot(cx - 12, 565, 6, k.INK) + dot(cx + 12, 565, 6, k.INK);
      return o;
    };
    [0, 1, 2, 3, 4].forEach(i => { s += person(150 + i * 140); });
    // three empty tops to draw from above
    [200, 425, 650].forEach(cx => { s += line(circ(cx, 900, 74), { w: WT.fine, close: true }); });
    return s;
  }
};
