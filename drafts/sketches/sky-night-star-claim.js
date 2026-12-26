/* Star Claim (rough sketch). Two players take turns joining two stars; closing a triangle claims it. */
module.exports = {
  rc: { cat: "K", type: 263, level: 2, title: "Star Claim", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, starPts, dot, text, WT, INK } = k;
    let s = "";
    s += text(425, 214, "Take turns. Join two stars. No crossing lines.", { size: 23, anchor: "middle" });
    s += text(425, 246, "Close a triangle, sign it. Most signs wins.", { size: 23, anchor: "middle" });

    // the sky: an old atlas frame
    s += line(circ(425, 640, 374, 140), { w: WT.edge }) + line(circ(425, 640, 358, 140), { w: WT.small });
    for (let a = 0; a < 360; a += 10) { const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180); s += line([[425 + 358 * c, 640 + 358 * d], [425 + 374 * c, 640 + 374 * d]], { w: WT.small, soft: false }); }

    // the stars, jittered so no three line up by accident
    const stars = [];
    let row = 0;
    for (let y = 355; y <= 935; y += 96, row++) for (let x = 135 + (row % 2) * 52, i = 0; x <= 730; x += 108, i++) {
      const px = x + 24 * Math.sin(row * 7.3 + i * 4.1), py = y + 22 * Math.cos(row * 3.7 + i * 5.9);
      if (Math.hypot(px - 425, py - 640) < 322) stars.push([px, py]);
    }
    stars.forEach(([x, y], i) => { s += solid(starPts(x, y, i % 5 === 2 ? 17 : 13, i % 5 === 2 ? 7 : 5.5), { w: WT.bold, soft: false }); });

    // the two players' signs
    s += solid(earc(82, 965, 30, 30, 40, 320, 30).concat(earc(96, 965, 22, 24, 290, 70, 20)), { w: WT.edge });
    s += line(circ(768, 965, 17), { w: WT.edge }) + line(earc(768, 965, 32, 10, 0, 360, 40), { w: WT.bold });
    return s;
  }
};
