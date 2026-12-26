/* What Is in the Cloud? (rough). The same cloud twice shows the trick: a few lines and it is a rabbit. Then two big clouds that are not anything yet. */
module.exports = {
  rc: { cat: "K", type: 251, level: 1, title: 'What Is in the Cloud?', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    const R = [[70, 420], [80, 365], [135, 345], [150, 300], [118, 215], [168, 208], [190, 290], [205, 205], [255, 210], [235, 310], [285, 350], [330, 390], [315, 450], [240, 470], [140, 465]];
    // gentler bumps round the ears, so their edges do not cross
    const head = dx => { const P = R.map(([x, y]) => [x + dx, y]); return [...puff(P, 0.2).slice(0, 36), ...puff(P, 0.07).slice(36, 108), ...puff(P, 0.2).slice(108)]; };
    s += solid(head(0), { w: WT.bold });
    s += solid(head(450), { w: WT.bold });
    s += line(smooth([[608, 222], [622, 250], [632, 290]]), { w: WT.part }) + line(smooth([[678, 222], [670, 255], [662, 298]]), { w: WT.part });
    s += dot(608, 370, 8, INK) + dot(668, 370, 8, INK) + solid([[628, 395], [650, 395], [639, 408]], { w: WT.part, close: true, soft: false });
    s += line(smooth([[620, 422], [632, 430], [639, 410], [646, 430], [658, 422]]), { w: WT.part });
    [[-1, 0], [1, 0]].forEach(([d]) => [-12, 6].forEach(dy => s += line([[639 + d * 25, 402 + dy / 2], [639 + d * 95, 396 + dy * 1.6]], { w: WT.small })));
    s += line(smooth([[362, 350], [400, 325], [438, 345]]), { w: WT.bold }) + line([[418, 330], [440, 347], [414, 355]], { w: WT.bold, soft: false });
    // two waiting clouds: one has an eye already
    s += solid(puff([[75, 640], [130, 565], [250, 590], [330, 525], [455, 530], [520, 600], [500, 690], [390, 715], [300, 690], [180, 720], [100, 700]], 0.24), { w: WT.edge });
    s += solid(circ(420, 590, 15, 20), { w: WT.part }) + dot(424, 592, 6, INK);
    s += solid(puff([[300, 830], [390, 770], [500, 800], [590, 745], [690, 790], [775, 880], [720, 970], [600, 950], [520, 990], [420, 945], [320, 930], [345, 880]], 0.24), { w: WT.edge });
    return s;
  }
};
