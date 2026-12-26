/* Who Lives in the Moon? (rough sketch). The Moon's grey seas, roughly in their true places; one small moon shows a rabbit found there. */
module.exports = {
  rc: { cat: "K", type: 262, level: 2, title: "Who Lives in the Moon?", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, smooth, starPts, dot, WT, INK } = k;
    let s = "";
    // [x, y] on a disc of radius 1: the near side's seas, drawn loosely
    const seas = [
      [[-.93, -.2], [-.72, -.45], [-.52, -.35], [-.48, -.02], [-.42, .2], [-.62, .34], [-.84, .2]],     // Ocean of Storms
      [[-.52, -.62], [-.28, -.74], [-.04, -.6], [-.06, -.36], [-.3, -.26], [-.5, -.4]],                  // Rains
      [[.08, -.56], [.3, -.62], [.42, -.45], [.3, -.28], [.1, -.34]],                                    // Serenity
      [[.24, -.2], [.46, -.26], [.6, -.08], [.5, .1], [.3, .06]],                                        // Tranquillity
      [[.66, -.42], [.8, -.38], [.82, -.22], [.68, -.2]],                                                // Crises
      [[.62, .02], [.8, .04], [.82, .28], [.66, .36], [.56, .18]],                                       // Fertility
      [[.38, .22], [.52, .24], [.5, .4], [.36, .38]],                                                    // Nectar
      [[-.34, .28], [-.1, .24], [-.04, .46], [-.24, .56], [-.4, .46]]                                    // Clouds
    ];
    const moon = (x, y, R, w) => {
      let g = solid(circ(x, y, R, 120), { w: w[0] });
      for (const m of seas) { const p = m.map(([a, b]) => [x + a * R, y + b * R]); let c = p; for (let n = 0; n < 3; n++) c = c.flatMap((v, i) => { const u = c[(i + 1) % c.length]; return [[v[0] * .75 + u[0] * .25, v[1] * .75 + u[1] * .25], [v[0] * .25 + u[0] * .75, v[1] * .25 + u[1] * .75]]; }); g += line(c, { w: w[1], close: true, soft: false }); }
      return g;
    };
    const cx = 395, cy = 670, R = 335;
    s += moon(cx, cy, R, [WT.edge, WT.small]);
    for (const [x, y, q] of [[-.05, .78, 24], [.3, .68, 10], [-.55, .64, 12], [.55, .6, 8]]) s += line(circ(cx + x * R, cy + y * R, q), { w: WT.small });

    // the example: a small moon where someone has found a rabbit among the seas
    const x = 668, y = 305, q = 108;
    s += solid(circ(x, y, q, 90), { w: WT.bold });
    const oval = (a, b, rx, ry, turn, w) => { const c = Math.cos(turn * Math.PI / 180), d = Math.sin(turn * Math.PI / 180); return solid(earc(0, 0, 1, 1, 0, 360, 36).map(([u, v]) => [x + a + u * rx * c - v * ry * d, y + b + u * rx * d + v * ry * c]), { w }); };
    s += oval(-8, -48, 13, 42, -18, WT.edge) + oval(30, -46, 13, 42, 22, WT.edge);
    s += oval(-12, 40, 52, 40, -10, WT.edge) + oval(14, 4, 34, 30, 0, WT.edge) + oval(-64, 30, 15, 15, 0, WT.edge) + oval(12, 74, 26, 10, 0, WT.edge);
    s += dot(x + 3, y - 2, 5, INK) + dot(x + 27, y - 2, 5, INK) + line([[x + 8, y + 14], [x + 15, y + 19], [x + 22, y + 14]], { w: WT.part });
    for (const [a, b, r] of [[95, 240, 15], [190, 300, 9], [320, 215, 11], [760, 520, 12], [775, 930, 15], [745, 1000, 8], [68, 985, 10]]) s += solid(starPts(a, b, r, r * .45), { w: WT.part, soft: false });
    return s;
  }
};
